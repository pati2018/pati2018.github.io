/*
 * ============================================================
 *  HIER NEUE APPS EINTRAGEN
 * ============================================================
 *  Für jede App einen Block { ... } in die Liste kopieren.
 *
 *  id           – kurzer Name ohne Leerzeichen. Die lange Anleitung
 *                 liegt dann in  anleitungen/<id>.md
 *  titel        – Name der App
 *  kurz         – ein bis zwei Sätze für die Karte auf der Startseite
 *  link         – Adresse der fertigen App (GitHub Pages)
 *  links        – (optional) mehrere „öffnen“-Knöpfe: [{ label, url }, …]
 *  repo         – (optional) Link zum Quellcode auf GitHub (wird nicht mehr angezeigt)
 *  kategorie    – z. B. "Musik", "Schule", "Werkzeug"
 *  symbol       – ein Emoji als Bild für die Karte
 *  bild         – (optional) Bilddatei statt Emoji, z. B. das App-Symbol
 *  datum        – Veröffentlichungsdatum, Format JJJJ-MM-TT
 *  version / update / neu – Versionsnummer (bei jedem Update +1), Datum des letzten Updates, kurz was neu ist (auf der Karte oben)
 *  zaehler      – (optional) Pfad, unter dem GoatCounter die Aufrufe der App zählt (wird auf der Karte angezeigt)
 *  ganzOben     – (optional) Zahl: feste Position oben, 1 = ganz oben, 2 = danach …
 *  ganzUnten    – (optional) Zahl: App steht am Ende der Liste, größere Zahl = weiter unten (1 = vorletzter Block, 2 = ganz unten)
 *
 *  Erst kommen die Apps mit ganzOben, dann die übrigen (neueste zuerst),
 *  am Ende die Apps mit ganzUnten.
 * ============================================================
 */
