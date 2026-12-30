# Slow Pop-Rock in C-Dur, 70 bpm: Schlagzeug, Bass, Keyboard (E-Piano + Orgel), cleane Gitarre, Rockgitarre (eigene Verzerrung + Boxen-Klang)
import mido, random, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt, resample_poly
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, HighShelfFilter, Limiter, Gain, Chorus, Delay
random.seed(44); BPM=70; T=480; SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
# Gitarrenzerlegung, Powerchord, Tasten, Orgel, Bass
CH={'C': ([48,55,60,64,67],[48,55,60],[60,62,67],[55,60,64],36),
    'G': ([43,55,59,62,67],[43,50,55],[59,62,67],[55,59,62],31),
    'Am':([45,57,60,64,67],[45,52,57],[60,64,67],[57,60,64],33),
    'F': ([41,53,57,60,67],[41,48,53],[57,60,67],[57,60,65],29)}
A=[['C'],['G'],['Am'],['F'],['C'],['G'],['Am'],['F','G']]
B=[['Am'],['F'],['C'],['G'],['Am'],['F'],['C'],['G']]
SECT=[('intro',A[:4],1),('A',A,2),('B',B,3),('A2',A,2),('B2',B,3),('ruhig',B,1),('solo',A+B,4),('outro',A[:4],2),('end',[['C']],1)]
bars=[(n,l,i,len(p),b) for n,p,l in SECT for i,b in enumerate(p)]
ev={k:[] for k in('drums','bass','epiano','orgel','clean','rockl','rockr')}
def note(k,bar,beat,dur,p,v,hum=5):
    t=max(0,int((bar*4+beat)*T+random.gauss(0,hum))); v=int(max(1,min(127,v+random.gauss(0,3.5))))
    ev[k]+=[(t,1,p,v),(t+max(20,int(dur*T)),0,p,0)]
def power(b,bt,d,c,v):
    for k in('rockl','rockr'):
        t=random.gauss(0,.012)
        for j,p in enumerate(CH[c][1]): note(k,b,bt+t+j*.012,d,p,v,1)
