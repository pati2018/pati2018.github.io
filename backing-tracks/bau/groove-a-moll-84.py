# Lockerer, jazziger Groove in a-Moll, 84 bpm: Schlagzeug (mit Shaker und Congas), Bass, E-Piano, Vibraphon, Rhythmusgitarre
import mido, random, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, HighShelfFilter, Limiter, Gain, Chorus, Delay
random.seed(88); BPM=84; T=480; SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
# E-Piano links/rechts, Gitarre, Vibraphon-Töne, Bass
CH={'Am7':  ([45,55],[59,60,64,67],[64,67,72],[72,76,79,83],33),
    'D7':   ([50,54],[60,64,66,69],[66,69,72],[72,76,78,81],38),
    'Fmaj7':([41,52],[57,60,64,67],[64,69,72],[72,76,77,81],29),
    'Em7':  ([40,50],[55,59,62,67],[62,67,71],[71,74,76,79],28),
    'Dm7':  ([50,57],[60,64,65,69],[65,69,72],[72,74,77,81],38),
    'G7':   ([43,53],[59,62,64,65],[65,71,74],[71,74,77,81],31)}
A=[['Am7'],['D7'],['Fmaj7'],['Em7']]
B=[['Dm7'],['Em7'],['Fmaj7'],['G7'],['Dm7'],['Em7'],['Am7'],['Am7']]
SECT=[('intro',A,1),('T1',A*4,2),('B1',B,3),('T2',A*4,3),('B2',B,4),('ruhig',A*2,1),('solo',A*4,4),('outro',A,3),('end',[['Am7']],1)]
bars=[(n,l,i,len(p),b[0]) for n,p,l in SECT for i,b in enumerate(p)]
ev={k:[] for k in('drums','perc','bass','ep','vib')}
def note(k,bar,beat,dur,p,v,hum=4):
    sw=.045 if round(beat*4)%2==1 and abs(beat*4-round(beat*4))<.01 else 0      # 16tel-Swing, macht den Groove locker
    zur=.02 if k=='drums' and p in(37,38) else 0                                   # Snare minimal hinter dem Schlag
    t=max(0,int((bar*4+beat+sw+zur)*T+random.gauss(0,hum))); v=int(max(1,min(127,v+random.gauss(0,4))))
    ev[k]+=[(t,1,p,v),(t+max(20,int(dur*T)),0,p,0)]
