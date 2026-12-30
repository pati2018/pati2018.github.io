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