for b in range(4): note('drums',0,b,.2,37,88,0)
o=1
for bi,(sec,lv,i,n,chs) in enumerate(bars):
    b=bi+o; last=i==n-1; nxt=bars[bi+1] if bi+1<len(bars) else None; seg=4/len(chs)
    D=lambda bt,p,v:note('drums',b,bt+(.018 if (bt*4)%2==1 else 0),.25,p,v,3)
    if sec=='end':
        a,pw,k,og,r=CH['C']; power(b,0,6,'C',100); note('bass',b,0,6,r,98)
        for j,p in enumerate(a): note('clean',b,j*.06,6,p,74)
        for p in [48]+k: note('epiano',b,0,6,p,74)
        for p in og: note('orgel',b,0,4,p,60)
        D(0,36,108);D(0,49,96);D(0,57,80); continue
    # --- Schlagzeug
    fill=last and nxt and nxt[1]>=2 and sec!='outro'
    if lv==1:
        if sec=='intro' and i>=2 or sec=='ruhig':
            for h in range(4 if i<4 and sec=='ruhig' else 8): D(h if i<4 and sec=='ruhig' else h/2,42,50 if h%2 else 62)
            D(0,36,84)
            if sec=='ruhig' and i>=4:
                D(2,37,72); D(2.5,36,70)
        if last:
            for q,(p,v) in enumerate([(38,54),(38,62),(38,72),(48,80),(38,86),(38,94),(45,100),(43,108)]): D(2+q*.25,p,v)
    else:
        ende=3 if fill else 4; hv=6*(lv-2)
        if i==0 or (i==8): D(0,49,98+hv)
        elif i%4==0 and lv>=3: D(0,57,84)
        for h in range(8):
            bt=h/2
            if bt>=ende: break
            if lv==4: D(bt,51,80 if h%2==0 else 62); (h%2==0) and D(bt,53,34)
            elif lv==3: D(bt,46,70 if h%2==0 else 52)
            else: D(bt,42,74 if h%2==0 else 54)
        if lv==2:
            for bt in(1.75,3.25):
                if bt<ende: D(bt,42,36)
        for bt,v in ([(0,104),(1.75,72),(2.5,92)] if i%2==0 else [(0,104),(2.25,74),(2.5,94)] if lv==2 else [(0,106),(1.5,84),(2.5,98),(3.75,70)]):
            if bt<ende: D(bt,36,v+hv)
        for bt in(1,3):
            if bt<ende: D(bt,38,104+hv)
        for bt in(1.75,2.25,):
            if random.random()<.6: D(bt,38,28)
        if fill:
            F=[[(38,96),(38,72),(48,98),(45,104)],[(48,96),(48,88),(45,100),(43,108)],[(38,88),(38,96),(38,104),(38,112)]][bi%3]
            for q,(p,v) in enumerate(F): D(3+q*.25,p,v)
            D(3,36,96)
    for ci,c in enumerate(chs):
        a,pw,k,og,r=CH[c]; s=ci*seg; nc=chs[ci+1] if ci+1<len(chs) else (nxt[4][0] if nxt else 'C'); nr=CH[nc][4]
        gang={('C','G'):35,('G','Am'):31,('Am','F'):31,('F','C'):31,('F','G'):29,('G','C'):35,('C','Am'):35,('F','Am'):31}.get((c,nc),r)
        # --- Bass
        if sec=='intro' and i<2: pass
        elif lv==1: note('bass',b,s,seg*.96,r,82)
        elif seg==2: note('bass',b,s,1.4,r,98); note('bass',b,s+1.5,.45,gang if ci else r,88)
        elif lv==2:
            note('bass',b,0,1.65,r,98); note('bass',b,1.75,.6,r,76); note('bass',b,2.5,.95,r,92); note('bass',b,3.5,.45,gang,86)
        else:
            for h in range(8): note('bass',b,h/2,.44,r if h<7 else gang,(100 if h%2==0 else 86),4)
        # --- E-Piano, Orgel
        v0=[0,60,62,66,68][lv]
        if lv<=2:
            for p in [k[0]-12]+k: note('epiano',b,s,seg*.95,p,v0)
            if seg==4 and i%2==1:
                for q,p in enumerate([k[1]+12,k[0]+12]): note('epiano',b,2.5+q*.5,1.2,p,v0-10)
        else:
            for bt,d in ([(0,1.4),(1.5,.9),(2.5,1.4)] if seg==4 else [(0,1.4),(1.5,.45)]):
                for p in k: note('epiano',b,s+bt,d,p,v0-(0 if bt==0 else 6))
        if lv>=3 or sec=='ruhig' and i>=4 or sec=='outro':
            for p in og+([og[0]+12] if lv==4 else []): note('orgel',b,s,seg*1.0,p,70)
        # --- Cleane Gitarre: Zerlegung in Achteln, klingt durch
        mu=[0,2,3,4,3,2,3,1]; vv=[82,62,68,74,62,60,66,56]
        for h in range(int(seg*2)): note('clean',b,s+h/2,min(2.2,seg-h/2),a[mu[h]],vv[h]-(8 if lv>=3 else 0),6)
        # --- Rockgitarre
        if lv==3:
            power(b,s,min(3.4,seg)-.05,c,96)
            if seg==4: power(b,3.5,.45,c,86)
        elif lv==4:
            for bt,d in ([(0,1.42),(1.5,.92),(2.5,.92),(3.5,.45)] if seg==4 else [(0,1.42),(1.5,.45)]): power(b,s+bt,d,c,100 if bt==0 else 92)
        elif sec=='A2' and ci==0: power(b,0,seg-.05,c,64)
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
roh={k:ev.pop(k) for k in ('clean', 'rockl', 'rockr', 'bass')}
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
kit=stem('drums',16,9)
raum=np.random.default_rng(5).standard_normal((2,int(.5*SR)))*np.exp(-np.arange(int(.5*SR))/SR*11); raum=np.stack([sosfilt(butter(2,[180,6000],'band',fs=SR,output='sos'),c) for c in raum]); raum/=np.sqrt((raum**2).sum(1,keepdims=True))
rk=np.stack([fftconvolve(kit[c],raum[c])[:kit.shape[1]] for c in(0,1)]).astype(np.float32)
druck=P([Compressor(-32,8,3,90)])(kit,SR)
kit=kit+.22*rk+auf(druck,loud(kit)-7)                                   # Raumklang und parallele Kompression
def amp(x,p):                                                           # Verstärker: 4-fach überabgetastet verzerren, dann Boxen-Klang
    m=P([HighpassFilter(110),PeakFilter(700,4,.8),Gain(0)])(x.mean(0,keepdims=True),SR)[0]; m=m/np.percentile(abs(m),99.5)
    u=resample_poly(m,4,1)*9; u=np.tanh(u+.15)-np.tanh(.15); u=np.tanh(1.6*u); m=resample_poly(u,1,4)[:x.shape[1]].astype(np.float32)[None]
    m=P([HighpassFilter(85),HighpassFilter(85),PeakFilter(130,2.5,1),PeakFilter(420,-3,.8),PeakFilter(2400,4,.9),LowpassFilter(4600),LowpassFilter(5200),LowpassFilter(6500),Compressor(-18,2,15,120)])(m,SR)
    h=np.sqrt(np.convolve(x.mean(0)**2,np.ones(2000)/2000,'same')); tor=np.clip(h/(np.percentile(h[h>1e-5],20)*.25),0,1)      # Rauschen/Ausklang sauber schließen
    return pan(np.repeat(m*tor[None],2,0).astype(np.float32),p)
