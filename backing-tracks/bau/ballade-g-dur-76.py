# Gefühlvolle Ballade in G-Dur, 76 bpm, durchgehend G - D - Em - C: Schlagzeug, Bass, Klavier, Streicher, cleane Gitarre
import mido, random, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, HighShelfFilter, Limiter, Gain, Chorus, Delay
random.seed(55); BPM=76; T=480; SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
# Klavier links/rechts, Gitarre (g und d klingen durch), Bass; Streicher: ruhige und hohe Lage
CH={'G': ([43,50],[59,62,67,69],[43,50,59,62,67],31),
    'D': ([50,57],[57,62,66,69],[50,57,62,66,69],38),
    'Em':([40,47],[59,62,64,67],[40,52,59,62,67],28),
    'C': ([48,55],[60,62,64,67],[48,55,60,62,67],36)}
STR={'G':([43,50,59,67],[55,62,71,74]),'D':([50,57,62,66],[57,62,69,78]),'Em':([52,59,64,67],[59,64,67,76]),'C':([48,55,60,67],[55,60,67,76])}
R=[['G'],['D'],['Em'],['C']]
SECT=[('intro',R,1),('T1',R*2,2),('T2',R*2,3),('H1',R*2,4),('T3',R*2,3),('ruhig',R*2,1),('solo',R*4,5),('outro',R*2,2),('end',[['G']],1)]
bars=[(n,l,i,len(p),b[0]) for n,p,l in SECT for i,b in enumerate(p)]
ev={k:[] for k in('drums','bass','piano','strings','clean')}
def note(k,bar,beat,dur,p,v,hum=6):
    t=max(0,int((bar*4+beat)*T+random.gauss(0,hum))); v=int(max(1,min(127,v+random.gauss(0,4))))
    ev[k]+=[(t,1,p,v),(t+max(20,int(dur*T)),0,p,0)]
