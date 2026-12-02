/* Riff-Fernsteuerung – einheitliche Steuer-Schnittstelle für Musik-Apps (Version 1)
   ---------------------------------------------------------------------------------
   Riff (Sprachassistent) schickt Befehle per BroadcastChannel „riff-steuerung“ (und postMessage an Rahmen/Fenster),
   die App führt sie aus und meldet zurück, ob es geklappt hat und wie der Zustand jetzt ist.
   Jede App beschreibt ihre Befehle selbst – Riff macht daraus automatisch Werkzeuge für Claude.

   Einbinden in eine App (gleiche Seite pati2018.github.io):
     <script src="/riff-steuerung.js?v=1"></script>
     <script>
       RiffSteuerung && RiffSteuerung.registriere({
         id:'meine-app', name:'Meine App', kuerzel:'ma',          // kuerzel: 2–4 Buchstaben, wird Vorsilbe der Werkzeug-Namen (ma_play …)
         hinweis:'Ein Satz, was man mit der App machen kann.',
         befehle:[
           { name:'play', beschreibung:'Startet die Musik.', parameter:{},
             aus: async (p,H) => { await H.klick('playKnopf','Play'); return {text:'Läuft.'}; } },
           { name:'tempo', beschreibung:'Setzt das Tempo.', parameter:{ bpm:{type:'integer',minimum:40,maximum:200} },
             aus: async (p,H) => { await H.regler('tempoRegler', p.bpm, 'Tempo'); return {text:'Tempo '+p.bpm}; } }
         ],
         zustand: () => ({ laeuft: true, tempo: 120 })                 // kurz halten – geht bei jeder Antwort an Claude
       });
     </script>

   Hilfen H für die Befehle (alle mit sichtbarer Animation, wenn Riff sie eingeschaltet hat):
     H.el(idOderElement)            – Element holen
     H.zeige(el, text)              – Zeiger hinfahren, Element leuchtet
     H.klick(el, text)              – hinfahren, Klick-Effekt, klicken (auch für Knöpfe mit pointerdown/mousedown)
     H.druecke(el, text, ms)        – gedrückt halten (z. B. Vorhören-Knopf), dann loslassen
     H.waehle(select, wert, text)   – Auswahlliste sichtbar aufklappen und Eintrag wählen (löst „change“ aus)
     H.regler(input, wert, text)    – Schieberegler sichtbar ziehen (löst „input“/„change“ aus)
     H.warte(ms)                    – warten (mit Animationstempo)
     H.sichtbar(el)                 – ist das Element zu sehen?
*/
(function(){
  'use strict';
  if (window.RiffSteuerung) return;
  const KANAL = 'riff-steuerung', VERSION = 1;   // Datei-Stand 3 (02.12.2026): Zeiger verschwindet gleich nach jeder Aktion
  const instanz = Math.random().toString(36).slice(2, 10);
  let app = null, bc = null, anim = { an: true, tempo: 1 };
  const erledigt = new Set();
  try { bc = new BroadcastChannel(KANAL); } catch (e) {}

  function senden(n){
    n = Object.assign({}, n, { v: VERSION, instanz, quelle: 'app' });
    try { bc && bc.postMessage(n); } catch (e) {}
    try { if (window.parent !== window) window.parent.postMessage(n, location.origin); } catch (e) {}
    try { if (window.opener) window.opener.postMessage(n, location.origin); } catch (e) {}
  }
  function zustand(){ try { return app && app.zustand ? app.zustand() : null; } catch (e) { return null; } }
  function beschreibung(){
    return { id: app.id, name: app.name, kuerzel: app.kuerzel, hinweis: app.hinweis || '', seite: location.pathname,
      befehle: app.befehle.map(b => ({ name: b.name, beschreibung: b.beschreibung, parameter: b.parameter || {},
        pflicht: b.pflicht || Object.keys(b.parameter || {}), stille: !!b.stille })) };
  }
  function melden(){ if (app) senden({ typ: 'riff-app', app: beschreibung(), zustand: zustand() }); }

  async function empfangen(n){
    if (!n || n.quelle !== 'riff') return;
    if (n.typ === 'riff-hallo') { melden(); return; }
    // Tasten, die bei Riff gedrückt wurden (z. B. SoundWhacker = Tasten 1–5), an die App weitergeben
    if (n.typ === 'riff-taste') { try { const z = document.activeElement && document.activeElement !== document.body ? document.activeElement : document.body;
      z.dispatchEvent(new KeyboardEvent(n.art === 'up' ? 'keyup' : 'keydown', { key: n.key, code: n.code, repeat: !!n.repeat, bubbles: true, cancelable: true })); } catch (e) {} return; }
    if (n.typ !== 'riff-befehl' || !app) return;
    if (n.an && n.an !== instanz) return;
    if (erledigt.has(n.id)) return; erledigt.add(n.id);
    anim = { an: !(n.animation && n.animation.an === false), tempo: Math.max(.2, Math.min(3, +(n.animation && n.animation.tempo) || 1)) };
    const b = app.befehle.find(x => x.name === n.befehl);
    let antwort;
    if (!b) antwort = { ok: false, text: 'Unbekannter Befehl: ' + n.befehl };
    else {
      try { const r = await b.aus(n.parameter || {}, H) || {}; antwort = { ok: r.ok !== false, text: r.text || 'Erledigt.' }; }
      catch (e) { antwort = { ok: false, text: 'Fehler: ' + (e && e.message || e) }; }
    }
    await warte(250); weg();
    senden({ typ: 'riff-antwort', id: n.id, ok: antwort.ok, text: antwort.text, zustand: zustand() });
  }
  bc && bc.addEventListener('message', e => empfangen(e.data));
  addEventListener('message', e => { if (e.origin === location.origin) empfangen(e.data); });
  addEventListener('pagehide', () => senden({ typ: 'riff-tschuess' }));

  /* ---------------- sichtbare Animation (groß genug für den Beamer) ---------------- */
  const warte = ms => new Promise(r => setTimeout(r, anim.an ? ms * anim.tempo : 0));
  let teile = null;
  function aufbauen(){
    if (teile) return teile;
    const st = document.createElement('style');
    st.textContent = `
      #riffZeiger{position:fixed;left:0;top:0;z-index:2147483646;pointer-events:none;transition:transform .8s cubic-bezier(.45,.05,.25,1);will-change:transform}
      #riffZeiger.sofort{transition:none}
      #riffZeiger svg{position:absolute;left:-6px;top:-4px;width:64px;height:64px;filter:drop-shadow(0 4px 8px rgba(0,0,0,.6))}
      #riffZeiger .schild{position:absolute;left:58px;top:50px;white-space:nowrap;max-width:min(70vw,460px);overflow:hidden;text-overflow:ellipsis;
        background:#c77dff;color:#140c33;font:800 24px/1.2 system-ui,-apple-system,sans-serif;padding:8px 14px;border-radius:14px;box-shadow:0 3px 12px rgba(0,0,0,.45)}
      #riffZeiger.links .schild{left:auto;right:10px}
      #riffRing{position:fixed;z-index:2147483645;pointer-events:none;border:6px solid #c77dff;border-radius:16px;
        box-shadow:0 0 0 6px rgba(199,125,255,.35),0 0 40px 6px #c77dff;transition:all .35s;opacity:0}
      #riffRing.an{opacity:1;animation:riffPuls 1s ease-in-out infinite}
      @keyframes riffPuls{50%{box-shadow:0 0 0 10px rgba(199,125,255,.2),0 0 60px 14px #c77dff}}
      .riffKlick{position:fixed;z-index:2147483647;pointer-events:none;width:0;height:0}
      .riffKlick::after{content:'';position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:50%;border:6px solid #c77dff;animation:riffKlick .6s ease-out forwards}
      @keyframes riffKlick{from{transform:scale(.25);opacity:1}to{transform:scale(1.7);opacity:0}}
      #riffMenue{position:fixed;z-index:2147483644;pointer-events:none;background:#1b1f33;color:#fff;border:3px solid #c77dff;border-radius:14px;padding:6px;
        font:700 22px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.6)}
      #riffMenue div{padding:10px 16px;border-radius:9px;white-space:nowrap;max-width:70vw;overflow:hidden;text-overflow:ellipsis}
      #riffMenue .jetzt{background:rgba(255,255,255,.14)} #riffMenue .wahl{background:#c77dff;color:#140c33}
      @media (prefers-reduced-motion:reduce){ #riffZeiger{transition-duration:.25s} #riffRing.an{animation:none} }`;
    document.head.appendChild(st);
    const z = document.createElement('div'); z.id = 'riffZeiger'; z.hidden = true; z.setAttribute('aria-hidden', 'true');
    z.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 2l16 9-7 1.6L8.5 20z" fill="#fff" stroke="#140c33" stroke-width="1.6" stroke-linejoin="round"/></svg><div class="schild"></div>';
    const ring = document.createElement('div'); ring.id = 'riffRing'; ring.setAttribute('aria-hidden', 'true');
    const menue = document.createElement('div'); menue.id = 'riffMenue'; menue.hidden = true; menue.setAttribute('aria-hidden', 'true');
    document.body.append(ring, menue, z);
    teile = { z, ring, menue, x: innerWidth * .5, y: innerHeight * .6 };
    return teile;
  }
  let wegTimer = 0;
  function weg(ms){ clearTimeout(wegTimer); wegTimer = setTimeout(sofortWeg, ms == null ? 1600 * anim.tempo : ms); }
  function sofortWeg(){ clearTimeout(wegTimer); if (!teile) return; teile.z.hidden = true; teile.ring.classList.remove('an'); teile.menue.hidden = true; }
  /* Gleich nach jeder Aktion verschwinden Zeiger und Rahmen (Wunsch Nutzer: nicht stehen bleiben, z. B. während die Band spielt).
     Scrollt jemand, verschwinden sie sofort – sie würden sonst an der falschen Stelle hängen. */
  const bald = () => weg(500 * anim.tempo);
  let eigenScroll = 0;   // Riff scrollt selbst (scrollIntoView) – das zählt nicht
  const nutzerScrollt = () => { if (Date.now() > eigenScroll) sofortWeg(); };
  addEventListener('scroll', nutzerScrollt, { passive: true }); addEventListener('wheel', nutzerScrollt, { passive: true }); addEventListener('touchmove', nutzerScrollt, { passive: true });
  function zeigerHin(x, y, text){
    const t = aufbauen(); clearTimeout(wegTimer);
    if (t.z.hidden) { t.z.classList.add('sofort'); t.z.style.transform = `translate(${t.x}px,${t.y}px)`; t.z.hidden = false; void t.z.offsetWidth; t.z.classList.remove('sofort'); }
    t.z.style.transitionDuration = (0.8 * anim.tempo) + 's';
    t.z.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; t.x = x; t.y = y;
    if (text != null) { const s = t.z.querySelector('.schild'); s.textContent = text; s.hidden = !text; }
    t.z.classList.toggle('links', x + 70 + (t.z.querySelector('.schild').offsetWidth || 0) > innerWidth - 8);
  }
  function ring(r){ const t = aufbauen(); if (!r) { t.ring.classList.remove('an'); return; }
    Object.assign(t.ring.style, { left: (r.left - 8) + 'px', top: (r.top - 8) + 'px', width: (r.width + 16) + 'px', height: (r.height + 16) + 'px' }); t.ring.classList.add('an'); }
  function klickKreis(x, y){ const k = document.createElement('div'); k.className = 'riffKlick'; k.style.left = x + 'px'; k.style.top = y + 'px'; document.body.appendChild(k); setTimeout(() => k.remove(), 700); }
  const el = x => typeof x === 'string' ? document.getElementById(x) : x;
  function sichtbar(e){ e = el(e); if (!e) return false; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;
    for (let x = e; x && x !== document.documentElement; x = x.parentElement){ const cs = getComputedStyle(x); if (cs.display === 'none' || cs.visibility === 'hidden') return false; } return true; }
  async function zeige(e, text){
    e = el(e); if (!anim.an || !sichtbar(e)) return e && e.getBoundingClientRect();
    let r = e.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) { eigenScroll = Date.now() + 1500; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); await warte(600); r = e.getBoundingClientRect(); }
    zeigerHin(r.left + Math.min(r.width / 2, Math.max(24, r.width - 30)), r.top + r.height / 2, text); ring(r);
    await warte(900); weg(1500 * anim.tempo); return r;
  }
  function druckEvents(e, an){
    const r = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, button: 0, pointerType: 'mouse', isPrimary: true, view: window };
    try { e.dispatchEvent(new PointerEvent(an ? 'pointerdown' : 'pointerup', o)); } catch (x) {}
    e.dispatchEvent(new MouseEvent(an ? 'mousedown' : 'mouseup', o));
  }
  async function klick(e, text){
    e = el(e); if (!e) throw new Error('Bedienelement nicht gefunden');
    const r = await zeige(e, text);
    if (anim.an && r && sichtbar(e)) { klickKreis(r.left + r.width / 2, r.top + r.height / 2); await warte(220); }
    druckEvents(e, true); druckEvents(e, false); e.click();
    await warte(450); bald();
  }
  async function druecke(e, text, ms){
    e = el(e); if (!e) throw new Error('Bedienelement nicht gefunden');
    const r = await zeige(e, text);
    if (anim.an && r && sichtbar(e)) klickKreis(r.left + r.width / 2, r.top + r.height / 2);
    druckEvents(e, true); await new Promise(res => setTimeout(res, ms || 900)); druckEvents(e, false);
    await warte(300); bald();
  }
  async function waehle(s, wert, text){
    s = el(s); if (!s) throw new Error('Auswahlliste nicht gefunden');
    const opts = [...s.options], i = opts.findIndex(o => o.value === String(wert));
    if (i < 0) throw new Error('Diese Möglichkeit gibt es nicht: ' + wert);
    const r = await zeige(s, text);
    if (anim.an && r && sichtbar(s)) {
      klickKreis(r.left + r.width / 2, r.top + r.height / 2); await warte(250);
      const t = aufbauen(), m = t.menue, von = Math.max(0, Math.min(i - 4, opts.length - 9));
      m.textContent = ''; opts.slice(von, von + 9).forEach((o, k) => { const d = document.createElement('div'); d.textContent = o.text; if (von + k === s.selectedIndex) d.className = 'jetzt'; m.appendChild(d); });
      m.hidden = false; const breite = Math.max(r.width, 260), hoch = m.offsetHeight;
      let left = r.left, top = r.bottom + 6; if (top + hoch > innerHeight - 8) top = Math.max(8, r.top - hoch - 6); if (left + breite > innerWidth - 8) left = Math.max(8, innerWidth - 8 - breite);
      Object.assign(m.style, { left: left + 'px', top: top + 'px', minWidth: breite + 'px' });
      await warte(450); const zeile = m.children[i - von], zr = zeile.getBoundingClientRect();
      zeigerHin(zr.left + Math.min(70, zr.width / 2), zr.top + zr.height / 2, (text ? text + ': ' : '') + opts[i].text); await warte(850);
      zeile.className = 'wahl'; klickKreis(zr.left + Math.min(70, zr.width / 2), zr.top + zr.height / 2); await warte(450); m.hidden = true;
    }
    s.value = opts[i].value; s.selectedIndex = i;
    s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true }));
    await warte(350); bald();
  }
  async function regler(e, wert, text){
    e = el(e); if (!e) throw new Error('Regler nicht gefunden');
    const min = e.min === '' ? 0 : +e.min, max = e.max === '' ? 100 : +e.max, ziel = Math.max(min, Math.min(max, +wert)), start = +e.value;
    const setz = v => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); };
    if (anim.an && sichtbar(e)) {
      let r = await zeige(e, text);
      const senk = r.height > r.width * 1.5 || /vertical|ns-resize/.test(getComputedStyle(e).writingMode + getComputedStyle(e).cursor) || e.getAttribute('orient') === 'vertical';
      const pos = v => { const t = (v - min) / ((max - min) || 1); return senk ? [r.left + r.width / 2, r.bottom - t * r.height] : [r.left + t * r.width, r.top + r.height / 2]; };
      const [x0, y0] = pos(start); zeigerHin(x0, y0); await warte(550); klickKreis(x0, y0);
      teile.z.style.transitionDuration = '0.06s';
      const n = Math.max(6, Math.round(16 * anim.tempo));
      for (let k = 1; k <= n; k++){ const v = start + (ziel - start) * k / n; setz(Math.round(v)); const [x, y] = pos(v); zeigerHin(x, y, (text ? text + ': ' : '') + Math.round(v)); await new Promise(res => setTimeout(res, 45 * anim.tempo)); }
    }
    setz(ziel); e.dispatchEvent(new Event('change', { bubbles: true }));
    await warte(300); bald();
  }
  const H = { el, zeige, klick, druecke, waehle, regler, warte, sichtbar };

  window.RiffSteuerung = {
    version: VERSION, instanz, hilfen: H,
    registriere(def){ app = def; if (document.readyState === 'loading') addEventListener('DOMContentLoaded', melden); else melden(); }
  };
})();
