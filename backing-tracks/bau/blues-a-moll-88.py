# Moll-Blues in a-Moll, 88 bpm, 12-taktig, entspannt: Schlagzeug, Bass, E-Piano, Orgel, cleane Rhythmusgitarre
import mido, random, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, HighShelfFilter, Limiter, Gain, Chorus, Delay
random.seed(66); BPM=88; T=480; SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
# E-Piano (links, rechts), Orgel, Gitarre, Bass-Grundton, Bass-Riff (Halbtöne über dem Grundton)
CH={'Am7':  ([45,55],[60,64,71],[57,60,64],[64,67,72],33,(7,10,12,10)),
    'Dm7':  ([50,57],[60,64,65],[57,62,65],[65,69,72],38,(-5,-2,0,-2)),
    'Fmaj7':([41,52],[57,60,67],[57,60,65],[64,69,72],29,(7,9,12,7)),
    'E7':   ([40,50],[56,62,67],[56,62,64],[62,68,71],28,(7,10,12,8))}
X=[['Am7']]*4+[['Dm7']]*2+[['Am7']]*2+[['Fmaj7'],['E7'],['Am7'],['Am7','E7']]
SECT=[('intro',[['Am7']]*3+[['E7']],1),('R1',X,2),('R2',X,3),('R3',X,4),('ruhig',X,1),('R5',X,4),('R6',X,5),('outro',[['Fmaj7'],['E7'],['Am7'],['E7']],3),('end',[['Am7']],1)]
bars=[(n,l,i,len(p),b) for n,p,l in SECT for i,b in enumerate(p)]
ev={k:[] for k in('drums','bass','ep','orgel','git')}
def note(k,bar,beat,dur,p,v,hum=5):
    sw=.03 if round(beat*4)%2==1 and abs(beat*4-round(beat*4))<.01 else 0      # leichter 16tel-Swing
    t=max(0,int((bar*4+beat+sw)*T+random.gauss(0,hum))); v=int(max(1,min(127,v+random.gauss(0,4))))
    ev[k]+=[(t,1,p,v),(t+max(20,int(dur*T)),0,p,0)]
