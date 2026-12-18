# CLAUDE.md – Gedächtnis Privat

Dies ist das Gedächtnis **nur für die privaten Web-Apps**. Es gilt **zusätzlich** zur Haupt-Datei `../CLAUDE.md`
(dort stehen die gemeinsamen Regeln: Name „Riff“, einfache Sprache, Testen auf iPhone/iPad, GitHub-Zugriff,
Versionsnummern, Datenschutz, Hell/Dunkel …). **Neues zu den privaten Web-Apps hier eintragen, nicht in der Haupt-Datei.**
**Nie** Passwörter, Tokens oder Kennwörter eintragen – das Repo ist öffentlich.

## Private Seite „Meine privaten Web-Apps“ (`privat/`)

- **Adresse:** https://pati2018.github.io/privat/ – verlinkt **nur von „Meine Apps Schule“** („🔒 Privat →“ oben, Wunsch Nutzer), nicht von der Musik-Übersicht; `noindex`. Für private Experimente / Alltags-Apps (nicht Musik, nicht Schule).
- **Mit Kennwort verschlüsselt** (nicht nur versteckt): Inhalt (Liste + kleine Apps als HTML im Feld `html`) steht nur verschlüsselt in `privat/daten.js`
  (PBKDF2-SHA256 600 000 Runden → AES-GCM 256, WebCrypto). Mehrere Kennwörter möglich (je ein Block). **Das Kennwort kennt nur der Nutzer – nie hier oder im Repo notieren;
  für Änderungen den Nutzer danach fragen.** Klartext-Inhalt nie ins Repo.
- **Ändern:** `KENNWORT="…" node privat/bauen.js entschluesseln privat/daten.js > /tmp/…/inhalt.json` → JSON bearbeiten (`{"apps":[{titel,kurz,symbol,kategorie,version,update,html|link}]}`)
  → `KENNWORT="…|…" node privat/bauen.js verschluesseln inhalt.json privat/daten.js`, dann `daten.js?v=` in `privat/index.html` erhöhen.
- Apps mit `html` (+ `id`) öffnen sich über **`privat/app.html?id=<id>`**: die Seite entschlüsselt mit dem gemerkten Kennwort und schreibt die App per `document.write` hinein
  (eigene Adresse, gleiche Herkunft → Mikrofon-Erlaubnis und `localStorage` bleiben). Ohne Kennwort → Schloss `./?weiter=<id>`, danach automatisch zurück zur App.
  Apps mit `link` sind nur versteckt, nicht geschützt. Bei neuem `daten.js` die `?v=`-Nummer in **`index.html`, `app.html` und `riff/index.html`** erhöhen.
- Der **Quelltext** jeder privaten App steckt nur im verschlüsselten Inhalt (Feld `html`) – zum Bearbeiten erst entschlüsseln.
- „Auf diesem Gerät angemeldet bleiben“ speichert das Kennwort im Browser (`localStorage` `privat-kennwort`), „🔒 Abmelden“ löscht es.

## Apps

### 🗓️ Webinar-Ablauf (`id: webinar-ablauf`, 07.12.2026)
- Fahrplan fürs Webinar 13.12.2026, 17:00–18:00 (Wunsch Nutzer): Begrüßung 5 · Idee 10 · Live-Vorführung 20 (Touch-Keyboard, Kopf-Keyboard, Augen, Einrichtung; vorher „Schaufenster freischalten“) · Mitmachen 10 (Link in den Chat) · Fragen 10 · Abschluss 5 (Kopfgitarre, Kaffee-Hinweis). Dazu Tipps Kamera/Hintergrund (Licht von vorne, kein virtueller Hintergrund, „Hintergrund verschwommen“). Abschnitte abhakbar (`localStorage` `webinar-ablauf`); nur am 13.12.2026 leuchtet der aktuelle Abschnitt (`data-von/-bis`).

### 🎥 Webinar-Checkliste Zoom (`id: webinar-zoom`, 07.12.2026)
- Abhak-Liste fürs Webinar am 13.12.2026 (Wunsch Nutzer: „als Erinnerung in eine Karte“): Zoom Pro monatlich (im Browser), Originalton für Musiker (Computer + iPad), Teilen nur Host, iPad als 2. Teilnehmer (Mikro/Lautsprecher aus) und Co-Host, Tontest (Handy als 3. Teilnehmer), am Tag „Schaufenster freischalten“ ein paar Minuten vorher, danach Pro kündigen + Anmeldedaten nach 3 Monaten löschen. Häkchen im `localStorage` `webinar-checkliste-zoom`, Fortschrittsbalken. Quelltext nur im verschlüsselten `html`.

### 🛍️ App-Schaufenster (`id: app-schaufenster`, 07.12.2026)
- Community-Übersicht „Barrierefrei musizieren mit Apps“ (Kopf-Keyboard, Touch-Keyboard, Kopfgitarre bald, Kaffee-Button, Impressum + Datenschutz mit PayPal). **Bis nach dem Webinar (13.12.2026) nur hier verschlüsselt** (Wunsch Nutzer), danach öffentlich nach `musik-fuer-alle/apps/` (Pfade dort wieder relativ oder absolut lassen) und auf der Webinar-Seite verlinken. Alle Links im `html` sind absolut (`/band-kopf/`, `/app.html?id=…`), weil die Seite unter `privat/app.html` läuft. `KAFFEE_LINK` im Skript ist noch leer.

### 🤖 Riff (`id: riff`, früher „Luna“, seit 28.11.2026)
- **Drei Figuren** (29.11.2026, Wunsch Nutzer): ⚙ „🧑 Wer soll dein Assistent sein?“ (`localStorage` `luna-figur`, Wechsel lädt neu): **`riff`** = Roboter (bisher), **`mensch`** = „Riff (Mensch)“, junger Mann
  mit schwarzen Haaren, **`luna`** = blonde Frau „Luna“ (Fotos vom Nutzer, gerade, Mund zu, neutral; 1024² → Ausschnitt 800² → 600², Bauordner `luna-build/bild/mensch.jpg`, `luna-build/bild/luna-mensch.jpg`
  – nicht verwechseln mit dem alten Roboter-Luna-Bild `bild/luna.jpg`). `PERSONEN` (Name, Wesen für den System-Prompt, männlich/weiblich, Weckwörter), `FIGS` (Bild-Platzhalter `/*BILD*/`, `/*BILD_MENSCH*/`,
  `/*BILD_LUNA*/` + Messpunkte). Messpunkte der Menschen automatisch mit **MediaPipe Face Landmarker** (478 Punkte; Skript im Scratchpad `figuren/messen.py` + `fig.py`): Augen 33/133/159/145 bzw. 362/263/386/374,
  Iris 468–477, Brauen, Mund 61/291/13/14/17/152. Menschen: `"mensch":true` → **eigenes Augen-Zeichnen** (`augeMensch`: echtes Auge bleibt, nur Iris wandert ±3 px weich übermalt; Blinzeln = weichgezeichnete
  Lidhaut von über dem Auge + Wimpernlinie; kein „Zusammenkneifen“ beim Lachen – sah künstlich aus), keine Ohrhörer-Lichter, stattdessen **farbiger Leuchtrahmen** ums Bild je Zustand.
  Name in allen Texten über `ersetzeName()` (Status, Sprache, Verlauf, Oberfläche per TreeWalker); Weckwort-Regex aus `WECK_RE`; Stimme je Figur getrennt gespeichert (`luna-stimme-<figur>`, `luna-elf-stimme-<figur>`),
  Gerätestimmen-Vorliebe männlich/weiblich, ElevenLabs wählt beim Laden eine Stimme mit passendem `labels.gender`. Seitenverhältnis per CSS-Variablen `--fig-w/--fig-h`.
