# Orientalischer Groove (Maqsum) in C phrygisch-dominant (C Des E F G As B), 96 bpm
# Percussion (Darbuka, Riq, Rahmentrommel), Oud und Qanun sind hier selbst berechnet (Klangsynthese), Bass und Streicher aus FluidR3
import mido, random, subprocess, numpy as np
from functools import lru_cache
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt, lfilter
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, HighShelfFilter, Limiter, Gain, Chorus, Delay
random.seed(77); BPM=96; T=480; SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
# Akkord: Bass-Grundton, Bass-Quinte, Streicher tief, Oud-Figur gerade/ungerade Takte (Achtel), Qanun-Töne
CH={'C':  (36,31,[48,55,60],[48,55,56,55,53,52,49,48],[48,None,49,52,49,48,46,48],[72,76,79]),
    'D♭': (37,32,[49,56,61],[49,56,58,56,53,52,53,49],[49,None,53,56,53,52,49,48],[73,77,80]),
    'Fm': (29,36,[53,56,60],[53,60,61,60,56,55,53,52],[53,None,56,60,56,55,53,55],[72,77,80]),
    'B♭m':(34,29,[53,58,61],[46,53,58,61,58,56,53,52],[46,None,53,58,56,55,53,52],[73,77,82])}
A=[['C'],['C'],['D♭'],['C']]
B=[['Fm'],['C'],['D♭'],['C'],['B♭m'],['C'],['D♭'],['C']]
SECT=[('intro',A*2,1),('T1',A*4,2),('B1',B,3),('T2',A*4,3),('B2',B,4),('ruhig',A*2,1),('solo',A*4+B,5),('outro',A,3),('end',[['C']],1)]
LEITER=(0,1,4,5,7,8,10)
def nachbar(x):                                        # Leitton innerhalb der Tonleiter
    for d in(1,2,-1,-2):
        if (x+d)%12 in LEITER: return x+d
bars=[(n,l,i,len(p),b[0]) for n,p,l in SECT for i,b in enumerate(p)]
ev={k:[] for k in('bass','strings','flaeche')}; sy={k:[] for k in('dum','tek','ka','riq','rahmen','oud','qanun')}
def note(k,bar,beat,dur,p,v,hum=5):
    t=max(0,int((bar*4+beat)*T+random.gauss(0,hum))); v=int(max(1,min(127,v+random.gauss(0,4))))
    ev[k]+=[(t,1,p,v),(t+max(20,int(dur*T)),0,p,0)]
