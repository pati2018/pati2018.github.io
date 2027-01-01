/*
 * 🎬 Video-Aufnahme für Musikkompass Plus (Wunsch Nutzer 01.01.2027)
 * Kamerabild + Kompass in ein Video, dazu der Klang der App (Uhren + Backing-Track) direkt aus der App,
 * auf Wunsch auch das Mikrofon. Möglichst MP4 (iPad/iPhone, neues Chrome), sonst WebM. Höchstens 10 Minuten.
 * Format Hoch (9:16, TikTok/Reels) oder Quer (16:9). Nutzt aus index.html: window.__VID (audio, ctx, rec, zeige).
 */
(() => {
  const $ = id => document.getElementById(id), H = document.documentElement, V = window.__VID;
  const MAX = 600, SPEICHER = 'musikkompass-privat-video';
  const istIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const A = { rec: null, cam: null, camVid: null, mic: null, cv: null, g: null, loop: 0, start: 0, timer: 0, uhrImg: null, uhrLaedt: false, uhrT: 0, blob: null, url: null, name: '' };
  let E = { format: 'hoch', bild: 'halb', kamera: 'user', mikro: '0' };
  try { Object.assign(E, JSON.parse(localStorage.getItem(SPEICHER) || '{}')); } catch (e) {}
  const felder = { format: $('vFormat'), bild: $('vBild'), kamera: $('vKamera'), mikro: $('vMikro') };
  Object.entries(felder).forEach(([k, el]) => { el.value = E[k]; if (el.value !== E[k]) E[k] = el.value;
    el.addEventListener('change', () => { E[k] = el.value; try { localStorage.setItem(SPEICHER, JSON.stringify(E)); } catch (e) {} }); });

  function mime() {
    const l = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1,opus', 'video/mp4;codecs=avc1', 'video/mp4',
      'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    return l.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
  }

  // Kompass (SVG) als Bild: Kopie mit den berechneten Farben, damit sie auch außerhalb der Seite stimmen
  const STIL = ['fill', 'stroke', 'stroke-width', 'stroke-linejoin', 'opacity', 'fill-opacity', 'display', 'visibility', 'font-family', 'font-weight', 'font-size', 'text-anchor', 'dominant-baseline', 'filter'];
  function uhrBild() {
    if (A.uhrLaedt) return; const uhr = $('uhr'); if (!uhr) return;
    A.uhrLaedt = true;
    const k = uhr.cloneNode(true), a = [uhr, ...uhr.querySelectorAll('*')], b = [k, ...k.querySelectorAll('*')];
    for (let i = 0; i < a.length; i++) { const cs = getComputedStyle(a[i]); let t = '';
      for (const p of STIL) { const v = cs.getPropertyValue(p); if (v && !(p === 'filter' && v === 'none')) t += p + ':' + v + ';'; }
      b[i].setAttribute('style', t); b[i].removeAttribute('class'); }
    k.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); k.setAttribute('width', 1000); k.setAttribute('height', 1000);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(k)], { type: 'image/svg+xml' }));
    const img = new Image();
    img.onload = () => { A.uhrImg = img; A.uhrLaedt = false; URL.revokeObjectURL(url); };
    img.onerror = () => { A.uhrLaedt = false; URL.revokeObjectURL(url); };
    img.src = url;
  }

  function rundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  // Kamerabild in ein Feld (wie object-fit: cover), vorne gespiegelt wie ein Spiegel
  function kamera(g, x, y, w, h, r) {
    const v = A.camVid; g.save(); rundRect(g, x, y, w, h, r); g.clip();
    g.fillStyle = '#000'; g.fillRect(x, y, w, h);
    if (v && v.readyState >= 2 && v.videoWidth) {
      const vw = v.videoWidth, vh = v.videoHeight, za = w / h; let sw = vw, sh = vw / za; if (sh > vh) { sh = vh; sw = vh * za; }
      const sx = (vw - sw) / 2, sy = (vh - sh) / 2;
      if (E.kamera === 'user') { g.translate(x + w, y); g.scale(-1, 1); g.drawImage(v, sx, sy, sw, sh, 0, 0, w, h); }
      else g.drawImage(v, sx, sy, sw, sh, x, y, w, h);
    } else { g.fillStyle = '#c9d1f0'; g.font = '700 ' + Math.round(w / 18) + 'px system-ui'; g.textAlign = 'center'; g.fillText('📷 Kamera …', x + w / 2, y + h / 2); }
    g.restore();
    if (r) { g.save(); rundRect(g, x, y, w, h, r); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.85)'; g.stroke(); g.restore(); }
  }
  function kompass(g, cx, cy, d, scheibe) {
    if (scheibe) { g.save(); g.fillStyle = 'rgba(20,26,51,.88)'; g.beginPath(); g.arc(cx, cy, d * .53, 0, 7); g.fill(); g.restore(); }
    if (A.uhrImg) g.drawImage(A.uhrImg, cx - d / 2, cy - d / 2, d, d);
  }
  function zeichne() {
    if (!A.cv) return;
    A.loop = requestAnimationFrame(zeichne);
    const now = performance.now(); if (now - A.uhrT > 60) { A.uhrT = now; uhrBild(); }
    const g = A.g, W = A.cv.width, Hh = A.cv.height, hoch = Hh > W;
    g.fillStyle = '#141a33'; g.fillRect(0, 0, W, Hh);
    if (E.bild === 'halb') {
      if (hoch) { kamera(g, 0, 0, W, Hh * .5, 0); const d = Math.min(W, Hh * .5) * .92; kompass(g, W / 2, Hh * .75, d); }
      else { kamera(g, 0, 0, W * .5, Hh, 0); const d = Math.min(W * .5, Hh) * .92; kompass(g, W * .75, Hh / 2, d); }
    } else if (E.bild === 'kamera') {
      kamera(g, 0, 0, W, Hh, 0); const d = Math.min(W, Hh) * (hoch ? .5 : .42), m = Math.min(W, Hh) * .04;
      kompass(g, W - m - d / 2, Hh - m - d / 2, d, true);
    } else {
      const d = Math.min(W, Hh) * .92; kompass(g, W / 2, hoch ? Hh * .58 : Hh / 2, d);
      const kw = hoch ? W * .42 : W * .26, kh = kw * (hoch ? 4 / 3 : 3 / 4), m = Math.min(W, Hh) * .04;
      kamera(g, m, m, kw, kh, 22);
    }
    g.save(); g.font = '800 ' + Math.round(Math.min(W, Hh) * .032) + 'px system-ui, sans-serif'; g.fillStyle = 'rgba(255,255,255,.8)';
    g.textAlign = 'left'; g.textBaseline = 'bottom'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 6;
    g.fillText('🧭 Musikkompass Plus', Math.min(W, Hh) * .035, Hh - Math.min(W, Hh) * .03); g.restore();
  }

  async function kameraStart() {
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: E.kamera, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
    A.cam = s; const v = A.camVid = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.srcObject = s;
    try { await Promise.race([v.play(), new Promise(r => setTimeout(r, 3000))]); } catch (e) {}
  }
  async function mikroStart() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch (e) {}
    const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
    const ctx = V.ctx(), src = ctx.createMediaStreamSource(s), gn = ctx.createGain(); gn.gain.value = istIOS ? 3 : 1.4;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -6; lim.ratio.value = 12;
    src.connect(gn); gn.connect(lim); lim.connect(V.rec());   // nur ins Video, nicht auf die Lautsprecher – keine Rückkopplung
    A.mic = { s, nodes: [src, gn, lim] };
  }
  function aufraeumen() {
    if (A.cam) A.cam.getTracks().forEach(t => t.stop()); A.cam = null; A.camVid = null;
    if (A.mic) { A.mic.nodes.forEach(n => { try { n.disconnect(); } catch (e) {} }); A.mic.s.getTracks().forEach(t => t.stop()); A.mic = null;
      try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {} }
    cancelAnimationFrame(A.loop); A.cv = null; $('vidVorschau').hidden = true;
  }
  const zeit = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  async function start() {
    if (A.rec) return;
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) { V.zeige('Dieser Browser kann keine Videos aufnehmen.', 4000); return; }
    V.audio(); const ctx = V.ctx(); if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
    $('vidFenster').hidden = true;
    try { await kameraStart(); }
    catch (e) { V.zeige(e && e.name === 'NotAllowedError' ? '📷 Kamera nicht erlaubt – das Video zeigt nur den Kompass.' : '📷 Keine Kamera gefunden – das Video zeigt nur den Kompass.', 4500); }
    if (E.mikro === '1' && V.rec()) { try { await mikroStart(); } catch (e) { V.zeige('🎤 Mikrofon nicht erlaubt – nur der Klang der App.', 4000); } }
    const hoch = E.format === 'hoch', W = hoch ? 720 : 1280, Hh = hoch ? 1280 : 720;
    const cv = A.cv = $('vidCv'); cv.width = W; cv.height = Hh; A.g = cv.getContext('2d');
    const vp = $('vidVorschau'); vp.style.width = (hoch ? 110 : 190) + 'px'; vp.style.height = (hoch ? 196 : 107) + 'px'; vp.hidden = false;
    A.uhrImg = null; uhrBild(); zeichne();
    const stream = cv.captureStream(30);
    if (V.rec()) V.rec().stream.getAudioTracks().forEach(t => stream.addTrack(t));
    const m = mime(), o = m ? { mimeType: m } : {}; o.videoBitsPerSecond = istIOS ? 3500000 : 6000000; o.audioBitsPerSecond = 192000;
    let r; try { r = new MediaRecorder(stream, o); } catch (e) { try { r = new MediaRecorder(stream); } catch (e2) { V.zeige('Aufnahme startet nicht: ' + e2.message, 5000); aufraeumen(); return; } }
    const typ = r.mimeType || m || 'video/webm', teile = [];
    r.ondataavailable = e => { if (e.data && e.data.size) teile.push(e.data); };
    r.onstop = () => { aufraeumen(); if (teile.length) fertig(new Blob(teile, { type: typ })); else V.zeige('Das Video ist leer – bitte nochmal versuchen.', 4000); };
    A.rec = r; r.start(1000); A.start = Date.now(); H.classList.add('vidRec');
    const vz = document.querySelector('#vidKnopf .vZeit'); vz.textContent = '■ 0:00';
    $('vidKnopf').setAttribute('aria-label', 'Aufnahme beenden');
    A.timer = setInterval(() => { const s = Math.floor((Date.now() - A.start) / 1000); vz.textContent = '■ ' + zeit(s); if (s >= MAX) stopp(); }, 250);
  }
  function stopp() {
    const r = A.rec; if (!r) return; A.rec = null; clearInterval(A.timer); H.classList.remove('vidRec');
    $('vidKnopf').setAttribute('aria-label', 'Video aufnehmen');
    try { r.stop(); } catch (e) { aufraeumen(); }
  }
  function fertig(blob) {
    if (A.url) URL.revokeObjectURL(A.url);
    A.blob = blob; A.url = URL.createObjectURL(blob);
    const ext = blob.type.includes('mp4') ? 'mp4' : 'webm', d = new Date(), p = x => String(x).padStart(2, '0');
    A.name = 'Musikkompass_' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '_' + p(d.getHours()) + p(d.getMinutes()) + '.' + ext;
    $('vfVideo').src = A.url;
    $('vfInfo').textContent = (blob.size / 1048576).toFixed(1) + ' MB · .' + ext + (ext === 'webm' ? ' – dieser Browser kann kein MP4 aufnehmen. Am iPad/iPhone (Safari) oder in neuem Chrome/Edge wird es MP4.' : '') + ' · Nicht gespeichert geht es beim Schließen verloren.';
    $('vidFertig').hidden = false;
  }
  function laden() { const a = document.createElement('a'); a.href = A.url; a.download = A.name; document.body.appendChild(a); a.click(); a.remove(); }
  async function teilen() {
    try { const f = [new File([A.blob], A.name, { type: A.blob.type })];
      if (navigator.canShare && navigator.canShare({ files: f })) { await navigator.share({ files: f, title: 'Musikkompass Plus' }); return; } }
    catch (e) { if (e && e.name === 'AbortError') return; }
    laden();
  }
  function weg() { const v = $('vfVideo'); v.pause(); v.removeAttribute('src'); v.load(); if (A.url) URL.revokeObjectURL(A.url); A.url = null; A.blob = null; $('vidFertig').hidden = true; }

  $('vidKnopf').addEventListener('click', () => { if (A.rec) stopp(); else $('vidFenster').hidden = false; });
  $('vStart').addEventListener('click', start);
  $('vZu').addEventListener('click', () => { $('vidFenster').hidden = true; });
  $('vfTeilen').addEventListener('click', teilen);
  $('vfLaden').addEventListener('click', laden);
  $('vfWeg').addEventListener('click', weg);
  document.addEventListener('visibilitychange', () => { if (document.hidden && A.rec) stopp(); });
  if (location.search.includes('test')) window.__AUF = { A, E, start, stopp, uhrBild };
})();
