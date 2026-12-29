// Raceboard – Windsurf-Simulator mit Kamera-Steuerung. Koordinaten: Norden = −z, Kurs h im Uhrzeigersinn, Wind kommt aus Norden (h = 0).
import * as T from './lib/three.module.min.js';
const $=i=>document.getElementById(i), TEST=/[?&]test/.test(location.search);
const klemm=(x,a,b)=>Math.min(b,Math.max(a,x)), misch=(a,b,t)=>a+(b-a)*t, GR=Math.PI/180;
const norm=a=>{a%=2*Math.PI;return a>Math.PI?a-2*Math.PI:a<-Math.PI?a+2*Math.PI:a};
const tab=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]){const[a,b]=t[i-1],[c,d]=t[i];return misch(b,d,(x-a)/(c-a))}return t[t.length-1][1]};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);

/* ---------- Einstellungen ---------- */
const st=Object.assign({art:'regatta',stufe:'leicht',wind:1,weite:50,sicht:0,ton:true},(()=>{try{return JSON.parse(localStorage.getItem('windsurfen')||'{}')}catch(e){return{}}})());
const merke=()=>{try{localStorage.setItem('windsurfen',JSON.stringify(st))}catch(e){}};

/* ---------- Meer: gleiche Wellenformel für Bild und Physik ---------- */
const WELLEN=[[0.05,-0.115,.62,.95],[-0.085,-0.16,.34,1.28],[0.21,-0.2,.19,1.7],[-0.37,-0.29,.11,2.2],[0.33,-0.62,.07,2.75]];
const WH=[.45,.8,1.2]; let hoch=.8;
function wellenHoehe(x,z,t){let h=0;for(const[a,b,A,w]of WELLEN)h+=A*(Math.exp(Math.sin(a*x+b*z+w*t)-1)-.45);return h*hoch}
const szene=new T.Scene(), kam=new T.PerspectiveCamera(62,1,.05,6000);
const gl=new T.WebGLRenderer({canvas:$('bild'),antialias:true,powerPreference:'high-performance'});
let pixel=Math.min(devicePixelRatio||1,2); gl.setPixelRatio(pixel);
const SONNE=V(-.55,.42,-.72).normalize();
const HIMMEL=`vec3 himmel(vec3 d){float y=max(d.y,0.);vec3 c=mix(vec3(.80,.93,.97),vec3(.33,.68,.92),smoothstep(0.,.28,y));c=mix(c,vec3(.10,.40,.78),smoothstep(.2,.9,y));
 float s=max(dot(d,SO),0.);return c+vec3(1.,.86,.6)*(pow(s,14.)*.22+pow(s,220.)*.5);}`;
