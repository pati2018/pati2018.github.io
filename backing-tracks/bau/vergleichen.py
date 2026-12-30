# Vergleicht jede Einzelspur eines Tracks mit einem älteren Stand: Lautstärke, Klangfarbe, plötzliche Sprünge (Kratzen, Knacken; nur bei Tasten, Streichern, Orgel aussagekräftig – Schlagzeug, Bass und Rockgitarre haben immer viele)
# Aufruf (im Repo): python3 backing-tracks/bau/vergleichen.py <id> [Branch oder Commit, sonst HEAD]
import sys,subprocess,glob,os,numpy as np
from scipy.signal import welch
t=sys.argv[1]; alt=sys.argv[2] if len(sys.argv)>2 else 'HEAD'
def lade(b): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar','44100','-f','f32le','-'],input=b,capture_output=True).stdout,np.float32)
for f in sorted(glob.glob(f'backing-tracks/spuren/{t}/*.mp3')):
    for n,b in(('alt',subprocess.run(['git','show',f'{alt}:{f}'],capture_output=True).stdout),('neu',open(f,'rb').read())):
        x=lade(b) if b else []
        if len(x)==0: print(f'{os.path.basename(f):22s} {n} gibt es dort nicht'); continue
        q,P=welch(x,44100,nperseg=8192); band=[round(float(10*np.log10(P[(q>=u)&(q<v)].sum()/P.sum()+1e-9))) for u,v in((40,120),(120,350),(350,1000),(1000,2500),(2500,6000),(6000,16000))]
        e=np.sqrt(np.convolve(x**2,np.ones(4410)/4410,'same')[::441]); d=abs(np.diff(x,3)); m=np.median(d[d>0])
        print(f'{os.path.basename(f):22s} {n} laut {20*np.log10(np.percentile(e,90)):6.1f} dB  Spitze {abs(x).max():.2f}  Klangfarbe (tief..hoch) {band}  Sprünge {int((d>60*m).sum())}')
