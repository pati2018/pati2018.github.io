# Einzelspuren fürs Mischpult: python3 spuren.py <bauskript.py> <zielordner>
# Führt das Bauskript aus und schreibt je Instrument eine MP3 (mit eigenem Hall). Alle Regler auf 100 % = Original-Mix.
# Pegel: 6 dB leiser gespeichert (Reserve), kern.js macht sie wieder lauter (RESERVE = 2).
import sys, os, subprocess, re
ziel=os.path.abspath(sys.argv[2]); os.makedirs(ziel,exist_ok=True)
ORDNER=os.path.dirname(os.path.abspath(sys.argv[1])); exec(open(sys.argv[1]).read())
N=mix.shape[1]
def fertig(k):
    x=S[k]; w=np.stack([fftconvolve(x[c]*send[k],ir[c])[:N] for c in(0,1)]) if send[k] else 0
    y=P([HighShelfFilter(10000,1)])((x+w).astype(np.float32),SR); y[:,-fo:]*=np.linspace(1,0,fo); return y
T5={'schlagzeug':['drums'],'bass':['bass'],'klavier':['piano'],'streicher':['strings'],'gitarre':['gitl','gitr'] if 'gitl' in S else ['git'] if 'ep' not in S else ['-'],'percussion':['perc'],'blaeser':['brass'],'keyboard':['keys'],'cleangitarre':['clean'],'rockgitarre':['rock'],'epiano':['ep'],'orgel':['orgel'],'rhythmusgitarre':['git'] if 'ep' in S else ['-'],'oud':['oud'],'vibraphon':['vib'],'qanun':['qanun']}
Y={n:sum(fertig(k) for k in ks) for n,ks in T5.items() if ks[0] in S}
wavfile.write('summe.wav',SR,(sum(Y.values())*.1).T.astype(np.float32))
o=subprocess.run('ffmpeg -hide_banner -nostats -i summe.wav -af ebur128 -f null -',shell=True,capture_output=True,text=True).stderr
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])+20; g=10**((-14.0-I)/20)
print('Summe',round(I,1),'LUFS, Verstärkung',round(20*np.log10(g),1),'dB, Spitze Summe',round(float(abs(sum(Y.values())).max()*g),2))
for n,y in Y.items():
    y=y*g*.5; mono=n=='bass'
    if mono: y=y.mean(0,keepdims=True)
    print(n,'Spitze',round(float(abs(y).max()),2)); wavfile.write('s.wav',SR,y.T.astype(np.float32))
    subprocess.run(['ffmpeg','-v','error','-y','-i','s.wav','-c:a','libmp3lame','-b:a','96k' if mono else '192k' if n in('schlagzeug','gitarre','percussion','rockgitarre','oud') else '160k',f'{ziel}/{n}.mp3'],check=True)
