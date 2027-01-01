// Misch-Kern: dieselbe Rechnung fürs Anhören (AudioWorklet) und fürs Speichern (Worker) – so klingt die MP3 genau wie das Gehörte.
// Spuren liegen als 16-Bit-Zahlen vor (halb so viel Speicher wie üblich, wichtig für iPhone/iPad).
const RESERVE=2;            // Spuren sind 6 dB leiser gespeichert (siehe bau/spuren.py)
class Kern{
  constructor(rate){this.rate=rate;this.sp=[];this.len=0;this.pos=0;this.loop=false;this.D=Math.round(rate*.005);
    this.weich=1-Math.exp(-1/(rate*.015));this.tempo=1;this.los=1-Math.exp(-1/(rate*.12));this.decke=.89;this.leeren()}
  leeren(){this.st=null;const D=this.D;this.zl=new Float32Array(D);this.zr=new Float32Array(D);this.eg=new Float64Array(D).fill(1);this.sum=D;this.i=0;this.env=1;this.halt=0}
  setze(sp){this.sp=sp.map(s=>({k:s.k,ch:s.ch,ziel:s.g,g:s.g}));this.len=Math.min(...sp.map(s=>s.ch[0].length));this.pos=0;this.leeren()}
  // schreibt n Werte nach L/R; pegel[j] = lautester Wert der Spur j. Liefert false, wenn das Ende erreicht ist
  rechne(L,R,n,pegel){
    const f=RESERVE/32768;L.fill(0,0,n);R.fill(0,0,n);let weiter=true,o=0;
    if(this.tempo!==1)weiter=this.dehne(L,R,n,pegel);else
    while(o<n){
      if(this.pos>=this.len){if(this.loop&&this.len)this.pos=0;else{weiter=false;break}}
      const m=Math.min(n-o,this.len-this.pos),p=this.pos;
      for(let j=0;j<this.sp.length;j++){const s=this.sp[j],a=s.ch[0],b=s.ch[1]||a,z=s.ziel*f,w=this.weich;let g=s.g*f,top=0;
        for(let i=0;i<m;i++){g+=(z-g)*w;const l=a[p+i]*g,r=b[p+i]*g;L[o+i]+=l;R[o+i]+=r;const q=l<0?-l:l;if(q>top)top=q}
        s.g=g/f;if(pegel&&top>pegel[j])pegel[j]=top}
      this.pos+=m;o+=m}
    // Begrenzer mit 5 ms Vorausschau: verhindert Übersteuern, wenn Regler hochgezogen werden
    const D=this.D,C=this.decke;let i=this.i,env=this.env,h=this.halt,sum=this.sum;
    for(let x=0;x<n;x++){const l=L[x],r=R[x],q=Math.max(Math.abs(l),Math.abs(r)),soll=q>C?C/q:1;
      if(soll<=env){env=soll;h=D}else if(h>0)h--;else{env+=(1-env)*this.los;if(env>soll){env=soll;h=D}}
      sum+=env-this.eg[i];this.eg[i]=env;const g=sum/D;L[x]=this.zl[i]*g;R[x]=this.zr[i]*g;this.zl[i]=l;this.zr[i]=r;if(++i===D)i=0}
    this.i=i;this.env=env;this.halt=h;this.sum=sum;return weiter}
  // ===== Tempo ändern ohne Tonhöhe (WSOLA): Stücke von 2048 Werten mit Hann-Fenster überlappen,
  // Lesestelle läuft mit tempo × Schrittweite, jedes Stück wird ±S verschoben, bis es am besten an das vorige passt.
  stInit(){const N=2048,H=N/2,S=512,w=new Float32Array(N);for(let i=0;i<N;i++)w[i]=.5-.5*Math.cos(2*Math.PI*i/N);
    this.st={N,H,S,w,oL:new Float32Array(N),oR:new Float32Array(N),rL:new Float32Array(H),rR:new Float32Array(H),ri:H,a:this.pos,nat:null,
      fL:new Float32Array(N),fR:new Float32Array(N),mk:new Float32Array((2*S+H)/4+1),mn:new Float32Array(H/4)}}
  idx(p){const n=this.len;if(p>=0&&p<n)return p;if(!this.loop||!n)return -1;p%=n;return p<0?p+n:p}
  mono(start,cnt,dst){const f=RESERVE/32768;dst.fill(0,0,cnt);      // jeder 4. Wert, nur zum Vergleichen
    for(const s of this.sp){const a=s.ch[0],b=s.ch[1]||a,g=s.ziel*f;if(!g)continue;
      for(let k=0;k<cnt;k++){const p=this.idx(start+4*k);if(p>=0)dst[k]+=(a[p]+b[p])*g}}}
  frame(pegel){const t=this.st,{N,H,S,w}=t,f=RESERVE/32768;let c=Math.round(t.a);
    if(t.nat!==null){const K=H/4,M=(2*S)/4;this.mono(t.nat,K,t.mn);this.mono(c-S,M+K+1,t.mk);
      let e=0;for(let k=0;k<K;k++)e+=t.mk[k]*t.mk[k];let best=-Infinity,bd=M/2;
      for(let d=0;d<=M;d++){let x=0;for(let k=0;k<K;k++)x+=t.mn[k]*t.mk[d+k];const q=x/Math.sqrt(e+1e-9);if(q>best){best=q;bd=d}
        const u=t.mk[d],v=t.mk[d+K];e+=v*v-u*u;if(e<0)e=0}
      c=c-S+4*bd}
    const fL=t.fL,fR=t.fR;fL.fill(0);fR.fill(0);const kw=1-Math.exp(-H/(this.rate*.015));
    for(let j=0;j<this.sp.length;j++){const s=this.sp[j],a=s.ch[0],b=s.ch[1]||a;s.g+=(s.ziel-s.g)*kw;const g=s.g*f;if(!g)continue;let top=0;
      for(let i=0;i<N;i++){const p=this.idx(c+i);if(p<0)continue;const l=a[p]*g,r=b[p]*g;fL[i]+=l;fR[i]+=r;if(i>=H/2&&i<H*1.5){const q=l<0?-l:l;if(q>top)top=q}}
      if(pegel&&top>pegel[j])pegel[j]=top}
    const oL=t.oL,oR=t.oR;for(let i=0;i<N;i++){oL[i]+=fL[i]*w[i];oR[i]+=fR[i]*w[i]}
    t.rL.set(oL.subarray(0,H));t.rR.set(oR.subarray(0,H));oL.copyWithin(0,H);oR.copyWithin(0,H);oL.fill(0,N-H);oR.fill(0,N-H);t.ri=0;
    t.nat=c+H;t.a+=H*this.tempo;if(this.loop&&this.len&&t.a>=this.len){t.a-=this.len;t.nat-=this.len}
    this.pos=Math.max(0,Math.min(this.len,Math.round(t.a-H*this.tempo)))}
  dehne(L,R,n,pegel){if(!this.st||this.st.a===undefined)this.stInit();const t=this.st;let o=0;
    while(o<n){if(t.ri>=t.H){if(!this.loop&&t.a>=this.len){this.pos=this.len;return false}this.frame(pegel)}
      const m=Math.min(n-o,t.H-t.ri);L.set(t.rL.subarray(t.ri,t.ri+m),o);R.set(t.rR.subarray(t.ri,t.ri+m),o);t.ri+=m;o+=m}
    return true}
}
if(typeof registerProcessor==='function')registerProcessor('mischpult',class extends AudioWorkletProcessor{
  constructor(){super();this.k=new Kern(sampleRate);this.an=false;this.v=0;this.z=0;this.pg=[];
    this.port.onmessage=({data:d})=>{const k=this.k;
      if(d.t==='spuren'){k.setze(d.sp);k.pos=d.pos||0;this.pg=d.sp.map(()=>0)}
      if(d.t==='g')k.sp.forEach((s,j)=>s.ziel=d.g[j]);
      if(d.t==='an')this.an=d.an;
      if(d.t==='loop')k.loop=d.an;
      if(d.t==='tempo'){const v=Math.max(.5,Math.min(1.5,+d.v||1));if(v!==k.tempo){k.tempo=v;k.st=null}}
      if(d.t==='pos'){k.pos=Math.max(0,Math.min(k.len-1,d.pos));k.st=null;this.v=0;this.melde()}
      if(d.t==='geben'){this.an=false;this.v=0;const sp=k.sp.map(s=>({k:s.k,g:s.ziel,ch:s.ch})),pos=k.pos;k.sp=[];k.len=0;this.port.postMessage({t:'gegeben',sp,pos},sp.flatMap(s=>s.ch.map(c=>c.buffer)))}}}
  melde(ende){this.port.postMessage({t:'pos',pos:this.k.pos,pg:this.pg.slice(),ende:!!ende});this.pg.fill(0);this.z=0}
  process(_,aus){const L=aus[0][0],R=aus[0][1]||new Float32Array(L.length),n=L.length,k=this.k;
    if(!k.len||(!this.an&&this.v<=0))return true;
    const w=k.rechne(L,R,n,this.pg),z=this.an?1:0,st=1/(sampleRate*.01);      // kurze Blende gegen Knacken
    for(let i=0;i<n;i++){if(this.v!==z)this.v=z?Math.min(1,this.v+st):Math.max(0,this.v-st);L[i]*=this.v;R[i]*=this.v}
    if(!w&&this.an){this.an=false;this.v=0;k.pos=0;k.leeren();this.melde(true)}
    else if((this.z+=n)>sampleRate*.05)this.melde();
    return true}});
