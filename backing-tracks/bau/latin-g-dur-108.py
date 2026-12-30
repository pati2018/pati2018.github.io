# Cha-Cha-Cha in G-Dur, 108 bpm: Percussion, Bass (Tumbao), Klavier (Montuno), Bläser, Nylongitarre. Son-Clave 2-3.
import mido, random, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, HighShelfFilter, Limiter, Gain, Chorus
random.seed(33); BPM=108; T=480; SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
# Oktavton + zwei Innentöne (Montuno), Gitarrengriff, Bläser, Bass Grundton/Quinte
CH={'G': (55,(59,62),[55,59,62,67],[59,62,67],31,38),
    'C': (55,(60,64),[55,60,64,67],[60,64,67],36,31),
    'D': (54,(57,62),[57,62,66],[57,62,66],38,33),
    'Em':(55,(59,64),[55,59,64,67],[59,64,67],28,35),
    'Am':(52,(57,60),[57,60,64],[57,60,64],33,28)}
A=[['G'],['C'],['D'],['C']]
B=[['Em'],['C'],['G'],['D'],['Em'],['C'],['Am'],['D']]
SECT=[('intro',A*2,1),('A',A*4,2),('B',B*2,3),('A2',A*4,3),('M',A*4,4),('break',A*2,1),('M2',A*4,4),('outro',A+A[:3]+[['D']],3),('end',[['G']],1)]
bars=[(n,l,i,len(p),b[0]) for n,p,l in SECT for i,b in enumerate(p)]
NAMEN=('conga','glocke','rassel','clave','bass','piano','git','brass'); ev={k:[] for k in NAMEN}
def note(k,bar,beat,dur,p,v,hum=4):
    t=max(0,int((bar*4+beat)*T+random.gauss(0,hum))); v=int(max(1,min(127,v+random.gauss(0,4))))
    ev[k]+=[(t,1,p,v),(t+max(20,int(dur*T)),0,p,0)]