for b in range(4): note('drums',0,b,.2,37,82,0)
o=1
for bi,(sec,lv,i,n,c) in enumerate(bars):
    b=bi+o; last=i==n-1; nxt=bars[bi+1] if bi+1<len(bars) else None; nc=nxt[4] if nxt else 'G'; H=i%8>=4
    L,Rr,g,r=CH[c]; nr=CH[nc][3]
    D=lambda bt,p,v:note('drums',b,bt+(.015 if (bt*4)%2==1 else 0),.25,p,v,3)
    if sec=='end':
        for j,p in enumerate([31,43,50,59,62,67,71,74]): note('piano',b,j*.07,7,p,66-j*2,3)
        for p in STR['G'][0]+[71]: note('strings',b,0,5.5,p,60)
        for j,p in enumerate(g): note('clean',b,.5+j*.1,6,p,62)
        note('bass',b,0,6,r,86); D(0,49,70); D(0,36,84); continue
    # --- Schlagzeug
    fill=last and nxt and nxt[1]>=3 and sec!='outro'; ende=3 if fill else 4
    if lv>=2:
        z=lv-2; hart=5*z
        if i==0: D(0,49,82+hart)
        elif lv>=4 and i%4==0: D(0,57,80+2*z)
        for h in range(8):
            bt=h/2
            if bt>=ende: break
            if lv>=4: D(bt,51,76 if h%2==0 else 58)
            else: D(bt,42,66+hart if h%2==0 else 46+hart)
        if lv in(3,5):
            for bt in(.75,1.75,2.75,3.25):
                if bt<ende: D(bt,42 if lv==3 else 51,34)
        for bt,v in ([(0,98),(2.5,86)] if lv==2 else [(0,100),(1.75,66),(2.5,92)] if i%2==0 else [(0,100),(1.5,72),(2.5,92),(3.75,62)]):
            if bt<ende: D(bt,36,v+hart//2)
        for bt in(1,3):
            if bt<ende: D(bt,37 if lv==2 else 38,(90 if lv==2 else 92+hart))
        if lv>=3 and random.random()<.7: D(2.25,38,28)
        if fill:
            for q,(p,v) in enumerate([[(38,74),(48,88),(45,94),(43,102)],[(48,80),(45,88),(45,92),(43,104)],[(38,66),(38,80),(38,92),(43,104)]][bi%3]): D(3+q*.25,p,v+hart//2)
    elif sec=='ruhig':
        if i>=4:
            D(0,36,78)
            for h in range(4): D(h,42,50)
        if last:
            for q in range(8): D(2+q*.25,(38,38,38,38,48,48,45,43)[q],48+q*8)
    elif last: D(3,49,40)
    # --- Bass
    geh={('G','D'):33,('D','Em'):30,('Em','C'):31,('C','G'):35}.get((c,nc),r)
    if sec=='intro': pass
    elif lv==1: note('bass',b,0,3.9,r,80)
    elif lv==2: note('bass',b,0,2.4,r,96); note('bass',b,2.5,1.4,r,84)
    elif lv<=3: note('bass',b,0,1.45,r,98); note('bass',b,1.5,.95,r,84); note('bass',b,2.5,.95,r,92); note('bass',b,3.5,.48,geh,86)
    else:
        for h in range(8): note('bass',b,h/2,.47,geh if h==7 else (r+12 if h==5 and r<34 else r),100 if h%2==0 else 86,4)
    # --- Klavier: gebrochene Akkorde, laut = volle Griffe
    v=[0,58,60,64,70,74][lv]
    if lv<=3:
        note('piano',b,0,3.9,L[0],v+4); note('piano',b,.5,3.4,L[1],v-8)
        mu=[None,0,2,1,3,2,1,2] if i%2==0 else [None,0,1,2,3,1,2,1]
        for h in range(1,8): note('piano',b,h/2,min(1.8,4-h/2),Rr[mu[h]]+(12 if H and lv>=3 and mu[h]==3 else 0),v-(4 if h%2 else 0)-(6 if h>5 else 0))
        if lv==1: note('piano',b,0,3.8,Rr[2],v)
    else:
        note('piano',b,0,1.9,L[0],v); note('piano',b,0,1.9,L[1],v-6); note('piano',b,2,1.9,L[0],v-8)
        for bt,d in((0,1.4),(1.5,.95),(2.5,1.4)):
            for p in Rr[:3]: note('piano',b,bt,d,p,v-(0 if bt==0 else 8),4)
        note('piano',b,0,1.4,Rr[3]+(5 if Rr[3]==69 and c=='G' else 0),v-4)
        for q,j in enumerate((2,3)): note('piano',b,3+q*.5,.9,Rr[j]+12 if lv==5 and i%2 else Rr[j],v-14)
    # --- Streicher: ab Teil 2, höher auf dem Höhepunkt
    if lv>=3 or (sec=='ruhig' and i>=4) or (sec=='T1' and H) or sec=='outro':
        lage=STR[c][1 if lv>=4 or (lv==3 and H) else 0]
        for p in lage+([lage[0]-12] if lv==5 and lage[0]-12>=41 else []): note('strings',b,-.06 if b>1 else 0,4.08,p,[0,56,58,66,78,84][lv])
    # --- Cleane Gitarre: Zerlegung, Töne klingen ineinander, Echo macht sie weit
    if not(sec=='ruhig' and i<4):
        mu=[0,2,4,3,2,4,3,1] if i%2==0 else [0,3,4,2,3,4,2,3]
        for h in range(8): note('clean',b,h/2,min(3,4-h/2),g[mu[h]],(80 if h==0 else 62+(8 if mu[h]==4 else 0))-(6 if lv>=4 else 0))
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
from bass_klavier import bass, fluegel                                          # echter Fender-Bass, echter Konzertflügel
roh={k:ev.pop(k) for k in ('clean', 'bass', 'piano')}
for k in ev: fix(k)
total=(len(bars)+o+1)*4*60/BPM
def stem(k,prog,ch):
    m=mido.MidiFile(ticks_per_beat=T);t=mido.MidiTrack();m.tracks.append(t)
    t.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM))); t.append(mido.Message('program_change',channel=ch,program=prog)); now=0
    for e in sorted(ev[k],key=lambda e:(e[0],e[1])): t.append(mido.Message('note_on',channel=ch,note=e[2],velocity=e[3],time=e[0]-now)); now=e[0]
    t.append(mido.MetaMessage('end_of_track',time=T*4));m.save(k+'.mid')
    subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','0.5','-r',str(SR),'-O','float','-T','wav','-F',k+'.wav',SF,k+'.mid'],check=True)
    x=wavfile.read(k+'.wav')[1].astype(np.float32).T; N=int(total*SR); y=np.zeros((2,N),np.float32); n=min(N,x.shape[1]); y[:,:n]=x[:,:n]; return y