S={
'drums':P([HighpassFilter(32),PeakFilter(60,3,1),PeakFilter(350,-3,1),PeakFilter(4500,2,1),HighShelfFilter(9000,2),Compressor(-18,2.5,12,120)])(kit.astype(np.float32),SR),
'bass':P([HighpassFilter(32),PeakFilter(75,1.5,1),PeakFilter(240,-2.5,.9),PeakFilter(900,3.5,.7),LowpassFilter(6500),Compressor(-24,3.5,18,150)])(bass(roh['bass'],BPM,total,'Pick',65,0.06),SR),
'keys':auf(P([HighpassFilter(140),PeakFilter(320,-2,.8),Chorus(.7,.18,7,0,.3)])(stem('epiano',4,1),SR),-20)+auf(P([HighpassFilter(200),LowpassFilter(6000),Chorus(5.5,.12,5,0,.35)])(stem('orgel',18,2),SR),-26),
'clean':P([HighpassFilter(130),PeakFilter(300,-2,.8),HighShelfFilter(5000,3),Compressor(-24,3,8,120),Chorus(.5,.2,7,0,.35),Delay(60/BPM*.75,.22,.16)])(.5*pan(verstaerker(elektrisch('clean',41,daempf=.08,schwebe=.015),1.2),-.4)+.5*verstaerker(elektrisch('clean',41,daempf=.08,schwebe=.015),1.2),SR),
'rock':pan(np.repeat(rockamp(elektrisch('rockl',42,daempf=.06),3)[None],2,0),-.8)+pan(np.repeat(rockamp(elektrisch('rockr',43,daempf=.06),5)[None],2,0),.8)}
target={'drums':-16.5,'bass':-19,'keys':-22.5,'clean':-23.5,'rock':-21.5}
send={'drums':.10,'bass':0,'keys':.18,'clean':.26,'rock':.12}
rng=np.random.default_rng(1);n=int(2.4*SR);tt=np.arange(n)/SR
ir=rng.standard_normal((2,n))*np.exp(-tt*2.9);ir=np.stack([sosfilt(butter(2,[250,6000],'band',fs=SR,output='sos'),c) for c in ir]);ir=np.concatenate([np.zeros((2,int(.03*SR))),ir],1);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
kurve=np.ones(mix_n:=S['rock'].shape[1],np.float32); x0=1                  # zweite Strophe: Rockgitarre nur leise im Hintergrund
for n_,p_,l_ in SECT:
    if n_=='A2': kurve[int(x0*240/BPM*SR)-int(.05*SR):int((x0+len(p_))*240/BPM*SR)-int(.05*SR)]=.32
    x0+=len(p_)
kurve=np.convolve(kurve,np.ones(2205)/2205,'same').astype(np.float32); S['rock']=S['rock']*kurve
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
