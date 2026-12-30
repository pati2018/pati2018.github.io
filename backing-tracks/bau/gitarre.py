# Rhythmusgitarre aus echten Aufnahmen: "Emilyguitar" von Karoryfer (CC0, gemeinfrei), direkt aufgenommene E-Gitarre
# Aufnahmen holen: git clone --depth 1 https://github.com/sfzinstruments/karoryfer.emilyguitar /home/claude/gitklang/emily
import os, random, numpy as np
from functools import lru_cache
from scipy.signal import resample_poly, fftconvolve
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, Gain
from pedalboard.io import AudioFile
ORT=os.environ.get('GITKLANG','/home/claude/gitklang/emily')+'/'; SR=44100
TON={'db2':37,'e2':40,'gb2':42,'a2':45,'c3':48,'eb3':51,'gb3':54,'a3':57,'c4':60,'eb4':63,'gb4':66,'a4':69,'c5':72,'eb5':75,'gb5':78,'a5':81}
STUFE=[('p',.085,0),('mp',.19,48),('mf',.45,82),('f',.86,112)]      # Anschlagstärke, mittlerer Pegel der Aufnahme, ab Velocity
@lru_cache(None)
def lade(f):
    with AudioFile(ORT+f) as a: x=a.read(a.frames).mean(0)
    k=max(0,np.argmax(abs(x)>.06*abs(x).max())-12); return x[k:]
def lies(x,pos):                                                     # Bandbegrenztes Lesen an beliebiger Stelle (kubisch auf 2-fach)
    i=pos.astype(int); f=pos-i; i=np.clip(i,1,len(x)-3); a,b,c,d=x[i-1],x[i],x[i+1],x[i+2]
    return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
@lru_cache(None)
def zwei(f): return resample_poly(lade(f),2,1)
class Gitarre:
    def __init__(s,sek,seed=1): s.x=np.zeros(int(sek*SR)+SR,np.float64); s.z=random.Random(seed); s.rr={}
    def _reihum(s,k,n): s.rr[k]=(s.rr.get(k,s.z.randrange(n))+1)%n; return s.rr[k]+1
    def _dazu(s,t,y):
        a=max(0,int(t*SR)); m=min(len(y),len(s.x)-a); s.x[a:a+m]+=y[:m]
    def ton(s,t,p,v,dauer,slide=0,slt=.07,daempf=.035,schwebe=0):
        n0=min(TON,key=lambda k:(abs(TON[k]-p),TON[k]<p)); st=max(i for i,q in enumerate(STUFE) if v>=q[2]); nm,_,ab=STUFE[st]
        nx=STUFE[st+1][2] if st<3 else 127; g=.62+.6*(v-ab)/max(1,nx-ab)                # innerhalb der Stufe fließend lauter
        f=f'notes/{n0}_{nm}_rr{s._reihum((n0,nm),3)}.wav'; q=zwei(f); n=int((dauer+daempf*3+.02)*SR)
        semi=np.full(n,p-TON[n0]+s.z.gauss(0,.018)); k=np.arange(n)/SR
        if slide: semi+=slide*np.clip(1-(k-.012)/slt,0,1)**1.4                               # von unten/oben in den Ton rutschen
        if schwebe: semi+=schwebe*np.sin(2*np.pi*5.2*k)*np.clip((k-.25)/.4,0,1)              # Fingervibrato
        pos=np.cumsum(2*2**(semi/12)); pos=pos[pos<len(q)-4]; y=lies(q,pos)*g
        e=np.ones(len(y)); a=int(dauer*SR); 
        if a<len(y): e[a:]=np.exp(-np.arange(len(y)-a)/SR/daempf)
        s._dazu(t,y*e)
        if dauer<1.2: 
            r=f'release/{n0}_release_rr{s._reihum((n0,"r"),4)}.wav'
            if os.path.exists(ORT+r): s._dazu(t+dauer,lade(r)*.5*min(1,v/90))
    def tot(s,t,v,ab=True,tief=False):                                                      # abgedämpfter Schlag über mehrere Saiten
        for j,nr in enumerate((2,3,4,5) if tief else (3,4,5)) if ab else enumerate((5,4,3)):
            y=lade(f'noises/muted{nr}_rr{s._reihum(nr,5)}.wav'); h=np.exp(-np.arange(len(y))/SR/.032)*np.clip(np.arange(len(y))/90,0,1)**.7; s._dazu(t+j*s.z.uniform(.004,.007),y*h*(v/127)**1.6*s.z.uniform(.7,1.05)*1.25)
    def schlag(s,t,griff,v,dauer,ab=True,slide=0,kurz=False,anz=None):
        g=list(griff) if ab else list(griff)[::-1]
        if anz: g=g[-anz:] if ab else g[:anz]
        d=0
        for j,p in enumerate(g):
            vv=v*s.z.uniform(.9,1.06)*(1-.03*j if ab else 1-.07*j)*(.82 if j==0 and len(g)>3 else 1)
            s.ton(t+d,p,max(8,min(124,vv)),max(.05,dauer-d),slide,s.z.uniform(.055,.075),.016 if kurz else .05); d+=s.z.uniform(.006,.011) if ab else s.z.uniform(.004,.008)