def s_(k,bar,beat,v,p=0,dur=1,hum=.004): sy[k].append((max(0,(bar*4+beat)*60/BPM+random.gauss(0,hum)),max(.05,min(1.2,v/100*random.uniform(.92,1.08))),p,dur*60/BPM))
for b in range(4): s_('tek',0,b,70,hum=0)
o=1
for bi,(sec,lv,i,n,c) in enumerate(bars):
    b=bi+o; last=i==n-1; nxt=bars[bi+1] if bi+1<len(bars) else None; two=i%2==1
    r,f,st,ga,gb,q=CH[c]; nr=CH[nxt[4] if nxt else 'C'][0]
    if sec=='end':
        s_('dum',b,0,115);s_('rahmen',b,0,110);s_('riq',b,0,100);s_('tek',b,0,80)
        for j,p in enumerate((36,43,48,55,60)): s_('oud',b,j*.035,100,p,6)
        for j,p in enumerate((72,76,79,84)): s_('qanun',b,.1+j*.06,70,p,6)
        for p in (48,55,60,67): note('strings',b,0,5,p,74)
        note('bass',b,0,6,36,100); note('flaeche',b,0,6,48,70); continue
    # --- Percussion: Maqsum  D T - T D - T -
    spiel=not(sec=='intro' and i<4)
    if spiel:
        leise=.72 if lv==1 else .85 if lv==2 else 1
        baladi=lv>=4
        for bt,k,v in ([(0,'dum',104),(.5,'dum' if baladi else 'tek',88),(1.5,'tek',92),(2,'dum',100),(3,'tek',94)]): s_(k,b,bt,v*leise)
        fuell=[(1,'ka',40),(2.5,'ka',44),(3.5,'ka',48)]+([(.75,'ka',34),(1.75,'ka',36),(2.75,'tek',50),(3.25,'ka',36),(3.75,'ka',40)] if lv>=3 else [])
        for bt,k,v in fuell:
            if random.random()<(.95 if lv>=4 else .8): s_(k,b,bt,v*leise)
        if lv>=2:
            for h in range(8 if lv<4 else 16): 
                bt=h/2 if lv<4 else h/4
                s_('riq',b,bt,(62 if bt%2==1 else 40 if bt%1==0 else 28)*leise)
        if lv>=3 or sec=='ruhig': s_('rahmen',b,0,92*leise); s_('rahmen',b,2,70*leise)
        if last and nxt and nxt[1]>=2 or lv>=3 and i%8==7:                     # Wirbel zum nächsten Teil
            for h in range(8): s_('tek' if h%2==0 else 'ka',b,3+h/8,50+h*7,hum=.002)
    elif i>=2: s_('rahmen',b,0,70)
    # --- Bass
    if sec=='intro' and i<4: pass
    elif lv==1: note('bass',b,0,3.6,r,84)
    else:
        weg=nachbar(nr) if nr!=r else (nachbar(r) if two else f)
        for bt,d,p,v in [(0,.9,r,104),(1.5,.4,r,80),(2,.9,r if lv<4 else r+12,96),(3,.42,f,86),(3.5,.42,weg,80)]: note('bass',b,bt,d,p,v)
    # --- Oud: Figur in Achteln, im Solo nur Begleitschläge, damit Platz bleibt
    fig=gb if two else ga
    if sec=='solo' and i<16:
        for bt,p,v in [(0,fig[0],96),(.5,fig[0]+7 if c=='C' else fig[1],66),(1.5,fig[1] or fig[0]+7,78),(2,fig[0],88),(3,fig[1] or fig[0]+7,76)]: s_('oud',b,bt,v,p,.9)
    else:
        for h,p in enumerate(fig):
            if p is None: s_('oud',b,.5,52,fig[0],.4); s_('oud',b,.75,46,fig[0],.3); continue
            if lv==1 and h in(1,3) and sec=='intro' and i<4: continue
            s_('oud',b,h/2,(98 if h%4==0 else 78 if h%2==0 else 68)*(.8 if lv==1 else 1),p,.95 if h<7 else .5)
            if lv>=3 and h%4==0: s_('oud',b,h/2,58,p-12 if p-12>=36 else p,.9)
            if lv>=3 and h==5: s_('oud',b,h/2+.25,44,p,.3)
    # --- Qanun: glitzernde Zerlegungen, ab Refrain
    if lv in(3,4) or lv==5 and i%4==3 or sec=='ruhig':
        reihe=[q[0],q[1],q[2],q[1]+(0 if two else 12 if q[1]<77 else 0)]
        for h in range(8 if sec!='ruhig' else 4): 
            bt=h/2+(.25 if h%2 and lv>=4 else 0) if sec!='ruhig' else h
            s_('qanun',b,bt,62 if h%2==0 else 46,reihe[h%4],1.6)
    # --- Streicher: Bordun, Antwortphrase im Oktav-Unisono alle 4 Takte
    note('flaeche',b,-.05 if b>1 else 0,4.1,48,64); note('flaeche',b,-.05 if b>1 else 0,4.1,55 if c!='D♭' and c!='B♭m' else 53,58)
    if lv>=3 and sec!='outro' and not(i%4==3 and lv!=5):
        for p in st: note('strings',b,-.05,4.08,p,54+5*(lv-3))
    if i%4==3 and lv in(2,3,4):
        for bt,d,p in [(0,.95,67),(1,.48,68),(1.5,.48,67),(2,.48,65),(2.5,.48,64),(3,.48,61),(3.5,.5,60)]:
            for x in (p,p-12)+((p+12,) if lv==4 else ()): note('strings',b,bt,d,x,86+4*(lv-2))