- **Eigene Adresse, installierbar** (29.11.2026, Wunsch Nutzer: am PC „App installieren“ und an die Taskleiste heften): **https://pati2018.github.io/privat/riff/**
  (`privat/riff/index.html` entschlüsselt wie `app.html`, schreibt Riff per `document.write` und fügt dabei Manifest/Symbole in den `<head>` ein).
  `riff/manifest.webmanifest`: Name „Riff – mein KI-Agent“, `start_url`/`id` `/privat/riff/`, `scope` `/privat/` (damit das Schloss im App-Fenster bleibt), Symbole `riff/icon.svg` + 192/512 + apple-touch
  (gezeichneter Roboterkopf mit Kopfhörern, lila Augen – bewusst nicht das Foto). Chrome `Page.getInstallabilityErrors` = keine Fehler.
  `app.html?id=riff` (und `?id=luna`) leitet auf `riff/` um; die Karte auf der Privat-Seite verlinkt `riff/`; Schloss `?weiter=riff` → `riff/`. Zurück-Pfeil in Riff → `/privat/`.
- **Figur gewechselt** (Wunsch Nutzer): Statt Luna jetzt **„Riff“** – Foto eines Roboter-Mannes (vom Nutzer, Ausschnitt 468 × 462, `bild/riff.jpg`), Name/Weckwort „Riff“
  (Erkennung auch rif/rift/rief/reef), männliche Gerätestimmen bevorzugt (Markus, Yannick …), Persönlichkeit „ruhig, trockener Humor, Musikverstand“.
  Alle Messpunkte stehen jetzt im Objekt **`FIG`** (augen, blick, mund, brauen, licht, dreh, hinter) – für ein anderes Gesicht nur `FIG` + Bild tauschen.
  Alte Adresse `app.html?id=luna` leitet auf `riff` um. Luna-Fassung: Bauordner `luna-build/luna-alt.html` + `bild/luna.jpg` (Scratchpad) bzw. Git-Geschichte von `daten.js`.
  Speicher-Schlüssel heißen weiter `luna-…` (damit Einstellungen/Schlüssel erhalten bleiben). Die Beschreibung unten nennt teils noch „Luna“ = Riff.
- **Gesicht = Foto des Nutzers** (selbst erstellt, Wunsch Nutzer; Vorlage zeigte „SERA-741“ → im Bild auf **„LUNA“** / „LUNA - 741“ geändert), 524 × 572, als JPEG-Base64 in der HTML.
  Wird auf einem **Canvas lebendig gemacht** (Weg A, kostenlos; Weg B = bezahlter Live-Avatar wie D-ID/HeyGen wurde besprochen, nicht gebaut):
  Iris wandert (aus dem Foto ausgeschnitten, Augenweiß nachgemalt), Lider blinzeln (manchmal doppelt), Augenbrauen per Dreiecks-Gitter verformt,
  **Unterkiefer per Gitter abgesenkt** (Trennlinie zwischen den Zahnreihen, dunkle Mundhöhle in der Lücke, untere Zähne/Kinn wandern mit), Kopf atmet/neigt sich/nickt beim Zuhören,
  Lichter an Ohrhörern und Jacke je Zustand (ruhe cyan, hören grün, denken lila, sprechen pink). Messpunkte (`AUGEN`, `MUND`, `LICHT`) in Bildkoordinaten.
  Erste Fassung war eine gezeichnete SVG-Figur – auf Wunsch ersetzt („kein Strichmännchen“). Gestik mit Händen geht nicht (Bild zeigt nur Kopf/Schultern).
  Bauordner im Scratchpad: `luna-build/` (`luna.html` mit Platzhaltern `/*BILD*/` und `/*SDK*/`, `bild/luna.jpg`, `sdk.js`).
- **Zuhören:** Web Speech API (`webkitSpeechRecognition`, de-DE). Modus **🎤 Knopf** = gedrückt halten (auch Leertaste), **👂 Immer aktiv** = läuft dauernd und startet sich neu,
  Weckwort „Luna …“ (abschaltbar), „Luna“ allein → „Ja?“ und 8 s auf den Befehl warten. Während Luna denkt/spricht, hört sie nicht zu. Dazu Tippfeld.
  **iPad/iPhone (Fix v31):** Vor jedem Satz Zuhören beenden, warten bis das Mikrofon wirklich zu ist (+350 ms), `navigator.audioSession.type='playback'`, danach zum Zuhören wieder `'auto'` (`vorSprechen()`, Sätze in fester Reihenfolge). Sonst bleibt iOS im Aufnahme-Modus und Riff ist bei „Immer aktiv“ stumm. ElevenLabs: unterbrochenen AudioContext wieder anwerfen, sonst Gerätestimme. **v32:** Zuhören mit `stop()` statt `abort()` beenden (`hoerenBeenden`, Ergebnisse danach ignoriert; abort nur als Notlösung nach 1,5 s) und Satz nach Stille als fertig werten (iOS 1,3 s), weil iOS oft kein `isFinal` meldet. **v33 (Wunsch Nutzer):** „🎤 Knopf“ und „👂 Immer aktiv“ sind Schalter – 1. Tipp an (✓ an), 2. Tipp aus → Modus `aus` (Mikrofon aus, nur tippen); Immer aktiv startet erst, wenn das alte Mikrofon zu ist.
