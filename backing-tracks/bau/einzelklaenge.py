# Einzeltöne der Backing-Track-Instrumente für Musikkompass Plus (Klang wie in den Tracks, ohne Echo/Chorus mit Tempo-Bezug)
# Vorher: bash klaenge-holen.sh      Aufruf: python3 einzelklaenge.py ../../musikkompass-privat/klaenge
# Je Instrument 10 Dateien 54…81 (alle 3 Halbtöne, wie tischharfe/klaenge); der Bass klingt 2 Oktaven tiefer als der Dateiname
import sys, os, subprocess, tempfile, numpy as np
import soundfile as sf
from pedalboard import Pedalboard, Compressor, HighpassFilter, LowpassFilter, PeakFilter, HighShelfFilter
from scipy.signal import resample_poly, butter, sosfilt
from gitarre import Gitarre, Akustik, verstaerker, rockamp, mikro, SR
from bass_klavier import bass, fluegel, rhodes
P=lambda l:(lambda x:Pedalboard(l)(np.asarray(x,np.float32),SR))
BASIS=[54,57,60,63,66,69,72,75,78,81]; SEK=6.5
ev=lambda p,v:[(0,'an',p,v),(int(480*(SEK-.3)),'aus',p,0)]                       # bpm 60: 480 Schritte = 1 s
def k_fluegel(p): return P([HighpassFilter(45),PeakFilter(260,-2,.8),PeakFilter(2800,4,.7),HighShelfFilter(4500,7)])(fluegel(ev(p,84),60,SEK,p))
def k_rhodes(p): return P([HighpassFilter(80),PeakFilter(300,-2.5,.8),PeakFilter(1500,4,.6),HighShelfFilter(3500,4)])(rhodes(ev(p,84),60,SEK,p))
def ak(art,p,hell,kette):
    g=Akustik(SEK,art,p); g.akkord([(0,p,75,SEK-.3)]); return P(kette)(mikro(g.fertig()[:int(SEK*SR)],p,hell))
def k_western(p): return ak('stahl',p,2.5,[HighpassFilter(120),PeakFilter(220,-3,.9),PeakFilter(3200,1.5,.8),HighShelfFilter(9000,2)])
def k_nylon(p): return ak('nylon',p,1.5,[HighpassFilter(110),PeakFilter(220,-2,.9),HighShelfFilter(6000,3)])
def eg(p,schw):
    g=Gitarre(SEK,p); g.ton(0,p,92,SEK-.3,schwebe=schw); return g.x[:int(SEK*SR)]
def k_egitarre(p): return P([HighpassFilter(130),PeakFilter(300,-2,.8),HighShelfFilter(4500,3),Compressor(-24,3,8,140)])(verstaerker(eg(p,.03),1.15))
def k_rock(p): return np.stack([rockamp(eg(p,.12),3),rockamp(eg(p,.12),5)])
def k_bass(p):
    q=p-24; t=min(q,55); x=P([HighpassFilter(32),PeakFilter(75,1.5,1),PeakFilter(240,-2.5,.9),PeakFilter(900,3.5,.7),LowpassFilter(6500)])(bass(ev(t,96),60,SEK,'Finger',p,0))
    if q!=t: i=np.arange(int(x.shape[1]/2**((q-t)/12))-2)*2**((q-t)/12); x=np.stack([np.interp(i,np.arange(x.shape[1]),c) for c in x])
    return x
ALLE=dict(fluegel=k_fluegel,rhodes=k_rhodes,western=k_western,nylon=k_nylon,egitarre=k_egitarre,rockgitarre=k_rock,ebass=k_bass)
hp=butter(2,120,'high',fs=SR,output='sos')
def stimmen(x,m):                                                                 # auf wenige Cent genau nachstimmen
    w=x.mean(0)[int(.1*SR):int(1.6*SR)]; X=abs(np.fft.rfft(w*np.hanning(len(w)),2**20)); q=np.fft.rfftfreq(2**20,1/SR); f0=440*2**((m-69)/12); r=[]
    for h in(1,2,3): a=(q>h*f0*.97)&(q<h*f0*1.03); r.append((X[a].max(),q[a][X[a].argmax()]/(h*f0)))
    v=1/max(r)[1]; i=np.arange(int(x.shape[1]/v)-2)*v; k=np.arange(x.shape[1]*4)/4
    return np.stack([np.interp(i,k,resample_poly(c,4,1)) for c in x])
def laut(x): y=sosfilt(hp,np.asarray(x).mean(0)); n=int(.6*SR); return 20*np.log10(np.sqrt((y[:n]**2).mean())+1e-9)
if __name__=='__main__':
    ziel=sys.argv[1]
    for name,f in ALLE.items():
        if len(sys.argv)>2 and name not in sys.argv[2:]: continue
        os.makedirs(f'{ziel}/{name}',exist_ok=True)
        for p in BASIS:
            x=stimmen(np.asarray(f(p),np.float64),p-24 if name=='ebass' else p); m=abs(x).max(0); k=max(0,int(np.argmax(m>(.2 if name=='western' else .09)*m.max()))-88); x=x[:,k:k+int(6.2*SR)]      # Anschlag sofort (2 ms Vorlauf)
            x[:,:44]*=np.linspace(0,1,44); n=int(.8*SR); x[:,-n:]*=np.cos(np.linspace(0,np.pi/2,n))**2
            x*=10**((-21-laut(x))/20); a=abs(x); x=np.where(a>.55,np.sign(x)*(.55+.34*np.tanh((a-.55)/.34)),x)      # nur die Spitzen des Anschlags weich abrunden
            with tempfile.NamedTemporaryFile(suffix='.wav') as t:
                sf.write(t.name,x.T,SR,subtype='FLOAT'); mono=name in('rhodes','ebass')
                subprocess.run(['ffmpeg','-y','-v','error','-i',t.name,'-af','pan=mono|c0=.5*c0+.5*c1' if mono else 'anull','-b:a','96k' if mono else '128k','-map_metadata','-1',f'{ziel}/{name}/{p}.mp3'],check=True)
        print(name,'fertig',flush=True)