for b in range(4): note('drums',0,b,.2,37,86,0)
o=1
for bi,(sec,lv,i,n,chs) in enumerate(bars):
    b=bi+o; last=i==n-1; nxt=bars[bi+1] if bi+1<len(bars) else None; seg=4/len(chs)
    D=lambda bt,p,v:note('drums',b,bt,.22,p,v,3)
    if sec=='end':
        L,Rr,og,g,r,rf=CH['Am7']
        for j,p in enumerate([33,45,52]+Rr+[74]): note('ep',b,j*.05,7,p,74,3)
        for p in og: note('orgel',b,0,5,p,66)
        for j,p in enumerate([57,60,64,67,71]): note('git',b,.25+j*.07,6,p,72,3)
        note('bass',b,0,6,r,94); D(0,36,96); D(0,49,82); D(0,51,60); continue
    # --- Schlagzeug
    fill=last and nxt and nxt[1]>=2 and sec!='outro'; ende=3 if fill else 4
    if sec=='ruhig' and i<8 or sec=='intro' and i<2:
        for h in range(4): D(h,42 if h%2==0 else 44,54)
        if sec=='ruhig': D(1,37,64); D(3,37,68); D(0,36,78); D(2.5,36,66)
    else:
        z=max(0,lv-2); hart=4*z
        if i==0 and lv>=2: D(0,49,84+hart)
        for h in range(16):
            bt=h/4
            if bt>=ende: break
            if lv==5: (h%2==0) and D(bt,51,78 if h%4==0 else 60); (h%4==2) and D(bt,44,52)
            elif h%2==0: D(bt,46 if h==14 and i%4==3 else 42,(72 if h%4==0 else 56)+hart//2)
            elif lv>=3 and h in(3,7,11,13): D(bt,42,36)
        for bt,v in ([(0,100),(1.75,70),(2.5,92)] if i%2==0 else [(0,100),(.75,62),(2.25,68),(2.5,92)]):
            if bt<ende: D(bt,36,v+hart//2)
        for bt in(1,3):
            if bt<ende: D(bt,38 if lv>=2 else 37,96+hart)
        for bt in(1.75,2.25,3.75):
            if bt<ende and lv>=2 and random.random()<.5: D(bt,38,30)
        if fill:
            for q,(p,v) in enumerate([[(38,88),(38,60),(48,94),(45,100)],[(38,70),(38,84),(38,94),(43,104)],[(48,88),(45,92),(45,84),(43,104)]][bi%3]): D(3+q*.25,p,v)
            D(3,36,88)
    for ci,c in enumerate(chs):
        L,Rr,og,g,r,rf=CH[c]; s=ci*seg; nc=chs[ci+1] if ci+1<len(chs) else (nxt[4][0] if nxt else 'Am7'); nr=CH[nc][4]
        weg=r+rf[3] if nc==c else {('Am7','Dm7'):36,('Dm7','Am7'):36,('Am7','Fmaj7'):31,('Fmaj7','E7'):29,('E7','Am7'):32,('Am7','E7'):31,('E7','Fmaj7'):28}.get((c,nc),r)
        # --- Bass
        if sec=='intro' and i<1: pass
        elif seg==2: note('bass',b,s,1.3,r,98); note('bass',b,s+1.5,.42,weg,88)
        elif sec=='ruhig' and i<8: note('bass',b,0,1.4,r,88); note('bass',b,1.5,.4,r,72); note('bass',b,2,1.8,r+rf[0],80)
        else:
            for bt,d,p,v in [(0,.95,r,102),(1.5,.4,r,84),(2,.45,r+rf[0],90),(2.5,.42,r+rf[1],86),(3,.42,r+rf[2],92),(3.5,.42,weg,86)]: note('bass',b,bt,d,p,v,4)
            if lv>=4 and i%2: note('bass',b,.75,.2,r,64,4)
        # --- E-Piano: warme Akkorde, etwas synkopiert
        v=[0,58,62,66,70,74][lv]
        for bt,d in ([(0,3.6)] if lv==1 and seg==4 else [(0,1.6)] if seg==2 else [(0,1.35),(1.75,1.1),(3.25,.6)] if i%2==0 else [(0,1.35),(1.5,.4),(2.5,1.3)]):
            for p in (L if bt==0 else [])+Rr: note('ep',b,s+bt,d,p,v-(0 if bt==0 else 7),4)
        if i%4==3 and seg==4 and lv in(2,3):
            for q,p in enumerate([72,71,67] if c!='Dm7' else [72,69,65]): note('ep',b,3+q*.25,.5,p,v-6)
        # --- Orgel: Liegetöne, zum Höhepunkt mit Oktave
        if lv>=3 or sec=='ruhig' or sec=='R1' and i>=8:
            for p in og+([og[0]+12] if lv>=4 else []): note('orgel',b,s,seg,p,72)
        # --- Rhythmusgitarre: Schläge auf 2 und 4, dazwischen kurze 16tel
        if sec!='intro':
            if sec=='ruhig':
                for h,j in enumerate((0,1,2,1)[:int(seg)]): note('git',b,s+h,1.8,g[j],66)
            else:
                for bt,d,v in ([(1,.22,88),(2.75,.12,58),(3,.22,90)] if i%2==0 else [(1,.22,88),(1.5,.14,56),(3,.22,90),(3.75,.12,54)]):
                    if s<=bt<s+seg:
                        for j,p in enumerate(g): note('git',b,bt+j*.012,d,p,v+(4 if lv>=4 else 0),2)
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
from gitarre import Gitarre, verstaerker, rockamp, Akustik, aus_ev, mikro      # echte Gitarrenaufnahmen, siehe gitarre.py
from bass_klavier import bass, rhodes                                          # echter Fender-Bass, echter Konzertflügel
roh={k:ev.pop(k) for k in ('git', 'bass','ep')}
for k in ev: fix(k)
total=(len(bars)+o+1)*4*60/BPM
def stem(k,prog,ch):
    m=mido.MidiFile(ticks_per_beat=T);t=mido.MidiTrack();m.tracks.append(t)
    t.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM))); t.append(mido.Message('program_change',channel=ch,program=prog)); now=0
    for e in sorted(ev[k],key=lambda e:(e[0],e[1])): t.append(mido.Message('note_on',channel=ch,note=e[2],velocity=e[3],time=e[0]-now)); now=e[0]
    t.append(mido.MetaMessage('end_of_track',time=T*4));m.save(k+'.mid')
    subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','0.5','-r',str(SR),'-O','float','-T','wav','-F',k+'.wav',SF,k+'.mid'],check=True)
    x=wavfile.read(k+'.wav')[1].astype(np.float32).T; N=int(total*SR); y=np.zeros((2,N),np.float32); n=min(N,x.shape[1]); y[:,:n]=x[:,:n]; return y
