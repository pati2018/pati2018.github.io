// Uhr-Software für die Installier-Seite verschlüsseln.
// Aufruf:  CODE=<Code> node verschluesseln.js <Ordner mit bootloader.bin, partitions.bin, boot_app0.bin, app.bin> <Ziel.enc>
// Für den älteren ESP32 (T-Watch 2020) liegt der Bootloader bei 0x1000: BOOT_ADR=0x1000 davor setzen.
// Der Code steht NIE in einer Datei – nur in der Umgebungsvariable beim Aufruf.
// Verfahren wie im privaten Bereich: PBKDF2-SHA256 (600 000 Runden) → AES-GCM 256.
// Datei: "MUH1" | Salz (16) | IV (12) | verschlüsselt( Länge der Liste (4, LE) | Liste als JSON | alle Teile hintereinander )
const fs = require('fs'), path = require('path'), c = require('crypto').webcrypto;
const TEILE = [['bootloader.bin', Number(process.env.BOOT_ADR || 0)], ['partitions.bin', 0x8000], ['boot_app0.bin', 0xe000], ['app.bin', 0x10000]];
const code = String(process.env.CODE || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const [ordner, ziel] = process.argv.slice(2);
if (!code || !ordner || !ziel) { console.error('CODE=… node verschluesseln.js <ordner> <ziel.enc>'); process.exit(1); }
(async () => {
  const daten = TEILE.map(([d]) => fs.readFileSync(path.join(ordner, d)));
  for (const [i, d] of ['bootloader.bin', 'app.bin'].entries()) if (daten[d === 'app.bin' ? 3 : 0][0] !== 0xE9) throw new Error('kaputt: ' + d);
  const liste = Buffer.from(JSON.stringify(TEILE.map(([d, a], i) => ({ datei: d, adresse: a, laenge: daten[i].length }))));
  const kopf = Buffer.alloc(4); kopf.writeUInt32LE(liste.length);
  const klar = Buffer.concat([kopf, liste, ...daten]);
  const salz = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
  const k = await c.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
  const key = await c.subtle.deriveKey({ name: 'PBKDF2', salt: salz, iterations: 600000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const geheim = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, klar));
  fs.writeFileSync(ziel, Buffer.concat([Buffer.from('MUH1'), salz, iv, geheim]));
  console.log(ziel, klar.length, 'Bytes verschlüsselt');
})().catch(e => { console.error(e.message); process.exit(1); });