- **Sprechen:** `speechSynthesis`, deutsche Stimme wählbar (bevorzugt Anna/Petra/Helena …), ganze Sätze werden schon beim Streamen vorgelesen; Sicherheitsnetz, falls `onend` fehlt.
- **Gehirn:** Anthropic TypeScript-SDK **1.8.0** im Browser (`dangerouslyAllowBrowser`), gebündelt mit esbuild als IIFE (`window.Anthropic`) und **in die HTML eingebettet**
  (kein CDN). `messages.stream`, `output_config.effort: "low"`, kurze gesprochene Antworten (System-Prompt). Modell wählbar: Opus 5.5 (Standard), Sonnet 5.5, Haiku 5.5;
  bei Opus/Sonnet server-seitige Fallbacks (`betas: ["server-side-fallback-2026-07-01"]`, `fallbacks: "default"`), `stop_reason: refusal` wird abgefangen.
- **API-Schlüssel** gibt der Nutzer in ⚙ ein → nur `localStorage` `luna-schluessel` auf dem Gerät, **nie** ins Repo/in den Inhalt. Ohne Schlüssel **Übungsmodus** (feste Antworten).
  **Seit 29.11.2026 sofort gespeichert** (`einstSichern()` bei jeder Eingabe/Änderung in ⚙, dazu `pagehide`/`visibilitychange`; vorher nur bei „✓ Fertig“ → Schlüssel waren nach dem Schließen der installierten App weg). `navigator.storage.persist()` wird angefragt.
- **Apps öffnen per Sprache** (Wunsch Nutzer): „Luna, öffne/starte/zeig … die Band / Harfe / Kompass / Trommel …“ → Funktion `befehl()` vor dem Gehirn (geht auch im Übungsmodus).
  Katalog = alle Apps aus `/apps.js` und `/schule/apps.js` (zur Laufzeit geladen, Namen aus Titel + Zusatznamen in `EXTRA`). „Welche Apps hast du?“ zählt sie auf.
  Apps auf pati2018.github.io öffnen sich in einem **Rahmen (iframe) über Luna** – Luna bleibt wach: im Modus „Immer aktiv“ hört sie weiter zu
  („Luna, zurück“ / „zurück zu Luna“ schließt), im Knopf-Modus über die **runde Luna-Taste** unten rechts (gedrückt halten), dazu Knopf „✕ Zurück zu Luna“.
  Fremde Seiten (z. B. Audioguide) öffnen sich direkt – dort kann Luna nicht zuhören. Installierte iOS-Apps (GarageBand) kann eine Web-App nicht starten.
- **Agent-Werkzeuge (Tool-Use, 28.11.2026):** Mit API-Schlüssel bekommt Claude die Werkzeuge **`app_oeffnen`** (`app_id` als `enum` aus dem Katalog, `strict`, `eager_input_streaming`)
  und **`app_schliessen`**; die App-Liste mit Kurzbeschreibung steht im System-Prompt (`systemText()`), Claude entscheidet selbst (versteht auch „ich will trommeln“).
  Schleife in `antworte()`: bis 4 Runden, bei `stop_reason: tool_use` → `werkzeugAusfuehren()` → `tool_result` zurück; Eingaben werden geprüft (unbekannte id → `is_error`).
  Verlauf nur an Nutzer-Fragen gekürzt (`verlaufKuerzen`), bei Fehler auf den Stand vor der Frage zurück. „Luna, zurück“ geht weiter sofort ohne Gehirn;
  ohne Schlüssel bleibt die Wort-Erkennung („öffne …“). Fremde Seiten öffnen sich erst, wenn Luna fertig gesprochen hat (`zielNachSprechen`).
- **Smart Control fernsteuern** (28.11.2026): Werkzeuge `sc_akkord` (SW 1–5, Grundton C…H deutsch, dur/moll/sept), `sc_vorspielen`, `sc_instrument`, `sc_lautstaerke` (0–100 %),
  `sc_impro` (Grundton, dur / dur_pentatonik / moll_pentatonik / phrygisch_dur). Funktioniert, wenn Luna Smart Control **in ihrem Rahmen** geöffnet hat (gleiche Herkunft):
  `smartControl()` wartet, bis `setMode`/`loadMel` im Rahmen da sind, dann `contentWindow.eval(...)` mit der eingebauten „virtueller HUB“-Schnittstelle
  (`/chord?id&root=60–71&qual=maj|min|dom7`, `/impro_set?id&root=0–11&scale`, `/instr_set?id&p&m&l`, `/volume_set?id&val=0–127`, `/chord_preview`, `/impro_play`),
  SW-Auswahl über Klick auf `#melid<N>`, Modus über Smart Controls eigenes `setMode('akkord'|'impro')`, danach `loadMel()` usw. zum Auffrischen.
  Instrument: zuerst Smart Controls `/instr_list`, sonst Ersatz über General-MIDI-Nummern (`GM`-Tabelle, deutsche + englische Namen).
  Claude kann mehrere Schritte verketten (erst `app_oeffnen` soundwhacker-spielen, dann Einstellungen; bis 8 Runden). An Smart Control selbst wurde nichts geändert.
  **Achtung:** Ändern sich in `soundwhacker-looper/SoundWhacker_Spielen.html` die Namen `setMode`, `loadMel`, `melid<N>`, `akkordOffState`, `improEnaState` oder die HUB-Befehle, Luna anpassen.
- **Start mit „👋 Luna wecken“** (Fix 28.11.2026): iOS gibt die Gerätestimme erst frei, wenn ein **echter Satz während einer Berührung** gesprochen wird
  (vorher kam keine Sprache, bis man in ⚙ „Probe hören“ tippte). Darum zuerst Wecken-Schirm → Tipp spricht die Begrüßung und startet erst dann das Zuhören.
  `entsperren()` versucht es bei jedem Tippen erneut, bis eine Äußerung wirklich startet (`onstart`), unterbricht aber nie laufende Sprache.
- **Ansicht aufgeräumt** (Wunsch Nutzer): Gesprächstext (`#verlauf`) und Tippfeld sind **ausgeblendet**, Gesicht größer; zuschaltbar in ⚙ „Gesprochenen Text und Tippfeld anzeigen“ (`body.mitText`, Speicher `luna-text`).
- **Sprache + ElevenLabs** (28.11.2026): ⚙ „Sprache“ (`SPRACHEN`: de, en, fr, es, it, nl, pl, tr, pt, uk, ru, ar) gilt für Spracherkennung (`bcp()`), Gerätestimmen-Filter
  und Antwortsprache (Zusatz im System-Prompt). ⚙ „Stimme von …“: Gerät oder **ElevenLabs** (Schlüssel in `localStorage` `luna-elf-schluessel`, nur auf dem Gerät;
  „Stimmen laden“ = `GET /v1/voices`, Stimmen der gewählten Sprache zuerst; Qualität Flash v2.5 mit `language_code` oder Multilingual v2). Jeder Satz wird als MP3 geholt
  (`POST /v1/text-to-speech/<id>`), vorab geladen und über Web Audio der Reihe nach gespielt; **Mund folgt der echten Lautstärke** (Analyser). Bei Fehlern (401/402/429/Netz)
  spricht Luna den Satz mit der Gerätestimme und meldet es. ElevenLabs erlaubt Aufrufe direkt aus dem Browser (CORS `*`) – getestet mit echtem Schlüssel.