for b in range(4): note('clave',0,b,.2,75,95,0)
o=1
for bi,(sec,lv,i,n,c) in enumerate(bars):
    b=bi+o; two=bi%2==0; last=i==n-1; nxt=bars[bi+1] if bi+1<len(bars) else None; nc=nxt[4] if nxt else 'G'
    O,I,G,H,r,f=CH[c]; NO,NI,NG,NH,nr,nf=CH[nc]
    if sec=='end':                                                  # "Cha-Cha-Cha" und Schlussakkord
        for q,(bt,d) in enumerate([(0,.3),(.5,.3),(1,4.5)]):
            for p in (43,O,*I,67): note('piano',b,bt,d,p,78,3)
            for p in H: note('brass',b,bt,d if q<2 else 2.2,p,96,3)
            for j,p in enumerate([43]+G): note('git',b,bt+j*.02,d,p,88,2)
            note('bass',b,bt,d if q<2 else 4,r,104,2)
            note('conga',b,bt,.3,63,112,2); note('conga',b,bt,.3,64,100,2); note('glocke',b,bt,.3,65,104,2)
        note('glocke',b,1,3,49,84); continue
    voll=lv>=2 or i>=4; still=sec=='intro' and i<4
    # --- Congas (Marcha), Fingerspitzen leise
    if not(sec=='break' and i<2):
        for bt,p,v in [(0,62,46),(.5,62,34),(1,62,100),(1.5,62,38),(2,62,46),(2.5,62,36),(3,63,98),(3.5,63,104)]: note('conga',b,bt,.3,p,v+2*lv)
        if not two and lv>=2: note('conga',b,1.5,.4,64,92); note('conga',b,2,.4,64,84)
        if lv>=3 and i%4==3:
            for bt,p,v in [(1.75,62,60),(2.25,63,78),(2.75,63,84)]: note('conga',b,bt,.2,p,v)
    # --- Güiro und Maracas
    if not still or i>=2:
        if sec!='break': 
            for bt,p,v,d in [(0,74,74,.9),(1,73,72,.3),(1.5,73,64,.3),(2,74,70,.9),(3,73,72,.3),(3.5,73,64,.3)]: note('rassel',b,bt,d,p,v)
        if lv>=3 or sec=='break':
            for h in range(8): note('rassel',b,h/2,.2,70,58 if h%2==0 else 42)
    # --- Claves 2-3
    for bt in ([1,2] if two else [0,1.5,3]): note('clave',b,bt,.2,75,88,2)
    # --- Kuhglocke und Timbales
    if lv>=2:
        for bt in range(4): note('glocke',b,bt,.2,56,(88 if bt%2==0 else 66)+(6 if lv==4 else 0))
        if lv==4:
            for bt in(.5,1.5,2.5,3.5): note('glocke',b,bt,.2,56,40)
    if i==0 and lv>=2: note('glocke',b,0,2,49,82)
    if last and sec not in('outro',) and nxt and nxt[1]>=2:
        for q,(p,v) in enumerate([(65,70),(65,84),(65,92),(66,100),(65,96),(65,108)]): note('glocke',b,2.5+q*.25,.2,p,v)
    # --- Bass
    if voll and not(sec=='break' and i<4):
        if lv<=2: seq=[(0,1.35,r,98),(1.5,.9,f,90),(3,.45,r,86),(3.5,.45,f if f!=nr else r,80)]
        else: seq=([(0,1.3,r,100)] if i==0 else [])+[(1.5,1.4,f if f>r or r<=31 and False else (r+12 if r+12<=48 else f),98),(3,2.4 if not last else .95,nr,104)]
        for bt,d,p,v in seq: note('bass',b,bt,d,p,v)
    elif sec=='break' and i<4: note('bass',b,0,3.6,r,82)
    # --- Klavier: Strophe sparsam, sonst Montuno in Oktaven
    def okt(bt,a,v,d=.42): note('piano',b,bt,d,a,v,3); note('piano',b,bt,d,a+12,v+3,3); note('piano',b,bt,d,a-12,v-16,3)
    def inn(bt,x,v,d=.42):
        for p in x: note('piano',b,bt,d,p,v,3)
    if lv==2:
        for bt,d in ([(1,.4),(1.5,1.2)] if two else [(.5,.4),(1.5,.4),(2.5,.9)]):
            for p in (O,*I): note('piano',b,bt,d,p,66,3)
    elif lv>=3:
        v=74+4*(lv-3)
        if two: 
            if i==0: okt(0,O,v+6)
            inn(1,I,v-4); okt(1.5,O,v+4); inn(2.5,I,v-4); okt(3.5,NO if not last else O,v+6)
        else: inn(.5,I,v-4); okt(1.5,O,v+4); inn(2.5,I,v-4); okt(3.5,NO if not last else O,v+6)
    elif sec=='break' and i>=4 and not two:
        for p in (O,*I): note('piano',b,1.5,1.8,p,58,4)
    # --- Nylongitarre
    if not still:
        def schlag(bt,v,d,ab=True):
            for j,p in enumerate(G if ab else G[::-1]): note('git',b,bt+j*(.018 if ab else .014),d,p,v-j*2,2)
        gb=r+12 if r+12>=40 else r+24
        note('git',b,0,.9,gb,78); schlag(1,78,.3); schlag(1.5,62,.3,False); note('git',b,2,.9,(f+12 if f+12>=40 else f+24),72); schlag(3,80,.3); schlag(3.5,64,.35,False)
    # --- Bläser: kurze Einwürfe am Ende von 4 Takten, im Montuno-Teil dazu weiche Liegetöne
    if lv>=3 and i%4==3 and sec!='outro':
        for bt,d,v in ([(0,.3,92),(1.5,.3,96),(2,.3,84),(3,.55,102)]):
            for p in H: note('brass',b,bt,d,p+(12 if p<60 else 0),v,3)
    elif lv==4 and (i//4)%2==1:
        for p in H: note('brass',b,0,3.7,p,64,6)
    if sec=='outro' and last:
        for bt,d in((0,.3),(1.5,.3),(3,.5)):
            for p in H: note('brass',b,bt,d,p+(12 if p<60 else 0),96,3)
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
roh={k:ev.pop(k) for k in ('git', 'bass', 'piano')}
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
def konzert(k,seed):
    g=Akustik(total,'nylon',seed)
    for a in aus_ev(roh[k],BPM): g.akkord(a)
    return mikro(g.fertig()[:int(total*SR)],seed,1.5)
def loud(x):
    e=np.sqrt(np.convolve((x**2).mean(0),np.ones(SR//10)/(SR//10),'same')[::1000]);return 20*np.log10(np.percentile(e,90)+1e-9)
def auf(x,z): return x*10**((z-loud(x))/20)
perc=auf(P([HighpassFilter(90),PeakFilter(200,2,1),Compressor(-20,2.5,8,100)])(pan(stem('conga',0,9),-.25),SR),-19)\
    +auf(P([HighpassFilter(300),PeakFilter(3500,-3,1)])(pan(stem('glocke',0,9),.35),SR),-27)\
    +auf(P([HighpassFilter(700),HighShelfFilter(9000,-2)])(pan(stem('rassel',0,9),.6),SR),-29)\
    +auf(P([HighpassFilter(500)])(pan(stem('clave',0,9),-.6),SR),-30)
S={'perc':perc,
'bass':P([HighpassFilter(32),PeakFilter(75,1.5,1),PeakFilter(240,-2.5,.9),PeakFilter(900,3.5,.7),LowpassFilter(6500),Compressor(-24,3.5,18,150)])(bass(roh['bass'],BPM,total,'Vintage',64,0.12),SR),
'piano':P([HighpassFilter(110),PeakFilter(300,-3,.8),PeakFilter(2800,5.5,.7),HighShelfFilter(4500,9),Compressor(-22,2.8,8,120)])(fluegel(roh['piano'],BPM,total,74),SR),
'brass':P([HighpassFilter(180),PeakFilter(2800,-2,.8),LowpassFilter(9500),Compressor(-22,2.5,10,120)])(pan(stem('brass',61,2),.2),SR),
'git':P([HighpassFilter(110),PeakFilter(220,-2,.9),HighShelfFilter(6000,3),Compressor(-22,2.5,8,120)])(.45*pan(konzert('git',31),-.5)+.55*konzert('git',31)[::-1],SR)}
target={'perc':-17.5,'bass':-18.5,'piano':-20.5,'brass':-29,'git':-22}
send={'perc':.13,'bass':0,'piano':.14,'brass':.28,'git':.14}
rng=np.random.default_rng(1);n=int(1.5*SR);tt=np.arange(n)/SR
ir=rng.standard_normal((2,n))*np.exp(-tt*4.6);ir=np.stack([sosfilt(butter(2,[250,7000],'band',fs=SR,output='sos'),c) for c in ir]);ir=np.concatenate([np.zeros((2,int(.015*SR))),ir],1);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
mix=0;wet=0
for k in S: S[k]=auf(S[k],target[k]); mix=mix+S[k]; wet=wet+S[k]*send[k]
wet=np.stack([fftconvolve(wet[c],ir[c])[:mix.shape[1]] for c in(0,1)])
mix=(mix+wet).astype(np.float32)
m=P([Compressor(-16,1.6,30,200),HighShelfFilter(10000,1)])(mix,SR); m*=10**(-3/20)/np.abs(m).max()
fo=int(1.5*SR);m[:,-fo:]*=np.linspace(1,0,fo)
wavfile.write('mix.wav',SR,m.T.astype(np.float32))
np.savez('stems.npz',**S)
t=4*60/BPM
for n_,p,l in SECT: print(n_,'%d:%02d'%divmod(int(t),60),len(p)); t+=len(p)*240/BPM
print('Dauer',total)