for b in range(4): note('drums',0,b,.2,37,84,0)
o=1
for bi,(sec,lv,i,n,c) in enumerate(bars):
    b=bi+o; last=i==n-1; nxt=bars[bi+1] if bi+1<len(bars) else None; two=i%2==1
    L,Rr,g,vb,r=CH[c]; nr=CH[nxt[4] if nxt else 'Am7'][4]
    D=lambda bt,p,v:note('drums',b,bt,.2,p,v,3)
    if sec=='end':
        for j,p in enumerate([33,45,55]+Rr+[71]): note('ep',b,j*.05,7,p,72,3)
        for j,p in enumerate((72,76,79,83)): note('vib',b,.3+j*.13,6,p,60,3)
        note('bass',b,0,6,r,96); D(0,36,96); D(0,49,72); D(0,51,60); continue
    fill=last and nxt and nxt[1]>=2 and sec!='outro'; ende=3 if fill else 4
    ruhe=sec=='ruhig' and i<4 or sec=='intro' and i<2
    # --- Schlagzeug
    if ruhe:
        for h in(1,3): D(h,37,62)
        D(0,36,74)
    else:
        z=max(0,lv-2); hart=4*z
        if i==0 and lv>=2: D(0,49,76+hart)
        for h in range(16):
            bt=h/4
            if bt>=ende: break
            if lv>=4 and sec=='solo':
                if h%2==0: D(bt,51,74 if h%4==0 else 58)
                if h%8==4: D(bt,44,54)
            elif h==14 and two: D(bt,46,62)
            else: D(bt,42,(70 if h%4==0 else 58 if h%4==2 else 36)+hart//2)
        for bt,v in ([(0,100),(.75,64),(2.5,92)] if not two else [(0,98),(1.75,70),(2.5,90),(3.25,60)]):
            if bt<ende: D(bt,36,v+hart//2)
        for bt in(1,3):
            if bt<ende: D(bt,37 if lv<=2 else 38,(88 if lv<=2 else 90)+hart)
        for bt in(1.75,2.25,3.75,.25):
            if bt<ende and lv>=3 and random.random()<.4: D(bt,38,28)
        if fill:
            for q,(p,v) in enumerate([[(38,60),(38,84),(48,88),(45,98)],[(38,78),(38,52),(38,86),(43,98)],[(48,82),(48,70),(45,90),(43,98)]][bi%3]): D(3+q*.25,p,v)
    if lv>=2 or sec=='ruhig':
        for h in range(16): note('perc',b,h/4,.1,82,(52 if h%4==2 else 40 if h%4==0 else 28),2)
    if lv>=3 or sec=='ruhig':
        for bt,p,v in ([(.75,63,62),(1.5,62,56),(2.75,63,60),(3.5,64,70),(3.75,64,62)] if two else [(1.5,62,54),(2.75,63,58),(3.5,64,66)]): note('perc',b,bt,.3,p,v)
    # --- Bass: locker, mit Oktaven und Durchgang zum nächsten Grundton
    weg=nr-1 if nr-1>=28 and nr!=r else nr+1 if nr!=r else r+10
    if sec=='intro' and i<2: pass
    elif sec=='ruhig': note('bass',b,0,1.6,r,86); note('bass',b,2.5,1.3,r+7 if r<34 else r-5,76)
    else:
        ok=r+12 if r<38 else r
        for bt,d,p,v in ([(0,.7,r,104),(.75,.2,r,70),(1.5,.42,ok,86),(2.5,.45,r,94),(3,.4,r+7 if r<34 else r-5,86),(3.5,.42,weg,84)] if not two else [(0,.95,r,104),(1.75,.2,r,72),(2,.42,ok,88),(2.5,.45,r+10 if r not in(29,) else r+7,86),(3.25,.2,r,70),(3.5,.42,weg,86)]): note('bass',b,bt,d,p,v)
    # --- E-Piano
    v=[0,58,62,66,70][lv]
    for bt,d in ([(0,3.7)] if lv==1 else [(0,.7),(.75,1.3),(2.5,1.2)] if not two else [(0,1.2),(1.75,.5),(2.5,.4),(3.25,.6)]):
        for p in (L if bt==0 else [])+Rr: note('ep',b,bt,d,p,v-(0 if bt==0 else 6),4)
    # --- Vibraphon: kurze Antworten in Takt 2 und 4, im Refrain durchgehend, im Solo nur Farbe
    if sec=='solo':
        if i%4==3: 
            for q,j in enumerate((3,2,1)): note('vib',b,2.5+q*.5,1.4,vb[j],58)
    elif lv>=3 or lv==2 and i>=8 or sec=='ruhig':
        if sec in('B1','B2'):
            for bt,j in ((0,0),(.75,2),(1.5,3),(2.5,2),(3.25,1)): note('vib',b,bt,1.6,vb[j],66 if bt==0 else 56)
        elif two:
            for bt,j in (((1.5,1),(2,2),(2.75,3)) if i%4==1 else ((1.5,3),(2.25,2),(3,0))): note('vib',b,bt,1.7,vb[j],62)
        elif sec=='ruhig':
            for q,j in enumerate((0,1,2,3)): note('vib',b,q,2.4,vb[j],52)
def fix(k):
    out=[];ns={}
    for on,off in zip(ev[k][::2],ev[k][1::2]): ns.setdefault(on[2],[]).append([on[0],off[0],on[3]])
    for p,l in ns.items():
        l.sort()
        for a,b in zip(l,l[1:]+[None]):
            e=a[1] if b is None else min(a[1],b[0]-8)
            if e>a[0]: out+=[(a[0],1,p,a[2]),(e,0,p,0)]
    ev[k]=out
import os, sys; HIER=globals().get('ORDNER') or os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HIER)
from bass_klavier import bass, rhodes                                          # echter Fender-Bass, echter Konzertflügel
roh={k:ev.pop(k) for k in ('bass','ep')}
for k in ev: fix(k)
total=(len(bars)+o+1)*4*60/BPM
import os, sys; HIER=globals().get('ORDNER') or os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HIER)      # Gitarre: gitarre.py + Spielanweisung
exec(open(HIER+'/groove-a-moll-84-spiel.py').read())
def stem(k,prog,ch):
    m=mido.MidiFile(ticks_per_beat=T);t=mido.MidiTrack();m.tracks.append(t)
    t.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM))); t.append(mido.Message('program_change',channel=ch,program=prog)); now=0
    for e in sorted(ev[k],key=lambda e:(e[0],e[1])): t.append(mido.Message('note_on',channel=ch,note=e[2],velocity=e[3],time=e[0]-now)); now=e[0]
    t.append(mido.MetaMessage('end_of_track',time=T*4));m.save(k+'.mid')
    subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','0.5','-r',str(SR),'-O','float','-T','wav','-F',k+'.wav',SF,k+'.mid'],check=True)
    x=wavfile.read(k+'.wav')[1].astype(np.float32).T; N=int(total*SR); y=np.zeros((2,N),np.float32); n=min(N,x.shape[1]); y[:,:n]=x[:,:n]; return y
P=Pedalboard
def pan(x,p):
    m=x.mean(0); w=(p+1)*np.pi/4; return np.stack([m*np.cos(w),m*np.sin(w)]).astype(np.float32)*1.41
