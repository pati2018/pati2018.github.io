import mido, random, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, LowShelfFilter, HighShelfFilter, Limiter, Gain, Chorus
random.seed(21); BPM=100; T=480; SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
# name: (LH, RH, strings, bass root, bass fifth)
CH={
'G': ([43,50],[59,62,67],[43,55,62,71],31,38),
'D': ([50,57],[57,62,66],[50,57,66,69],38,33),
'Em':([40,52],[59,64,67],[52,59,67,71],28,35),
'C': ([48,55],[60,64,67],[48,55,64,72],36,31),
'Bm':([47,54],[59,62,66],[47,59,66,74],35,30),
'Am':([45,52],[60,64,69],[45,57,64,72],33,40),
'Ds':([50,57],[57,62,67],[50,57,67,69],38,33)}
# offene Gitarrengriffe, tief -> hoch
GRIFF={'G':[43,47,50,55,62,67],'D':[50,57,62,66],'Em':[40,47,52,55,62,67],'C':[48,52,55,62,67],'Bm':[47,54,59,62,66],'Am':[45,52,55,60,64],'Ds':[50,57,62,67]}
SKALA=(7,9,11,0,2,4,6)
A=[['G'],['D'],['Em'],['C']]
B=[['C'],['D'],['Em'],['Bm'],['C'],['G'],['Am'],['Ds','D'],
   ['C'],['D'],['Em'],['Bm'],['C'],['D'],['G'],['G','Ds']]
SECT=[('intro',A*2,1),('A',A*4,2),('B',B,3),('A2',A*4,3),('B2',B,4),('break',A*2,1),('B3',B,4),('outro',A*2,2),('end',[['G']],1)]
bars=[]
for n,p,l in SECT:
    for i,b in enumerate(p): bars.append((n,l,i,len(p),b))
ev={k:[] for k in('drums','bass','piano','strings','gitl','gitr')}
def note(k,bar,beat,dur,p,v,hum=6):
    t=(bar*4+beat)*T+random.gauss(0,hum); t=max(0,int(t)); v=int(max(1,min(127,v+random.gauss(0,4))))
    ev[k]+= [(t,1,p,v),(t+max(20,int(dur*T)),0,p,0)]
def cc(k,bar,beat,c,v): ev[k].append((max(0,int((bar*4+beat)*T)),2,c,int(v)))
SW=0
GRIFF2={'G':[55,59,62,67],'D':[57,62,66,69],'Em':[55,59,64,71],'C':[55,60,64,72],'Bm':[59,62,66,71],'Am':[57,60,64,69],'Ds':[57,62,67,69]}      # zweite Gitarre in höherer Lage
zwischen=[]
def strum(k,bar,beat,ab,v,ende,c):
    g=(GRIFF if k=='gitl' else GRIFF2)[c]; g=g if ab else g[::-1][:random.choice([3,4])]
    if ab and beat%1==0 and beat not in(0,2) and len(g)>4: g=g[1:]
    t0=random.gauss(0,.008); sp=random.uniform(.010,.017)*BPM/60
    for j,p in enumerate(g): note(k,bar,beat+t0+j*sp,max(.1,ende-beat-j*sp-.03),p,v-(j*1.5 if ab else j*3),1)
