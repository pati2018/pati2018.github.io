// ============================================================
//  Uhr-Lizenz – kleiner Helfer bei Cloudflare (Worker)
//  für den Verkauf der Uhr-Software (MotionWatch-waveshare, SoundWhacker-Uhr)
// ------------------------------------------------------------
//  Aufgaben:
//   1. Digistore24 meldet jede Zahlung / Erstattung   → POST /ipn
//   2. Kunde schaltet seine Uhr frei (Bestellnr.+Chip) → POST /freischalten
//   3. Verkaufsseite holt Preise und Links             → GET  /shop
//   4. Admin-Dashboard (mit Passwort)                  → /admin/...
//
//  Einstellungen bei Cloudflare (nie in diese Datei schreiben!):
//   KV-Speicher        Bindung  DB
//   Geheimnis (Secret) ADMIN_PASSWORT   Passwort für das Admin-Dashboard (mind. 12 Zeichen)
//   Geheimnis (Secret) IPN_PASSPHRASE   gleiches Passwort wie bei Digistore24 → IPN
//   Geheimnis (Secret) FIRMWARE_CODE    Code, mit dem die Uhr-Software verschlüsselt ist
//                      (optional getrennt: FIRMWARE_CODE_KOMPASS, FIRMWARE_CODE_SW)
//
//  Gespeichert wird nur, was für die Lizenz nötig ist (Datenminimierung):
//   Bestellnummer, Produkt, Menge, Betrag, Datum, Status, E-Mail des Käufers
//   und die Chip-Nummer(n) der freigeschalteten Uhr(en). Keine Namen, keine Adressen,
//   keine IP-Adressen. E-Mails werden 3 Jahre nach dem Kauf automatisch gelöscht.
// ============================================================

const ERLAUBT = ['https://pati2018.github.io'];          // Seiten, die den Helfer im Browser fragen dürfen
const AUFBEWAHRUNG_TAGE = 3 * 365;                        // danach wird die E-Mail gelöscht
const PROGRAMME = ['kompass', 'sw'];

const STANDARD = {
  kontakt: 'soundwhackers@gmail.com',
  programme: {
    kompass: { name: 'MotionWatch-waveshare', preis: '', digistoreLink: '', digistoreProdukt: '', openelabLink: '', video: '', aktiv: true },
    sw:      { name: 'SoundWhacker-Uhr', preis: '', digistoreLink: '', digistoreProdukt: '', openelabLink: '', video: '', aktiv: true },
  },
};

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const herkunft = req.headers.get('Origin') || '';
    const cors = corsKoepfe(herkunft, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    try {
      const p = url.pathname.replace(/\/+$/, '') || '/';
      let r;
      if (p === '/ipn' && req.method === 'POST') return await ipn(req, env);          // Digistore: kein CORS nötig
      else if (p === '/shop' && req.method === 'GET') r = await shop(env);
      else if (p === '/freischalten' && req.method === 'POST') r = await freischalten(req, env);
      else if (p.startsWith('/admin/')) r = await admin(req, env, p.slice(7));
      else if (p === '/') r = json({ ok: true, dienst: 'uhr-lizenz' });
      else r = json({ ok: false, fehler: 'unbekannt' }, 404);
      for (const [k, v] of Object.entries(cors)) r.headers.set(k, v);
      return r;
    } catch (e) {
      return json({ ok: false, fehler: 'intern', text: String(e && e.message || e) }, 500, cors);
    }
  },
};

