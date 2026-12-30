# Echter E-Bass und echter Konzertflügel für die Backing-Tracks
# Bass:   "Meta Electric Bass" (Fender Jazz Bass über REDDI und Ampeg V4), Meta Open Sound, CC0 (gemeinfrei)
#         git clone --filter=blob:none --sparse https://github.com/facebookincubator/Meta-open-sound /home/claude/gitklang/meta
#         git sparse-checkout add systems/instruments/meta-electric-bass
# Flügel: "Salamander Grand Piano V3" (Yamaha C5), Alexander Holm, CC BY 3.0 -> NAMENSNENNUNG NÖTIG
#         git clone --filter=blob:none --no-checkout https://github.com/sfzinstruments/SalamanderGrandPiano /home/claude/gitklang/SalamanderGrandPiano
#         git sparse-checkout set --no-cone /LICENSE /README.md '/Samples/*v2.flac' (ebenso v4 v6 v8 v10 v12 v14) '/Samples/rel*.flac' && git checkout HEAD
# E-Piano: "jRhodes3d" (Rhodes Mark I von 1977), Jeff Learman, CC BY 4.0 für die Töne selbst, fertige Musik damit CC0 (keine Namensnennung nötig)
#         git clone https://github.com/sfzinstruments/jlearman.jRhodes3d /home/claude/gitklang/jlearman.jRhodes3d
import os, random, numpy as np
from functools import lru_cache
from pedalboard.io import AudioFile
from gitarre import lies, aus_ev, META, NOTE, SR
from scipy.signal import resample_poly, lfilter
FL=os.environ.get('FLUEGEL','/home/claude/gitklang/SalamanderGrandPiano/Samples')+'/'
BS=[('E',28),('A',33),('D',38),('G',43)]
def grundton(w,sr,p):                                                              # Verstimmung in Halbtönen, gemessen an 1. bis 4. Teilton
    X=abs(np.fft.rfft(w*np.hanning(len(w)),2**20)); q=np.fft.rfftfreq(2**20,1/sr); f0=440*2**((p-69)/12); r=[]
    for h in(1,2,3,4):
        m=(q>h*f0*.972)&(q<h*f0*1.028); r.append((X[m].max(),12*np.log2(q[m][X[m].argmax()]/(h*f0))))
    g=max(a for a,_ in r); r=[(a,c) for a,c in r if a>g*.1]; return float(np.average([c for _,c in r],weights=[a for a,_ in r]))
@lru_cache(None)
def blade(saite,stil,p):
    f=f'{META}meta-electric-bass/ogg/INSBassElectric_String{BS[saite][0]}_{stil}_{NOTE[p%12]}{p//12-1}_01.ogg'
    if not os.path.exists(f): return None
    with AudioFile(f) as a: sr=a.samplerate; x=a.read(min(a.frames,sr*8)).mean(0)
    k=max(0,np.argmax(abs(x)>.04*abs(x[:sr]).max())-24); x=x[k:]; e=np.sqrt((x[int(.03*sr):int(.5*sr)]**2).mean())
    c=grundton(x[int(.15*sr):int(2.15*sr)],sr,p); return resample_poly(x/e*.1,2,1),2*sr/SR*2**(-.9*c/12)