PEDAL=[(b_+o+j/len(x))*240/BPM for b_,q in enumerate(bars) for x in [q[4] if isinstance(q[4],list) else [q[4]]] for j in range(len(x))]      # Pedalwechsel bei jedem Akkord
P=Pedalboard
def elektrisch(k,seed,**q):                                                       # Töne von der echten E-Gitarre, gleiche Tonhöhe wird neu angeschlagen
    g=Gitarre(total,seed); n=[w for a in aus_ev(roh[k],BPM) for w in a]
    for i,(t,p,v,d) in enumerate(n):
        nx=next((w[0] for w in n[i+1:i+40] if w[1]==p),1e9); g.ton(t,p,v,max(.05,min(d,nx-t-.02)),**q)
    return g.x[:int(total*SR)]
def pan(x,p):
    m=x.mean(0); w=(p+1)*np.pi/4; return np.stack([m*np.cos(w),m*np.sin(w)]).astype(np.float32)*1.41
def loud(x):
    e=np.sqrt(np.convolve((x**2).mean(0),np.ones(SR//10)/(SR//10),'same')[::1000]);return 20*np.log10(np.percentile(e,90)+1e-9)
def auf(x,z): return x*10**((z-loud(x))/20)
kit=stem('drums',8,9)
raum=np.random.default_rng(5).standard_normal((2,int(.7*SR)))*np.exp(-np.arange(int(.7*SR))/SR*8); raum=np.stack([sosfilt(butter(2,[180,6500],'band',fs=SR,output='sos'),c) for c in raum]); raum/=np.sqrt((raum**2).sum(1,keepdims=True))
kit=kit+.2*np.stack([fftconvolve(kit[c],raum[c])[:kit.shape[1]] for c in(0,1)]).astype(np.float32)
S={
'drums':P([HighpassFilter(32),PeakFilter(62,3,1),PeakFilter(380,-3,1),HighShelfFilter(8500,2),Compressor(-20,2.5,12,120)])(kit.astype(np.float32),SR),
'bass':P([HighpassFilter(32),PeakFilter(75,1.5,1),PeakFilter(240,-2.5,.9),PeakFilter(900,3.5,.7),LowpassFilter(6500),Compressor(-24,3.5,18,150)])(bass(roh['bass'],BPM,total,'Finger',61,0.14),SR),
'piano':P([HighpassFilter(45),PeakFilter(260,-2,.8),PeakFilter(2800,4,.7),HighShelfFilter(4500,9),Compressor(-22,1.8,25,220)])(fluegel(roh['piano'],BPM,total,71,PEDAL),SR),
'strings':P([HighpassFilter(150),PeakFilter(2600,-3,.7),LowpassFilter(9000),Chorus(.35,.12,8,0,.3)])(stem('strings',48,2),SR),
'clean':P([HighpassFilter(130),PeakFilter(300,-2,.8),HighShelfFilter(4500,3),Compressor(-24,3,8,140),Chorus(.45,.22,8,0,.4),Delay(60/BPM*.75,.32,.24)])(verstaerker(elektrisch('clean',51,daempf=.09,schwebe=.02),1.15),SR)}
target={'drums':-18.5,'bass':-19.5,'piano':-19.5,'strings':-22,'clean':-23}
send={'drums':.12,'bass':0,'piano':.24,'strings':.42,'clean':.34}
rng=np.random.default_rng(1);n=int(3.2*SR);tt=np.arange(n)/SR
ir=rng.standard_normal((2,n))*np.exp(-tt*2.2);ir=np.stack([sosfilt(butter(2,[250,5500],'band',fs=SR,output='sos'),c) for c in ir]);ir=np.concatenate([np.zeros((2,int(.035*SR))),ir],1);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
mix=0;wet=0
for k in S: S[k]=auf(S[k],target[k]); mix=mix+S[k]; wet=wet+S[k]*send[k]
wet=np.stack([fftconvolve(wet[c],ir[c])[:mix.shape[1]] for c in(0,1)])
mix=(mix+wet).astype(np.float32)
m=P([Compressor(-16,1.6,30,200),HighShelfFilter(10000,1)])(mix,SR); m*=10**(-3/20)/np.abs(m).max()
fo=int(3*SR);m[:,-fo:]*=np.linspace(1,0,fo)
wavfile.write('mix.wav',SR,m.T.astype(np.float32))
np.savez('stems.npz',**S)
t=4*60/BPM
for n_,p,l in SECT: print(n_,'%d:%02d'%divmod(int(t),60),len(p)); t+=len(p)*240/BPM
print('Dauer',total)
