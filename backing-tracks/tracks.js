// Neuer Track: MP3 in diesen Ordner legen, Einzelspuren mit bau/spuren.py nach spuren/<id>/ schreiben und hier vorn einen Block ergänzen.
// spuren = Dateinamen in spuren/<id>/ in der Reihenfolge der Regler (Namen und Farben stehen in SPUREN)
// teile = [Name, [Akkorde je Takt, "C Gsus" = zwei Akkorde im Takt]]; vor = Takte Einzähler
const A=['C','G','Am','F'], mal=(a,n)=>Array.from({length:n},()=>a).flat();
const B=['F','G','Em','Am','F','G','C','C Gsus4','F','G','Em','Am','Dm','Gsus4 G','C','C Gsus4'];
const GA=['G','D','Em','C'], GB=['C','D','Em','Hm','C','G','Am','Dsus4 D','C','D','Em','Hm','C','D','G','G Dsus4'];
const LA=['G','C','D','C'], LB=['Em','C','G','D','Em','C','Am','D'];
const PA=['C','G','Am','F','C','G','Am','F G'], PB=['Am','F','C','G'];
const BL=['Am7','Am7','Am7','Am7','Dm7','Dm7','Am7','Am7','Fmaj7','E7','Am7','Am7 E7'];
const OA=['C','C','D♭','C'], OB=['Fm','C','D♭','C','B♭m','C','D♭','C'];
const EA=['Am7','D7','Fmaj7','Em7'], EB=['Dm7','Em7','Fmaj7','G7','Dm7','Em7','Am7','Am7'];
// Namensnennung ist Pflicht (CC BY 3.0), auch wenn der Track in einer anderen App läuft
const FLUEGEL='Klavier: <a href="https://github.com/sfzinstruments/SalamanderGrandPiano" target="_blank" rel="noopener">Salamander Grand Piano V3</a> von Alexander Holm, <a href="https://creativecommons.org/licenses/by/3.0/deed.de" target="_blank" rel="noopener">CC BY 3.0</a>, bearbeitet';
const TRACKS=[
 {id:'groove-a-moll-84', titel:'Lockerer Jazz-Groove in a-Moll', datei:'groove-a-moll-84.mp3', bpm:84, vor:1, spuren:['schlagzeug','bass','epiano','vibraphon','rhythmusgitarre'],
  info:'84 bpm · 3:57 Minuten · Schlagzeug, Bass, E-Piano, Vibraphon, Rhythmusgitarre',
  skala:'a-Moll-Pentatonik (A C D E G), über D7 klingt auch das Fis gut',
  teile:[['Intro',EA],['Teil 1',mal(EA,4)],['Refrain 1',EB],['Teil 2',mal(EA,4)],['Refrain 2',EB],['Ruhiger Teil',mal(EA,2)],['Solo-Teil',mal(EA,4)],['Schluss',[...EA,'Am7']]]},
 {id:'orient-c-96', titel:'Orientalischer Groove in C', datei:'orient-c-96.mp3', bpm:96, vor:1, spuren:['percussion','bass','oud','streicher','qanun'],
  info:'96 bpm · 3:57 Minuten · Darbuka und Riq, Bass, Oud, Streicher, Qanun',
  skala:'C phrygisch-dominant (C Des E F G As B)',
  teile:[['Intro',mal(OA,2)],['Teil 1',mal(OA,4)],['Refrain 1',OB],['Teil 2',mal(OA,4)],['Refrain 2',OB],['Ruhiger Teil',mal(OA,2)],['Solo-Teil',[...mal(OA,4),...OB]],['Schluss',[...OA,'C']]]},
 {id:'blues-a-moll-88', titel:'Entspannter Moll-Blues in a-Moll', datei:'blues-a-moll-88.mp3', bpm:88, vor:1, spuren:['schlagzeug','bass','epiano','orgel','rhythmusgitarre'],
  info:'88 bpm · 3:46 Minuten · Schlagzeug, Bass, E-Piano, Orgel, Rhythmusgitarre',
  skala:'a-Moll-Pentatonik (A C D E G) oder a-Moll-Bluestonleiter (dazu Es)',
  teile:[['Intro',['Am7','Am7','Am7','E7']],['Runde 1',BL],['Runde 2',BL],['Runde 3',BL],['Ruhige Runde',BL],['Runde 5',BL],['Runde 6',BL],['Schluss',['Fmaj7','E7','Am7','E7','Am7']]]},
 {id:'ballade-g-dur-76', dank:FLUEGEL, titel:'Gefühlvolle Ballade in G-Dur', datei:'ballade-g-dur-76.mp3', bpm:76, vor:1, spuren:['schlagzeug','bass','klavier','streicher','cleangitarre'],
  info:'76 bpm · 3:44 Minuten · Schlagzeug, Bass, Klavier, Streicher, cleane Gitarre',
  skala:'G-Dur-Pentatonik (G A H D E), gleiche Töne wie e-Moll-Pentatonik',
  teile:[['Intro',GA],['Teil 1',mal(GA,2)],['Teil 2',mal(GA,2)],['Höhepunkt',mal(GA,2)],['Teil 3',mal(GA,2)],['Ruhiger Teil',mal(GA,2)],['Solo-Teil',mal(GA,4)],['Schluss',[...mal(GA,2),'G']]]},
 {id:'pop-rock-c-dur-70', titel:'Slow Pop-Rock in C-Dur', datei:'pop-rock-c-dur-70.mp3', bpm:70, vor:1, spuren:['schlagzeug','bass','epiano','orgel','cleangitarre','rockgitarre'],
  info:'70 bpm · 3:49 Minuten · Schlagzeug, Bass, E-Piano, Orgel, cleane Gitarre, Rockgitarre',
  skala:'C-Dur-Pentatonik (C D E G A), gleiche Töne wie a-Moll-Pentatonik',
  teile:[['Intro',PA.slice(0,4)],['Strophe 1',PA],['Refrain 1',mal(PB,2)],['Strophe 2',PA],['Refrain 2',mal(PB,2)],['Ruhiger Teil',mal(PB,2)],['Solo-Teil',[...PA,...mal(PB,2)]],['Schluss',[...PA.slice(0,4),'C']]]},
 {id:'latin-g-dur-108', dank:FLUEGEL, titel:'Latin Cha-Cha-Cha in G-Dur', datei:'latin-g-dur-108.mp3', bpm:108, vor:1, spuren:['percussion','bass','klavier','blaeser','gitarre'],
  info:'108 bpm · 3:57 Minuten · Percussion, Bass, Latin-Piano, Bläser, Nylongitarre',
  skala:'G-Dur-Pentatonik (G A H D E), passt über alle Akkorde',
  teile:[['Intro',mal(LA,2)],['Strophe 1',mal(LA,4)],['Refrain',mal(LB,2)],['Strophe 2',mal(LA,4)],['Solo-Teil 1',mal(LA,4)],['Ruhiger Teil',mal(LA,2)],['Solo-Teil 2',mal(LA,4)],['Schluss',[...LA,'G','C','D','D','G']]]},
 {id:'g-dur-100', dank:FLUEGEL, titel:'G-Dur Folk-Pop', datei:'g-dur-100.mp3', bpm:100, vor:1, spuren:['schlagzeug','bass','klavier','streicher','gitarre'],
  info:'100 bpm · 4:16 Minuten · Schlagzeug, Bass, Klavier, Streicher, akustische Rhythmusgitarre',
  skala:'G-Dur-Tonleiter oder e-Moll-Pentatonik (E G A H D)',
  teile:[['Intro',mal(GA,2)],['Strophe 1',mal(GA,4)],['Refrain 1',GB],['Strophe 2',mal(GA,4)],['Refrain 2',GB],['Ruhiger Teil',mal(GA,2)],['Refrain 3',GB],['Schluss',[...mal(GA,2),'G']]]},
 {id:'c-dur-90', dank:FLUEGEL, titel:'C-Dur Pop-Ballade', datei:'c-dur-90.mp3', bpm:90, vor:1, spuren:['schlagzeug','bass','klavier','streicher'],
  info:'90 bpm · 4:34 Minuten · Schlagzeug, Bass, Klavier, Streicher',
  skala:'C-Dur-Tonleiter oder a-Moll-Pentatonik (A C D E G)',
  teile:[['Intro',mal(A,2)],['Strophe 1',mal(A,4)],['Refrain 1',B],['Strophe 2',mal(A,4)],['Refrain 2',B],['Ruhiger Teil',mal(A,2)],['Refrain 3',B],['Schluss',[...A,'C']]]}
];
const SPUREN={schlagzeug:['Schlagzeug','🥁','#ff6b70'],bass:['Bass','🎸','#ff9f40'],klavier:['Klavier','🎹','#f2cf3a'],streicher:['Streicher','🎻','#46b37b'],oud:['Oud','🪕','#f2cf3a'],qanun:['Qanun','🎶','#3f8ee8'],vibraphon:['Vibraphon','🎶','#46b37b'],epiano:['E-Piano','🎹','#f2cf3a'],orgel:['Orgel','🎹','#b58cff'],rhythmusgitarre:['Rhythmusgitarre','🎸','#3f8ee8'],keyboard:['Keyboard','🎹','#f2cf3a'],cleangitarre:['Cleane Gitarre','🎸','#46b37b'],rockgitarre:['Rockgitarre','🎸','#3f8ee8'],percussion:['Percussion','🪘','#ff6b70'],blaeser:['Bläser','🎺','#46b37b'],gitarre:['Akustikgitarre','🪕','#3f8ee8']};
// Dateiname ohne Umlaute (sonst heißt der Download in manchen Browsern nur „download“)
const dateiname=s=>s.replace(/[äöüÄÖÜß]/g,c=>({ä:'ae',ö:'oe',ü:'ue',Ä:'Ae',Ö:'Oe',Ü:'Ue',ß:'ss'})[c]);
// Akkordplan: Startzeit, Akkord und Teil je Akkord; Startzeiten der Teile
function planen(t){const takt=240/t.bpm,plan=[];let p=t.vor*takt;const starts=t.teile.map(([name,ak])=>{const s=p;ak.forEach(x=>{const c=x.split(' ');c.forEach((k,i)=>plan.push({t:p+i*takt/c.length,k,name}));p+=takt});return[name,s]});return{plan,starts}}