def bass(ev,bpm,sek,stil='Finger',seed=1,rutschen=.1):
    z=random.Random(seed); N=int(sek*SR); out=np.zeros(N+SR); n=sorted(w for a in aus_ev(ev,bpm) for w in a); zz={}; alt=-9
    for i,(t,p,v,d) in enumerate(n):
        while p<28: p+=12
        while p>55: p-=12
        nx=n[i+1][0] if i+1<len(n) else 1e9; ende=min(d,nx-t-.006); tot=v<74 and d<.2        # leise kurze Töne = gedämpfte Geisternoten
        frei=[j for j,(_,o) in enumerate(BS) if 0<=p-o<=12]; s=max([j for j in frei if p-BS[j][1]<=5] and [min((j for j in frei if p-BS[j][1]<=5))] or frei[-1:])
        c=zz[(s,p)]=zz.get((s,p),z.randrange(3))+1; q=None
        for ab in((0,1,-1)[c%3],0,1,-1):
            if BS[s][1]<=p+ab<=BS[s][1]+12: q=blade(s,stil,p+ab)
            if q: break
        y,sr=q; m=int((max(.03,ende)+.09)*SR); semi=np.full(m,-ab+z.gauss(0,.015)); k=np.arange(m)/SR
        if d>.5 and t-alt>.1 and z.random()<rutschen: semi-=2*np.clip(1-k/.085,0,1)**1.3             # von unten in den Ton rutschen
        pos=np.cumsum(sr*2**(semi/12)); pos=pos[pos<len(y)-4]; w=lies(y,pos)*(v/100)**1.15*z.uniform(.96,1.04)
        hell=np.clip((v-40)/45,.45,1); a=np.exp(-2*np.pi*900/SR); lp=lfilter([1-a],[1,-a],w); w=lp+(w-lp)*hell                # leiser gezupft = dunkler
        h=np.ones(len(w)); e=int(ende*SR)
        if tot: h=np.exp(-np.arange(len(w))/SR/.03); w=w*1.1
        if e<len(w): h[e:]*=np.exp(-np.arange(len(w)-e)/SR/.014)
        a0=max(0,int(t*SR)); l=min(len(w),len(out)-a0); out[a0:a0+l]+=(w*h)[:l]; alt=t+ende
    b=out[:N]; q=np.percentile(abs(b),99.5); o=b-lfilter([1-np.exp(-2*np.pi*220/SR)],[1,-np.exp(-2*np.pi*220/SR)],b)      # etwas Röhre in den Mitten, damit man den Bass auch auf kleinen Lautsprechern hört
    o=np.tanh(o/q*4)*q*.3; b=b+o-lfilter([1-np.exp(-2*np.pi*350/SR)],[1,-np.exp(-2*np.pi*350/SR)],o)
    return np.stack([b]*2).astype(np.float32)
FN=[21+3*i for i in range(30)]; LAGEN=(2,4,6,8,10,12,14)
def fname(p): return f"{NOTE[p%12].replace('s','#')}{p//12-1}"
@lru_cache(None)
def flade(p,l):
    with AudioFile(f'{FL}{fname(p)}v{l}.flac') as a: sr=a.samplerate; x=a.read(min(a.frames,sr*9))
    m=abs(x).max(0); k=max(0,np.argmax(m>.03*m.max())-60); x=x[:,k:]; c=grundton(x.mean(0)[int(.1*sr):int(2.1*sr)],sr,p) if 28<=p<=90 else 0
    return x,sr/SR*2**(-.5*np.clip(c,-.2,.2)/12),float(np.sqrt((x[:,:int(.4*sr)]**2).mean()))