def fix(k):
    out=[];ns={}
    for on,off in zip(ev[k][::2],ev[k][1::2]): ns.setdefault(on[2],[]).append([on[0],off[0],on[3]])
    for p,l in ns.items():
        l.sort()
        for a,b in zip(l,l[1:]+[None]):
            e=a[1] if b is None else min(a[1],b[0]-8)
            if e>a[0]: out+=[(a[0],1,p,a[2]),(e,0,p,0)]
    ev[k]=out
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
def pan(x,p):
    m=x.mean(0); w=(p+1)*np.pi/4; return np.stack([m*np.cos(w),m*np.sin(w)]).astype(np.float32)*1.41
def loud(x):
    e=np.sqrt(np.convolve((x**2).mean(0),np.ones(SR//10)/(SR//10),'same')[::1000]);return 20*np.log10(np.percentile(e,90)+1e-9)
def auf(x,z): return x*10**((z-loud(x))/20)
N=int(total*SR); rg=np.random.default_rng(9)
def huelle(n,k): return np.exp(-np.arange(n)/SR*k)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
@lru_cache(None)
def schlag(k,var):
    z=np.random.default_rng(100+var*7+len(k)); y=1+.02*(var-1.5); n=int(SR*{'dum':.6,'tek':.22,'ka':.18,'riq':.35,'rahmen':.9}[k]); t=np.arange(n)/SR; r=z.standard_normal(n)
    if k=='dum':
        ph=2*np.pi*np.cumsum(86*y+75*np.exp(-t*48))/SR; x=np.sin(ph)*huelle(n,8.5)+.28*np.sin(1.59*ph)*huelle(n,17)+.12*np.sin(2.9*ph)*huelle(n,32)+.35*bp(r,300,2200)*huelle(n,110)
    elif k in('tek','ka'):
        d=1 if k=='tek' else .86; x=sum(a*np.sin(2*np.pi*f*d*y*t+z.uniform(0,6))*huelle(n,e) for f,a,e in[(420,.35,45),(1130,.8,58),(1790,.7,66),(2760,.55,80),(4150,.35,100)])+.9*bp(r,1800,9000 if k=='tek' else 6000)*huelle(n,120)
    elif k=='riq':
        x=sum(z.uniform(.4,1)*np.sin(2*np.pi*f*y*t+z.uniform(0,6))*huelle(n,z.uniform(16,34)) for f in(4870,5630,6410,7290,8120,9050,10330,11800))*.22+.5*bp(r,5000,14000)*huelle(n,32)
    else:
        ph=2*np.pi*np.cumsum(68*y+22*np.exp(-t*30))/SR; x=np.sin(ph)*huelle(n,5.5)+.4*np.sin(2.1*ph)*huelle(n,9)+.35*bp(r,180,1100)*huelle(n,12)*np.abs(np.sin(ph))
    x[:20]*=np.linspace(0,1,20); return (x/abs(x).max()).astype(np.float32)
@lru_cache(None)
def saite(k,p,var,dn):                                                # gezupfte Doppel-/Dreifachsaite (Karplus-Strong)
    z=np.random.default_rng(p*10+var); f0=440*2**((p-69)/12); n=int(SR*min(3.2,dn/10+.5)); x=np.zeros(n)
    for cent in ((-3,3.5) if k=='oud' else (-4,0,4.5)):
        per=SR/(f0*2**(cent/1200)); M=int(per-1); fr=per-.5-M
        if fr>=1: M+=1; fr-=1
        a=z.standard_normal(int(per)+1); a=sosfilt(butter(1,(2600 if k=='oud' else 6500)*(1+.1*(var-1)),fs=SR,output='sos'),a)
        pp=max(1,int(per*(.19 if k=='oud' else .12))); a=a-np.roll(a,pp); e=np.zeros(n); e[:len(a)]=a
        g=.9925**(110/f0*1.0) if k=='oud' else .9975**(220/f0); g=min(g,.9995); hell=.5 if k=='oud' else .28
        lp=np.array([1-hell,hell]); kf=np.convolve(lp,[1-fr,fr])*g; 
        fr2=per-hell-M; kf=np.convolve(lp,[1-fr2,fr2])*g if 0<=fr2<=1 else kf
        aa=np.zeros(M+3); aa[0]=1; aa[M:M+3]-=kf; v=int(z.uniform(0,.004)*SR); y=lfilter([1],aa,e); x[v:]+=y[:n-v]
    d=int(dn/10*SR)
    if d<n: x[d:]*=np.exp(-np.arange(n-d)/SR*16)
    if k=='oud': x=x+1.1*bp(x,95,240)+.8*bp(x,330,620)
    x[:12]*=np.linspace(0,1,12); return (x/abs(x).max()).astype(np.float32)
def rechne(k,laut=1.4):
    out=np.zeros(N,np.float32); zz=random.Random(3)
    for t,v,p,d in sy[k]:
        w=saite(k,p,zz.randrange(3),max(2,round(d*10))) if k in('oud','qanun') else schlag(k,zz.randrange(4)); a=int(t*SR); m=min(len(w),N-a)
        if m>0: out[a:a+m]+=w[:m]*v**laut
    return np.stack([out,out])
perc=auf(rechne('dum'),-20)+auf(pan(rechne('tek')+.75*rechne('ka'),.12),-22.5)+auf(pan(rechne('riq'),-.5),-30)+auf(rechne('rahmen'),-26)
S={
'perc':P([HighpassFilter(38),PeakFilter(90,1.5,1),HighShelfFilter(9000,-1),Compressor(-18,2.5,8,110)])(perc.astype(np.float32),SR),
'bass':P([HighpassFilter(35),PeakFilter(85,2,1),PeakFilter(750,3,1),LowpassFilter(3500),Compressor(-24,4,8,140)])(stem('bass',35,0),SR),
'oud':P([HighpassFilter(85),PeakFilter(1200,2,.8),LowpassFilter(6500),Compressor(-20,2.5,8,120)])(pan(rechne('oud',1.2),-.3).astype(np.float32),SR),
'qanun':P([HighpassFilter(300),PeakFilter(3500,2,.8),LowpassFilter(11000),Delay(60/BPM*.75,.2,.16)])(pan(rechne('qanun',1.2),.5).astype(np.float32),SR),
'strings':auf(P([HighpassFilter(140),PeakFilter(2600,-3,.7),LowpassFilter(8500),Chorus(.4,.12,8,0,.3)])(stem('strings',48,2),SR),-20)+auf(P([HighpassFilter(90),LowpassFilter(2500),Chorus(.25,.2,8,0,.4)])(stem('flaeche',49,3),SR),-28)}
target={'perc':-17,'bass':-18.5,'oud':-21,'qanun':-28,'strings':-23}
send={'perc':.12,'bass':0,'oud':.18,'qanun':.34,'strings':.36}
rng=np.random.default_rng(1);n=int(2.8*SR);tt=np.arange(n)/SR
ir=rng.standard_normal((2,n))*np.exp(-tt*2.5);ir=np.stack([sosfilt(butter(2,[250,5500],'band',fs=SR,output='sos'),c) for c in ir]);ir=np.concatenate([np.zeros((2,int(.03*SR))),ir],1);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
# Dynamik je Teil (ruhiger Teil deutlich leiser, letzte Runde am stärksten)
DYN={'intro':.8,'T1':.86,'B1':.95,'T2':.95,'B2':1.03,'ruhig':.72,'solo':1.03,'outro':.95,'end':1}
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