- **Vollbild** (Wunsch Nutzer): Tipp auf Luna (`#gesicht`) schaltet `body.vollbild` um – nur Luna (Hochformat füllt den Bildschirm, Seiten abgeschnitten; quer ganz sichtbar),
  Kopf/Knöpfe weg, Statuszeile nur, wenn Luna hört/denkt/spricht. Erneut tippen (oder Esc) = zurück. Echtes Vollbild nur am PC (iPad/iPhone: nur Ansicht), Bildschirm bleibt an (Wake Lock).
  Hinweis beim Einschalten im Knopf-Modus: im Vollbild hört Luna nur bei „Immer aktiv“.
- **Internet-Recherche** (28.11.2026): Server-Werkzeuge von Anthropic `web_search` + `web_fetch` (Opus/Sonnet 5.5: `_20260209`, Haiku: `web_search_20250305`/`web_fetch_20250910`),
  `max_uses` 4 bzw. 2, Ort grob „DE, Europe/Berlin“. Laufen bei Anthropic (kein eigener Server/Schlüssel nötig), kosten ca. 10 $ pro 1.000 Suchen + Tokens.
  Status „Riff sucht im Internet …“ über `streamEvent` (`server_tool_use`), `stop_reason: pause_turn` → einfach erneut senden. Abschaltbar in ⚙ direkt unter „Gehirn (Modell)“ (Speicher `luna-netz`; stand anfangs ganz unten und wurde am iPhone übersehen).
  Falls Fehler: Websuche muss im Anthropic-Konto (Console → Einstellungen) erlaubt sein.
- **Gedächtnis** (28.11.2026, Wunsch Nutzer): Werkzeuge **`merken`** (`notiz`) und **`vergessen`** (`nummer`). Notizen liegen nur auf dem Gerät (`localStorage` `luna-gedaechtnis`,
  JSON `[{t,d}]`, höchstens 150) und stehen nummeriert im System-Prompt (`systemText()`, dazu das heutige Datum) – Claude merkt sich Wichtiges auch ungefragt, nie Passwörter/PINs/Gesundheitsdaten.
  In ⚙ „🧠 Gedächtnis“ (unter „Im Internet recherchieren“): Liste mit ✕ je Notiz, eigene Notiz + „➕ Merken“, „🗑 Alles vergessen“.
  Übungsmodus: „merk dir …“ und „Was weißt du über mich?“ gehen per Wort-Erkennung. **Nicht** in die CLAUDE.md schreiben (öffentlich) – das ist nur Riffs Gedächtnis.
  **Anderes Gerät:** „💾 Gedächtnis herunterladen“ = Datei `riff-gedaechtnis-JJJJ-MM-TT.json` (`{art:'riff-gedaechtnis',version:1,stand,notizen:[{t,d}]}`),
  „📂 Hochladen“ **fügt hinzu** (Doppelte werden übersprungen, nichts wird überschrieben). Kein automatischer Abgleich;
  geplant: später über Google Drive (versteckter App-Ordner), sobald die Google-Anmeldung für Kalender/Gmail gebaut ist. GitHub als Speicher abgelehnt (öffentlich, Schlüssel in der App).
- **In den Anleitungen nachschlagen** (28.11.2026, „RAG Stufe 1“, Wunsch Nutzer): Werkzeuge **`nachschlagen`** (`suchwoerter`, `app_id` oder leer) und **`anleitung_lesen`** (`app_id`).
  `anlLaden()` holt beim ersten Gebrauch alle Anleitungen der Katalog-Apps (`/anleitungen/<id>.md`, Schul-Apps `/schule/anleitungen/<id>.md`), teilt sie an Überschriften/Absätzen
  in Stücke (≤ ~1100 Zeichen) und sucht per Stichwort (BM25, Umlaute vereinfacht, einfache Wortstämme, Wortteile zählen schwächer); Top 5 Stücke gehen an Claude.
  Claude wählt die Suchwörter selbst und sucht bei Bedarf erneut. Keine Embeddings/keine Zusatzkosten. Stufe 2 (eigene Dateien hochladen) und Stufe 3 (echte Embeddings, z. B. Voyage AI
  oder Modell im Browser) wurden besprochen, nicht gebaut. Neue Anleitung = automatisch durchsuchbar (nichts in Riff ändern). `window.riffSuche` nur zum Testen.
- **Apps selbst bedienen + 👀 Vorführmodus** (28.11.2026, Wunsch Nutzer für Workshops): Werkzeuge **`app_ansehen`** (Liste aller sichtbaren Bedienelemente der App im Rahmen,
  nummeriert über `data-riff-nr`, mit Art/Beschriftung/Wert/Möglichkeiten, „(aktiv)“ auch bei Inline-`outline`, „(gerade verdeckt)“/„(weiter unten)“; liegt ein festes Panel über der Seite,
  nur dessen Inhalt), **`app_klicken`** (`nr`, `bestaetigen`, `dialog_text` – alert/confirm/prompt der App werden während der Aktion abgefangen), **`app_auswaehlen`** (`nr`, `option`),
  **`app_regler`** (`nr`, `wert`), **`app_eingeben`** (`nr`, `text`). Jede Aktion liefert die neue Ansicht zurück. Geht bei jeder App im Rahmen (gleiche Herkunft), nicht bei fremden Seiten.
  **Vorführmodus** (⚙ Häkchen, Standard an, Speicher `luna-vorfuehr`): eigener Zeiger `#riffZeiger` (Pfeil + Riff-Gesicht + lila Schild „Klick: …“), leuchtender Rahmen `#riffMarke`,
  Klick-Kreis, bei Auswahl-Listen ein **nachgebautes aufgeklapptes Menü** `#riffMenue` (echte iOS-Auswahlräder lassen sich nicht öffnen), Regler wird sichtbar gezogen, Text Zeichen für Zeichen;
  ca. 1 s pro Schritt. Aus = sofort; dann nimmt Claude für Akkord/Instrument/Lautstärke/Impro die schnellen `sc_`-Werkzeuge (System-Prompt je nach Schalter).
  **Im Vorführmodus gibt es die `sc_`-Werkzeuge nicht** (sonst nahm Claude den schnellen Weg und der Nutzer sah keinen Zeiger – Meldung Nutzer 28.11.2026); der System-Prompt erklärt dann kurz den Weg in Smart Control.
  **Fehler:** Riff zeigt den genauen Text in `#fehlerInfo` (60 s, auch `localStorage` `luna-letzter-fehler`), 5xx/Netz → bis 2 Wiederholungen, 400 mit Denk-Blöcken im Verlauf → ohne sie neu senden.
  Offen: Ursache des „Da ist etwas schiefgegangen“ beim ersten echten Test (nach Akkord G) – Nutzer soll den genauen Text schicken.
  Agent-Schleife bis 25 Runden; alte Ansichten aus früheren Fragen werden im Verlauf gekürzt. Getestet mit echter Smart Control (live) auf iPhone hoch/quer, iPad, PC.
