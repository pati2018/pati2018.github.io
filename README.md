# Meine Web-Apps

Übersichtsseite für alle meine Web-Apps – mit Kurzbeschreibung und ausführlicher Anleitung. Gehostet auf GitHub Pages, kein Build-Schritt.

## Neue App hinzufügen (2 Schritte)

1. **`apps.js` öffnen** und einen neuen Block in die Liste kopieren:

   ```js
   {
     id: "meine-app",
     titel: "Meine App",
     kurz: "Ein Satz, was die App macht.",
     link: "https://pati2018.github.io/meine-app/",
     repo: "https://github.com/pati2018/meine-app",
     kategorie: "Schule",
     symbol: "📝",
     datum: "2026-11-05"
   },
   ```

2. **Anleitung schreiben:** `anleitungen/_vorlage.md` kopieren, in `anleitungen/meine-app.md` umbenennen (Name = `id`) und ausfüllen. Markdown genügt: `## Überschrift`, `**fett**`, Listen mit `-`, Bilder mit `![Text](bilder/datei.png)`.

Speichern, committen – nach ca. einer Minute ist die App auf der Seite.

## Aufbau

| Datei | Zweck |
|---|---|
| `index.html` | Startseite mit Karten, Suche und Kategorien |
| `app.html` | Anleitungsseite, aufgerufen als `app.html?id=<id>` |
| `apps.js` | **Liste aller Apps** – hier wird gepflegt |
| `anleitungen/<id>.md` | Ausführliche Anleitung je App |
| `style.css` | Gestaltung (hell/dunkel automatisch) |

## Apps, die direkt hier liegen