// ---------- Hilfen ----------
function corsKoepfe(herkunft, env) {
  const liste = ERLAUBT.concat(String(env.TEST_HERKUNFT || '').split(',').filter(Boolean));
  const h = { 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Vary': 'Origin' };
  if (liste.includes(herkunft)) h['Access-Control-Allow-Origin'] = herkunft;
  return h;
}
function json(daten, status = 200, extra = {}) {
  return new Response(JSON.stringify(daten), { status, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, extra) });
}
const normNr = t => String(t || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40);
const normMac = t => { const s = String(t || '').toLowerCase().replace(/[^0-9a-f]/g, ''); return s.length === 12 ? s.match(/../g).join(':') : ''; };
const jetzt = () => new Date().toISOString();
async function lese(env, key) { const t = await env.DB.get(key); return t ? JSON.parse(t) : null; }
async function einstellungen(env) {
  const c = (await lese(env, 'cfg')) || {};
  const out = { kontakt: c.kontakt || STANDARD.kontakt, programme: {} };
  for (const k of PROGRAMME) out.programme[k] = Object.assign({}, STANDARD.programme[k], (c.programme || {})[k] || {});
  return out;
}
function kurz(o) {            // kleine Übersicht, die beim Auflisten mitkommt (Metadaten max. 1 KB)
  return { p: o.programm || '', s: o.status, m: o.menge, u: (o.uhren || []).length, b: o.betrag || 0, w: o.waehrung || '', d: o.datum, e: o.email ? 1 : 0, h: o.vonHand ? 1 : 0 };
}
async function speichere(env, o) { await env.DB.put('o:' + o.id, JSON.stringify(o), { metadata: kurz(o) }); }
function gleich(a, b) {        // Vergleich ohne Zeitunterschiede (gegen Raten)
  a = String(a || ''); b = String(b || '');
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}
async function sha512gross(text) {
  const h = await crypto.subtle.digest('SHA-512', new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
}
// Bremse gegen Durchprobieren (je Netzadresse, nur gezählt, nicht gespeichert: Schlüssel ist ein Hash und verfällt nach 1 h)
async function bremse(env, req, art, max) {
  const ip = req.headers.get('CF-Connecting-IP') || 'x';
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(art + ip + (env.IPN_PASSPHRASE || '')));
  const key = 'b:' + [...new Uint8Array(h)].slice(0, 10).map(x => x.toString(16).padStart(2, '0')).join('');
  const n = parseInt(await env.DB.get(key) || '0', 10);
  return { zuViel: n >= max, mehr: () => env.DB.put(key, String(n + 1), { expirationTtl: 3600 }) };
}

// ---------- 1. Digistore24 IPN ----------
// Signatur wie im Beispiel-Skript von Digistore24: Parameter nach Namen sortiert,
// leere Werte weglassen, je "name=wert" + Passphrase anhängen, SHA-512, Großbuchstaben.
async function digistoreSignatur(pass, params, grossSchluessel) {
  const keys = Object.keys(params).filter(k => k !== 'sha_sign' && k !== 'SHASIGN');
  const sortKey = k => grossSchluessel ? k.toUpperCase() : k;
  keys.sort((a, b) => (sortKey(a) < sortKey(b) ? -1 : sortKey(a) > sortKey(b) ? 1 : 0));
  let s = '';
  for (const k of keys) {
    const v = params[k];
    if (v === undefined || v === null || v === '') continue;
    s += (grossSchluessel ? k.toUpperCase() : k) + '=' + v + pass;
  }
  return sha512gross(s);
}
async function ipn(req, env) {
  const text = await req.text();
  const params = {};
  for (const [k, v] of new URLSearchParams(text)) params[k] = v;
  const pass = env.IPN_PASSPHRASE;
  if (!pass) return new Response('ERROR: IPN_PASSPHRASE fehlt', { status: 500 });
  const sig = String(params.sha_sign || params.SHASIGN || '').toUpperCase();
  const ok = sig && (gleich(sig, await digistoreSignatur(pass, params, false)) || gleich(sig, await digistoreSignatur(pass, params, true)));
  if (!ok) return new Response('ERROR: invalid sha signature', { status: 403 });

  const ev = params.event;
  if (ev === 'connection_test') return new Response('OK');
  const id = normNr(params.order_id);
  if (!id) return new Response('OK');           // ohne Bestellnummer nichts zu tun

  const cfg = await einstellungen(env);
  const prodId = String(params.product_id || '');
  const programm = PROGRAMME.find(k => cfg.programme[k].digistoreProdukt && String(cfg.programme[k].digistoreProdukt) === prodId) || '';
  let o = await lese(env, 'o:' + id);
  if (!o) o = { id, uhren: [], verlauf: [], datum: jetzt() };

  if (ev === 'on_payment') {
    o.status = 'bezahlt';
    o.programm = o.programm || programm;
    o.produktId = prodId;
    o.produktName = String(params.product_name || '').slice(0, 120);
    o.menge = Math.max(1, Math.min(50, parseInt(params.quantity || '1', 10) || 1));
    o.betrag = parseFloat(params.amount_brutto || params.transaction_amount || '0') || 0;
    o.waehrung = String(params.currency || params.transaction_currency || 'EUR').slice(0, 5);
    o.email = String(params.email || params.buyer_email || '').slice(0, 200).toLowerCase();
    o.test = params.order_is_test === '1' || params.billing_status === 'test' ? true : undefined;
  } else if (ev === 'on_refund' || ev === 'on_chargeback') {
    o.status = ev === 'on_refund' ? 'erstattet' : 'zurueckgebucht';
  } else if (ev === 'on_payment_missed') {
    o.status = 'offen';
  } else {
    return new Response('OK');                   // andere Ereignisse brauchen wir nicht
  }
  o.verlauf = (o.verlauf || []).concat({ d: jetzt(), e: ev }).slice(-20);
  await speichere(env, o);
  return new Response('OK');
}