- **Übersichtsseiten** (28.11.2026, Wunsch Nutzer): Katalog enthält zusätzlich `seite-musik` (`/`), `seite-schule` (`/schule/`), `seite-privat` (`/privat/`) mit Zusatznamen
  („Hauptseite“, „Musik-Apps“, „Schul-Apps“, „Privatseite“ …) – per `app_oeffnen` oder Wort-Erkennung („geh rüber zur Hauptseite“). Links mit `target=_blank` auf eigene Seiten werden im Rahmen
  auf `_self` umgestellt (`linksImRahmen`, MutationObserver), damit „App öffnen ↗“ im Rahmen bleibt und Riff weiter zuhört. Gleich beschriftete Knöpfe bekommen in `app_ansehen` den Kartentitel
  („App öffnen ↗ [bei „Trommelball“]“). „Gerade geöffnet“ im System-Prompt = echte Adresse im Rahmen.
- **Mimik** (28.11.2026, Wunsch Nutzer „Riff, lach mal“ → Mund soll wirklich lachen): Werkzeug **`mimik`** (`ausdruck`: lachen, laecheln, grinsen, zwinkern, staunen, traurig,
  nachdenklich; `sekunden`). `smileD(x,y)` = Verschiebungsfeld (Mundwinkel hoch/raus, Wangen hoch; negativ = Winkel runter); `mundwinkel()` verformt das Foto damit in ein Zwischenbild `ZW`,
  alle weiteren Verformungen (Kiefer, Brauen, Iris) lesen aus `QUELLE` (= `ZW` oder `BILD`). Mundöffnung (`trenn`) folgt dem Lächeln, ist beim Lächeln kürzer/rund (keine Spitzen in den Winkeln, Kiefer-Profil quadratisch statt V); **keine weißen Zähne** (sah aus wie ein weißer Mund – Nutzer); Unterlid hebt sich (`F.squint`),
  Kiefer hüpft im Ha-ha-Takt, Kopf wippt. Zwinkern = rechtes Auge (`F.wink`). „Haha/hihi/😂“ im gesprochenen Satz → automatisch lachen. Übungsmodus: „lach mal“ usw. per Wort-Erkennung.
  Leichtes Grundlächeln in Ruhe (.08) und beim Sprechen (.18).
- **Scrollen** (29.11.2026, Wunsch Nutzer): „Riff, scroll runter / nach unten / weiter runter / hoch / ganz nach oben / ganz nach unten“ wirkt **sofort ohne Gehirn** (`befehl()`, nur bei offener Seite,
  kurze Sätze < 45 Zeichen, nicht bei „öffne/zurück“), dazu Werkzeug **`app_scrollen`** (`richtung`: runter, hoch, ganz_unten, ganz_oben; liefert neue Ansicht). `scrollZiel()` nimmt das Fenster im Rahmen,
  sonst den größten rollbaren Bereich (Panel). Etwa 80 % Bildschirmhöhe pro Schritt; Status zeigt „… bei etwa N % der Seite“ bzw. „schon ganz oben/unten“. Vorführmodus: Zeiger rechts mit „Scrolle ↓/↑“, weiches Scrollen.
- **Apps bauen lassen** (29.11.2026, Nutzer nennt es „Riff 2“ – eingebaut in denselben Riff): ⚙ Feld „🛠️ Apps bauen lassen – GitHub-Token“ (fine-grained, nur `pati2018/pati2018.github.io`,
  Issues lesen/schreiben; `localStorage` `luna-github-token`, „🔌 Verbindung prüfen“). Nur mit Token gibt es die Werkzeuge **`app_bauen_lassen`** (`titel`, `beschreibung` → `POST /repos/…/issues`,
  Text beginnt mit „@claude“) und **`auftraege_pruefen`**. Aufträge in `localStorage` `luna-auftraege` (`{nr,titel,url,stand,app}`); Riff prüft offene Aufträge **jede Minute** und beim Start
  (Kommentare mit `<!-- riff-status: in-arbeit -->`, `<!-- riff-fertig: URL -->`, `<!-- riff-status: fehler -->` – kommen aus dem Workflow im Haupt-Repo), dann sagt er „Die App … ist fertig“ (lacht)
  und zeigt `#auftragInfo` mit „▶ App öffnen“ (im Rahmen) und „Issue ansehen ↗“. Den Link liest er nicht vor, nur die Issue-Nummer. Workflow + Werkstatt: siehe Haupt-CLAUDE.md „Claude Code baut Apps aus Issues“.
- **Umbau „günstig + sichtbar“ (29.11.2026, Wunsch Nutzer):**
  - **Direkte Fernsteuerung** (Standard): Riff hört auf `riff-app`-Meldungen (BroadcastChannel „riff-steuerung“ + postMessage, siehe Haupt-CLAUDE.md „Riff-Fernsteuerung“), nimmt nur die App,
    die er selbst geöffnet hat (`FERN.aktiv`: Quelle = eigener Rahmen/eigenes Fenster oder gleicher Pfad), und macht aus ihrer Befehlsliste Werkzeuge (`fernWerkzeuge()`, nicht `strict`).
    `app_oeffnen` wartet bis 4 s auf die Meldung (`fernWarten`) und nennt Claude Kürzel + Zustand. Befehl → `fernBefehl()` (Zeitlimit 60 s), Antwort = Text + Zustand.
  - ⚙ **„🖱️ Browser-Use“** (Standard **aus**, Speicher `luna-browseruse`): nur an → Werkzeuge `app_ansehen/klicken/auswaehlen/regler/eingeben`. Die alten `sc_`-Werkzeuge (eval im Rahmen) sind entfernt.
    ⚙ „👀 Animation“ (`luna-vorfuehr`) + „Tempo der Animation“ (`luna-anim-tempo`: langsam 1,6 / normal 1 / schnell 0,5) + „Apps öffnen in …“ (`luna-app-ort`: `rahmen` | `fenster` = eigenes Fenster/Tab, `appFenster`).
  - **Kosten sparen:** kurze `SYSTEM` + Werkzeugbeschreibungen (System ≈ 2 100 Zeichen); **Systemanweisung bleibt im ganzen Gespräch gleich** (`SYS.text`, neu nur bei Gesprächsbeginn oder geänderter Einstellung `einstSchluessel()`);
    Lage (Datum/Uhrzeit, geöffnete App, Zustand) steht als `[Lage: …]` vorne in jeder Nutzer-Nachricht (`lageText()`). **Prompt-Caching**: Marke auf dem letzten festen Werkzeug, auf dem System-Block und auf dem letzten
    Block der letzten Nachricht (`nachrichtenMitMarke()`); Mindestlänge 512 Tokens bei Opus/Sonnet/Haiku 5.5. Verlauf **20 Nachrichten** (`VERLAUF_MAX`, Kürzen nur an Fragen, Marke `frage:true`).
  - **Denk-Blöcke** (Opus 5.5 „preserved thinking“: an Verlauf + System + Werkzeuge gebunden, sonst Fehler 400 bei neueren Konten – sehr wahrscheinlich die Ursache des frühen „Da ist etwas schiefgegangen“):
    `denkBloeckeWeg()` entfernt alle Denk-Blöcke, sobald der Verlauf gekürzt, alte Ansichten gekürzt, die Werkzeugliste (z. B. App verbunden) oder die Systemanweisung geändert wurde. Bei 400 zusätzlich ein Wiederholversuch ohne Denk-Blöcke.
  - **🪙 Kostenzähler** (Kopfzeile + ⚙ „Verbrauch dieser Sitzung“, `sessionStorage` `luna-kosten`): zählt `usage` jeder Antwort (Eingabe, Zwischenspeicher lesen/schreiben, Ausgabe, Websuchen) mit `PREISE`
    ($/Mio.: Opus 5.5 4/20, Cache schreiben 5, lesen 0,20; Sonnet 5.5 2/10, 2,50/0,10; Haiku 5.5 0,10/0,50, 0,125/0,01; Websuche 1 Cent) – geschätzt, Stand 11/2026.