for b in range(4): note('drums',0,b,.2,37,95,0)
o=1
for bi,(sec,lv,i,n,chs) in enumerate(bars):
    b=bi+o; last=i==n-1; nxt=bars[bi+1] if bi+1<len(bars) else None
    seg=4/len(chs)
    if sec=='end':
        L,R,S,r,f=CH['G']
        for p in L+R+[71]: note('piano',b,0,7.5,p,62,14)
        for p in S: note('strings',b,0,6,p,75)
        for q in range(25): cc('strings',b,q*.25,11,88*(1-q/25)**.7)
        for k in('gitl','gitr'): strum(k,b,0,True,80,7,'G')
        note('bass',b,0,6,r,88); note('drums',b,0,1,36,90); note('drums',b,0,4,49,72); continue
    # --- Drums
    D=lambda bt,p,v:note('drums',b,bt+(SW if (bt*4)%2==1 else 0),.2,p,v,3)
    fill = last and lv>=2 and sec!='outro'
    if lv==1:
        if i>=(0 if sec=='break' else 4):
            for h in range(8): D(h/2,42,46+(12 if h%2==0 else 0))
            D(0,36,84); 
            if sec=='break': D(1,37,62);D(3,37,66);D(2.5,36,66)
        if last:
            for q,(p,v) in enumerate([(38,45),(38,55),(38,68),(38,80),(45,88),(43,96)]): D(2.5+q*.25,p,v)
    else:
        hard=8*(lv-2)
        if i==0: D(0,49,92+hard/2)
        elif i%8==0 and lv>=3: D(0,49,86)
        end=2.5 if fill else 4
        for h in range(16):
            bt=h/4
            if bt>=end: break
            if lv>=4 or sec=='B':
                if h%2==0: D(bt,51,62+(16 if h%4==0 else 0))
                if h%4==2: D(bt,44,48)
            else:
                if h%2==0:
                    if h==14 and i%4==3: D(bt,46,72)
                    else: D(bt,42,58+(18 if h%4==0 else 0))
                elif h in(7,13): D(bt,42,36)
        if lv>=3:
            for h in(1,2,3,0): 
                if h+.5<end and lv>=4: D(h+.5,54,40)
        for bt in ([0,1.5,2.5] if i%2==0 else [0,1.75,2,3.5] if lv>=3 else [0,1.5,2.75]):
            if bt<end: D(bt,36,98+hard/2 if bt==0 else 86+hard/2)
        sn=37 if (sec in('A','outro')and i<8) else 38
        for bt in(1,3):
            if bt<end: D(bt,sn,96+hard/2)
        if sn==38:
            for bt in(1.75,2.25):
                if bt<end and random.random()<.75: D(bt,38,30)
        if fill:
            F=[[(38,70),(38,84),(50,96),(50,92),(47,100),(43,108)],[(38,92),(38,50),(48,98),(45,98),(43,104),(43,110)],[(38,60),(38,72),(38,84),(38,94),(38,102),(38,110)]][bi//8%3]
            for q,(p,v) in enumerate(F): D(2.5+q*.25,p,v)
            D(2.5,36,92)
    for ci,c in enumerate(chs):
        L,R,S,r,f=CH[c]; s=ci*seg
        # --- Akustische Rhythmusgitarre (zwei Aufnahmen, links/rechts)
        for k in('gitl','gitr'):
            if sec=='break': pat=[(0,1,72)]+([(2,1,60),(3.5,0,48)] if i>=4 else [])
            elif lv<=2: pat=[(0,1,84),(1,1,74),(1.5,0,58),(2.5,0,62),(3,1,78),(3.5,0,58)]
            elif lv==3: pat=[(0,1,88),(.5,0,50),(1,1,84),(1.5,0,62),(2,1,66),(2.5,0,66),(3,1,86),(3.5,0,62)]
            else: pat=[(0,1,92),(.5,1,62),(1,1,92),(1.5,0,68),(1.75,1,54),(2,1,72),(2.5,0,72),(3,1,92),(3.5,0,68),(3.75,1,56)]
            for bt,ab,v in pat:
                if s<=bt<s+seg: strum(k,b,bt,bool(ab),v,s+seg,c)
            if lv>=2 and sec!='break' and ci==0:                          # leise Zwischenschläge der durchlaufenden Schlaghand
                for bt in (.5,2):
                    if not any(q[0]==bt for q in pat): zwischen.append((k,(b*4+bt)*60/BPM+random.gauss(0,.005),random.uniform(30,42)))
        nc=chs[ci+1] if ci+1<len(chs) else (nxt[4][0] if nxt else 'G'); nr=CH[nc][3]
        app=nr-2 if (nr-2)%12 in SKALA and nr-2>=28 else nr+2 if (nr+2)%12 in SKALA else nr+(-1 if nr>28 else 1)
        # --- Bass
        if lv==1:
            if sec=='break' or i>=4: note('bass',b,s,seg*.95,r,78)
        elif seg==2:
            note('bass',b,s,.9,r,98);note('bass',b,s+1.5,.45,app if ci else r,88)
        elif lv==2:
            note('bass',b,0,1.35,r,98);note('bass',b,1.5,.9,r,88);note('bass',b,2.5,.9,f,88);note('bass',b,3.5,.42,app,86)
        else:
            up=r+12
            for bt,d,p,v in ([(0,.7,r,102),(.75,.2,r,72),(1.5,.45,r,92),(2,.45,f,86),(2.5,.45,up,94),(3,.4,f,84),(3.5,.42,app,90)] if i%2==0 else
                             [(0,.95,r,102),(1.5,.22,r,82),(1.75,.7,up,92),(2.5,.45,r,90),(3.25,.2,f,76),(3.5,.42,app,90)]): note('bass',b,bt,d,p,v)
        # --- Klavier
        v0=50+5*lv
        if sec=='intro' and i<4: pass
        elif lv==1:
            seq=[L[0],L[1],R[0],R[1],R[2],R[1],R[0],L[1]]
            for q in range(int(seg*2)): note('piano',b,s+q/2,1.6,seq[q],v0+(8 if q%4==0 else 0),9)
        else:
            for p in L: note('piano',b,s,seg*.9,p,v0-2,7)
            hits=[(0,1.9),(2,1.9)] if lv==2 else [(0,1.4),(1.5,.9),(2.5,1.4)]
            for bt,d in hits:
                if bt<seg:
                    for j,p in enumerate(R): note('piano',b,s+bt+j*.008,min(d,seg-bt),p,v0+(6 if bt==0 else -4),4)
            if i%4==3 and seg==4 and lv<4: # kleine Antwortfigur
                for q,p in enumerate([x+12 for x in R]): note('piano',b,3+q*.25,.6,p,v0-6)
        # --- Streicher
        if not(sec=='intro' and i<4) and not(sec=='A' and i<8):
            for p in S: note('strings',b,s,seg*1.02,p,70)
            if lv>=4: note('strings',b,s,seg*1.02,S[3]+12,58)
            base=[0,66,70,84,96][lv]
            for q in range(int(seg*2)): cc('strings',b,s+q/2,11,base+8*np.sin(np.pi*q/(seg*2))+(12*q/8 if last and seg==4 else 0))
def fix(k):
    out=[e for e in ev[k] if e[1]==2]; ns={}
    raw=[e for e in ev[k] if e[1]!=2]
    for on,off in zip(raw[::2],raw[1::2]): ns.setdefault(on[2],[]).append([on[0],off[0],on[3]])
    for p,l in ns.items():
        l.sort()
        for a,b in zip(l,l[1:]+[None]):
            e=a[1] if b is None else min(a[1],b[0]-12)
            if e<=a[0]: continue
            out+=[(a[0],1,p,a[2]),(e,0,p,0)]
    ev[k]=out
import os, sys; HIER=globals().get('ORDNER') or os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HIER)
from gitarre import Gitarre, verstaerker, rockamp, Akustik, aus_ev, mikro      # echte Gitarrenaufnahmen, siehe gitarre.py
from bass_klavier import bass, fluegel                                          # echter Fender-Bass, echter Konzertflügel
roh={k:ev.pop(k) for k in ('gitl', 'gitr', 'bass', 'piano')}
for k in ev: fix(k)
total=(len(bars)+o+1)*4*60/BPM
def stem(k,prog,ch,bank=0):
    m=mido.MidiFile(ticks_per_beat=T);t=mido.MidiTrack();m.tracks.append(t)
    t.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM)))
    t.append(mido.Message('program_change',channel=ch,program=prog))
    now=0
    for e in sorted(ev[k],key=lambda e:(e[0],e[1])):
        d=e[0]-now;now=e[0]
        t.append(mido.Message('control_change',channel=ch,control=e[2],value=max(0,min(127,e[3])),time=d) if e[1]==2 else mido.Message('note_on',channel=ch,note=e[2],velocity=e[3],time=d))
    t.append(mido.MetaMessage('end_of_track',time=T*4));m.save(k+'.mid')
    subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','0.5','-r',str(SR),'-O','float','-T','wav','-F',k+'.wav',SF,k+'.mid'],check=True)
    x=wavfile.read(k+'.wav')[1].astype(np.float32).T; N=int(total*SR); y=np.zeros((2,N),np.float32); n=min(N,x.shape[1]); y[:,:n]=x[:,:n]; return y