window.APPS = [
  {
    id: "beat-baukasten",
    version: 1, update: "2026-11-29", neu: "Erste Version",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/beat-baukasten/",
    titel: "Beat-Baukasten",
    kurz: "Ein einfaches Beat-Raster: fünf Schlagzeugspuren in SoundWhacker-Farben (Bassdrum, Snare, Hi-Hat, Tom, Becken) – Kästchen antippen, Start drücken, Tempo einstellen. Mit SoundWhacker/Tasten 1–5 spielen oder direkt einspielen. Beats als MIDI-Datei oder Code mit dem Soundtracker und GarageBand austauschen.",
    link: "https://pati2018.github.io/beat-baukasten/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/beat-baukasten",
    kategorie: "Musik",
    symbol: "🥁",
    bild: "beat-baukasten/icon-192.png",
    datum: "2026-11-29"
  },
  {
    id: "akkord-gitarre",
    version: 1, update: "2026-11-29", neu: "Erste Version",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/akkord-gitarre/",
    titel: "Akkord-Gitarre",
    kurz: "Eine Gitarre zum Akkorde-Spielen: fünf große Knöpfe in SoundWhacker-Farben – antippen oder SoundWhacker/Taste 1–5 drücken, und die Gitarre schlägt den Akkord an. Mit Akkordname, Griffbild, Saiten zum Streichen, fertigen Akkordfolgen und frei wählbaren Akkorden.",
    link: "https://pati2018.github.io/akkord-gitarre/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/akkord-gitarre",
    kategorie: "Musik",
    symbol: "🎸",
    bild: "akkord-gitarre/icon-192.png",
    datum: "2026-11-29"
  },
  {
    id: "motion-watch",
    version: 10, update: "2026-11-28", neu: "Auch am iPhone mit GarageBand im Hintergrund (Stummschalter aus)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/motion-watch/",
    titel: "Musikkompass",
    kurz: "Eine runde, bunte Klangscheibe: iPad oder Handy flach hinlegen und Kreise fahren (z. B. am E-Rolli) oder drehen – eine Runde spielt alle Töne einer Skala. Oder wie eine Uhr am Handgelenk nach vorne/hinten neigen. Dur-/Moll-Pentatonik, Blues, Dur, Moll; Grundton, Anzahl Töne und Instrument einstellbar – auch coole Synthesizer-Klänge.",
    link: "https://pati2018.github.io/motion-watch/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/motion-watch",
    kategorie: "Musik",
    symbol: "🧭",
    bild: "motion-watch/icon-192.png",
    datum: "2026-11-26"
  },
  {
    id: "trommelball",
    version: 4, update: "2026-11-28", neu: "Auch am iPhone mit GarageBand im Hintergrund (Stummschalter aus)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/trommelball/",
    titel: "Trommelball",
    kurz: "Ein bunter Ball mit vier Flächen – jede Fläche spielt ein Instrument vom Schlagzeug (z. B. links Bassdrum, oben Snare). Frei einstellbar, 6 Schlagzeug-Sets, mehrere Finger gleichzeitig, SoundWhacker/Tasten 1–4 – oder einfach das iPhone neigen. Entwurf aus dem Workshop.",
    link: "https://pati2018.github.io/trommelball/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/trommelball",
    kategorie: "Musik",
    symbol: "🥁",
    datum: "2026-11-26"
  },
  {
    id: "visitenkarte",
    version: 1, update: "2026-11-26", neu: "Erste Version",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/visitenkarte/",
    titel: "Visitenkarte",
    kurz: "Meine digitale Visitenkarte für Workshops: QR-Code zeigen, das Gegenüber scannt mit der Handykamera und speichert meinen Kontakt mit einem Tipp – ohne App. Mit soundwhackers.de, Handy, E-Mail und Band-Seite.",
    link: "https://pati2018.github.io/visitenkarte/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/visitenkarte",
    kategorie: "Kontakt",
    symbol: "📇",
    datum: "2026-11-26"
  },
  {
    id: "touch-piano",
    privat: 1,   // Wunsch Nutzer 07.12.2026: wie das Kopf-Keyboard nur im privaten Bereich verlinkt
    version: 3, update: "2026-12-07", neu: "☕ Knopf „Gib mir einen Kaffee aus“ auf der Startseite (freiwillig, über PayPal) · Neuer Name: Touch-Keyboard (vorher Touch Piano) · Erste Version: Kopie des Kopf-Keyboards, nur mit dem Finger (ohne Kopf- und Augensteuerung) · gleiche Liederliste wie das Kopf-Keyboard",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/touch-piano/",
    titel: "Touch-Keyboard",
    kurz: "Eine echte schwarz-weiße Klaviatur über den Tonumfang des Liedes – gespielt nur mit dem Finger. Lied, Akkorde oder Improvisieren wählen; Touchpad (der ganze Bildschirm ist eine Taste) oder Live Touch (über die Tasten gleiten). Auch mit SoundWhackern 1–5.",
    link: "https://pati2018.github.io/touch-piano/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/touch-piano",
    kategorie: "Musik",
    symbol: "👆",
    bild: "touch-piano/icons/tp-icon-192.png",
    datum: "2026-12-07"
  },
  {
    id: "band-kopf",
    privat: 1,   // Wunsch Nutzer 04.12.2026: nur im privaten Bereich verlinkt, nicht auf der Übersicht (Anleitung bleibt erreichbar)
    version: 74, update: "2026-12-07", neu: "☕ Knopf „Gib mir einen Kaffee aus“ auf der Startseite (freiwillig, über PayPal) · Live Augen: Einmessen in Ruhe – Kreis links, Mitte, rechts, je erst kurz Zeit, dann 1 – 2 – 3 (ohne Ansage-Kasten). 👀 Einmessen mit mehr Zeit: in jedem Kreis zählt es 1 – 2 – 3, dann wird gemessen · 👀 Live Augen: Note gleitet sanft statt zu springen, Einmessen mit drei Kreisen (links, Mitte, rechts) – genauer in der Mitte · 👀 Live Augen genauer: beim Start kurz einmessen (Kreis links, Kreis rechts), ruhigere Note · Neu: 👀 Live Augen – der Blick schiebt die Note über die Tasten · Touchpad und Live Touch entfernt – nur noch Kopf und Augen (Finger-Spielen gibt es im Touch-Keyboard) · 🔊 Vorhören neben Klang · Kopf und Augen starten immer ganz fein (Regler ganz rechts) · App-Symbol neu geladen (Kopf über der Klaviatur) · Keine Meldungen mehr zu Stummschalter und „ohne Internet spielbar“ · Improvisieren: Reihenfolge Kopf · Live Kopf · Augen · Touchpad · Live Touch (kürzere Namen) · Kopf und Augen getrennt: eigener Knopf „👀 Augen“ bei Lied, Akkorde und Improvisieren · Improvisieren: Klang und Hall wieder oben über den fünf Knöpfen · „Von vorne“ jetzt oben bei Touchpad und Kopf (Lied und Akkorde), unten auf der Spielen-Seite entfernt · Improvisieren: statt Klaviatur fünf große Knöpfe untereinander (Kopf, Live spielen Kopf, Touchpad, Live spielen Touch, Zurück) · English/Deutsch-Knopf ganz links, ohne gelben Rand · Oben kein Titel und kein kleines Symbol mehr (nur noch English und Anleitung) · Grüne Pfeile links und rechts im Logo entfernt · Die drei grünen Knöpfe (Lied, Akkorde, Improvisieren) sitzen im Logo-Rahmen und starten direkt das Spielen · „Hier tippen zum Spielen“ entfernt · Zurück ins Hauptmenü stoppt das Vorspielen · Neues App-Symbol: Kopf über einer Klaviatur · 👀 Augen jetzt auch hoch/runter (wie Nicken) · 👀 Augensteuerung: mit Blick links/rechts spielen (auch Live spielen Augen) · iPhone: Kopf-Kästchen liegt nicht mehr unter dem roten Knopf · Einstell-Knöpfe eingeklappt („⚙ Einstellungen“ klappt sie sanft auf) · Start immer mit Jingle Bells (Lied und Akkorde) · Gleicher Abstand über und unter dem Logo · Das große Logo ist jetzt der Spielen-Knopf (Pfeile und „Hier tippen zum Spielen“) · Hauptseite: großes Logo statt Lied- und Klangauswahl (die sind jetzt auf der Spielen-Seite) · Hallregler auf der Spielen-Seite lässt sich wieder ziehen · Spielen-Seite: Lied, Klang und Hall in einer Reihe über der Klaviatur (Improvisieren: Klang und Hall) · 🎄 26 neue Weihnachtslieder · Liederliste gruppiert: Weihnachtslieder, weitere Lieder, Meine Lieder · Backing-Track-Knopf: bei Kopf und Live Kopf in der Mitte, bei Touchpad und Live Touch ganz links · Live spielen Kopf: Regler grob–fein wirkt jetzt immer · Backing-Track geht beim Verlassen von Touchpad, Live spielen und Kopf aus · Kopf-Einstellungen im Vollbild schöner: mittig, mehr Abstand · 😶 Kopf öffnet einen großen Bildschirm wie das Touchpad (oben Kopf-Einstellungen, Backing-Track, roter Halte-Knopf) · Backing-Track-Knopf nur noch oben · Sperre bis zum Backing-Track nur bei G-Dur · Keine Nummern mehr auf den Tasten · Improvisieren klingt erst mit gestartetem Backing-Track · Live spielen Kopf: eine Note wandert über die Tasten · „Backing-Track starten/stoppen“ · Backing-Track-Knopf auch oben bei Touchpad und Live spielen · 😶 Live spielen Kopf: Kopf schiebt einen Mauszeiger über die Tasten · „Live spielen Touch“ · 🥁 Backing-Track in G-Dur zum Improvisieren (3 Tempi, eigene Lautstärke) · 🎹 Live spielen als Vollbild: nur große Klaviatur, über die Tasten gleiten, roter Knopf oben rechts (halten) = zurück · Anhören: Kugel und Taste leuchten mit · Einspielen: „Weiter aufnehmen“ · Einspielen: aufgenommene Töne als Kugeln · Ton kommt nach dem Wechsel zu GarageBand wieder · Improvisation: Oktave wählbar · Touchpad blendet die unteren Knöpfe aus · Einspielen ohne Bemerkungstext · Beim Einspielen: „Letzten Ton löschen“ · Touchpad: Bildschirm wackelt und rollt nicht mehr · Neu: 👆 Touchpad – der ganze Bildschirm ist eine Taste, jedes Tippen spielt den nächsten Ton (mehrere Finger zählen wie einer) · Größere Einstell-Knöpfe, Spiel-Wahl in Grün · „Spielen“ groß unter den Wahl-Knöpfen · Improvisieren mit Klang und Hall · Akkord-Knöpfe zeigen nur den Akkordnamen · Improvisieren: nur Tasten der gewählten Tonart und Skala · Erklärtexte entfernt · Knopf „Mitte neu setzen“ rot, ohne Hinweistext · Tasten drücken sich (jetzt auch am iPad) sichtbar nach unten wie beim echten Klavier · Markiert ist immer der aktuelle Ton (grün) · Kopf hält den Ton bis zur nächsten Bewegung · kleine schwarz-weiße Klaviatur, klingende Tasten grün (auch der ganze Akkord)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/band-kopf/",
    titel: "Kopf-Keyboard",
    kurz: "Eine echte schwarz-weiße Klaviatur über den Tonumfang des Liedes. Lied, Akkorde oder Improvisieren wählen, auf „▶ Spielen“ tippen – jede Kopfbewegung (links/rechts oder Nicken) spielt den nächsten Ton. Auch antippen oder mit SoundWhackern 1–5.",
    link: "https://pati2018.github.io/band-kopf/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/band-kopf",
    kategorie: "Musik",
    symbol: "🎹",
    bild: "band-kopf/icons/kk-icon-192.png",
    datum: "2026-12-04"
  },
  {
    id: "whacker-band",
    version: 88, update: "2026-12-04", neu: "🎄 26 neue Weihnachtslieder · Liederliste gruppiert: Weihnachtslieder, weitere Lieder, Meine Lieder · Kopfsteuerung wieder entfernt (gibt es jetzt im Kopf-Keyboard) · Aufstellung „✋ Frei“",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    en: { titel: "SoundWhacker Band", kurz: "Five animated figures with SoundWhackers play a song for you – then everyone plays along live: melody, chords, fixed notes or improvisation. With full screen, 30+ sounds, drums and noises, your own songs, English and German." },   // englische Anleitung: anleitungen/whacker-band-en.md
    zaehler: "/whacker-band/",
    titel: "SoundWhacker Band",
    kurz: "Fünf animierte Figuren spielen mit SoundWhackern ein Lied vor – danach spielen die Teilnehmer live mit (Tasten 1–5). Eigene Lieder einspielen, speichern und als Datei weitergeben. Für den Beamer im Workshop.",
    link: "https://pati2018.github.io/whacker-band/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/whacker-band",
    kategorie: "Musik",
    symbol: "🎶",
    bild: "whacker-band/icons/icon-192.png",
    video: [{ src: "videos/soundwhacker-band.mp4?v=4", bild: "videos/soundwhacker-band.jpg", titel: "Die SoundWhacker Band im Video", datei: "SoundWhacker-Band.mp4" },
      { src: "videos/soundwhacker-band-en.mp4", bild: "videos/soundwhacker-band-en.jpg", titel: "The SoundWhacker Band (English)", datei: "SoundWhacker-Band-English.mp4" }],
    datum: "2026-11-20",
    ganzOben: 1
  },
  {
    id: "fagott",
    version: 4, update: "2026-12-04", neu: "🎄 26 neue Weihnachtslieder in der neuen Gruppe „Weihnachten“ · Aufrufzähler",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/fagott/",
    titel: "Fagott",
    kurz: "Ein echtes Fagott zum Antippen: frei spielen in jeder Tonart (Dur/Moll, tief/mittel/hoch) – der Ton klingt, solange man hält. Oder Lieder Ton für Ton: jeder Schlag spielt den nächsten Ton. Auch mit den SoundWhackern 1–5.",
    link: "https://pati2018.github.io/fagott/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/fagott",
    kategorie: "Musik",
    symbol: "🎶",
    bild: "fagott/icons/icon-192.png",
    datum: "2026-11-18"
  },
  {
    id: "singen",
    version: 13, update: "2026-11-19", neu: "Aufrufzähler",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/singen/",
    titel: "Singen mit SoundWhackern",
    kurz: "Jeder SoundWhacker singt einen Ton auf „la“ – mit der eigenen Stimme (einmal „laaaa“ ins Mikrofon singen), einem echten Chor „Aah“ oder einer künstlichen Frauen- oder Männerstimme. Jeder Schlag singt einen Ton, der natürlich ausklingt. Die Töne passen immer zusammen.",
    link: "https://pati2018.github.io/singen/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/singen",
    kategorie: "Musik",
    symbol: "🎤",
    bild: "singen/icons/icon-192.png",
    datum: "2026-11-08",
    ganzUnten: 1
  },
  {
    id: "tischharfe",
    version: 42, update: "2026-12-04", neu: "🎄 26 neue Weihnachtslieder in der neuen Gruppe „Weihnachten“ · Neue Klänge: Geräusche & Effekte",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/tischharfe/",
    titel: "Tischharfe",
    kurz: "Eine Tischharfe im Browser: Das Notenblatt liegt unter den Saiten, man zupft einfach der Punktlinie nach – ganz ohne Notenkenntnisse. Mit echtem Harfenklang und zehn weiteren Instrumenten (Klavier, E-Piano, Marimba …), Übe- und Vorspielmodus, 18 oder 25 Saiten und Video-Aufnahme – spielbar auch mit den SoundWhackern oder mit dem Kopf.",
    links: [
      { label: "🎼 Tischharfe öffnen", url: "https://pati2018.github.io/tischharfe/" }
    ],
    link: "https://pati2018.github.io/tischharfe/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/tischharfe",
    kategorie: "Musik",
    symbol: "🎼",
    bild: "tischharfe/icons/icon-192.png",
    datum: "2026-11-08",
    ganzOben: 5
  },
  {
    id: "smart-instruments",
    version: 76, update: "2026-11-19", neu: "Aufrufzähler",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/Gitarre/",
    titel: "Smart Instruments",
    kurz: "Gitarre und Smart-Klavier in einer App: frei spielen oder Akkorde und Töne antippen – mit Mustern, Kreis, Säulen, Boomwhacker-Farben, Kopfsteuerung, SoundWhacker und vielen Klängen (Schlagzeug, Flöte, Streicher, Chor, verzerrte E-Gitarre …).",
    links: [
      { label: "🎸 Gitarre öffnen", url: "https://pati2018.github.io/Gitarre/?gitarre" },
      { label: "🎹 Klavier öffnen", url: "https://pati2018.github.io/Gitarre/?klavier" }
    ],
    link: "https://pati2018.github.io/Gitarre/?gitarre",
    repo: "https://github.com/pati2018/Gitarre",
    kategorie: "Musik",
    symbol: "🎸🎹",
    bild: "icons/smart-instruments-192.png",
    datum: "2026-11-06",
    ganzOben: 4
  },
  {
    id: "soundwhacker-spielen",
    version: 107, update: "2026-12-04", neu: "🎄 Gemeinsame Melodie: 26 neue Weihnachtslieder (eigene Gruppe „Weihnachten“) · Riff kann jetzt die ganze App bedienen (alle Bereiche)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    en: { titel: "SoundWhacker Smart Control", kurz: "Turns the SoundWhackers into a musical instrument: chords, notes, melodies, arpeggios, improvisation, shared melody, looper and arpeggio maker – for inclusive music making on iPad and PC. English and German." },   // englische Anleitung: anleitungen/soundwhacker-spielen-en.md
    video: [
      { src: "videos/soundwhacker-smart-control.mp4", bild: "videos/soundwhacker-smart-control.jpg", titel: "Die App: SoundWhacker Smart Control", datei: "SoundWhacker-Smart-Control.mp4" },
      { src: "videos/soundwhacker.mp4", bild: "videos/soundwhacker.jpg", titel: "Der SoundWhacker: berühren, verbinden, Musik machen", datei: "SoundWhacker.mp4" },
      { src: "videos/soundwhacker-en.mp4", bild: "videos/soundwhacker-en.jpg", titel: "The SoundWhacker (English version)", datei: "SoundWhacker-English.mp4" }
    ],
    zaehler: "/soundwhacker-looper/SoundWhacker_Spielen.html",
    titel: "SoundWhacker Smart Control",
    kurz: "Mit den SoundWhackern (oder den Tasten 1–5) Akkorde, Töne, Melodien und Arpeggios spielen, improvisieren und Loops steuern – mit eingebauten Instrumenten.",
    link: "https://pati2018.github.io/soundwhacker-looper/SoundWhacker_Spielen.html",
    repo: "https://github.com/pati2018/soundwhacker-looper",
    kategorie: "Musik",
    symbol: "🎚️",
    bild: "icons/smart-control-192.png",
    datum: "2026-11-05",
    ganzOben: 2
  },
  {
    id: "miga",
    version: 79, update: "2026-11-21", neu: "Als App installierbar (Manifest)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    video: { src: "videos/miga.mp4", bild: "videos/miga.jpg", titel: "MIGA im Video", datei: "MIGA-Mimik-Gestik-Augensteuerung.mp4" },
    zaehler: "/soundwhacker-looper/SoundWhacker_Kamera.html",
    titel: "MIGA – Mimik, Gestik, Augensteuerung",
    kurz: "Musik machen mit Mimik, Gesten und Augen: Die Kamera erkennt Hände, Kopf, Gesicht, Augen oder den ganzen Körper und spielt dazu Akkorde, Töne oder Loops.",
    link: "https://pati2018.github.io/soundwhacker-looper/SoundWhacker_Kamera.html",
    repo: "https://github.com/pati2018/soundwhacker-looper",
    kategorie: "Musik",
    symbol: "📷",
    bild: "icons/miga-192.png",
    datum: "2026-11-05",
    ganzOben: 3
  }
];
