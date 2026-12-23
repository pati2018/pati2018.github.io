// Einstellungen für den Uhr-Shop (Verkaufsseite, Aufspielen, Admin).
// WORKER_URL = Adresse des Lizenz-Helfers bei Cloudflare, z. B. 'https://uhr-lizenz.NAME.workers.dev'
// Leer = Helfer noch nicht eingerichtet → die Seiten zeigen die Standardwerte unten.
// Hier stehen nur öffentliche Angaben – nie Passwörter oder Codes eintragen (das Repo ist öffentlich).
window.UHR_KONFIG = {
  WORKER_URL: '',
  standard: {
    kontakt: 'soundwhackers@gmail.com',
    programme: {
      kompass: { name: 'MotionWatch-waveshare', preis: '', digistoreLink: '', openelabLink: 'https://openelab.de/search?q=ESP32-S3-Touch-AMOLED-2.06', video: '', aktiv: true },
      sw:      { name: 'SoundWhacker-Uhr', preis: '', digistoreLink: '', openelabLink: 'https://openelab.de/search?q=ESP32-S3-Touch-AMOLED-2.06', video: '', aktiv: true },
    },
  },
};
// Zum Testen am eigenen Rechner: ?worker=http://localhost:8787 (gilt nur auf localhost)
(function () {
  const w = new URLSearchParams(location.search).get('worker');
  if (w && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.UHR_KONFIG.WORKER_URL = w;
})();
// Shop-Daten holen (Preise, Links). Fällt auf die Standardwerte zurück, wenn der Helfer fehlt.
window.uhrShopDaten = async function () {
  const K = window.UHR_KONFIG, std = JSON.parse(JSON.stringify(K.standard));
  if (!K.WORKER_URL) return Object.assign(std, { quelle: 'standard' });
  try {
    const r = await fetch(K.WORKER_URL + '/shop', { cache: 'no-store' });
    const d = await r.json();
    if (!d.ok) throw new Error('shop');
    for (const k of Object.keys(std.programme)) {
      const p = d.programme[k] || {};
      for (const f of Object.keys(p)) if (p[f] !== '' && p[f] !== undefined) std.programme[k][f] = p[f];
    }
    std.kontakt = d.kontakt || std.kontakt;
    return Object.assign(std, { quelle: 'helfer' });
  } catch (e) { return Object.assign(std, { quelle: 'standard' }); }
};