P=Pedalboard
def western(k,seed):
    g=Akustik(total,'stahl',seed)
    for a in aus_ev(roh[k],BPM): g.akkord(a)
    for kk,t,v in zwischen:
        if kk==k: g.tot(t,v)
    return mikro(g.fertig()[:int(total*SR)],seed,2.5)
def pan(x,p):
    m=x.mean(0); w=(p+1)*np.pi/4; return np.stack([m*np.cos(w),m*np.sin(w)]).astype(np.float32)*1.41
S={
'drums':P([HighpassFilter(35),PeakFilter(62,3,1),PeakFilter(380,-3,1),HighShelfFilter(8000,2.5),Compressor(-20,3,12,120)])(stem('drums',8,9),SR),
'bass':P([HighpassFilter(32),PeakFilter(75,1.5,1),PeakFilter(240,-2.5,.9),PeakFilter(900,3.5,.7),LowpassFilter(6500),Compressor(-24,3.5,18,150)])(bass(roh['bass'],BPM,total,'Finger',63,0.08),SR),
'piano':P([HighpassFilter(110),PeakFilter(280,-3,.8),PeakFilter(2800,4.5,.7),HighShelfFilter(4500,9),Compressor(-22,2.2,15,160)])(fluegel(roh['piano'],BPM,total,73),SR),
'gitl':P([HighpassFilter(120),PeakFilter(220,-3,.9),PeakFilter(3200,1.5,.8),HighShelfFilter(9000,2.5),Compressor(-22,2.5,8,120)])(pan(western('gitl',21),-.72),SR),
'gitr':P([HighpassFilter(130),PeakFilter(260,-3,.9),PeakFilter(2400,1.5,.8),HighShelfFilter(8000,2),Compressor(-22,2.5,8,120)])(pan(western('gitr',22),.72),SR),
'strings':P([HighpassFilter(150),PeakFilter(2500,-3,.7),LowpassFilter(9000),Chorus(.4,.12,7,0,.25)])(stem('strings',48,2),SR)}
def loud(x):
    e=np.sqrt(np.convolve((x**2).mean(0),np.ones(SR//10)/(SR//10),'same')[::1000]);return 20*np.log10(np.percentile(e,90)+1e-9)
target={'drums':-17.5,'bass':-19.5,'piano':-23,'strings':-24,'gitl':-22.5,'gitr':-22.5}
send={'gitl':.10,'gitr':.10,'drums':.10,'bass':0,'piano':.20,'strings':.40}
rng=np.random.default_rng(1);n=int(2.0*SR);tt=np.arange(n)/SR
ir=rng.standard_normal((2,n))*np.exp(-tt*3.4);ir=np.stack([sosfilt(butter(2,[250,6500],'band',fs=SR,output='sos'),c) for c in ir]);ir=np.concatenate([np.zeros((2,int(.02*SR))),ir],1);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
mix=0;wet=0
for k in S:
    S[k]=S[k]*10**((target[k]-loud(S[k]))/20); mix=mix+S[k]; wet=wet+S[k]*send[k]
wet=np.stack([fftconvolve(wet[c],ir[c])[:mix.shape[1]] for c in(0,1)])
mix=(mix+wet).astype(np.float32)
m=P([Compressor(-16,1.6,30,200),HighShelfFilter(10000,1),Gain(1)])(mix,SR)
m*=10**(-3/20)/np.abs(m).max()
fo=int(3*SR);m[:,-fo:]*=np.linspace(1,0,fo)
wavfile.write('mix.wav',SR,m.T.astype(np.float32))
np.savez('stems.npz',**{k:v[:,::1] for k,v in S.items()})
t=4*60/BPM
for n_,p,l in SECT: print(n_,'%d:%02d'%divmod(int(t),60),len(p)); t+=len(p)*240/BPM
print({k:round(float(loud(v)),1) for k,v in S.items()},'dur',total,'peak',abs(m).max())