| Ordner | App |
|---|---|
| `whacker-band/` | SoundWhacker Band – fünf animierte Figuren mit SoundWhackern (Vorspielen, Mitspielen, Lieder einspielen); Klänge aus `../tischharfe/klaenge/`, Lieder aus `../tischharfe/lieder.js` |
| `band-kopf/` | Kopf-Keyboard (früher „SoundWhacker Band Kopfsteuerung“) – schwarz-weiße Klaviatur statt Figuren, Einstell-Hauptseite (Lied/Akkorde – seit 08.12.2026 ohne Improvisieren), Spielen per Kopfbewegung; nutzt Klänge/Lieder der Tischharfe |
| `backing-tracks/` | Selbst produzierte Backing-Tracks zum Improvisieren (privat verlinkt), `mischpult/` = Spuren selbst abmischen und als MP3 speichern, Einzelspuren in `spuren/`, Bauskripte in `bau/` |
| `windsurfen/` | Raceboard – Windsurf-Simulator vor der Kamera (privat verlinkt); 3D mit three.js in `lib/`, Körper-Erkennung mit `modell/` und den Programmteilen aus `tischharfe/kopf/` |
| `kopf-augenmaus/` | Kopf-Keyboard – Augen-Maus – private Kopie des Kopf-Keyboards mit Maussteuerung auch per Blick (👀 Augen-Maus, Einmessen mit 9 Punkten), ohne Freischaltung; Backing-Tracks aus `band-kopf/backing/` |
| `kopf-webinar1/` | Kopf-Keyboard – Kopie 13.12.2026 Webinar 1 – private Kopie des Kopf-Keyboards zum Ausprobieren der Webinar-Vorschläge, ohne Freischaltung; Backing-Tracks aus `band-kopf/backing/` |
| `kopf-einstellungen/` | Kopf-Keyboard mit Einstellungen – private Kopie des Kopf-Keyboards (12.12.2026) mit Lied/Akkorde einspielen und Meine Lieder, ohne Freischaltung; Backing-Tracks aus `band-kopf/backing/` |
| `kopf-steuerung/` | Kopf-Keyboard – mit Kopfsteuerung – Kopie des Kopf-Keyboards (09.12.2026), hier entsteht die Bedienung ganz ohne Hände (Menüs per Kopf-Zeiger); Backing-Tracks aus `band-kopf/backing/` |
| `kopf-impro/` | Kopf-Keyboard mit Improvisation – Kopie des Kopf-Keyboards mit allen Improvisations-Funktionen (Improvisieren, Backing-Track aus `band-kopf/backing/`, Live Kopf, Live Augen) |
| `touch-piano/` | Touch-Keyboard – Kopie des Kopf-Keyboards ohne Kopf- und Augensteuerung: nur Finger (Touchpad, Live Touch), SoundWhacker 1–5; gleiche Lieder, Backing-Tracks aus `band-kopf/backing/` |
| `fagott/` | Fagott – Klänge in `klang/` (GeneralUser GS, Bassoon); Lieder kommen aus `../tischharfe/lieder.js` |
| `singen/` | Singen mit SoundWhackern; `stimme.js` ist die künstliche Singstimme (Formant-Synthese) |
| `ki-os/` | Erklärseite „Mein KI-Betriebssystem“ (allgemein: Gedächtnis, Skills & Plugins, Connectors, Routinen); verlinkt von `ki-betriebssystem/` |
| `motion-watch/` | Musikkompass (früher „Motion Watch“): flach liegend Kreise fahren/drehen oder neigen spielt die Töne einer Skala (Pentatonik, Blues, Dur, Moll) |
| `beat-baukasten/` | Beat-Baukasten: Beat-Raster mit 5 Schlagzeugspuren (SW-Farben, Tasten 1–5), Tempo, Start/Stopp, Austausch als MIDI-Datei, Beat-Datei oder Code; Klänge aus `../tischharfe/klaenge/schlag-*` |
| `geige/` | Geige: Griffbrett mit 4 Saiten zum Antippen/Gleiten, Lied Ton für Ton (nächster Ton leuchtet), 5 SW-Knöpfe (Tasten 1–5); Klänge aus `../tischharfe/klaenge/` |
| `akkord-gitarre/` | Akkord-Gitarre: 5 Akkord-Knöpfe in SW-Farben (Tasten 1–5), Griffbild, Saiten zum Streichen; Klänge aus `../tischharfe/klaenge/` |
| `trommelball/` | Trommelball: Ball mit 4 Flächen, jede spielt ein Schlagzeug-Instrument (einstellbar, 6 Sets, Tasten 1–4) |
| `musik-uhr-installieren/` | Software für die Waveshare ESP32-S3-Uhr (Musikkompass-Uhr oder SoundWhacker-Uhr) im Browser aufspielen – ohne Arduino (Chrome/Edge am PC, esptool-js), nur im privaten Bereich verlinkt |
| `visitenkarte/` | Digitale Visitenkarte (QR-Code → Karte → „Kontakt speichern“ als vCard), offline nutzbar |
| `ki-betriebssystem/` | Erklärseite „So entstehen meine Apps“ (Schaubild, verlinkt alle Musik-Apps); keine App, darum nicht in `apps.js` |
| `tischharfe/` | Tischharfe mit Unterlegnoten; `lieder.js` enthält die Lieder, `kopf.js` die Kopfsteuerung, `aufnahme.js` die Video-Aufnahme |
| `veranstaltungen/praesentationen/` | Vortrag „Selbstgebaute barrierefreie digitale Musikinstrumente“ als Folien-App mit Videos (Bilder in `slides/`, Videos in `video/`); keine Musik-App, darum nicht in `apps.js`; nicht für Suchmaschinen (noindex) |

## Meine Apps Schule (`schule/`)

Eigene Übersicht für Lernseiten und Schul-Apps: https://pati2018.github.io/schule/ – gleicher Aufbau wie oben, die Liste steht in `schule/apps.js`, die Anleitungen in `schule/anleitungen/`.

| Ordner | Seite |
|---|---|
| `schule/datenschutz-tom/` | TOM-Rundgang: technische und organisatorische Maßnahmen im Datenschutz für MFA und TFA |
| `schule/serienbrief/` | Serienbrief in 8 Schritten: animierte Erklärung mit Sprachausgabe |
| `schule/herzlich-willkommen/` | Lesemodus „Herzlich willkommen im Reisebüro“ mit Markierfunktion und Fragen zum Text |
| `schule/netzwerke-internet/` | Präsentation „Netzwerke & Internet“: 18 Fragen und Antworten für Kaufleute im Dialogmarketing |
| – (nur Eintrag `audioguide`) | OMIVARO Audioguide (https://guide.gueck.eu, eigene Web-App des Nutzers) mit Werbevideo `videos/audioguide.mp4` |
