# Was die Rhythmusgitarre im Moll-Blues spielt (bars, o, BPM, total sind aus dem Bauskript bekannt)
GR={'Am7':[55,60,64,69],'Dm7':[53,57,60,65],'Fmaj7':[53,60,64,69],'E7':[52,56,62,67]}
HO={'Am7':(60,64),'Dm7':(60,65),'Fmaj7':(60,64),'E7':(62,68)}
gt=Gitarre(total,6); zg=random.Random(14); BT=60/BPM
def zeit(b,bt): sw=.03 if round(bt*4)%2==1 else 0; return ((b*4)+bt+sw)*BT+.012+zg.gauss(0,.004)
for bi,(sec,lv,i,n,chs) in enumerate(bars):
    b=bi+o; w=i%4; k=.9+.04*lv
    S_=lambda bt,v,d,**q: gt.schlag(zeit(b,bt),q.pop('g'),v*k,d*BT,**q)
    X=lambda bt,v,**q: gt.tot(zeit(b,bt),v*k,**q)
    if sec=='end':
        for j,p in enumerate([45,55,60,64,71]): gt.ton(zeit(b,.25)+j*.06,p,72-3*j,6*BT,schwebe=.035 if j==4 else 0)
        continue
    if sec=='intro':
        if i>=2: gt.ton(zeit(b,0),60 if i==2 else 62,66,1.4*BT,-2,.09,schwebe=.05); gt.ton(zeit(b,.01),64 if i==2 else 68,62,1.4*BT,-1,.09,schwebe=.05)
        continue
    for ci,c in enumerate(chs):
        s=ci*4/len(chs); e=s+4/len(chs); g=GR[c]; h=g[1:]; ja=lambda bt: s<=bt<e
        if sec=='ruhig':                                              # leise gezupft, am Ende jeder Zeile ein gezogener Doppelgriff
            for bt,j,v in [(0,0,60),(.5,2,50),(1,3,58),(1.75,1,46),(2.5,2,56),(3.25,3,48)]:
                if ja(bt) and not(w==3 and bt>=2): gt.ton(zeit(b,bt),g[j],v,(e-bt)*BT*.97,schwebe=.03 if j==3 else 0)
            if w==3 and ja(2.5): x,y=HO[c]; [gt.ton(zeit(b,2.5)+j*.006,p,66,1.3*BT,-2,.1,schwebe=.05) for j,p in enumerate((x,y))]
            continue
        M=[[('S',1,92,.2),('X',1.75,38),('X',2.5,42),('S',3,95,.2),('U',3.75,58,.2)],
           [('S',.5,62,.35),('S',1,92,.2),('X',1.5,42),('U',2.25,60,.4),('S',3,94,.2),('X',3.5,40)],
           [('X',0,42),('S',1,92,.2),('X',1.25,34),('U',1.75,60,.5),('X',2.75,38),('S',3,95,.2)],
           [('S',1,92,.2),('X',1.5,42),('H',2,72,1.2),('S',3.5,64,.35)]][w]
        for q in M:
            bt=q[1]
            if not ja(bt): continue
            if q[0]=='X': X(bt,q[2],ab=bt*4%2==0)
            elif q[0]=='H':                                            # klagender Doppelgriff, von unten hineingezogen
                if lv<=3 or len(chs)>1: [gt.ton(zeit(b,bt)+j*.007,p,q[2]*k,q[3]*BT,-2 if j else -1,.09,schwebe=.045) for j,p in enumerate(HO[c])]
                else: S_(bt,66,.5,g=h,ab=False)
            else: S_(bt,q[2],q[3],g=h,ab=q[0]=='S',kurz=q[3]<=.2)
        if w==0 and ci==0 and lv>=3 and i: S_(0,70,.7,g=g,slide=-1)
