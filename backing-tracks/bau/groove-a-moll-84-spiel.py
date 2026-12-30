# Was die Gitarre spielt (wird von make.py mit exec geladen: bars, o, BPM, SECT, total sind bekannt)
from gitarre import Gitarre, verstaerker
GR={'Am7':[55,60,64,69],'D7':[54,60,64,69],'Fmaj7':[53,60,64,69],'Em7':[52,59,62,67],'Dm7':[53,57,60,65],'G7':[53,59,62,67]}
HO={'Am7':(64,67),'D7':(66,69),'Fmaj7':(64,69),'Em7':(62,67),'Dm7':(65,69),'G7':(62,67)}          # Doppelgriffe für kleine Antworten
gt=Gitarre(total,5); zg=random.Random(12); BT=60/BPM
def zeit(b,bt): sw=.045 if round(bt*4)%2==1 else 0; return ((b*4)+bt+sw)*BT+.011+zg.gauss(0,.0035)     # etwas hinter dem Schlag = entspannt
for bi,(sec,lv,i,n,c) in enumerate(bars):
    b=bi+o; g=GR[c]; oben=g[1:]; nc=bars[bi+1][4] if bi+1<len(bars) else 'Am7'; w=i%4; k=.9+.05*lv
    S_=lambda bt,v,d,**q: gt.schlag(zeit(b,bt),q.pop('g',oben),v*k,d*BT,**q)
    X=lambda bt,v,**q: gt.tot(zeit(b,bt),v*k,**q)
    if sec=='end':
        for j,p in enumerate([45,55,60,64,71]): gt.ton(zeit(b,0)+j*.045,p,74-3*j,6*BT,schwebe=.03 if j==4 else 0)
        continue
    if sec=='intro' and i<2: continue
    if sec=='ruhig' or sec=='intro':                                  # gezupfte Zerlegung, Töne klingen ineinander
        folge=[(0,0,64),(.5,2,52),(1,3,60),(1.75,1,50),(2.5,2,58),(3,3,52),(3.5,1,46)] if i%2==0 else [(0,0,62),(.75,1,50),(1.5,3,60),(2,2,54),(2.75,1,50),(3.25,2,48)]
        for bt,j,v in folge: gt.ton(zeit(b,bt),g[j],v,(4-bt)*BT*.97,schwebe=.03 if j==3 else 0)
        continue
    if sec in('B1','B2'):                                             # Refrain: offenere Akkorde, dazwischen gedämpfte 16tel
        S_(0,84,1.35,g=g); X(1.5,40,ab=False); S_(1.75,66,.55,ab=False); 
        if i%2==0: S_(2.5,78,.9,g=g); X(3.5,46); S_(3.75,60,.2,ab=False,kurz=True)
        else: S_(2.5,76,.22,kurz=True); X(2.75,42,ab=False); S_(3,84,.24,kurz=True); X(3.25,38,ab=False); S_(3.5,68,.45,ab=False)
        continue
    # Strophe, Solo, Schluss: viertaktiges Muster mit Akzenten auf 2 und 4
    dichte=sec!='T1' or i>=8
    if w==0:
        S_(0,72,.62,slide=-1 if i%8==0 and i else 0,g=g); X(.75,40,ab=False); S_(1,92,.17,kurz=True); X(1.25,34,ab=False)
        if dichte: S_(1.75,62,.3,ab=False)
        X(2.5,44); X(2.75,34,ab=False); S_(3,94,.17,kurz=True); X(3.75,38,ab=False)
    elif w==1:
        X(0,44); S_(.5,64,.4,ab=False); S_(1,92,.17,kurz=True); X(1.5,40); 
        if dichte: S_(1.75,58,.16,ab=False,kurz=True)
        S_(2.25,66,.5,ab=False); S_(3,92,.18,kurz=True); X(3.25,36,ab=False); X(3.5,42)
    elif w==2:
        S_(0,70,.7,g=g); S_(1,90,.17,kurz=True); X(1.25,36,ab=False); X(1.5,42); S_(1.75,64,.55,ab=False)
        X(2.75,38,ab=False); S_(3,94,.17,kurz=True); 
        if dichte: S_(3.5,60,.3,ab=False,slide=1)
    else:
        S_(.5,66,.42,ab=False); S_(1,90,.17,kurz=True); X(1.25,34,ab=False)
        if sec=='solo': S_(1.75,60,.3,ab=False); X(2.5,42); S_(3,92,.17,kurz=True); X(3.5,38)
        else:                                                         # kleine Antwort in Doppelgriffen
            a1,a2=HO[c]; t=zeit(b,1.75)
            for q,(bt,x,y_,v,d,sl) in enumerate([(1.75,a1,a2,74,.4,-2),(2.25,a1-2 if (a1-2)%12 in(0,2,4,5,7,9,11) else a1-1,a2-2 if (a2-2)%12 in(0,2,4,5,7,9,11) else a2-1,62,.2,0),(2.5,a1,a2,72,.85,0)]):
                for j,p in enumerate((x,y_)): gt.ton(zeit(b,bt)+j*.006,p,v*k,d*BT,sl,.08,schwebe=.04 if q==2 else 0)
            S_(3.5,58,.4,ab=False)