- **💾 Sicherung** (29.11.2026, Wunsch Nutzer): ⚙ „Sicherung aller Einstellungen“ – alle `localStorage`-Einträge `luna-…` (API-Schlüssel, ElevenLabs, GitHub-Token, Gedächtnis, Aufträge, Einstellungen)
  als Datei `riff-sicherung-JJJJ-MM-TT.json` (bis 29.11.2026 `.riff` – das iPad konnte die nicht auswählen; Datei-Felder haben jetzt **kein `accept`**, alte `.riff` gehen weiter), **verschlüsselt mit einem selbst gewählten Kennwort** (PBKDF2-SHA256 300 000 Runden → AES-GCM 256; `{art:'riff-sicherung',version:1,stand,runden,s,i,d}`).
  Speichern über `dateiSpeichern()`: **iPad/iPhone → Teilen-Menü** (`navigator.share` mit Datei, „In Dateien sichern“ – Download klappt in der installierten iOS-App oft nicht); verfällt der Tipp nach der Verschlüsselung (NotAllowedError), erscheint „📤 Datei jetzt sichern“. PC → normaler Download. Gilt auch für „Gedächtnis herunterladen“.
  „📂 Sicherung einspielen“ mit demselben Kennwort ersetzt die Einträge und lädt neu; falsches Kennwort → Meldung. Kennwort ist nicht wiederherstellbar. Das Privat-Kennwort (`privat-kennwort`) ist **nicht** enthalten. **Beim Einspielen** setzt `einspielen=true` – sonst hätte das automatische Speichern der offenen Einstellungsfelder beim Neuladen (`pagehide`) die eingespielten Werte wieder überschrieben (Meldung Nutzer am PC). `einstSichern()` speichert auch die Sprache. Geprüft: alle 18 `luna-…`-Einträge kommen identisch zurück.
- Gesprächsverlauf nur im Speicher (letzte 30 Nachrichten), „↺ Neu“ leert ihn. Grenzen: „Immer aktiv“ nur bei offener App/Bildschirm an (iOS).

## Offene Ideen (Privat)

- **Zielgruppen Kopf-Keyboard** (15.12.2026, Wunsch Nutzer im Sprachgespräch): verschlüsselte Karte `id: zielgruppen-kopf-keyboard` (Feld `html`) mit Facebook-Gruppen/Netzwerken (UK-Gruppen, ALS-Gruppe, Förderschullehrkräfte, inklusive Musik), Suchwörtern und Tipps zum Posten. Quelle: Websuche (direkt in Facebook kann Riff nicht suchen – Anmeldung nötig, Host gesperrt). Gruppen nicht auf Aktivität geprüft.
- **Projekt Instrumentenwerkstatt – Version 1** (14.12.2026, im Sprachgespräch besprochen; Nutzer: „erst darüber schlafen“ – **erst auf Ansage bauen**): Webinar-Teilnehmer entwickeln eine Kopie meiner Vorlage (Touch-/Kopf-Keyboard) per Sprache für ihr Kind weiter; Technik und API-Schlüssel bei mir, Teilnehmer zahlen Guthaben (die meisten machen kein eigenes Claude-Abo; das Abo des Nutzers darf nicht für andere genutzt werden → eigener API-Schlüssel nötig). Plan: Werkstatt-Webseite mit Sprachknopf → Server **Supabase** (Edge Functions + Datenbank Guthaben + Anmeldung; Alternative Cloudflare Workers) → Claude (Haiku für kleine Änderungen, Sonnet für neue Instrumente, automatische Weiche, Rückfall auf Sonnet) → schreibt **nur** ins eigene Repo des Teilnehmers (GitHub-Zugang nur für dieses Repo; Schlüssel nie im Browser). Kosten: je Teilnehmer eigener Anthropic-Workspace mit Ausgabenlimit (vorher in der Konsole prüfen), Guthaben vorab; später Stripe (erst Testmodus). Testlauf: 1 Teilnehmer, Abrechnung von Hand; im Webinar Interesse abfragen (≈ 5). Nutzer macht selbst: Supabase-Konto, Workspace/Schlüssel, GitHub-Zugang, Geld annehmen. Nachlese-Seite = **verschlüsselte Karte** `id: projekt-instrumentenwerkstatt` (Feld `html`, öffnet über `privat/app.html?id=projekt-instrumentenwerkstatt`, Wunsch Nutzer 14.12.2026; kurz vorher lag sie öffentlich unter `/projekt-instrumentenwerkstatt/` – gelöscht, steht aber noch in der Git-Geschichte).

- **Luna mit Google-Kalender und Gmail verbinden** (besprochen 28.11.2026, Nutzer: „später“): Google Identity Services im Browser (OAuth, Token ~1 h nur im Speicher),
  Nutzer legt Google-Cloud-Projekt + OAuth-Client-ID (Ursprung `https://pati2018.github.io`) an, sich selbst als Testnutzer; Calendar/Gmail-API → Claude per Tool-Use.
  Vorschlag: zuerst nur lesen (Termine/Mails vorlesen, zusammenfassen), später Termine eintragen und Mails nur als Entwurf. Hinweis an Nutzer: Mailtext geht an Anthropic.
  Voraussetzung: eigener Anthropic-API-Schlüssel in Luna.

