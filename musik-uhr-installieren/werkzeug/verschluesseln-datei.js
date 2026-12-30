// Eine einzelne Datei (z. B. micro:bit-.hex) für die Installier-Seite verschlüsseln – gleiches Format wie verschluesseln.js.
// Aufruf:  CODE=<Code> node verschluesseln-datei.js <datei> <Ziel.enc>
// Der Code steht NIE in einer Datei – nur in der Umgebungsvariable beim Aufruf.
const fs = require('fs'), path = require('path'), c = require('crypto').webcrypto;
const code = String(process.env.CODE || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const [datei, ziel] = process.argv.slice(2);
if (!code || !datei || !ziel) { console.error('CODE=… node verschluesseln-datei.js <datei> <ziel.enc>'); process.exit(1); }
(async () => {
  const daten = fs.readFileSync(datei);
  const liste = Buffer.from(JSON.stringify([{ datei: path.basename(datei), adresse: 0, laenge: daten.length }]));
  const kopf = Buffer.alloc(4); kopf.writeUInt32LE(liste.length);
  const klar = Buffer.concat([kopf, liste, daten]);
  const salz = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
  const k = await c.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
  const key = await c.subtle.deriveKey({ name: 'PBKDF2', salt: salz, iterations: 600000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const geheim = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, klar));
  fs.writeFileSync(ziel, Buffer.concat([Buffer.from('MUH1'), salz, iv, geheim]));
  console.log(ziel, klar.length, 'Bytes verschlüsselt');
})().catch(e => { console.error(e.message); process.exit(1); });