// ---------- 2. Freischalten ----------
async function freischalten(req, env) {
  const b = await req.json().catch(() => ({}));
  const programm = PROGRAMME.includes(b.programm) ? b.programm : '';
  const mac = normMac(b.mac);
  const nr = normNr(b.bestellung);
  if (!programm || !mac) return json({ ok: false, fehler: 'daten', text: 'Programm oder Chip-Nummer fehlt.' }, 400);
  const code = env['FIRMWARE_CODE_' + (programm === 'sw' ? 'SW' : 'KOMPASS')] || env.FIRMWARE_CODE;
  if (!code) return json({ ok: false, fehler: 'einrichtung', text: 'Der Helfer ist noch nicht fertig eingerichtet.' }, 500);

  // Diese Uhr ist schon freigeschaltet? Dann geht es auch ohne Bestellnummer (Code verloren, Neu-Installation).
  const bekannt = await lese(env, 'm:' + mac + ':' + programm);
  if (bekannt) {
    const o = await lese(env, 'o:' + bekannt.order);
    if (o && o.status === 'bezahlt') return json({ ok: true, code, bestellung: o.id, schonFrei: true });
    if (o && o.status !== 'bezahlt') return json({ ok: false, fehler: 'storniert', text: 'Diese Bestellung wurde erstattet oder storniert.' }, 403);
  }
  if (!nr) return json({ ok: false, fehler: 'nummer', text: 'Bitte die Bestellnummer eingeben.' }, 400);

  const br = await bremse(env, req, 'frei', 12);
  if (br.zuViel) return json({ ok: false, fehler: 'bremse', text: 'Zu viele Versuche. Bitte in einer Stunde nochmal versuchen.' }, 429);
  const o = await lese(env, 'o:' + nr);
  if (!o) { await br.mehr(); return json({ ok: false, fehler: 'unbekannt', text: 'Diese Bestellnummer kennen wir nicht. Bitte genau abschreiben – sie steht in der E-Mail von Digistore24.' }, 404); }
  if (o.status !== 'bezahlt') return json({ ok: false, fehler: 'storniert', text: 'Diese Bestellung ist nicht (mehr) bezahlt.' }, 403);
  if (o.programm && o.programm !== programm) {
    const name = (await einstellungen(env)).programme[o.programm].name;
    return json({ ok: false, fehler: 'programm', text: `Diese Bestellung gilt für die ${name}. Bitte oben das richtige Programm wählen.` }, 409);
  }
  o.uhren = o.uhren || [];
  if (!o.uhren.find(u => u.mac === mac)) {
    if (o.uhren.length >= (o.menge || 1)) return json({ ok: false, fehler: 'voll', text: `Diese Bestellung ist schon für ${o.uhren.length === 1 ? 'eine andere Uhr' : o.uhren.length + ' andere Uhren'} benutzt. Eine Lizenz gilt für eine Uhr.` }, 409);
    o.uhren.push({ mac, datum: jetzt() });
    o.programm = o.programm || programm;
    await speichere(env, o);
    await env.DB.put('m:' + mac + ':' + programm, JSON.stringify({ order: o.id, datum: jetzt() }));
  }
  return json({ ok: true, code, bestellung: o.id });
}