### Riff: Erinnerungen (30.11.2026, Wunsch Nutzer)
- Werkzeug `erinnerung_eintragen` {titel, wann "JJJJ-MM-TT HH:MM" oder ""} → öffnet nach dem Sprechen `shortcuts://run-shortcut?name=Riff%20Erinnerung&input=text&text=<JSON {titel, wann "TT.MM.JJJJ HH:MM"}>` (ohne Zeit nur {titel}). Gelber Knopf `#erinKnopf` unten als Ersatz, falls Safari das Öffnen blockt.
- Nur Apple-Geräte (Kurzbefehle-App). Kurzbefehl **„Riff Erinnerung“** (vom Nutzer am iPhone angelegt, 30.11.2026): Eingabe = **Text**, Wörterbuchwert *titel* in Kurzbefehleingabe, Wörterbuchwert *wann* in Kurzbefehleingabe, Erinnerung hinzufügen (Zeitpunkt = wann). **Kein „Wenn“** (war am iPhone zu fummelig) → Riff schickt **immer** eine Zeit; ohne Angabe nächster Morgen 09:00. Anleitung + „🧪 Test-Erinnerung“ in Riffs Einstellungen.
- Lage enthält jetzt auch das Jahr (für Datumsrechnung).
- **„So funktioniert Riff“** (30.11.2026): Eintrag mit `link: /so-funktioniert-riff/` in der Privat-Liste (nur versteckt, nicht verschlüsselt – Seite liegt öffentlich unter dieser Adresse, `noindex`). Details in der Haupt-CLAUDE.md.

### Riff: Workshop-Kapitel (Skills) – Kapitel 1 „Melodie üben“ (01.12.2026, Branch `riff-kapitel1-melodie-ueben`, am 01.12. in `main` übernommen)
- Werkzeug `workshop_kapitel {kapitel}` liefert die Ablauf-Anleitung erst beim Start (wie ein Skill, spart Tokens; Texte in `KAPITEL` in `luna.html`). Systemhinweis: „Kapitel 1“/„Melodie üben“ → zuerst `workshop_kapitel`.
- Ablauf: Band öffnen → `band_melodie_lesen` (⭐-Lied wählen) → kurz erklären → `band_vorspielen` → „Jetzt seid ihr dran!“ → `band_nachspielen_aufnehmen` → Feedback wie ein freundlicher Musiklehrer (erst loben, dann ein Tipp, jeden SW 1–5 einzeln, kurzes Fazit, „Wollen wir es nochmal versuchen?“).
- Fern-Befehle mit `stille` warten auf das Ende von Riffs Sprache (`stimmeFertig`). Zeitlimit für Fern-Befehle 240 s. Riff reicht Tasten 0–9 an die App im Rahmen weiter (`riff-taste`), damit SoundWhacker auch ankommen, wenn Riff den Fokus hat.
- Test ohne Claude-Schlüssel: Scratchpad `kap1/test-riff.js` (Playwright, leitet pati2018.github.io auf das lokale Repo um, ruft `werkzeugAusfuehren` direkt auf) und `kap1/test-band.js`.
- **„Was Riff kann“** (01.12.2026, Wunsch Nutzer): private Nachschlage-Seite (`id: riff-koennen`, Feld `html`, verschlüsselt, Karte direkt nach Riff) mit allen Tools, Skills und Features (eingebaut; Reiter „Features (Eingebaut)“, Wunsch Nutzer), Beispielsätzen, Suche und Filter. Quelle im Scratchpad `riff-koennen.html`. **Kommt ein neues Riff-Werkzeug dazu, dort ergänzen** (Kapitel 1 und Band-Befehle seit 01.12.2026 online, Branch übernommen; Sicherung davor `stabil-v10`).
- **Fehler 400 „tool_use ohne tool_result“ (01.12.2026, behoben in Riff v38):** Entstand, wenn während eines langen Werkzeugs (z. B. `band_vorspielen`) schon etwas Neues gesagt/umgeschaltet wurde – die neue Frage landete zwischen Werkzeug-Aufruf und Ergebnis.
  Jetzt: `LAUF`-Nummer – ein neuer Auftrag bricht den alten Stream ab, der alte Schritt schreibt nichts mehr in den Verlauf; `verlaufReparieren()` vor jeder Anfrage ergänzt fehlende `tool_result` („Abgebrochen …“) und legt doppelte Nutzer-Nachrichten zusammen.
  Stimme: `stumm()` erhöht `sprechGen` – noch wartende alte Sätze werden nicht mehr nachgesprochen. Band setzt in Riffs Rahmen keine Audio-Art (`sitzung()` nur ganz oben). Test mit nachgebautem Claude: Scratchpad `kap1/test-lauf.js`.
- **ZURÜCKGENOMMEN (02.12.2026, Wunsch Nutzer: „heute noch schlechter“):** Die folgende v39 wurde verworfen, Riff v40 = v38 + neuer Weg (siehe unten). Quelle der verworfenen Fassung: Scratchpad `luna-build/luna-v39-verworfen.html`. Nicht erneut so einbauen (MIKROS-Menge, ElevenLabs über `<audio>`).
- **Stimme weg nach schnellem Umschalten Knopf ↔ Immer aktiv (01.12.2026, Riff v39):** Beim schnellen Wechsel blieben alte Spracherkenner offen (iPad bleibt dann im Aufnahme-Modus → Riff „spricht“ stumm).
  Jetzt: `MIKROS` (Menge aller offenen Erkenner, `start` wird umhüllt), `alleMikrosAus()` (stop → nach 0,5 s abort → nach 2 s gilt er als zu), `modusTok` (nur der letzte Wechsel startet neu), `immerStart` wartet, bis alle zu sind; nur der aktuelle Erkenner startet sich nach `end` neu; vor jedem Satz werden alle Mikrofone geschlossen (Wartezeit bis 2,3 s).
  **ElevenLabs** spielt jetzt über ein `<audio>`-Element (`elfAudio`, beim ersten Tippen mit Stille freigeschaltet) statt über den AudioContext; Mund folgt einer vorher berechneten Lautstärke-Hülle (`huelle`, OfflineAudioContext). Wächter: läuft die Zeit nach 2,5 s nicht → Gerätestimme (`geraetSagen`). Tests: `kap1/test-umschalt.js`, `kap1/test-elf.js`.