def box(seed,n=2048):                                                 # 12-Zoll-Lautsprecher als minimalphasiger Filter
    F=np.array([20,60,80,100,130,200,400,800,1500,2400,3100,3900,4800,6000,8000,12000,22050]); D=np.array([-40,-14,-6,-.5,2.5,.5,-2,-1.5,.5,3.5,5,3,-3,-13,-26,-42,-70.])
    N=8192; f=np.fft.rfftfreq(N,1/SR); d=np.interp(np.log(np.maximum(f,20)),np.log(F),D); z=np.random.default_rng(seed); lf=np.log2(np.maximum(f,20))
    d=d+sum(z.uniform(.3,.9)*np.sin(2*np.pi*lf*z.uniform(.8,4.5)+z.uniform(0,6)) for _ in range(6))
    c=np.fft.irfft(np.log(10**(d/20))); w=np.zeros(N); w[0]=1; w[1:N//2]=2; w[N//2]=1; h=np.fft.irfft(np.exp(np.fft.rfft(c*w)))[:n]; h[-400:]*=np.linspace(1,0,400); return h
def verstaerker(x,treiber=1.5):                                      # Kompressor, Klangregler wie bei einem cleanen Röhrenamp, sanfte Sättigung, Box mit zwei Mikrofonen
    P=Pedalboard; m=x.astype(np.float32)[None]; m=m/np.percentile(abs(m),99.9)*.5
    m=P([HighpassFilter(75),Compressor(-22,2.6,6,110),Gain(3),PeakFilter(110,2,.8),PeakFilter(480,-4.5,.7),PeakFilter(2300,2,.8)])(m,SR)[0]
    u=resample_poly(m,4,1)*treiber; u=np.where(u>0,np.tanh(u),np.tanh(.85*u)/.85); m=resample_poly(u,1,4)[:x.shape[0]]; m=m-m.mean()
    a=fftconvolve(m,box(3))[:len(x)]; b=fftconvolve(m,box(8))[:len(x)]; b=np.concatenate([np.zeros(14),b[:-14]])
    z=np.random.default_rng(4); n=int(.16*SR); r=z.standard_normal((2,n))*np.exp(-np.arange(n)/SR*26); r=r/np.sqrt((r**2).sum(1,keepdims=True))   # kleiner Aufnahmeraum
    sp=np.percentile(abs(a),99.93); a=np.tanh(a/sp*.8)*sp/.8; b=np.tanh(b/sp*.8)*sp/.8        # Spitzen weich abrunden (wie Band)
    k=.5*(a+b); return np.stack([.80*a+.42*b+.14*fftconvolve(k,r[0])[:len(x)], .34*a+.62*b+.14*fftconvolve(k,r[1])[:len(x)]]).astype(np.float32)

# ===== Akustische Gitarren: "Meta Steel Guitar" und "Meta Nylon Guitar" (CC0, gemeinfrei), jede Saite einzeln aufgenommen =====
# Aufnahmen holen: git clone --filter=blob:none --sparse https://github.com/facebookincubator/Meta-open-sound /home/claude/gitklang/meta
#                  && git sparse-checkout set systems/instruments/meta-steel-guitar systems/instruments/meta-nylon-guitar
META=os.environ.get('METAKLANG','/home/claude/gitklang/meta/systems/instruments')+'/'
SAITEN=[('LowE',40),('A',45),('D',50),('G',55),('B',59),('HighE',64)]; NOTE='C Cs D Ds E F Fs G Gs A As B'.split()
@lru_cache(None)
def akdatei(art,saite,lage,p):
    d={'stahl':('meta-steel-guitar','INSGuitarSteel',('Vel01','Vel02','Vel03')),'nylon':('meta-nylon-guitar','INSGuitarNylon',('Vel01Finger','Vel02Pick','Vel03Pick'))}[art]
    f=f'{META}{d[0]}/ogg/{d[1]}_String{SAITEN[saite][0]}_{d[2][lage]}_{NOTE[p%12]}{p//12-1}_01.ogg'
    return f if os.path.exists(f) else None
@lru_cache(None)
def aklade(f,p):
    with AudioFile(f) as a: x=a.read(a.frames).mean(0); sr=a.samplerate
    pk=abs(x[:sr//2]).max(); k=max(0,np.argmax(abs(x)>.05*pk)-20); x=x[k:]; e=np.sqrt((x[int(.03*sr):int(.35*sr)]**2).mean())
    w=x[int(.1*sr):int(1.1*sr)]; X=abs(np.fft.rfft(w*np.hanning(len(w)),2**19)); q=np.fft.rfftfreq(2**19,1/sr); f0=440*2**((p-69)/12); m=(q>f0*.965)&(q<f0*1.035); c=12*np.log2(q[m][X[m].argmax()]/f0)
    return resample_poly(x/e*.1,2,1),2*sr/SR*2**(-.85*c/12)                      # gleiche Lautheit (Lautstärke kommt vom Anschlag) und nachgestimmt
def verteile(toene):                                                              # Töne eines Akkords von tief nach hoch auf Saiten legen (niedrigster Bund)
    r=[];l=-1
    for q,p in enumerate(sorted(toene)):
        frei=[i for i in range(l+1,6) if 0<=p-SAITEN[i][1]<=15 and 5-i>=len(toene)-q-1] or [i for i in range(6) if 0<=p-SAITEN[i][1]<=19]
        if not frei: continue
        l=min(frei,key=lambda i:p-SAITEN[i][1]); r.append((p,l))
    return r
class Akustik:
    def __init__(s,sek,art,seed=1): s.x=np.zeros(int(sek*SR)+SR); s.art=art; s.z=random.Random(seed); s.ev=[]; s.n={}
    def akkord(s,liste):                                                          # liste: (zeit, ton, stärke, dauer), zusammen angeschlagen
        sa=dict(verteile({q[1] for q in liste}))
        for t,p,v,d in liste:
            if p in sa: s.ev.append((t,sa[p],p,v,d))
    def tot(s,t,v,ab=True):                                                       # Zwischenschlag auf abgedeckte Saiten
        for j,i in enumerate((2,3,4,5) if ab else (5,4,3)): s.ev.append((t+j*s.z.uniform(.004,.008),i,SAITEN[i][1]+s.z.choice((5,7,12)),v*s.z.uniform(.8,1.1),-1))
    def fertig(s):
        for i in range(6):
            e=sorted(q for q in s.ev if q[1]==i)
            for a,b in zip(e,e[1:]+[None]):
                t,_,p,v,d=a; stumm=d<0; d=.02 if stumm else d; ende=min(d,(b[0]-t-.004) if b else 99)
                if ende<.012: continue
                c=s.n[(i,p)]=s.n.get((i,p),s.z.randrange(3))+1; vv=v+s.z.gauss(0,5); lage=0 if vv<60 else 1 if vv<90 else 2
                for ab in ((0,1,-1)[c%3],0,1,-1,2,-2):                            # abwechselnd Nachbarbund, damit Wiederholungen nicht gleich klingen
                    f=akdatei(s.art,i,lage,p+ab)
                    if f: break
                if not f: continue
                y,sr=aklade(f,p+ab); off=.028 if not b or ende<b[0]-t-.01 else .012; n=int((ende+off*4)*SR); pos=np.arange(n)*sr*2**((-ab+s.z.gauss(0,.02))/12); pos=pos[pos<len(y)-4]; w=lies(y,pos)*(v/100)**1.5*s.z.uniform(.94,1.05)
                h=np.ones(len(w)); k=int(ende*SR)
                if stumm: h=np.exp(-np.arange(len(w))/SR/.012); w=w*1.3
                elif k<len(w): h[k:]=np.exp(-np.arange(len(w)-k)/SR/off)
                a0=max(0,int(t*SR)); m=min(len(w),len(s.x)-a0); s.x[a0:a0+m]+=(w*h)[:m]
        return s.x
def aus_ev(ev,bpm,T=480):                                                         # MIDI-Ereignisse (an, aus) in Akkordgruppen (zeit, ton, stärke, dauer) umwandeln
    k=60/bpm/T; n=sorted((a[0]*k,a[2],a[3],(b[0]-a[0])*k) for a,b in zip(ev[::2],ev[1::2])); g=[]
    for q in n:
        if g and q[0]-g[-1][0][0]<.085 and q[1] not in [w[1] for w in g[-1]]: g[-1].append(q)
        else: g.append([q])
    return g
def mikro(x,seed=1,hell=0):                                                       # Aufnahme mit zwei Mikrofonen in einem kleinen Raum
    P=Pedalboard; z=np.random.default_rng(seed); m=x.astype(np.float32)[None]; m=m/np.percentile(abs(m),99.9)*.5
    a=P([HighpassFilter(80),PeakFilter(190,-3,.9),PeakFilter(3800,1.5+hell,.7),PeakFilter(9000,2+hell,.7)])(m,SR)[0]; b=P([HighpassFilter(95),PeakFilter(260,-2.5,.8),PeakFilter(1500,1.5,.8),PeakFilter(7000,1+hell,.7)])(m,SR)[0]; b=np.concatenate([np.zeros(19,np.float32),b[:-19]])
    n=int(.22*SR); r=z.standard_normal((2,n))*np.exp(-np.arange(n)/SR*21); r/=np.sqrt((r**2).sum(1,keepdims=True))
    return np.stack([.8*a+.35*b+.13*fftconvolve(a,r[0])[:len(a)],.35*a+.8*b+.13*fftconvolve(a,r[1])[:len(a)]]).astype(np.float32)
def rockamp(x,seed=3):                                                            # Rocksound: zweistufige Verzerrung, straffer Bass, echte Boxenkurve
    P=Pedalboard; m=x.astype(np.float32)[None]; m=m/np.percentile(abs(m),99.9)*.5; laut=np.sqrt(np.convolve(m[0]**2,np.ones(3000)/3000,'same')); m=P([HighpassFilter(190),Compressor(-26,2,5,100),PeakFilter(900,6,.7)])(m,SR)[0]
    u=resample_poly(m,4,1); u=np.tanh(u*7+.12)-np.tanh(.12); u=P([HighpassFilter(140),LowpassFilter(9000)])(u.astype(np.float32)[None],SR*4)[0]; u=np.tanh(u*2.6-.1)+np.tanh(.1); m=resample_poly(u,1,4)[:len(x)]
    m=P([HighpassFilter(90),PeakFilter(210,-4,.9),PeakFilter(1300,4.5,.7),PeakFilter(3000,4.5,.8)])(m.astype(np.float32)[None],SR)[0]; m=.7*fftconvolve(m,box(seed))[:len(x)]+.45*fftconvolve(m,box(seed+7))[:len(x)]
    tor=np.clip(laut/(np.percentile(laut[laut>1e-4],25)*.12),0,1); return (m*tor).astype(np.float32)