def loud(x):
    e=np.sqrt(np.convolve((x**2).mean(0),np.ones(SR//10)/(SR//10),'same')[::1000]);return 20*np.log10(np.percentile(e,90)+1e-9)
def auf(x,z): return x*10**((z-loud(x))/20)
kit=stem('drums',8,9)
raum=np.random.default_rng(5).standard_normal((2,int(.45*SR)))*np.exp(-np.arange(int(.45*SR))/SR*12); raum=np.stack([sosfilt(butter(2,[200,7000],'band',fs=SR,output='sos'),c) for c in raum]); raum/=np.sqrt((raum**2).sum(1,keepdims=True))
kit=kit+.15*np.stack([fftconvolve(kit[c],raum[c])[:kit.shape[1]] for c in(0,1)]).astype(np.float32)
def sanft(x,g): return (np.tanh(x/np.percentile(abs(x),99.8)*g)/np.tanh(g)).astype(np.float32)
def tremolo(x,f,t): n=np.arange(x.shape[1])/SR; return (x*np.stack([1-t*(.5+.5*np.sin(2*np.pi*f*n)),1-t*(.5-.5*np.sin(2*np.pi*f*n))])).astype(np.float32)
S={
'drums':auf(P([HighpassFilter(32),PeakFilter(65,3,1),PeakFilter(380,-3,1),HighShelfFilter(9000,1.5),Compressor(-20,2.5,12,120)])(kit.astype(np.float32),SR),-17)+auf(P([HighpassFilter(180)])(pan(stem('perc',0,9),.4),SR),-29),
'bass':P([HighpassFilter(32),PeakFilter(75,1.5,1),PeakFilter(240,-2.5,.9),PeakFilter(900,3.5,.7),LowpassFilter(6500),Compressor(-24,3.5,18,150)])(bass(roh['bass'],BPM,total,'Finger',67,0.1),SR),
'ep':P([HighpassFilter(80),PeakFilter(300,-2.5,.8),PeakFilter(1500,4,.6),HighShelfFilter(3500,4),Compressor(-24,1.8,20,180),Chorus(.6,.12,7,0,.2)])(tremolo(rhodes(roh['ep'],BPM,total,81),3.6,.35),SR),          # echtes Rhodes, sauber
'vib':P([HighpassFilter(250),HighShelfFilter(4000,3),Delay(60/BPM*.75,.22,.18)])(tremolo(pan(stem('vib',11,2),.35),4.6,.3),SR),
'git':P([HighpassFilter(110),PeakFilter(250,-2.5,.8),HighShelfFilter(6500,2),Compressor(-26,2.2,10,130)])(verstaerker(gt.x[:int(total*SR)]),SR)}
target={'drums':-17.5,'bass':-18.5,'ep':-21,'vib':-26,'git':-23}
send={'drums':.07,'bass':0,'ep':.16,'vib':.34,'git':.16}
rng=np.random.default_rng(1);n=int(1.9*SR);tt=np.arange(n)/SR
ir=rng.standard_normal((2,n))*np.exp(-tt*3.5);ir=np.stack([sosfilt(butter(2,[250,6000],'band',fs=SR,output='sos'),c) for c in ir]);ir=np.concatenate([np.zeros((2,int(.025*SR))),ir],1);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
# Dynamik je Teil (ruhiger Teil deutlich leiser, letzte Runde am stärksten)
DYN={'intro':.78,'T1':.86,'B1':.96,'T2':.94,'B2':1.05,'ruhig':.65,'solo':1.04,'outro':.9,'end':.9}
kurve=np.full(int(total*SR),.75,np.float32); x0=1
for n_,p_,l_ in SECT: kurve[int(x0*240/BPM*SR)-2000:]=DYN[n_]; x0+=len(p_)
kurve=np.convolve(np.pad(kurve,2205,'edge'),np.ones(4411)/4411,'valid').astype(np.float32)
mix=0;wet=0
for k in S: S[k]=auf(S[k],target[k])*kurve; mix=mix+S[k]; wet=wet+S[k]*send[k]
wet=np.stack([fftconvolve(wet[c],ir[c])[:mix.shape[1]] for c in(0,1)])
mix=(mix+wet).astype(np.float32)
m=P([Compressor(-16,1.6,30,200),HighShelfFilter(10000,1)])(mix,SR); m*=10**(-3/20)/np.abs(m).max()
fo=int(3*SR);m[:,-fo:]*=np.linspace(1,0,fo)
wavfile.write('mix.wav',SR,m.T.astype(np.float32))
np.savez('stems.npz',**S)
t=4*60/BPM
for n_,p,l in SECT: print(n_,'%d:%02d'%divmod(int(t),60),len(p)); t+=len(p)*240/BPM
print('Dauer',total)