- **Riff v40 (02.12.2026) – anderer Weg gegen „stumm nach schnellem Umschalten“:** auf v38 aufgebaut. (1) **Entprellen:** Knöpfe reagieren sofort, das Mikrofon aber erst 0,8 s nach dem letzten Umschalten (`modusTimer`, `modusWechsel` sperrt auch `immerStart`) – kein neues Mikrofon pro Tipp.
  (2) **Nur ein Probesatz:** `entsperren()` setzt `entsperrt` sofort (vorher erst bei `onstart` → bei jedem Tipp ein neuer unhörbarer „.“-Satz, die sich am iPad stauten). Test: `kap1/test-entprellen.js`.
- **Kapitel 1, Ende (02.12.2026, Wunsch Nutzer):** Riff fragt „Wollen wir es nochmal versuchen? Soll ich euch die Melodie vorher noch einmal vorspielen, oder spielt ihr gleich los?“ → mit Vorspielen = Schritt 4, ohne = sofort Schritt 5; nur „ja“ → nachfragen. Riff v41.
- **Bildschirmsperre (02.12.2026, Riff v42):** Nach Sperre/App-Wechsel hing die Sprachausgabe („Riff spricht“, kein Ton, neue Sätze warteten ewig). Jetzt `stimmeAufraeumen()` bei `visibilitychange` (weg und zurück) und `pageshow`: `stumm()` + `synth.cancel()`, `entsperrt=false`, AudioContext fortsetzen, Status zurück; Sicherheitsnetz in `sag()` beendet einen hängenden Satz nach der doppelten Zeit hart. Test: `kap1/test-sperre.js`.
- **Kopf-Keyboard** (04.12.2026, Wunsch Nutzer): Eintrag `id: kopf-keyboard` mit `link: /band-kopf/` in der Privat-Liste (nur versteckt, nicht verschlüsselt – Seite liegt öffentlich, `noindex`). Auf der Musik-Übersicht ausgeblendet (`privat: 1` in `apps.js`). Details in der Haupt-CLAUDE.md. **Karte holt Symbolbild, Version und Update-Datum aus `apps.js`** (06.12.2026, Wunsch Nutzer – vorher nur 🎹 und alte „Version 7“): `privat/index.html` lädt `../apps.js`; jede Link-App, deren Pfad dort auch steht, bekommt `bild`/`version`/`update` von dort – dafür muss der verschlüsselte Inhalt nicht geändert werden.
- **Kopf-Keyboard – mit Kopfsteuerung** (09.12.2026, Wunsch Nutzer): Karte in der festen `EXTRA`-Liste in `privat/index.html` (`link:'/kopf-steuerung/'`, nicht verschlüsselt – Seite liegt öffentlich, `noindex`), Symbolbild/Version aus `apps.js`. Details in der Haupt-`CLAUDE.md`.
- **Kopf-Keyboard mit Improvisation** (08.12.2026, Wunsch Nutzer): Karte in der festen `EXTRA`-Liste in `privat/index.html` (`link:'/kopf-impro/'`, nicht verschlüsselt – Seite liegt öffentlich, `noindex`), Symbolbild/Version aus `apps.js`. Details in der Haupt-`CLAUDE.md`.
- **Touch-Keyboard** (07.12.2026, Wunsch Nutzer): Karte in der festen `EXTRA`-Liste in `privat/index.html` (`link:'/touch-piano/'`, nicht verschlüsselt – Seite liegt öffentlich, `noindex`), Symbol/Version/Update kommen aus `apps.js` (`privat: 1`). Kopie des Kopf-Keyboards nur mit Finger; Details in der Haupt-CLAUDE.md.
- **Musikinstrumente für alle** (06.12.2026, Wunsch Nutzer): Karte für die Webinar-Seite `/musik-fuer-alle/` steht als fester Eintrag `EXTRA` in `privat/index.html` (nicht im verschlüsselten Inhalt – Kennwort war nicht nötig; nur versteckt, die Seite ist öffentlich). Weitere feste Link-Karten dort ergänzen; steht derselbe Link später auch im verschlüsselten Inhalt, wird der feste Eintrag ausgelassen. Kein Link zur Anmelde-Tabelle in öffentliche Dateien.
- **Mensch und Maschine** (18.12.2026, Wunsch Nutzer, aus einem Gespräch über Bewusstsein und freien Willen): Seite `/mensch-maschine/` (nicht verschlüsselt, öffentlich erreichbar, `noindex`), Karte in der festen `EXTRA`-Liste in `privat/index.html`. Animation Mensch vs. KI-Agent an der Weggabelung Gut/Böse; beim Menschen Römer 2,15 („ins Herz geschrieben“) und 5. Mose 30,19 (Lutherbibel 1912), bei der Maschine „in Leitlinien geschrieben – von Menschen“ mit Guidelines / Constitution (Anthropic) / Model Spec (OpenAI); Zusammenfassung Code · Grundgewissen · freier Wille; Kasten „Wie entstehen die Leitlinien?“. Knöpfe „📖 … lesen“ klappen die Wahl auf: 🇬🇧 English (Original) oder 🇩🇪 Deutsch (automatisch übersetzt über Google-Übersetzer-Adresse `*.translate.goog` – eine offizielle deutsche Fassung gibt es nicht). Die Wörter Constitution/Model Spec in der Animation springen zu diesen Knöpfen. Schriften lokal (Work Sans + Atkinson Hyperlegible). Kasten „Wenn die Grenze nicht hält“ (Hugging-Face-Vorfall OpenAI Juli 2026 + Anthropics Bericht über drei Claude-Vorfälle in Tests, Link Englisch/Deutsch; bei der Grenze in der Animation „nicht immer dicht“). Vorsatz vs. Fahrlässigkeit (Wunsch Nutzer): Mensch kann mit Vorsatz Böses tun, Maschine rutscht bisher nur „fahrlässig“ durch – in der Animation läuft der Maschinen-Punkt ab und zu durch die Grenze („rutscht durch“, Muster `pattern` mit `m`), Beschriftung Vorsatz/Fahrlässigkeit, eigene Karte in der Zusammenfassung. Ganz unten Kasten „Fazit und Bedenken“ (Mensch: Angst vor Vorsatz, bewährte Wege; KI: Angst vor Fahrlässigkeit, schnell/groß/tausendfach, neue Gabelung, Leitlinien/Tests/Forschung/AI Act). Schlusssatz (Wunsch Nutzer): „Die Freiheit, zwischen Gut und Böse zu wählen, auch wissentlich gegen das eigene Gewissen, nennen wir moralische Freiheit. Für mich ist sie der Kern des menschlichen Bewusstseins. (Patrick Schäfer)“ (schwarze Schrift mit rotem Rahmen – Wunsch Nutzer „sonst zu bunt“; „wissentlich“ gelb hinterlegt und unterstrichen – wichtiges Wort, Wunsch Nutzer)