// ---------- 3. Verkaufsseite ----------
async function shop(env) {
  const c = await einstellungen(env);
  const programme = {};
  for (const k of PROGRAMME) { const p = c.programme[k]; programme[k] = { name: p.name, preis: p.preis, digistoreLink: p.digistoreLink, openelabLink: p.openelabLink, video: p.video, aktiv: p.aktiv }; }
  return json({ ok: true, kontakt: c.kontakt, programme });
}

// ---------- 4. Admin ----------
async function admin(req, env, was) {
  const auth = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const br = await bremse(env, req, 'admin', 8);
  if (br.zuViel) return json({ ok: false, fehler: 'bremse', text: 'Zu viele falsche Passwörter. Bitte in einer Stunde nochmal.' }, 429);
  if (!env.ADMIN_PASSWORT || env.ADMIN_PASSWORT.length < 12) return json({ ok: false, fehler: 'einrichtung', text: 'ADMIN_PASSWORT fehlt oder ist kürzer als 12 Zeichen.' }, 500);
  if (!gleich(auth, env.ADMIN_PASSWORT)) { await br.mehr(); await new Promise(r => setTimeout(r, 800)); return json({ ok: false, fehler: 'passwort', text: 'Passwort falsch.' }, 401); }
  const b = req.method === 'POST' ? await req.json().catch(() => ({})) : {};

  if (was === 'status') {
    return json({ ok: true, ipn: !!env.IPN_PASSPHRASE, firmware: !!(env.FIRMWARE_CODE || (env.FIRMWARE_CODE_SW && env.FIRMWARE_CODE_KOMPASS)) });
  }
  if (was === 'einstellungen' && req.method === 'GET') return json({ ok: true, einstellungen: await einstellungen(env) });
  if (was === 'einstellungen' && req.method === 'POST') {
    const alt = await einstellungen(env), e = b.einstellungen || {};
    const neu = { kontakt: String(e.kontakt || alt.kontakt).slice(0, 200), programme: {} };
    for (const k of PROGRAMME) {
      const x = (e.programme || {})[k] || {}, a = alt.programme[k];
      const link = v => { v = String(v || '').trim().slice(0, 500); return v === '' || /^https:\/\//.test(v) ? v : null; };
      const felder = { name: String(x.name ?? a.name).slice(0, 60), preis: String(x.preis ?? a.preis).slice(0, 20), digistoreProdukt: String(x.digistoreProdukt ?? a.digistoreProdukt).replace(/[^0-9]/g, '').slice(0, 12), aktiv: x.aktiv === undefined ? a.aktiv : !!x.aktiv };
      for (const f of ['digistoreLink', 'openelabLink', 'video']) {
        const v = link(x[f] ?? a[f]);
        if (v === null) return json({ ok: false, fehler: 'link', text: `Der Link bei „${f}“ muss mit https:// beginnen.` }, 400);
        felder[f] = v;
      }
      neu.programme[k] = felder;
    }
    await env.DB.put('cfg', JSON.stringify(neu));
    return json({ ok: true, einstellungen: neu });
  }
  if (was === 'bestellungen') {
    const liste = [];
    let cursor;
    do {
      const r = await env.DB.list({ prefix: 'o:', cursor, limit: 1000 });
      for (const k of r.keys) liste.push(Object.assign({ id: k.name.slice(2) }, k.metadata || {}));
      cursor = r.list_complete ? null : r.cursor;
    } while (cursor);
    // Aufräumen: E-Mails nach Ablauf der Aufbewahrung löschen
    const grenze = Date.now() - AUFBEWAHRUNG_TAGE * 864e5;
    for (const x of liste) if (x.e && x.d && Date.parse(x.d) < grenze) {
      const o = await lese(env, 'o:' + x.id); if (o) { o.email = ''; await speichere(env, o); x.e = 0; }
    }
    liste.sort((a, b) => String(b.d).localeCompare(String(a.d)));
    return json({ ok: true, bestellungen: liste, aufbewahrungTage: AUFBEWAHRUNG_TAGE });
  }
  if (was === 'bestellung') {
    const o = await lese(env, 'o:' + normNr(b.id));
    return o ? json({ ok: true, bestellung: o }) : json({ ok: false, text: 'Nicht gefunden.' }, 404);
  }
  if (was === 'uhr-freigeben') {      // Uhr kaputt / getauscht: Platz in der Lizenz wieder frei machen
    const o = await lese(env, 'o:' + normNr(b.id)); const mac = normMac(b.mac);
    if (!o || !mac) return json({ ok: false, text: 'Nicht gefunden.' }, 404);
    o.uhren = (o.uhren || []).filter(u => u.mac !== mac);
    o.verlauf = (o.verlauf || []).concat({ d: jetzt(), e: 'uhr_freigegeben' }).slice(-20);
    await speichere(env, o);
    for (const k of PROGRAMME) { const m = await lese(env, 'm:' + mac + ':' + k); if (m && m.order === o.id) await env.DB.delete('m:' + mac + ':' + k); }
    return json({ ok: true, bestellung: o });
  }
  if (was === 'von-hand') {           // Lizenz ohne Kauf (Schule, Test, Geschenk)
    const programm = PROGRAMME.includes(b.programm) ? b.programm : '';
    if (!programm) return json({ ok: false, text: 'Programm fehlt.' }, 400);
    const zuf = crypto.getRandomValues(new Uint8Array(5));
    const id = 'H-' + [...zuf].map(x => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x % 32]).join('');
    const o = { id, programm, menge: Math.max(1, Math.min(50, parseInt(b.menge || '1', 10) || 1)), status: 'bezahlt', betrag: 0, waehrung: 'EUR', email: '', notiz: String(b.notiz || '').slice(0, 120), vonHand: true, uhren: [], datum: jetzt(), verlauf: [{ d: jetzt(), e: 'von_hand' }] };
    await speichere(env, o);
    return json({ ok: true, bestellung: o });
  }
  if (was === 'status-setzen') {
    const o = await lese(env, 'o:' + normNr(b.id));
    if (!o || !['bezahlt', 'gesperrt'].includes(b.status)) return json({ ok: false, text: 'Nicht möglich.' }, 400);
    o.status = b.status; o.verlauf = (o.verlauf || []).concat({ d: jetzt(), e: 'status_' + b.status }).slice(-20);
    await speichere(env, o); return json({ ok: true, bestellung: o });
  }
  if (was === 'email-loeschen') {     // Recht auf Löschung (Art. 17 DSGVO): E-Mail weg, Lizenz bleibt gültig
    const o = await lese(env, 'o:' + normNr(b.id));
    if (!o) return json({ ok: false, text: 'Nicht gefunden.' }, 404);
    o.email = ''; o.verlauf = (o.verlauf || []).concat({ d: jetzt(), e: 'email_geloescht' }).slice(-20);
    await speichere(env, o); return json({ ok: true, bestellung: o });
  }
  if (was === 'suche-email') {        // Auskunft (Art. 15 DSGVO): alle Bestellungen zu einer E-Mail
    const e = String(b.email || '').trim().toLowerCase();
    if (!e) return json({ ok: false, text: 'E-Mail fehlt.' }, 400);
    const treffer = [];
    let cursor;
    do {
      const r = await env.DB.list({ prefix: 'o:', cursor, limit: 1000 });
      for (const k of r.keys) if (k.metadata && k.metadata.e) { const o = await lese(env, k.name); if (o && o.email === e) treffer.push(o); }
      cursor = r.list_complete ? null : r.cursor;
    } while (cursor);
    return json({ ok: true, treffer });
  }
  return json({ ok: false, fehler: 'unbekannt' }, 404);
}

export { digistoreSignatur, normMac, normNr };