@lru_cache(None)
def pegel(l): return float(np.median([20*np.log10(flade(p,l)[2]) for p in(45,51,57,63,69,75)]))
@lru_cache(None)
def loslassen(p):
    with AudioFile(f'{FL}rel{p-20}.flac') as a: return a.read(a.frames)[:, :SR//2]
def fluegel(ev,bpm,sek,seed=1,pedal=None):                                          # pedal: Liste der Zeiten, an denen das Pedal gewechselt wird (Akkordwechsel)
    z=random.Random(seed); N=int(sek*SR); out=np.zeros((2,N+SR*4)); g=aus_ev(ev,bpm); letzte={}; al=[]
    for a in g:
        hoch=max(w[1] for w in a)
        for t,p,v,d in a:
            if len(a)>=3: v=v*(1.07 if p==hoch else .92)                                # Oberstimme singt, Mittelstimmen zurück
            e=t+d
            if pedal is not None: e=max(e,next((x for x in pedal if x>t+.12),e)+.05)
            al.append([t+z.uniform(0,.007),p,max(12,min(124,v+z.gauss(0,2))),e])
    al.sort()
    for i,q in enumerate(al):
        nx=next((r[0] for r in al[i+1:i+60] if r[1]==q[1]),1e9); t,p,v,e=q; e=min(e,nx-.004)
        if e-t<.03: continue                                                             # doppelt angeschlagene Taste
        s=min(FN,key=lambda x:abs(x-p)); lf=np.interp(v,(12,30,45,60,75,90,110),(2,5,8,10,12,13.3,14)); l=min(LAGEN,key=lambda x:abs(x-lf))
        x,sr,_=flade(s,l); soll=np.interp(lf,LAGEN,[pegel(k) for k in LAGEN]); gg=.1*10**((soll-pegel(l)-pegel(10))/20)*(v/70)**2
        tau=np.interp(p,(28,48,72,96),(.16,.11,.07,.3)); m=int((e-t+tau*5)*SR); pos=np.arange(m)*sr*2**((p-s)/12)+1; pos=pos[pos<x.shape[1]-4]
        h=np.ones(len(pos)); k=int((e-t)*SR)
        if k<len(h): h[k:]=np.exp(-np.arange(len(h)-k)/SR/tau)
        a0=max(0,int(t*SR)); n=min(len(pos),out.shape[1]-a0)
        for c in(0,1): out[c,a0:a0+n]+=(lies(x[c],pos)*h*gg)[:n]
        if nx>e+.05 and 21<=p<=108:
            r=loslassen(p); a1=int(e*SR); n=min(r.shape[1],out.shape[1]-a1)
            if n>0: out[:,a1:a1+n]+=r[:,:n]*gg*10**((-37-2*(e-t))/20)                   # Klopfen der Mechanik: Herstellervorgabe -37 dB (hammer.txt), lauter klingt es wie „rum, rum“
    return out[:,:N].astype(np.float32)
RH=os.environ.get('RHODES','/home/claude/gitklang/jlearman.jRhodes3d/jRhodes3d-mono')+'/'
RN={29:'F1',35:'B1',40:'E2',45:'A2',50:'D3',55:'G3',59:'B3',62:'D4',65:'F4',71:'B4',76:'E5',81:'A5',86:'D6'}
@lru_cache(None)
def rtaste(p,l):
    while not os.path.exists(f:=f'{RH}A_{p:03d}__{RN[p]}_{l}.flac'): l+=1
    with AudioFile(f) as a: sr=a.samplerate; x=a.read(a.frames).mean(0)
    k=max(0,np.argmax(abs(x)>.02*abs(x).max())-90); x=x[k:].copy(); x[:60]*=np.linspace(0,1,60)
    return x,sr/SR*2**(-np.clip(grundton(x[int(.1*sr):int(2.1*sr)],sr,p),-.2,.2)/12)
def rhodes(ev,bpm,sek,seed=1,hart=0):                                               # Lagen und Lautstärken wie in der SFZ-Datei; keine Verzerrung auf der Summe (Akkorde kratzen sonst)
    z=random.Random(seed); N=int(sek*SR); out=np.zeros(N+SR*2); al=sorted([t+z.uniform(0,.006),p,max(20,min(120,v+z.gauss(0,1.5))),t+d] for a in aus_ev(ev,bpm) for t,p,v,d in a)
    for i,(t,p,v,e) in enumerate(al):
        nx=next((r[0] for r in al[i+1:i+60] if r[1]==p),1e9); e=min(e,nx-.004)
        if e-t<.03: continue
        w=v+hart; l=5 if w<48 else 4 if w<73 else 3 if w<96 else 2 if w<112 else 1; s=min(RN,key=lambda x:abs(x-p)); x,sr=rtaste(s,l)
        tau=np.interp(p,(36,60,84),(.09,.06,.04)); m=int((e-t+tau*7)*SR); pos=np.arange(m)*sr*2**((p-s)/12)+1; pos=pos[pos<len(x)-4]; h=np.ones(len(pos)); k=int((e-t)*SR)
        if k<len(h): h[k:]=np.exp(-np.arange(len(h)-k)/SR/tau)
        a0=max(0,int(t*SR)); n=min(len(pos),len(out)-a0); out[a0:a0+n]+=(lies(x,pos)*h*(v/127)**2)[:n]
    return np.stack([out[:N]]*2).astype(np.float32)