P=Pedalboard
exec(open(HIER+'/blues-a-moll-88-spiel.py').read())
def rund(x): q=1.25*np.percentile(abs(x),99.9); return (np.tanh(x/q)*q).astype(np.float32)      # harte Anschlagspitzen weich abrunden
def pan(x,p):
    m=x.mean(0); w=(p+1)*np.pi/4; return np.stack([m*np.cos(w),m*np.sin(w)]).astype(np.float32)*1.41
def loud(x):
    e=np.sqrt(np.convolve((x**2).mean(0),np.ones(SR//10)/(SR//10),'same')[::1000]);return 20*np.log10(np.percentile(e,90)+1e-9)
def auf(x,z): return x*10**((z-loud(x))/20)
kit=stem('drums',8,9)
raum=np.random.default_rng(5).standard_normal((2,int(.5*SR)))*np.exp(-np.arange(int(.5*SR))/SR*11); raum=np.stack([sosfilt(butter(2,[180,6500],'band',fs=SR,output='sos'),c) for c in raum]); raum/=np.sqrt((raum**2).sum(1,keepdims=True))
kit=kit+.18*np.stack([fftconvolve(kit[c],raum[c])[:kit.shape[1]] for c in(0,1)]).astype(np.float32)
def sanft(x,g): return (np.tanh(x/np.percentile(abs(x),99.8)*g)/np.tanh(g)).astype(np.float32)      # leichte Röhrenwärme
def tremolo(x,f,t): n=np.arange(x.shape[1])/SR; return (x*np.stack([1-t*(.5+.5*np.sin(2*np.pi*f*n)),1-t*(.5-.5*np.sin(2*np.pi*f*n))])).astype(np.float32)
S={
'drums':P([HighpassFilter(32),PeakFilter(65,3,1),PeakFilter(380,-3,1),HighShelfFilter(8500,1.5),Compressor(-20,2.5,12,120)])(kit.astype(np.float32),SR),
'bass':P([HighpassFilter(32),PeakFilter(75,1.5,1),PeakFilter(240,-2.5,.9),PeakFilter(900,3.5,.7),LowpassFilter(6500),Compressor(-24,3.5,18,150)])(bass(roh['bass'],BPM,total,'Finger',66,0.14),SR),
'ep':P([HighpassFilter(90),PeakFilter(300,-2.5,.8),PeakFilter(1500,4,.6),HighShelfFilter(3500,4),Compressor(-24,1.8,20,180)])(tremolo(rhodes(roh['ep'],BPM,total,82),4.2,.35),SR),
'orgel':P([HighpassFilter(200),HighpassFilter(200),PeakFilter(1500,4,.8),LowpassFilter(5500),Chorus(6.2,.14,5,0,.4)])(tremolo(sanft(stem('orgel',16,2),1.4),6.2,.25),SR),
'git':rund(P([HighpassFilter(110),PeakFilter(250,-2,.8),PeakFilter(2500,2,.8),Compressor(-26,2.2,10,130),Delay(60/BPM*.75,.18,.14)])(.5*pan(verstaerker(gt.x[:int(total*SR)],1.7),.6)+.5*verstaerker(gt.x[:int(total*SR)],1.7)[::-1],SR))}
target={'drums':-17.5,'bass':-18.5,'ep':-21,'orgel':-25,'git':-22}
send={'drums':.09,'bass':0,'ep':.18,'orgel':.2,'git':.24}
rng=np.random.default_rng(1);n=int(2.0*SR);tt=np.arange(n)/SR
ir=rng.standard_normal((2,n))*np.exp(-tt*3.3);ir=np.stack([sosfilt(butter(2,[250,5500],'band',fs=SR,output='sos'),c) for c in ir]);ir=np.concatenate([np.zeros((2,int(.025*SR))),ir],1);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
# Dynamik je Teil (ruhiger Teil deutlich leiser, letzte Runde am stärksten)
DYN={'intro':.75,'R1':.8,'R2':.9,'R3':1,'ruhig':.58,'R5':.95,'R6':1.1,'outro':.9,'end':.9}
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
