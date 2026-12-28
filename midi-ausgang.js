// MIDI-Ausgang für alle Musik-Apps (28.12.2026)
// Die App spielt wie gewohnt – zusätzlich gehen die Töne als MIDI-Noten an ein Gerät oder Programm
// (GarageBand, Keyboard, DAW …). Geht in Chrome/Edge am PC und Android, am iPad/iPhone nur in einer App
// mit Web MIDI (z. B. „Web MIDI Browser“) – Safari kann kein MIDI.
//
// Einbinden:  <script src="/midi-ausgang.js?v=1"></script>
// In der App:
//   const h = MidiAus.an([60,64,67], sw, vel, verzMs)  – Töne an (sw = 1–5 für den Kanal, verzMs = Verzögerung)
//   MidiAus.aus(h, verzMs)                            – diese Töne aus
//   MidiAus.allesAus()                                – alle Töne aus (Stopp)
//   MidiAus.stumm()                                   – true = App-Klang aus (nur MIDI)
//   MidiAus.knopf()                                   – Knopf „🎹 MIDI“, öffnet die Einstellungen
// Einstellungen gelten für alle Apps auf diesem Gerät (localStorage „midi-ausgang“).
(function(){
  if (window.MidiAus) return;
  const KEY = 'midi-ausgang';
  let E = { an: false, ziel: '', kanal: 'eins', stumm: false };
  try { Object.assign(E, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(E)); } catch (e) {} };
  const EN = () => (window.MidiAus && MidiAus.sprache === 'en') || /^en/.test(document.documentElement.lang || '');
  const T = (de, en) => EN() ? en : de;

  let zugang = null, holen = null, fehler = '', fehlerText = '';
  const kannMidi = !!navigator.requestMIDIAccess;
  function zugriff() {
    if (zugang) return Promise.resolve(zugang);
    if (!kannMidi) return Promise.resolve(null);
    if (!holen) holen = navigator.requestMIDIAccess({ sysex: false }).then(a => {
      zugang = a; fehler = '';
      try { a.onstatechange = () => { panelFuellen(); knoepfe(); }; } catch (e) {}
      return a;
    }).catch(e => { holen = null; fehlerText = String(e && (e.message || e.name) || e); fehler = T('MIDI-Zugriff wurde nicht erlaubt.', 'MIDI access was not allowed.'); return null; });
    return holen;
  }
  // Ziele einsammeln – der „Web MIDI Browser“ (iPad) liefert die Liste anders als Chrome, darum mehrere Wege
  function ausgaenge() {
    const l = []; if (!zugang) return l; const o = zugang.outputs; if (!o) return l;
    try { if (typeof o.forEach === 'function') o.forEach(x => l.push(x)); } catch (e) {}
    if (!l.length) try { if (typeof o.values === 'function') { const it = o.values(); let n; while (!(n = it.next()).done) l.push(n.value); } } catch (e) {}
    if (!l.length) try { Object.keys(o).forEach(k => { const x = o[k]; if (x && typeof x.send === 'function') l.push(x); }); } catch (e) {}
    return l.filter(x => x && typeof x.send === 'function');
  }
  const zielId = x => String(x.id != null && x.id !== '' ? x.id : x.name);
  function ziel() {
    const l = ausgaenge(); if (!l.length) return null;
    return l.find(o => zielId(o) === E.ziel) || l.find(o => o.name === E.zielName) || l[0];
  }
  const kanalVon = sw => E.kanal === 'je' && sw >= 1 && sw <= 16 ? sw - 1 : 0;

  // laufende Töne zählen (gleiche Note zweimal an → erst beim letzten Aus wirklich aus)
  const zaehl = new Map();
  function senden(daten, verz) {
    const o = ziel(); if (!o) return;
    const los = () => { try { o.send(daten); } catch (e) {} };   // ohne Zeitstempel – manche Web-MIDI-Apps können keinen
    if (verz > 4) setTimeout(los, verz); else los();
  }
  function an(noten, sw, vel, verz) {
    if (!E.an || !zugang) return null;
    const ns = (Array.isArray(noten) ? noten : [noten]).map(n => Math.max(0, Math.min(127, Math.round(n))));
    const k = typeof sw === 'number' && sw >= 100 ? sw - 100 : kanalVon(sw);   // 109 = Kanal 10 (Schlagzeug)
    const v = Math.max(1, Math.min(127, Math.round(vel || 100)));
    ns.forEach(n => { const id = k * 128 + n; zaehl.set(id, (zaehl.get(id) || 0) + 1); senden([0x90 | k, n, v], verz); });
    return { ns, k, offen: true };
  }
  function aus(h, verz) {
    if (!h || !h.offen) return; h.offen = false;
    h.ns.forEach(n => { const id = h.k * 128 + n, c = (zaehl.get(id) || 1) - 1;
      if (c <= 0) { zaehl.delete(id); senden([0x80 | h.k, n, 0], verz); } else zaehl.set(id, c); });
  }
  function allesAus() {
    zaehl.forEach((c, id) => senden([0x80 | (id >> 7), id & 127, 0]));
    zaehl.clear();
    for (let k = 0; k < 16; k++) senden([0xB0 | k, 123, 0]);   // All Notes Off
  }

  // ---------- Knopf + Einstellungen ----------
  const knopfListe = [];
  function knopfText() { return '🎹 MIDI' + (E.an ? (EN() ? ': on' : ': an') : ''); }
  function knoepfe() { knopfListe.forEach(b => { b.textContent = knopfText(); b.classList.toggle('midiAn', !!E.an); b.setAttribute('aria-pressed', E.an ? 'true' : 'false'); }); }
  function knopf(cls) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'midiKnopf ' + (cls || '');
    b.title = T('MIDI-Ausgang: Töne an GarageBand, ein Keyboard oder ein Musikprogramm schicken', 'MIDI out: send the notes to GarageBand, a keyboard or a music app');
    stil(); b.onclick = () => oeffnen(); knopfListe.push(b); knoepfe(); return b;
  }
  let P = null;
  function stil() {
    if (document.getElementById('midiAusStil')) return;
    const s = document.createElement('style'); s.id = 'midiAusStil';
    s.textContent = `
#midiAusEbene{position:fixed;inset:0;z-index:2147483000;background:rgba(5,8,18,.72);display:flex;align-items:center;justify-content:center;padding:14px;font:18px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif}
#midiAusEbene .mBox{background:#1b2238;color:#f3f5fb;border:2px solid #3f8ee8;border-radius:18px;max-width:520px;width:100%;max-height:92vh;overflow:auto;padding:18px 18px 14px;box-shadow:0 10px 40px rgba(0,0,0,.5)}
#midiAusEbene h2{margin:0 0 6px;font-size:24px}
#midiAusEbene p{margin:6px 0;color:#c9d1e8;font-size:16px}
#midiAusEbene .mZeile{margin:12px 0 4px;font-weight:700;font-size:17px}
#midiAusEbene .mWahl{display:flex;gap:8px;flex-wrap:wrap}
#midiAusEbene .mWahl button,#midiAusEbene .mKn{flex:1 1 140px;min-height:52px;border-radius:12px;border:1.5px solid #f2cf3a;background:#243052;color:#fff;font:inherit;font-size:17px;cursor:pointer;padding:6px 10px}
#midiAusEbene .mWahl button.an{background:#46b37b;border-color:#46b37b;font-weight:700}
#midiAusEbene select{width:100%;min-height:50px;border-radius:12px;border:1.5px solid #f2cf3a;background:#243052;color:#fff;font:inherit;font-size:17px;padding:6px 10px}
#midiAusEbene .mFuss{display:flex;gap:8px;margin-top:16px}
#midiAusEbene .mZu{background:#3f8ee8;border-color:#3f8ee8;font-weight:700}
#midiAusEbene .mHinweis{background:#3a2a10;border:1.5px solid #f2cf3a;border-radius:12px;padding:8px 10px;color:#ffe9a8}
#midiAusEbene .mOk{color:#8fe0b4}
.midiKnopf.midiAn{background:#46b37b!important;border-color:#46b37b!important;color:#fff!important}`;
    document.head.appendChild(s);
  }
  function wahl(titel, werte, aktuell, setzen) {
    const z = document.createElement('div');
    z.innerHTML = '<div class="mZeile"></div><div class="mWahl"></div>';
    z.firstChild.textContent = titel;
    werte.forEach(([w, txt]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt;
      b.className = w === aktuell ? 'an' : ''; b.setAttribute('aria-pressed', w === aktuell ? 'true' : 'false');
      b.onclick = () => { setzen(w); save(); panelFuellen(); knoepfe(); }; z.lastChild.appendChild(b); });
    return z;
  }
  function panelFuellen() { try { panelFuellen0(); } catch (e) { if (P) { const q = document.createElement('p'); q.className = 'mHinweis'; q.textContent = 'MIDI-Fehler: ' + (e && e.message || e); const b = P.querySelector('.mBox'); if (b) b.appendChild(q); } } }
  function panelFuellen0() {
    if (!P) return;
    const box = P.querySelector('.mBox'); box.innerHTML = '';
    const h = document.createElement('h2'); h.textContent = '🎹 ' + T('MIDI-Ausgang', 'MIDI out'); box.appendChild(h);
    const p = document.createElement('p'); p.textContent = T('Die Töne der App gehen zusätzlich als MIDI-Noten an GarageBand, ein Keyboard oder ein Musikprogramm. Die Töne stellst du wie immer in der App ein.',
      'The notes of the app are also sent as MIDI notes to GarageBand, a keyboard or a music app. You set the notes in the app as usual.'); box.appendChild(p);
    if (!kannMidi) {
      const w = document.createElement('p'); w.className = 'mHinweis';
      w.textContent = T('Dieser Browser kann kein MIDI. Am iPad und iPhone die App in „Web MIDI Browser“ öffnen (kostenlos im App Store), am PC Chrome oder Edge nehmen.',
        'This browser cannot do MIDI. On iPad and iPhone open the app in "Web MIDI Browser" (free in the App Store), on a PC use Chrome or Edge.');
      box.appendChild(w);
    } else {
      box.appendChild(wahl(T('MIDI-Ausgang', 'MIDI out'), [[false, T('Aus', 'Off')], [true, T('An', 'On')]], !!E.an, w => { E.an = w; if (w) zugriff().then(() => { panelFuellen(); knoepfe(); }); else allesAus(); }));
      if (E.an) {
        const l = ausgaenge();
        const z = document.createElement('div'); z.innerHTML = '<div class="mZeile"></div>'; z.firstChild.textContent = T('Ziel', 'Destination');
        if (!zugang) { const q = document.createElement('p'); q.textContent = fehler ? fehler + (fehlerText ? ' (' + fehlerText + ')' : '') : T('MIDI wird gestartet …', 'Starting MIDI …'); z.appendChild(q); }
        else if (!l.length) { const q = document.createElement('p'); q.className = 'mHinweis';
          q.textContent = T('Kein MIDI-Ziel gefunden. Bluetooth-MIDI-Gerät koppeln oder GarageBand öffnen, dann hier „↻ Neu suchen“.', 'No MIDI destination found. Pair a Bluetooth MIDI device or open GarageBand, then tap "↻ Search again".'); z.appendChild(q); }
        else { const s = document.createElement('select'); const o = ziel();
          l.forEach(x => { const op = document.createElement('option'); op.value = zielId(x); op.textContent = x.name + (x.manufacturer ? ' (' + x.manufacturer + ')' : ''); if (o && zielId(x) === zielId(o)) op.selected = true; s.appendChild(op); });
          s.onchange = () => { allesAus(); const x = l.find(y => zielId(y) === s.value); E.ziel = s.value; E.zielName = x ? x.name : ''; save(); };
          z.appendChild(s); }
        const n = document.createElement('button'); n.type = 'button'; n.className = 'mKn'; n.style.marginTop = '8px'; n.textContent = T('↻ Neu suchen', '↻ Search again');
        n.onclick = () => { zugang = null; holen = null; zugriff().then(panelFuellen); }; z.appendChild(n);
        box.appendChild(z);
        box.appendChild(wahl(T('Kanal', 'Channel'), [['eins', T('Alle auf Kanal 1', 'All on channel 1')], ['je', T('Jeder SoundWhacker eigener Kanal (1–5)', 'Each SoundWhacker its own channel (1–5)')]], E.kanal, w => { allesAus(); E.kanal = w; }));
        box.appendChild(wahl(T('Klang der App', 'Sound of the app'), [[false, T('🔊 Weiter hören', '🔊 Keep playing')], [true, T('🔇 Stumm – nur MIDI', '🔇 Mute – MIDI only')]], !!E.stumm, w => { E.stumm = w; }));
        const t = document.createElement('button'); t.type = 'button'; t.className = 'mKn'; t.style.marginTop = '14px'; t.style.width = '100%';
        t.textContent = T('🎵 Testton (C – E – G)', '🎵 Test notes (C – E – G)');
        t.onclick = () => { [60, 64, 67].forEach((m, i) => { const hh = an([m], 1, 100, i * 350); aus(hh, i * 350 + 320); }); };
        if (ziel()) box.appendChild(t);
      }
    }
    const f = document.createElement('div'); f.className = 'mFuss';
    const zu = document.createElement('button'); zu.type = 'button'; zu.className = 'mKn mZu'; zu.textContent = T('✓ Fertig', '✓ Done'); zu.onclick = schliessen; f.appendChild(zu);
    box.appendChild(f);
  }
  function oeffnen() {
    stil();
    if (!P) { P = document.createElement('div'); P.id = 'midiAusEbene'; P.setAttribute('role', 'dialog'); P.setAttribute('aria-modal', 'true');
      P.innerHTML = '<div class="mBox"></div>';
      P.addEventListener('pointerdown', e => { if (e.target === P) schliessen(); });
      P.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') schliessen(); }, true);
      P.addEventListener('keyup', e => e.stopPropagation(), true); }
    document.body.appendChild(P); panelFuellen();
    if (E.an) zugriff().then(panelFuellen);
    const b = P.querySelector('button'); if (b) b.focus();
  }
  function schliessen() { if (P && P.parentNode) P.remove(); try { document.activeElement && document.activeElement.blur(); } catch (e) {} }

  window.MidiAus = {
    an, aus, allesAus, knopf, oeffnen,
    stumm: () => !!(E.an && E.stumm && zugang && ziel()),
    aktiv: () => !!(E.an && zugang && ziel()),
    sprache: ''
  };
  if (E.an) zugriff().then(knoepfe);
  window.addEventListener('pagehide', allesAus);
})();