const uZeit={value:0},uHoch={value:hoch},uAuge={value:V()},uWo={value:new T.Vector2()};
const wasser=(()=>{ // Ringe um das Brett: nah fein, fern grob
  const R=150,S=160,p=[0,0,0],ix=[];
  for(let r=1;r<=R;r++){const rad=.35*r+Math.pow(r/R,5.5)*4200;for(let s=0;s<S;s++){const a=s/S*2*Math.PI;p.push(Math.cos(a)*rad,0,Math.sin(a)*rad)}}
  for(let s=0;s<S;s++)ix.push(0,1+(s+1)%S,1+s);
  for(let r=0;r<R-1;r++)for(let s=0;s<S;s++){const a=1+r*S+s,b=1+r*S+(s+1)%S;ix.push(a,b,a+S,b,b+S,a+S)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
  const w=WELLEN.map(([a,b,A,om])=>`{float s=${a.toFixed(4)}*q.x+${b.toFixed(4)}*q.y+${om.toFixed(4)}*zeit;float e=${A.toFixed(4)}*exp(sin(s)-1.);h+=e-${(A*.45).toFixed(5)};n+=vec2(${a.toFixed(4)},${b.toFixed(4)})*e*cos(s);}`).join('');
  const m=new T.ShaderMaterial({uniforms:{zeit:uZeit,hoch:uHoch,auge:uAuge,wo:uWo},vertexShader:`uniform float zeit,hoch;uniform vec2 wo;varying vec3 P;varying float H;
   void main(){vec3 p=position;p.xz+=wo;vec2 q=p.xz;float h=0.;vec2 n=vec2(0.);${w}
   float f=1.-smoothstep(120.,700.,length(position.xz));H=h*hoch*f;p.y=H;P=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`precision highp float;uniform float zeit,hoch;uniform vec3 auge;varying vec3 P;varying float H;const vec3 SO=vec3(${SONNE.toArray().map(v=>v.toFixed(5))});${HIMMEL}
   float zu(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float ra(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(zu(i),zu(i+vec2(1,0)),f.x),mix(zu(i+vec2(0,1)),zu(i+vec2(1,1)),f.x),f.y);}
   void main(){vec2 q=P.xz;float h=0.;vec2 n=vec2(0.);${w} n*=hoch;float dist=length(auge-P);float nah=exp(-dist*.012);
   vec2 r=vec2(ra(q*1.1+vec2(0.,zeit*1.1))-ra(q*1.1+vec2(.35,zeit*1.1)),ra(q*1.1+vec2(0.,zeit*1.1))-ra(q*1.1+vec2(0.,.35+zeit*1.1)));
   vec2 r2=vec2(ra(q*3.7+vec2(zeit*.8,zeit*2.))-ra(q*3.7+vec2(.4+zeit*.8,zeit*2.)),ra(q*3.7+vec2(zeit*.8,zeit*2.))-ra(q*3.7+vec2(zeit*.8,.4+zeit*2.)));
   n+=(r*.55+r2*.30)*(.25+.75*nah);vec3 N=normalize(vec3(-n.x,1.,-n.y));vec3 A=normalize(auge-P);
   float fr=.03+.97*pow(1.-max(dot(N,A),0.),5.);fr=min(fr,.72);vec3 sp=himmel(normalize(reflect(-A,N)*vec3(1.,1.,1.)));
   float k=clamp(H/(hoch*1.1)+.35,0.,1.);vec3 tief=mix(vec3(.00,.22,.34),vec3(.02,.55,.60),k*k);
   tief+=vec3(.05,.30,.26)*pow(max(dot(-A,SO)*.5+.5,0.),3.)*k;
   vec3 c=mix(tief,sp,fr);float g=pow(max(dot(reflect(-A,N),SO),0.),240.);c+=vec3(1.,.93,.75)*g*1.6;
   float sch=smoothstep(.62,1.,k+.35*(ra(q*vec2(.9,1.7))-.5)+.25*(ra(q*4.)-.5))*smoothstep(.35,.7,ra(q*vec2(2.3,5.)+zeit*.25))*nah*smoothstep(.4,1.1,hoch);c=mix(c,vec3(.95,.99,1.),sch*.8);
   c=mix(c,himmel(vec3(-A.x,.0,-A.z)),1.-exp(-pow(dist*.00085,1.6)));gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   }`});
  const o=new T.Mesh(g,m);o.frustumCulled=false;szene.add(o);return o})();
{ const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader:`precision highp float;varying vec3 D;const vec3 SO=vec3(${SONNE.toArray().map(v=>v.toFixed(5))});${HIMMEL}
   float zu(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ra(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(zu(i),zu(i+vec2(1,0)),f.x),mix(zu(i+vec2(0,1)),zu(i+vec2(1,1)),f.x),f.y);}
   float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ra(p);p=p*2.03+7.;a*=.5;}return s;}
   void main(){vec3 d=normalize(D);vec3 c=himmel(d);float s=dot(d,SO);c+=vec3(1.,.95,.8)*smoothstep(.9992,.9996,s);
   if(d.y>.015){vec2 p=d.xz/(d.y+.16);float w=fb(p*1.5);float w2=fb(p*1.5+SO.xz*.12);float m=smoothstep(.54,.76,w)*smoothstep(.015,.14,d.y);c=mix(c,mix(vec3(.72,.82,.90),vec3(1.),clamp(.75+(w-w2)*5.,0.,1.)),m*.92);}
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   }`});
  const o=new T.Mesh(new T.SphereGeometry(10,32,24),m);o.frustumCulled=false;o.renderOrder=-1;szene.add(o)}
szene.add(new T.HemisphereLight('#dff3ff','#1c8c96',1.7)); {const l=new T.DirectionalLight('#fff0cf',2.6);l.position.copy(SONNE).multiplyScalar(100);szene.add(l)}
szene.fog=new T.Fog('#cdeaf5',350,2600);

/* ---------- Küste, Leuchtturm, Boote, Möwen ---------- */
const mat=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o));
let saat=7;const zuf=()=>(saat=(saat*16807)%2147483647)/2147483647;
const INSELN=[[330,-430,170,62],[-430,-330,150,46],[-330,300,120,30],[420,190,140,40],[60,-900,300,120],[-900,40,260,95],[900,-250,260,80]];
for(const[x,z,R,H]of INSELN){const n=16,s=44,p=[],c=[],ix=[],f=[zuf()*9,zuf()*9,zuf()*9],col=new T.Color();
  for(let r=0;r<=n;r++)for(let k=0;k<s;k++){const a=k/s*2*Math.PI,u=r/n,rand=1+.16*Math.sin(3*a+f[0])+.1*Math.sin(5*a+f[1]),rr=u*R*rand;
    let h=H*Math.pow(1-u,1.5)*(1+.35*Math.sin(4*a+f[2]+u*5)+.18*Math.sin(9*a+u*13))+ (u<.95?2.6:0)-u*u*4.2; if(r)h+=(zuf()-.5)*H*.09*(1-u);
    p.push(Math.cos(a)*rr,h,Math.sin(a)*rr);col.set(h<2.4?'#f0dba6':h<H*.62?(zuf()>.5?'#4c9a4a':'#3c8544'):'#8d8a78');c.push(col.r,col.g,col.b)}
  for(let r=0;r<n;r++)for(let k=0;k<s;k++){const a=r*s+k,b=r*s+(k+1)%s;ix.push(a,b,a+s,b,b+s,a+s)}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g=g.toNonIndexed();g.computeVertexNormals();
  const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1,side:T.DoubleSide}));o.position.set(x,0,z);szene.add(o);
  if(R<200)for(let i=0;i<9;i++){const a=zuf()*6.28,q=new T.Group(),l=R*.86;let y=0,dx=0;const nei=.1+zuf()*.25;
    for(let j=0;j<6;j++){const m=new T.Mesh(new T.CylinderGeometry(.28-.03*j,.33-.03*j,1.9,6),mat('#8a6a45'));m.position.set(dx,y+.9,0);m.rotation.z=-nei*j*.25;q.add(m);y+=1.75;dx+=nei*j*.35}
    for(let j=0;j<9;j++){const w=j/9*6.28,b=new T.Mesh(new T.ConeGeometry(.62,5,3,3),mat(j%2?'#2f8a3e':'#45a548',{side:T.DoubleSide,flatShading:true}));b.scale.z=.14;const e=new T.Group();b.rotation.x=1.85;b.position.set(0,-.35,2.2);e.rotation.y=w;e.position.set(dx,y,0);e.add(b);q.add(e)}
    q.position.set(x+Math.cos(a)*l,1.1,z+Math.sin(a)*l);q.rotation.y=zuf()*6;q.scale.setScalar(.8+zuf()*.6);szene.add(q)}}
{ const g=new T.Group();for(let i=0;i<6;i++){const m=new T.Mesh(new T.CylinderGeometry(4.6-.4*i-.4,4.6-.4*i,5,20),mat(i%2?'#ffffff':'#e5484d'));m.position.y=i*5;g.add(m)}
  const k=new T.Mesh(new T.CylinderGeometry(1.7,1.7,3,12),mat('#ffe9a0',{emissive:'#ffd75e',emissiveIntensity:.7}));k.position.y=29;const d=new T.Mesh(new T.ConeGeometry(2.8,3,14),mat('#e5484d'));d.position.y=32;g.add(k,d);g.position.set(235,6,-325);szene.add(g)}
const boote=[[-150,-420,'#ffffff'],[210,-190,'#f2cf3a'],[-260,60,'#e5484d'],[250,330,'#ffffff']].map(([x,z,f])=>{const g=new T.Group(),s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(3.6,1.4,4.6,.6);s.quadraticCurveTo(2.4,7,0,12);
  const b=new T.Mesh(new T.SphereGeometry(1,16,10,0,6.3,1.57,1.57),mat('#fff'));b.scale.set(5.4,1.5,1.5);b.position.y=1;g.add(b);const m=mat(f,{side:T.DoubleSide});const a=new T.Mesh(new T.ShapeGeometry(s),m);a.position.y=2;a.rotation.y=.35;g.add(a);const c=new T.Mesh(new T.ShapeGeometry(s),mat('#fff',{side:T.DoubleSide}));c.scale.set(-.75,.8,1);c.position.y=2;c.rotation.y=.35;g.add(c);g.position.set(x,0,z);szene.add(g);return g});
const moewen=[...Array(7)].map((_,i)=>{const g=new T.Group(),f=[1,-1].map(s=>{const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute([0,0,-.18,0,0,.18,s*.75,.14,0, s*.75,.14,-.02,0,0,.12,s*1.5,-.02,.2],3));b.computeVertexNormals();const m=new T.Mesh(b,mat('#fff',{side:T.DoubleSide,emissive:'#99aab2',emissiveIntensity:.35}));g.add(m);return m});szene.add(g);return{g,f,i}});

/* ---------- Raceboard mit Segel und Surfer ---------- */
function segelBild(a,b,c,nr){const k=document.createElement('canvas');k.width=512;k.height=1024;const x=k.getContext('2d');x.fillStyle='#fbfdff';x.fillRect(0,0,512,1024);
  const st=(f,y0,y1,y2,y3)=>{x.fillStyle=f;x.beginPath();x.moveTo(0,y0);x.lineTo(512,y1);x.lineTo(512,y2);x.lineTo(0,y3);x.fill()};
  st(a,0,0,250,340);st(b,340,250,330,440);st(c,1024,1024,800,890);x.fillStyle='#9fd6e6';x.fillRect(60,520,390,230);x.strokeStyle='#ffffffcc';x.lineWidth=2;for(let i=0;i<9;i++){x.beginPath();x.moveTo(60+i*48,520);x.lineTo(60+i*48,750);x.stroke();x.beginPath();x.moveTo(60,520+i*28);x.lineTo(450,520+i*28);x.stroke()}
  x.strokeStyle='#17313b';x.lineWidth=5;for(const y of[130,265,400,505,765,900]){x.beginPath();x.moveTo(0,y+40);x.lineTo(512,y-20);x.stroke()}
  x.fillStyle='#17313b';x.fillRect(0,0,30,1024);x.font='900 italic 120px sans-serif';x.fillStyle='#fff';x.save();x.translate(90,250);x.scale(1.2,.8);x.fillText(nr,0,0);x.restore();
  const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const glied=(r,m,r2=r)=>{const g=new T.CylinderGeometry(r2,r,1,10);g.translate(0,.5,0);const o=new T.Mesh(g,m);const k=new T.Mesh(new T.SphereGeometry(r,10,8),m);o.add(k);o.userData.k=k;return o};
const _d=V(),_o=V(0,1,0);function leg(o,a,b){_d.subVectors(b,a);const l=_d.length();o.position.copy(a);o.quaternion.setFromUnitVectors(_o,_d.divideScalar(l||1));o.scale.set(1,l,1);o.userData.k.scale.y=1/l}
function gelenk(a,b,l1,l2,pol){const d=V().subVectors(b,a);let l=d.length();d.normalize();l=Math.min(l,l1+l2-.001);const x=(l1*l1-l2*l2+l*l)/(2*l),h=Math.sqrt(Math.max(0,l1*l1-x*x));const p=pol.clone().addScaledVector(d,-pol.dot(d)).normalize();return a.clone().addScaledVector(d,x).addScaledVector(p,h)}
const UN=10,VN=16;
class Surfer{
  constructor(f){const g=this.g=new T.Group();szene.add(g);
    // Brett 3,80 × 0,68 m
    const L=3.8,p=[],ix=[],c=[],S=26,Q=10,cw=new T.Color('#fdfefe'),cf=new T.Color(f[0]),cg=new T.Color(f[1]);
    for(let i=0;i<=S;i++){const u=i/S,z=(u-.5)*L,b=.34*Math.pow(Math.sin(Math.PI*klemm(.04+u*.86,0,1)),.55)*(u>.93?1-(u-.93)*4:1),rock=.20*Math.pow(1-u,4)+.02*u*u;
      for(let k=0;k<Q;k++){const a=k/Q*2*Math.PI,x=Math.cos(a),y=Math.sin(a);p.push(b*Math.sign(x)*Math.pow(Math.abs(x),.7),rock+.085*Math.sign(y)*Math.pow(Math.abs(y),.8),z);
        const s=y<0?cf:(u<.2?cf:u<.27?cg:u>.9?cf:cw);c.push(s.r,s.g,s.b)}}
    for(let i=0;i<S;i++)for(let k=0;k<Q;k++){const a=i*Q+k,b=i*Q+(k+1)%Q;ix.push(a,b,a+Q,b,b+Q,a+Q)}
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(p,3));bg.setAttribute('color',new T.Float32BufferAttribute(c,3));bg.setIndex(ix);bg.computeVertexNormals();
    g.add(new T.Mesh(bg,new T.MeshStandardMaterial({vertexColors:true,roughness:.35,side:T.DoubleSide})));
    const dunkel=mat('#1b2b31',{roughness:.9}),pad=new T.Mesh(new T.BoxGeometry(.46,.012,1.25),dunkel);pad.position.set(0,.088,.72);g.add(pad);
    const schiene=new T.Mesh(new T.BoxGeometry(.05,.014,.7),dunkel);schiene.position.set(0,.088,-.4);g.add(schiene);
    this.schwert=new T.Mesh(new T.BoxGeometry(.03,.62,.26),mat(f[1]));this.schwert.geometry.translate(0,-.31,0);this.schwert.position.set(0,0,.08);g.add(this.schwert);
    const fin=new T.Mesh(new T.BoxGeometry(.02,.4,.13),dunkel);fin.position.set(0,-.24,1.62);fin.rotation.x=.3;g.add(fin);
    // Rigg
    this.rigg=new T.Group();this.rigg.position.set(0,.09,-.35);g.add(this.rigg);this.dreh=new T.Group();this.rigg.add(this.dreh);
    const mast=new T.Mesh(new T.CylinderGeometry(.014,.026,4.85,8),dunkel);mast.position.y=2.42;this.dreh.add(mast);
    const n=(UN+1)*(VN+1),uv=[],si=[];for(let j=0;j<=VN;j++)for(let i=0;i<=UN;i++)uv.push(i/UN,j/VN);
    for(let j=0;j<VN;j++)for(let i=0;i<UN;i++){const a=j*(UN+1)+i;si.push(a,a+1,a+UN+1,a+1,a+UN+2,a+UN+1)}
    this.sg=new T.BufferGeometry();this.sg.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));this.sg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));this.sg.setIndex(si);
    const tx=segelBild(...f);this.dreh.add(new T.Mesh(this.sg,new T.MeshStandardMaterial({map:tx,side:T.DoubleSide,roughness:.55,emissiveMap:tx,emissive:'#fff',emissiveIntensity:.16})));
    for(const s of[1,-1]){const k=new T.CatmullRomCurve3([V(0,1.42,-.06),V(s*.2,1.41,.35),V(s*.27,1.39,1.1),V(s*.14,1.37,1.85),V(0,1.36,2.2)]);this.dreh.add(new T.Mesh(new T.TubeGeometry(k,18,.018,6),dunkel))}
    // Surfer
    const haut=mat('#d99a6c'),neo=mat('#16323d',{roughness:.6}),neo2=mat(f[0],{roughness:.6}),w=mat(f[1],{roughness:.8});this.k={};
    const G=(n,r,m,r2)=>{this.k[n]=glied(r,m,r2);g.add(this.k[n])};
    for(const s of['l','r']){G('os'+s,.085,neo,.068);G('us'+s,.066,neo,.045);G('oa'+s,.052,neo2,.043);G('ua'+s,.042,haut,.032);
      const fu=new T.Mesh(new T.BoxGeometry(.1,.07,.26),dunkel);this.k['f'+s]=fu;g.add(fu);const h=new T.Mesh(new T.SphereGeometry(.05,8,8),haut);this.k['h'+s]=h;g.add(h)}
    G('bauch',.135,neo,.13);G('brust',.168,w,.155);G('hals',.055,haut,.05);
    const kopf=this.kopf=new T.Group();const ge=new T.Mesh(new T.SphereGeometry(.118,18,14),haut);ge.scale.set(.88,1.1,1);const he=new T.Mesh(new T.SphereGeometry(.135,18,12,0,6.3,0,1.6),mat(f[0],{roughness:.3}));he.position.y=.025;he.scale.set(.95,1.05,1.05);const br=new T.Mesh(new T.BoxGeometry(.19,.05,.05),mat('#0c1a20',{roughness:.1}));br.position.set(0,.01,-.105);kopf.add(ge,he,br);g.add(kopf);
    Object.assign(this,{x:0,z:0,h:0,v:0,lenk:0,dicht:.6,seite:1,seg:.5,roll:0,nick:0,hang:.4,y:0,pump:0,sturz:0,stau:0,f:1,p:Math.random()*9,marke:0,fertig:0,yv:0});}
  setze(x,z,h){Object.assign(this,{x,z,h,v:0,lenk:0,sturz:0,stau:0,marke:0,fertig:0,pump:0});this.seite=norm(-h)>=0?1:-1}
  /* Physik eines Raceboards: Polare nach Windwinkel, Segelstellung, Pumpen */
  schritt(dt,ein,echt,t){const rel=norm(0-this.h),al=Math.abs(rel)/GR;this.al=al;
    this.lenk+=(klemm(ein.lenk||0,-1,1)-this.lenk)*Math.min(1,dt*5);
    this.gut=tab([[0,1],[45,.94],[70,.74],[90,.58],[120,.36],[150,.16],[180,.06]],al);
    this.dicht+=((ein.dicht==null||!echt?this.gut:ein.dicht)-this.dicht)*Math.min(1,dt*5);
    const boe=1+.10*Math.sin(t*.37+this.p)+.06*Math.sin(t*.93+this.p*2),max=[5,8,11][st.wind];this.boe=boe;
    let pol=tab([[0,-.06],[28,.0],[40,.44],[47,.60],[60,.78],[90,.96],[112,1],[135,.92],[160,.72],[180,.62]],al); if(!echt)pol=Math.max(pol,.55);
    const ab=this.dicht-this.gut,trimm=ab<0?Math.max(0,1+ab*1.7):Math.max(.45,1-ab*.9);this.trimm=trimm;
    if(ein.pump)this.pump=Math.min(1,this.pump+.5);this.pump*=Math.exp(-dt*.7);
    let ziel=max*pol*trimm*boe*this.f*(1+this.pump*[.3,.18,.08][st.wind])*(1-.16*Math.abs(this.lenk));
    if(this.sturz>0){this.sturz-=dt;ziel=0;this.v*=Math.exp(-dt*2.5);if(this.sturz<=0){this.h=this.seite*-75*GR;this.stau=0}}
    this.v+=(ziel-this.v)*Math.min(1,dt*(ziel>this.v?.55:.4));
    if(this.sturz<=0)this.h=norm(this.h+this.lenk*dt*(.55+.55*Math.min(1,this.v/5)));
    this.x+=Math.sin(this.h)*this.v*dt;this.z-=Math.cos(this.h)*this.v*dt;
    for(const[x,z,R]of INSELN){const dx=this.x-x,dz=this.z-z,d=Math.hypot(dx,dz),m=R*1.12+6;if(d<m){this.x=x+dx/d*m;this.z=z+dz/d*m;this.v*=1-dt;this.anInsel=1}}
    if(echt&&!this.bot){this.stau=al<30&&this.v<1.1?this.stau+dt:0;if(this.stau>4&&this.sturz<=0){this.sturz=3;this.stau=0;return'sturz'}}}
  zeichne(dt,t){const{g}=this,rel=norm(-this.h),sz=Math.abs(rel)>172*GR||Math.abs(rel)<7*GR?this.seite:(rel>0?1:-1); // seite: Wind von rechts = 1 → Surfer rechts, Segel links
    if(Math.sign(this.seite)!==sz||Math.abs(this.seite)<1)this.seite=klemm(this.seite+sz*dt*2.6,-1,1);const s=this.seite,si=s>=0?1:-1;
    const sn=Math.sin(this.h),cs=Math.cos(this.h),W=(l,q)=>wellenHoehe(this.x+sn*l+cs*q,this.z-cs*l+sn*q,t);
    const vo=W(1.5,0),hi=W(-1.5,0),mi=W(0,0),re=W(0,.45),li=W(0,-.45),gl=klemm((this.v-5)/3,0,1),yz=(vo+hi+mi)/3+.05+gl*.07;
    this.y+=(yz-this.y)*Math.min(1,dt*12);this.nick+=(Math.atan2(vo-hi,3)*.9+gl*.06-this.nick)*Math.min(1,dt*8);
    this.roll+=(Math.atan2(re-li,.9)*.5-this.lenk*.24-this.roll)*Math.min(1,dt*7);
    g.position.set(this.x,this.y,this.z);g.rotation.set(this.nick,-this.h,this.roll,'YXZ');
    this.schwert.position.y=misch(.62,0,klemm((115-this.al)/25,0,1));
    const kraft=klemm(this.trimm*(.35+st.wind*.28)*(this.al>28?1:.2),0,1);this.hang+=(kraft-this.hang)*Math.min(1,dt*2.5);
    const st0=this.sturz>0?Math.min(1,(3-this.sturz)*2.2,this.sturz*1.1):0;
    const auf=misch(82,13,this.dicht)*GR;this.seg+=(auf-this.seg)*Math.min(1,dt*6);
    const zumWind=this.lenk*si; // zum Wind drehen = Rigg nach hinten, abfallen = nach vorn
    this.rigg.rotation.set(.10+zumWind*.20+Math.sin(t*9)*this.pump*.05,0,misch(-s*(.07+this.hang*.17),s*1.5,st0),'ZXY');
    this.dreh.rotation.y=-s*this.seg;
    // Segeltuch: Bauch nach Lee, flattert wenn es zu offen ist
    const P=this.sg.attributes.position.array,killt=klemm(1-this.trimm,0,1)*.8+(this.al<30?.5:0);let i=0;
    for(let j=0;j<=VN;j++){const v=j/VN,y=.32+v*4.5,b=v<.24?misch(1.75,2.18,v/.24):2.18*Math.pow(1-(v-.24)/.76,.72)*(.86+.14*Math.cos(v*3))+.16;
      for(let k=0;k<=UN;k++){const u=k/UN,ba=Math.sin(Math.PI*Math.pow(u,.62))*(.27*(1-.5*v))*(.35+this.hang)+u*u*v*v*.22*b*this.hang;
        P[i++]=-s*ba+killt*u*.16*Math.sin(t*21+u*8+v*6);P[i++]=y+(v<.05?u*.18:0)+(v>.97?-.1*u:0);P[i++]=.03+u*b}}
    this.sg.attributes.position.needsUpdate=true;this.sg.computeVertexNormals();this.sg.computeBoundingSphere();
    // Körper: Füße, Hüfte, Schultern, Hände am Gabelbaum
    this.rigg.updateMatrix();this.dreh.updateMatrix();const M=new T.Matrix4().multiplyMatrices(this.rigg.matrix,this.dreh.matrix),K=this.k,H=this.hang;
    const hv=V(s*.24,1.41,.55).applyMatrix4(M),hh=V(s*.27,1.39,1.12).applyMatrix4(M),bau=V().subVectors(hh,hv).setY(0).normalize();
    const quer=V(-bau.z,0,bau.x).multiplyScalar(-1);if(quer.x*si<0)quer.negate();const m=V().addVectors(hv,hh).multiplyScalar(.5);
    const kn=this.lenk*.05,hu=m.clone().addScaledVector(quer,.36+H*.30).setY(.98-H*.12-Math.abs(this.lenk)*.08),sc=m.clone().addScaledVector(quer,.44+H*.42).setY(1.50-H*.10-Math.abs(this.lenk)*.06);
    hu.z=Math.min(hu.z,1.25);sc.addScaledVector(bau,zumWind*.18);hu.addScaledVector(bau,zumWind*.08);
    const fv=V(s*.13,.13,.28),fh=V(s*.17,.13,.86);if(st0){const q=st0;for(const e of[hu,sc]){e.x+=s*1.1*q;e.y-=(e===sc?1.2:.75)*q}}
    const qh=bau.clone().multiplyScalar(.11),qs=bau.clone().multiplyScalar(.19),hl=hu.clone().sub(qh),hr=hu.clone().add(qh),sl=sc.clone().sub(qs),sr=sc.clone().add(qs);
    const vorn=quer.clone().negate();for(const[n,h0,fu]of[['l',hl,fv],['r',hr,fh]]){const kn=gelenk(h0,fu,.46,.47,vorn);leg(K['os'+n],h0,kn);leg(K['us'+n],kn,fu);K['f'+n].position.copy(fu).add(V(-s*.05,-.01,0));K['f'+n].rotation.y=Math.PI/2+.4*si}
    for(const[n,a,b]of[['l',sl,hv],['r',sr,hh]]){let e=V().subVectors(b,a);if(e.length()>.60)a.addScaledVector(e.normalize(),V().subVectors(b,a).length()-.60);const el=gelenk(a,b,.31,.30,V(0,-1,0));leg(K['oa'+n],a,el);leg(K['ua'+n],el,b);K['h'+n].position.copy(b)}
    const mt=hu.clone().lerp(sc,.45);leg(K.bauch,hu,mt);leg(K.brust,mt,sc.clone().lerp(mt,.12));const ko=sc.clone().add(V(0,.27,0)).addScaledVector(vorn,.05);leg(K.hals,sc,ko);this.kopf.position.copy(ko);this.kopf.rotation.set(0,-si*-.35*0+Math.atan2(-vorn.x,-vorn.z)*.45,-this.roll*.6);}
}
/* ---------- Kielwasser und Gischt ---------- */
class Spur{constructor(n=70){this.n=n;this.p=[];this.g=new T.BufferGeometry();this.a=new Float32Array(n*3*3);this.c=new Float32Array(n*3);const ix=[];for(let i=0;i<n-1;i++)for(let k=0;k<2;k++){const a=i*3+k;ix.push(a,a+1,a+3,a+1,a+4,a+3)}
    this.g.setAttribute('position',new T.BufferAttribute(this.a,3));this.g.setAttribute('al',new T.BufferAttribute(this.c,1));this.g.setIndex(ix);
    this.m=new T.Mesh(this.g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{zeit:uZeit},vertexShader:'attribute float al;varying float A;varying vec2 q;void main(){A=al;q=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=.0006*gl_Position.w;}',
    fragmentShader:`varying float A;varying vec2 q;float zu(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ra(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(zu(i),zu(i+vec2(1,0)),f.x),mix(zu(i+vec2(0,1)),zu(i+vec2(1,1)),f.x),f.y);}
     void main(){float n=ra(q*5.)*.6+ra(q*13.)*.4;gl_FragColor=vec4(vec3(.95,.99,1.),clamp(A*1.5-n*(1.25-A),0.,.9));}`}));this.m.frustumCulled=false;szene.add(this.m)}
  neu(s,t){const p=this.p,x=s.x-Math.sin(s.h)*1.5,z=s.z+Math.cos(s.h)*1.5;if(!p.length||Math.hypot(p[0].x-x,p[0].z-z)>.55){p.unshift({x,z,h:s.h,t,v:s.v});if(p.length>this.n)p.pop()}
    for(let i=0;i<this.n;i++){const q=p[Math.min(i,p.length-1)]||{x,z,h:s.h,t,v:0},al=t-q.t,b=.24+al*.42*Math.min(1,q.v/7),c=Math.cos(q.h),d=Math.sin(q.h),st=klemm(q.v/8,0,1)*klemm(1-al/5.5,0,1)*(i>=p.length-1?0:1);
      for(let k=0;k<3;k++){const o=(i*3+k)*3,e=(k-1)*b,X=q.x+c*e,Z=q.z+d*e;this.a[o]=X;this.a[o+1]=wellenHoehe(X,Z,t)+.035;this.a[o+2]=Z;this.c[i*3+k]=k===1?st:0}}
    this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=true}}
const GN=420,gi={p:new Float32Array(GN*3),a:new Float32Array(GN),v:Array.from({length:GN},()=>[0,0,0,0]),i:0};
{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(gi.p,3));g.setAttribute('al',new T.BufferAttribute(gi.a,1));gi.g=g;
 const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{px:{value:1}},vertexShader:'attribute float al;varying float A;uniform float px;void main(){A=al;vec4 p=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(px*(.06+.10*(1.-al))/-p.z,46.);}',fragmentShader:'varying float A;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.),A*.75*smoothstep(.5,.1,d));}'}));m.frustumCulled=false;gi.m=m;szene.add(m)}
function gischt(s,n,k=1){const sn=Math.sin(s.h),cs=Math.cos(s.h);for(let j=0;j<n;j++){const i=gi.i=(gi.i+1)%GN,q=Math.random()<.5?-1:1,l=misch(.9,-1.7,Math.random()),v=gi.v[i];gi.p.set([s.x+sn*l+cs*q*.32,s.y+.03,s.z-cs*l+sn*q*.32],i*3);
  const a=q*(.6+Math.random()*1.5)*k,b=s.v*(.25+Math.random()*.4);v[0]=sn*b+cs*a;v[1]=(.7+Math.random()*1.7)*k;v[2]=-cs*b+sn*a;v[3]=.55+Math.random()*.5;gi.a[i]=1}}

/* ---------- Regatta: Startlinie, Tonnen, Ziel ---------- */
const MARKEN=[{n:'Luvtonne',x:0,z:-230,f:'#e5484d'},{n:'Raumtonne',x:-165,z:-110,f:'#f2cf3a'},{n:'Leetonne',x:0,z:30,f:'#3f8ee8'},{n:'Ziel',x:115,z:5,f:'#46b37b',ziel:1}];
const tonne=(x,z,f,h=2.6)=>{const g=new T.Group(),m=mat(f,{roughness:.35}),a=new T.Mesh(new T.CylinderGeometry(h*.27,h*.42,h,20),m),b=new T.Mesh(new T.TorusGeometry(h*.42,h*.09,8,22),mat('#fff'));a.position.y=h*.45;b.rotation.x=1.57;b.position.y=h*.1;const c=new T.Mesh(new T.CylinderGeometry(h*.315,h*.345,h*.2,20),mat('#fff'));c.position.y=h*.55;g.add(a,b,c);g.position.set(x,0,z);szene.add(g);return g};
const flagge=(x,z,f)=>{const g=tonne(x,z,f,1.5),p=new T.Mesh(new T.CylinderGeometry(.04,.04,4),mat('#fff'));p.position.y=2;const s=new T.Mesh(new T.PlaneGeometry(1.5,.95),mat(f,{side:T.DoubleSide}));s.position.set(0,3.4,.78);s.rotation.y=1.57;g.add(p,s);return g};
const tonnen=[];for(const m of MARKEN)if(m.ziel){tonnen.push(flagge(m.x,m.z-10,m.f),flagge(m.x,m.z+10,m.f))}else tonnen.push(tonne(m.x,m.z,m.f,3.2));
tonnen.push(flagge(-13,0,'#ff8a1f'),flagge(24,0,'#ff8a1f'));
const strahl=new T.Mesh(new T.CylinderGeometry(1.1,1.1,60,20,1,true),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{f:{value:new T.Color('#f2cf3a')},zeit:uZeit},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 f;uniform float zeit;varying vec2 u;void main(){gl_FragColor=vec4(f,pow(1.-u.y,1.6)*(.5+.12*sin(zeit*4.-u.y*20.)));}'}));strahl.position.y=30;szene.add(strahl);

const ich=new Surfer(['#e5484d','#f2cf3a','#3f8ee8','D 1']);
const gegner=[['Lena',['#9b5de5','#ffffff','#46b37b','D 7'],.93],['Jonas',['#46b37b','#f2cf3a','#17313b','D 24'],.87],['Mia',['#ff8a1f','#3f8ee8','#e5484d','D 88'],.80]].map(([n,f,k])=>{const s=new Surfer(f);s.name=n;s.f=s.grund=k;s.bot=1;return s});ich.name='Du';
const spuren=[ich,...gegner].map(()=>new Spur());
/* Steuerung der Gegner: kreuzen, wenn die Tonne im Wind liegt */
function botEin(s,echt){const m=MARKEN[s.marke];if(!m)return{lenk:.0};const ab=[7,-3,4][gegner.indexOf(s)]||5;let b=Math.atan2(m.x+(m.ziel?0:ab*.6)-s.x,-(m.z-(s.marke===0?4:0)-s.z));
  if(echt&&Math.abs(b)<46*GR){if(!s.bug)s.bug=s.h>=0?1:-1;const and=b-s.bug*-47*GR;if(s.bug>0?b<-44*GR:b>44*GR)s.bug*=-1;if(Math.hypot(s.x,0)>75&&Math.sign(s.x)===s.bug)s.bug*=-1;b=s.bug*47*GR}else s.bug=0;
  let l=norm(b-s.h);if(Math.abs(l)>2.9)l=2.9*(s.seite||1);for(const o of[ich,...gegner])if(o!==s){const dx=o.x-s.x,dz=o.z-s.z,d=Math.hypot(dx,dz);if(d<5){const q=dx*Math.cos(s.h)+dz*Math.sin(s.h);l-=(q>=0?1:-1)*(5-d)*.12}}return{lenk:klemm(l*1.8,-1,1)}}

/* ---------- Ton: Wind, Wasser, Signale ---------- */
let ac,laut,wi,wa;function tonAn(){try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
  if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}laut=ac.createGain();laut.connect(ac.destination);const b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=.97*l+.03*(Math.random()*2-1);d[i]=l*5}
    const q=(ty,f,Q)=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;const fi=ac.createBiquadFilter();fi.type=ty;fi.frequency.value=f;fi.Q.value=Q;const g=ac.createGain();g.gain.value=0;s.connect(fi).connect(g).connect(laut);s.start(0,Math.random()*2);return{fi,g}};wi=q('bandpass',420,1.4);wa=q('highpass',700,.4)}
  if(ac.state!=='running')ac.resume();laut.gain.value=st.ton?.8:0}
function klang(fs,d=.9,typ='triangle',v=.16,ab=.11){if(!ac||!st.ton)return;fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*ab;o.type=typ;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(laut);o.start(t);o.stop(t+d+.05)})}
const tute=(f=262,d=.35)=>klang([f,f*1.26,f*1.5],d,'sawtooth',.09,0);

/* ---------- Kamera: Körper erkennen ---------- */
const POSE={an:false,netz:null,strom:null,letzt:-1,lm:null,ein:{lenk:0,dicht:null,pump:false},mitte:null,gross:.3,da:0,hoch:0,hand:null};
const LINIEN=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24]];
async function poseStart(){POSE.an=true;document.body.classList.add('kam','einmessen');const info=t=>$('kamInfo').textContent=t,v=$('video');
  try{ info('Kamera wird gestartet …');if(!navigator.mediaDevices)throw{name:'x',message:'Dieser Browser hat keinen Kamera-Zugriff.'};
    POSE.strom=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});if(!POSE.an){poseStop();return false}
    v.srcObject=POSE.strom;await v.play().catch(()=>{});
    if(!POSE.netz){info('Körper-Erkennung wird geladen …');const basis=new URL('../tischharfe/kopf/',location.href).href,vis=await import(basis+'vision_bundle.mjs'),fs=await vis.FilesetResolver.forVisionTasks(basis+'wasm');
      const o=d=>({baseOptions:{modelAssetPath:new URL('modell/pose_landmarker_lite.task',location.href).href,delegate:d},runningMode:'VIDEO',numPoses:1});
      try{POSE.netz=await vis.PoseLandmarker.createFromOptions(fs,o('GPU'))}catch(e){POSE.netz=await vis.PoseLandmarker.createFromOptions(fs,o('CPU'))}}
    if(!POSE.an){poseStop();return false}
    return true
  }catch(e){poseStop();const m={NotAllowedError:'Die Kamera ist nicht erlaubt. Erlaube sie in den Einstellungen des Browsers und tippe noch einmal.',NotFoundError:'Ich finde keine Kamera.',NotReadableError:'Eine andere App benutzt gerade die Kamera.'};$('wahlInfo').textContent=m[e&&e.name]||'Die Kamera startet nicht: '+((e&&e.message)||e);return false}}
function poseStop(){POSE.an=false;POSE.strom&&POSE.strom.getTracks().forEach(t=>t.stop());POSE.strom=null;$('video').srcObject=null;POSE.lm=null;POSE.mitte=null;document.body.classList.remove('kam','einmessen');$('kamInfo').textContent=''}
/* Aus den Körperpunkten: Lehnen = steuern, Arme anziehen = Segel dicht, schnelle Arme = pumpen, beide Hände hoch = weiter */
const sicht=p=>p&&(p.visibility==null||p.visibility>.45)&&p.x>-.03&&p.x<1.03&&p.y<1.05;
function poseLesen(lm,welt,jetzt){const dt=klemm((jetzt-(POSE.vorh||jetzt))/1000,.01,.25);POSE.vorh=jetzt;const a=lm[11],b=lm[12],n=lm[0];
  if(!sicht(a)||!sicht(b)){return}POSE.da=jetzt;const sm=(a.x+b.x)/2,sb=Math.hypot(a.x-b.x,(a.y-b.y)*.75),x=(sm+n.x)/2;POSE.x=x;POSE.sb=sb;const g=Math.min(1,dt*3);POSE.xm=POSE.xm==null||Math.abs(POSE.xm-x)>.25?x:misch(POSE.xm,x,g);POSE.sm=POSE.sm==null?sb:misch(POSE.sm,sb,g);
  if(!POSE.mitte)return;const w=-(x-POSE.mitte.x)/POSE.gross,voll=st.weite/100*1.5,tot=.07;let l=Math.abs(w)<tot?0:(w-Math.sign(w)*tot)/(voll-tot);l=klemm(l,-1,1);
  POSE.ein.lenk+=(Math.sign(l)*Math.pow(Math.abs(l),1.25)-POSE.ein.lenk)*Math.min(1,dt*11);
  const arm=[];for(const[s,e,h]of[[11,13,15],[12,14,16]])if(sicht(lm[h])&&sicht(lm[e])&&welt){const S=welt[s],E=welt[e],H=welt[h],u=[S.x-E.x,S.y-E.y,S.z-E.z],q=[H.x-E.x,H.y-E.y,H.z-E.z],c=(u[0]*q[0]+u[1]*q[1]+u[2]*q[2])/(Math.hypot(...u)*Math.hypot(...q)||1);arm.push(Math.acos(klemm(c,-1,1))/GR)}
  if(arm.length){const w=arm.reduce((s,v)=>s+v)/arm.length,d=klemm((155-w)/90,0,1);POSE.ein.dicht=POSE.ein.dicht==null?d:misch(POSE.ein.dicht,d,Math.min(1,dt*6))}else POSE.ein.dicht=null;
  // Pumpen: Hände bewegen sich schnell gegenüber den Schultern
  const hs=[15,16].filter(i=>sicht(lm[i]));if(hs.length){const m=hs.reduce((s,i)=>[s[0]+(lm[i].x-sm)/hs.length,s[1]+(lm[i].y-(a.y+b.y)/2)/hs.length],[0,0]);if(POSE.hand&&POSE.hand.n===hs.length){const v=Math.hypot(m[0]-POSE.hand.m[0],m[1]-POSE.hand.m[1])/POSE.gross/dt;POSE.hv=misch(POSE.hv||0,v,.5);if(POSE.hv>2.4&&jetzt-(POSE.pz||0)>450){POSE.pz=jetzt;POSE.ein.pump=true}}POSE.hand={m,n:hs.length}}else POSE.hand=null;
  const hoch=sicht(lm[15])&&sicht(lm[16])&&lm[15].y<n.y-.02&&lm[16].y<n.y-.02;POSE.hoch=hoch?POSE.hoch+dt:0}
function poseBild(jetzt){if(!POSE.an||!POSE.strom)return;const v=$('video');if(!POSE.netz&&v.readyState>1||POSE.netz&&v.readyState>1&&v.currentTime!==POSE.letzt&&jetzt-(POSE.zt||0)>42){POSE.letzt=v.currentTime;POSE.zt=jetzt;
    if(POSE.netz){try{const r=POSE.netz.detectForVideo(v,jetzt);POSE.lm=r.landmarks[0]||null;if(POSE.lm)poseLesen(POSE.lm,r.worldLandmarks&&r.worldLandmarks[0],jetzt)}catch(e){}}
    const c=$('kamBild'),x=c.getContext('2d'),W=c.width,H=c.height;x.save();x.translate(W,0);x.scale(-1,1);const q=v.videoWidth/v.videoHeight,B=q>W/H?H*q:W,D=B/q,ox=(W-B)/2,oy=(H-D)/2;x.drawImage(v,ox,oy,B,D);x.fillStyle='#04303f55';x.fillRect(0,0,W,H);
    if(POSE.mitte){const m=ox+POSE.mitte.x*B;x.strokeStyle='#ffffffaa';x.setLineDash([6,6]);x.lineWidth=2;x.beginPath();x.moveTo(m,0);x.lineTo(m,H);x.stroke();x.setLineDash([])}
    if(POSE.lm&&jetzt-POSE.da<400){const P=i=>[ox+POSE.lm[i].x*B,oy+POSE.lm[i].y*D];x.lineCap='round';x.lineWidth=7;x.strokeStyle='#f2cf3a';for(const[a,b]of LINIEN)if(sicht(POSE.lm[a])&&sicht(POSE.lm[b])){x.beginPath();x.moveTo(...P(a));x.lineTo(...P(b));x.stroke()}x.fillStyle='#e5484d';for(const i of[0,15,16])if(sicht(POSE.lm[i])){x.beginPath();x.arc(...P(i),8,0,7);x.fill()}}
    x.restore()}
  if(jetzt-POSE.da>700){POSE.ein.lenk*=.9;POSE.ein.dicht=null;POSE.hoch=0;if(POSE.mitte)$('kamInfo').textContent='Ich sehe dich nicht'}else if(POSE.mitte)$('kamInfo').textContent=''}
const mitteSetzen=()=>{POSE.mitte={x:POSE.xm};POSE.gross=Math.max(.13,POSE.sm)};

/* ---------- Ablauf ---------- */
const S={phase:'menue',zeit:0,lauf:0,start:0,frei:0,best:0,strecke:0};
let mT;function melde(t,ms=2200){const m=$('meldung');m.textContent=t;m.classList.add('an');clearTimeout(mT);mT=setTimeout(()=>m.classList.remove('an'),ms)}
const warte=ms=>new Promise(r=>setTimeout(r,ms)), zeitText=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const INFO=()=>(st.art==='regatta'?'Regatta: um Luvtonne, Raumtonne und Leetonne ins Ziel, gegen drei andere. ':'Freie Fahrt: surfen, wohin du willst, ohne Zeit. ')+(st.stufe==='leicht'?'Du lenkst nur durch Lehnen, das Segel stellt sich selbst ein.':'Gegen den Wind musst du kreuzen. Mit den Armen stellst du das Segel ein.');
function menueZeigen(){document.querySelectorAll('[data-w]').forEach(b=>b.setAttribute('aria-pressed',String(st[b.dataset.w])===b.dataset.v));$('wahlInfo').textContent=INFO();$('weite').value=st.weite;hoch=WH[st.wind];$('bTon').textContent=st.ton?'Ton aus':'Ton an'}
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{st[b.dataset.w]=b.dataset.w==='wind'?+b.dataset.v:b.dataset.v;merke();menueZeigen()});
$('weite').oninput=e=>{st.weite=+e.target.value;merke()};
let gang=0,wach;
async function los(mitKam){const g=++gang;tonAn();try{wach=await navigator.wakeLock?.request('screen')}catch(e){}
  if(g!==gang)return;S.phase='warten';document.body.classList.remove('menue');$('ergebnis').hidden=true;aufstellen();
  if(mitKam&&!(POSE.an&&POSE.netz&&POSE.strom)){const ok=await poseStart();if(g!==gang)return;if(!ok){const t=$('wahlInfo').textContent;ende();$('wahlInfo').textContent=t;return}}
  if(mitKam){document.body.classList.add('einmessen');POSE.mitte=null;let seit=0;while(g===gang){const da=performance.now()-POSE.da<300;$('kamInfo').textContent=da?'Gut so. Bleib gerade und halte die Hände wie an einer Stange vor dir.':'Kopf, Schultern und Hände sollen im Bild sein. Geh etwas zurück.';if(!da)seit=0;else if(!seit)seit=performance.now();else if(performance.now()-seit>1800)break;await warte(100)}
    if(g!==gang)return}
  const z=$('zaehler');z.hidden=false;for(const n of[3,2,1]){z.textContent=n;tute(262,.25);if(mitKam)$('kamInfo').textContent='';await warte(1000);if(g!==gang){return}}if(mitKam&&POSE.x!=null)mitteSetzen();
  document.body.classList.remove('einmessen');z.hidden=true;tute(523,1.1);S.phase='surfen';S.start=S.lauf;S.strecke=0;S.best=0;ich.v=2.5;
  melde(st.art==='regatta'?(st.stufe==='echt'?'Start! Zur Luvtonne im Zickzack gegen den Wind':'Start! Zuerst zur roten Luvtonne'):'Gute Fahrt! Lehn dich nach links oder rechts',3600)}
function aufstellen(){hoch=WH[st.wind];hand.lenk=0;hand.dicht=.6;hand.pump=false;T0.l=T0.r=T0.auf=T0.zu=0;const e=st.stufe==='echt';ich.setze(8,14,e?50*GR:20*GR);gegner.forEach((s,i)=>{s.setze([-6,1,17][i],[13,16,12][i],e?[-50,50,50][i]*GR:[10,5,-10][i]*GR);s.g.visible=st.art==='regatta';s.bug=0});if(st.art!=='regatta')ich.setze(8,14,80*GR);spuren.forEach(s=>s.p.length=0);kamZiel=null}
function ende(){gang++;poseStop();$('zaehler').hidden=true;$('ergebnis').hidden=true;S.phase='menue';document.body.classList.add('menue');try{wach&&wach.release()}catch(e){}menueZeigen();aufstellen();ich.setze(-20,-40,100*GR);if(wi){wi.g.gain.value=0;wa.g.gain.value=0}}
function gewonnen(){S.phase='ergebnis';const alle=[ich,...gegner].map(s=>{const o={n:s.name,t:s.fertig};if(!s.fertig){let r=0,x=s.x,z=s.z;for(let i=s.marke;i<MARKEN.length;i++){r+=Math.hypot(MARKEN[i].x-x,MARKEN[i].z-z);x=MARKEN[i].x;z=MARKEN[i].z}o.t=S.lauf-S.start+r/Math.max(3,s.v);o.ca=1}return o}).sort((a,b)=>a.t-b.t),pl=alle.findIndex(a=>a.n==='Du')+1;
  $('eTitel').textContent=['','Gewonnen!','Zweiter Platz','Dritter Platz','Im Ziel'][pl];$('eListe').replaceChildren(...alle.map(a=>{const l=document.createElement('li');l.textContent=`${a.n}  ${a.ca?'etwa ':''}${zeitText(a.t)}`;if(a.n==='Du')l.className='ich';return l}));
  const k=`bestzeit-${st.stufe}-${st.wind}`,alt=st[k],neu=!alt||ich.fertig<alt;if(neu){st[k]=ich.fertig;merke()}$('eTipp').textContent=(neu?'Das ist deine Bestzeit. ':`Deine Bestzeit: ${zeitText(alt)}. `)+(POSE.an?'Beide Hände hoch: gleich nochmal.':'');$('ergebnis').hidden=false;$('eNochmal').focus();klang(pl===1?[523,659,784,1047,1319]:[523,659,784],1.4,'triangle',.2,.13)}
$('startKam').onclick=()=>los(true);$('startOhne').onclick=()=>los(false);$('bEnde').onclick=ende;$('eMenue').onclick=ende;const nochmal=()=>los(POSE.an);$('eNochmal').onclick=nochmal;
$('bSicht').onclick=e=>{st.sicht=(st.sicht+1)%3;merke();kamZiel=null;melde(['Ansicht: von hinten','Ansicht: aus deinen Augen','Ansicht: vom Begleitboot'][st.sicht],1300);e.currentTarget.blur()};
$('bMitte').onclick=e=>{if(POSE.x!=null)mitteSetzen();melde('Mitte neu gesetzt',1200);e.currentTarget.blur()};$('bTon').onclick=e=>{st.ton=!st.ton;merke();tonAn();menueZeigen();e.currentTarget.blur()};
/* Tasten, SoundWhacker (1–5) und Finger */
const T0={l:0,r:0,auf:0,zu:0},hand={lenk:0,dicht:.6,pump:false,an:false};
const TK={ArrowLeft:'l',KeyA:'l',Digit1:'l',Numpad1:'l',ArrowRight:'r',KeyD:'r',Digit5:'r',Numpad5:'r',ArrowUp:'zu',KeyW:'zu',Digit4:'zu',Numpad4:'zu',ArrowDown:'auf',KeyS:'auf',Digit2:'auf',Numpad2:'auf'};
addEventListener('keydown',e=>{if(S.phase==='menue')return;if(e.code==='Escape')return ende();if(S.phase==='ergebnis')return;const k=TK[e.code];if(k){T0[k]=1;hand.an=true;e.preventDefault()}else if(['Space','Digit3','Numpad3'].includes(e.code)){if(e.target.tagName==='BUTTON'&&e.code==='Space')return;if(!e.repeat)hand.pump=true;e.preventDefault()}else if(e.code==='KeyC')$('bSicht').click();else if(e.code==='KeyM')$('bMitte').click()});
addEventListener('keyup',e=>{const k=TK[e.code];if(k)T0[k]=0});addEventListener('blur',()=>{T0.l=T0.r=T0.auf=T0.zu=0});
for(const[i,k]of[['tL','l'],['tR','r'],['tP','p']]){const b=$(i),an=a=>{b.classList.toggle('an',a);if(k==='p'){if(a)hand.pump=true}else{T0[k]=a?1:0;hand.an=true}};b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);an(true)});for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>an(false))}
/* Finger auf dem Meer: linke Bildhälfte = links, rechte = rechts */
$('bild').addEventListener('pointerdown',e=>{if(S.phase!=='surfen'||POSE.an)return;T0[e.clientX<innerWidth/2?'l':'r']=1});for(const n of['pointerup','pointercancel'])$('bild').addEventListener(n,()=>{T0.l=T0.r=0});
document.addEventListener('touchmove',e=>{if(!(e.target.closest&&e.target.closest('#menue')))e.preventDefault()},{passive:false});for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():S.phase!=='menue'&&ac.resume()});

function marken(s){const m=MARKEN[s.marke];if(!m||s.fertig)return;const d=Math.hypot(m.x-s.x,m.z-s.z);if(m.ziel?(Math.abs(s.x-m.x)<2.5&&Math.abs(s.z-m.z)<13):d<(s.bot?12:15)){s.marke++;if(m.ziel){s.fertig=S.lauf-S.start;if(s===ich)gewonnen()}
    else if(s===ich){const n=[[523,659,784],[587,740,880],[659,831,988]][s.marke-1];klang(n);melde([`Luvtonne geschafft! Jetzt nach links zur gelben Raumtonne`,`Super! Weiter zur blauen Leetonne`,`Endspurt! Zwischen den grünen Flaggen durch`][s.marke-1],3000)}}}
/* ---------- Bild für Bild ---------- */
let vorher=performance.now(),kamZiel=null,kb=V(),fps=60,schl=0;const kp=V(),kz=V();
function groesse(){const w=innerWidth,h=innerHeight;gl.setSize(w,h,false);kam.aspect=w/h;kam.fov=w<h?74:60;kam.updateProjectionMatrix();if(S.phase==='menue'&&w>760)kam.setViewOffset(w,h,-w*.17,0,w,h);else kam.clearViewOffset();gi.m.material.uniforms.px.value=h*pixel/Math.tan(kam.fov*GR/2)*.5}
let lw=0,lh=0,lp='';
function takt(dt,jetzt){const t=S.zeit+=dt;S.lauf+=dt;uZeit.value=t;uHoch.value+=(hoch-uHoch.value)*Math.min(1,dt);const echt=st.stufe==='echt',spielt=S.phase==='surfen'||S.phase==='ergebnis';
  poseBild(jetzt);
  const z=(T0.r-T0.l);hand.lenk+=(z-hand.lenk)*Math.min(1,dt*(z?3:7));hand.dicht=klemm(hand.dicht+(T0.zu-T0.auf)*dt*.9,0,1);
  let ein;if(S.phase==='surfen'){const kamera=POSE.an&&POSE.mitte;ein={lenk:klemm((kamera?POSE.ein.lenk:0)+hand.lenk,-1,1),dicht:kamera?POSE.ein.dicht:hand.dicht,pump:hand.pump||POSE.ein.pump};if(ein.pump&&ich.sturz<=0){gischt(ich,10);klang([180,240],.18,'sine',.1,.03)}}
  else if(S.phase==='ergebnis')ein={lenk:Math.sin(t*.3)*.25};else if(S.phase==='menue')ein={lenk:klemm(norm((95+Math.sin(t*.12)*22)*GR-ich.h)*1.5,-1,1)+Math.sin(t*.8)*.12};
  hand.pump=POSE.ein.pump=false;
  if(S.phase==='menue'&&Math.hypot(ich.x+20,ich.z+40)>260)ich.setze(-20,-40,100*GR),kamZiel=null;
  if(ein){const r=ich.schritt(dt,ein,echt&&S.phase==='surfen',t);if(r==='sturz'){melde('Zu nah am Wind – Segel fällt! Gleich geht es weiter',3000);gischt(ich,60,2);klang([200,120],.5,'sine',.2)}}else ich.al=Math.abs(norm(-ich.h))/GR,ich.trimm=.5;
  gegner.forEach(s=>{if(!s.g.visible)return;if(spielt){const ein=botEin(s,echt);if(S.phase==='surfen')s.f=s.grund*(rest(ich)-rest(s)>(echt?70:35)?(echt?.88:.72):1);s.schritt(dt,ein,echt,t)}else{s.al=60;s.trimm=.5}if(S.phase==='surfen')marken(s)});
  if(S.phase==='menue'&&gegner[0].g.visible)gegner.forEach(s=>s.g.visible=false);
  // Nicht durch andere hindurchfahren
  if(spielt)for(const s of gegner)if(s.g.visible){const dx=s.x-ich.x,dz=s.z-ich.z,d=Math.hypot(dx,dz)||1;if(d<2.2){const q=(2.2-d)/d;s.x+=dx*q;s.z+=dz*q}}
  if(S.phase==='surfen'){S.strecke+=ich.v*dt;S.best=Math.max(S.best,ich.v);if(st.art==='regatta')marken(ich);if(ich.anInsel){ich.anInsel=0;if(jetzt-(S.im||0)>5000){S.im=jetzt;melde('Achtung, Strand! Dreh ab')}}
    if(echt&&ich.al<36&&ich.v<3&&jetzt-(S.wm||0)>6000&&ich.sturz<=0&&S.lauf-S.start>3){S.wm=jetzt;melde('Zu nah am Wind! Dreh weg vom roten Feld')}}
  if(S.phase==='ergebnis'&&POSE.an&&POSE.hoch>.8){POSE.hoch=0;nochmal()}
  [ich,...gegner].forEach((s,i)=>{if(!s.g.visible){spuren[i].m.visible=false;return}s.zeichne(dt,t);spuren[i].m.visible=true;spuren[i].neu(s,t);const n=Math.max(0,s.v-3.5)*dt*9*(1+Math.abs(s.lenk)*2);if(s===ich||i<3)gischt(s,Math.floor(n+Math.random()),klemm(s.v/9,.5,1.2))});
  for(let i=0;i<GN;i++){const v=gi.v[i];if(v[3]<=0){gi.a[i]=0;continue}v[3]-=dt;v[1]-=7*dt;gi.p[i*3]+=v[0]*dt;gi.p[i*3+1]+=v[1]*dt;gi.p[i*3+2]+=v[2]*dt;gi.a[i]=klemm(v[3]*1.6,0,1)}gi.g.attributes.position.needsUpdate=gi.g.attributes.al.needsUpdate=true;
  tonnen.forEach((g,i)=>{const p=g.position;p.y=wellenHoehe(p.x,p.z,t)-.1;g.rotation.set(Math.sin(t*1.1+i)*.07,0,Math.cos(t*.9+i)*.07);g.visible=st.art==='regatta'||i<3});boote.forEach((b,i)=>{b.position.y=wellenHoehe(b.position.x,b.position.z,t)*.6;b.position.x+=dt*(i%2?1.4:-1.1);if(Math.abs(b.position.x)>420)b.position.x*=-.99;b.rotation.set(0,i%2?0:Math.PI,Math.sin(t*.8+i)*.05+.08)});
  moewen.forEach(({g,f,i})=>{const a=t*.22+i*.9,r=16+i*5;g.position.set(ich.x+Math.sin(ich.h)*30+Math.cos(a)*r,8+i*1.3+Math.sin(t+i),ich.z-Math.cos(ich.h)*30+Math.sin(a)*r);g.rotation.y=-a+Math.PI;const w=Math.sin(t*6+i*2)*.5*(.4+.6*Math.max(0,Math.sin(t*.5+i)));f[0].rotation.z=w;f[1].rotation.z=-w});
  const m=st.art==='regatta'&&spielt&&MARKEN[ich.marke];strahl.visible=!!m;if(m){strahl.position.set(m.x,28,m.z);strahl.material.uniforms.f.value.set(m.f)}
  kamera(dt,t);uAuge.value.copy(kam.position);uWo.value.set(ich.x,ich.z);anzeige(m,echt);
  if(wi&&ac.state==='running'){const an=spielt||S.phase==='warten'?1:0,z=ac.currentTime;wi.g.gain.setTargetAtTime(an*(.10+st.wind*.05+ich.v*.012)*(ich.boe||1),z,.2);wi.fi.frequency.setTargetAtTime(330+ich.v*38,z,.2);wa.g.gain.setTargetAtTime(an*(.015+Math.pow(ich.v/11,1.6)*.22),z,.15)}}
function kamera(dt,t){const s=ich,sn=Math.sin(s.h),cs=Math.cos(s.h),q=s.seite;let k=1-Math.exp(-dt*3.4);
  if(S.phase==='menue'){const a=s.h+2.35+Math.sin(t*.08)*.3;kp.set(s.x+Math.sin(a)*6.4,2.0+s.y*.6,s.z-Math.cos(a)*6.4);kz.set(s.x,s.y+1.95,s.z);k=1-Math.exp(-dt*5)}
  else if(st.sicht===1){s.kopf.getWorldPosition(kp);kp.y+=.09;kp.x+=sn*.10+cs*q*.10;kp.z+=-cs*.10+sn*q*.10;kz.set(kp.x+sn*8-cs*q*1.0,kp.y-1.3,kp.z-cs*8-sn*q*1.0);k=1}
  else if(st.sicht===2){kp.set(s.x+cs*q*8.5+sn*3,2.3+s.y*.5,s.z+sn*q*8.5-cs*3);kz.set(s.x+sn*1.2,s.y+1.7,s.z-cs*1.2)}
  else{kp.set(s.x-sn*7.4+cs*q*1.7,3.5+s.y*.4,s.z+cs*7.4+sn*q*1.7);kz.set(s.x+sn*5,s.y*.6+1.55,s.z-cs*5)}
  if(!kamZiel){kamZiel=V().copy(kp);kb.copy(kz);k=1}
  if(st.sicht===1&&S.phase!=='menue'){kamZiel.copy(kp);kb.lerp(kz,Math.min(1,dt*14))}else{ // mitfahren, damit nichts ruckelt
    const dx=sn*s.v*dt,dz=-cs*s.v*dt;if(S.phase!=='warten'){kamZiel.x+=dx;kamZiel.z+=dz;kb.x+=dx;kb.z+=dz}kamZiel.lerp(kp,k);kb.lerp(kz,Math.min(1,k*1.6))}
  kam.position.copy(kamZiel);kam.position.y=Math.max(kam.position.y,wellenHoehe(kam.position.x,kam.position.z,t)+.7);kam.up.set(0,1,0);if(st.sicht===1&&S.phase!=='menue'){const r=s.roll*.35;kam.up.set(-cs*r,1,-sn*r).normalize()}kam.lookAt(kb);const eg=st.sicht===1&&S.phase!=='menue';s.kopf.visible=!eg;s.k.hals.visible=!eg;s.k.brust.visible=!eg}
function anzeige(m,echt){if(S.phase==='menue')return;$('kmh').textContent=Math.round(ich.v*3.6);$('gleiten').classList.toggle('an',ich.v>6.2);const g=ich.h/GR;$('kWind').setAttribute('transform',`rotate(${(-g).toFixed(1)})`);
  $('kZiel').style.display=m?'':'none';if(m){const b=Math.atan2(m.x-ich.x,-(m.z-ich.z));$('kZiel').setAttribute('transform',`rotate(${(norm(b-ich.h)/GR).toFixed(1)})`);$('zielText').textContent=`${m.n} · ${Math.round(Math.hypot(m.x-ich.x,m.z-ich.z))} m · Platz ${platz()}`}else $('zielText').textContent=st.art==='regatta'?'':`${(S.strecke/1000).toFixed(2).replace('.',',')} km · schnellste ${Math.round(S.best*3.6)} km/h`;
  if(S.phase!=='ergebnis')$('uhr').textContent=S.phase==='surfen'?zeitText(S.lauf-S.start):'0:00';
  $('segelMesser').style.display=echt?'':'none';if(echt){$('smGut').style.top=klemm((1-(ich.gut||.6))*100-13,0,74)+'%';$('smIst').style.top=(1-ich.dicht)*100+'%';const d=ich.dicht-(ich.gut||.6);$('smText').textContent=Math.abs(d)<.16?'gut':d>0?'mehr auf':'dichter'}
  $('lehnePunkt').style.left=50+ich.lenk*50+'%'}
const rest=s=>{if(s.fertig)return s.fertig-1e6;const m=MARKEN[s.marke];return-s.marke*1e4+Math.hypot(m.x-s.x,m.z-s.z)};const platz=()=>1+gegner.filter(g=>rest(g)<rest(ich)).length;
function bild(jetzt){requestAnimationFrame(bild);if(TEST&&W.halt)return;let dt=(jetzt-vorher)/1000;vorher=jetzt;fps+=(1/Math.max(dt,.001)-fps)*.05;dt=Math.min(dt,.06);
  if(innerWidth!==lw||innerHeight!==lh||S.phase!==lp){lw=innerWidth;lh=innerHeight;lp=S.phase;groesse()}
  // Schwaches Gerät: Auflösung senken
  if(!TEST&&jetzt>4000&&fps<33&&pixel>.8&&!document.hidden){if((schl+=dt)>2){schl=0;pixel=Math.max(.75,pixel*.78);gl.setPixelRatio(pixel);groesse()}}else schl=0;
  takt(dt,jetzt);gl.render(szene,kam)}
const W={S,st,ich,gegner,POSE,T0,hand,MARKEN,takt,poseLesen,mitteSetzen,los,ende,aufstellen,halt:false,male:()=>{groesse();gl.render(szene,kam)}};if(TEST)window.__W=W;
menueZeigen();aufstellen();ich.setze(-20,-40,100*GR);ich.v=8;for(let i=0;i<60;i++)takt(1/30,0);requestAnimationFrame(bild);