else if(typeof importScripts==='function')onmessage=({data:d})=>{const sp=d.sp;
  try{importScripts('lamejs-1.2.7.js');
    const k=new Kern(d.rate);k.setze(sp);k.tempo=d.tempo||1;const enc=new lamejs.Mp3Encoder(2,d.rate,d.kbps||256),N=1152*8,L=new Float32Array(N),R=new Float32Array(N),l=new Int16Array(N),r=new Int16Array(N),teile=[];
    let vor=k.D,rest=Math.ceil(k.len/k.tempo),top=0,mal=0;const alle=rest;                                  // vor: Vorausschau am Anfang abschneiden
    while(rest>0){k.rechne(L,R,N);const a=vor;vor=0;const m=Math.min(N-a,rest);
      for(let i=0;i<m;i++){const x=L[a+i],y=R[a+i];top=Math.max(top,Math.abs(x),Math.abs(y));l[i]=Math.round(x*32767);r[i]=Math.round(y*32767)}
      const b=enc.encodeBuffer(l.subarray(0,m),r.subarray(0,m));if(b.length)teile.push(new Uint8Array(b));rest-=m;
      if(++mal%40===0)postMessage({t:'stand',p:1-rest/alle})}
    const e=enc.flush();if(e.length)teile.push(new Uint8Array(e));
    postMessage({t:'fertig',blob:new Blob(teile,{type:'audio/mpeg'}),top,sp},sp.flatMap(s=>s.ch.map(c=>c.buffer)))
  }catch(f){postMessage({t:'fehler',text:String(f&&f.message||f),sp},sp.flatMap(s=>s.ch.map(c=>c.buffer)))}};
