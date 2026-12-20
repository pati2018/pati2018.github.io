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
    id: "geige",
    version: 1, update: "2026-12-15", neu: "Erste Version",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/geige/",
    titel: "Geige",
    kurz: "Eine Geige zum Antippen: Griffbrett mit vier Saiten (G, D, A, E) – Finger drauf, und die Geige streicht, solange du hältst. Lieder Ton für Ton mitspielen, der nächste Ton leuchtet auf dem Griffbrett. Auch mit SoundWhackern oder Tasten 1–5.",
    link: "https://pati2018.github.io/geige/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/geige",
    kategorie: "Musik",
    symbol: "🎻",
    bild: "geige/icon-192.png",
    datum: "2026-12-15"
  },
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
    version: 12, update: "2026-12-20", neu: "Neu: Musik-Uhr mit Schalter „Reaktion“ – feinfühlig, mittel oder ruhig (hilft bei Zittern)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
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
    bild: "trommelball/icon-192.png",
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
    bild: "visitenkarte/icon-192.png",
    datum: "2026-11-26"
  },
  {
    id: "touch-piano",
    privat: 1,   // Wunsch Nutzer 07.12.2026: wie das Kopf-Keyboard nur im privaten Bereich verlinkt
    version: 31, update: "2026-12-10", neu: "🟢🟡🔴 Akkord-Lieder nach Schwierigkeit sortiert: Leicht (höchstens ein Wechsel pro Takt), Mittel (Wechsel nach halbem Takt), Schwer (schnelle Wechsel). Davor: Kugel-Ansicht: weiße Punkte mit schwarzem Rand, eine schwarze Kugel wandert mit dem klingenden Ton. Davor: Kugel-Ansicht: nur noch gelbe Kreise ohne Tonnamen – übersichtlicher. Davor: Lied einspielen und Akkorde einspielen: Klang, Vorhören, Hall und Lautstärke stehen jetzt in einer Zeile. Davor: Fehler behoben: Im Touchpad bleiben die Noten bzw. die Kugel-Notenreihe jetzt sichtbar – auch nach „↺ Von vorne“ (vorher kam die alte Klaviatur zurück). Die Noten stehen unter den oberen Knöpfen. Davor: Noten über der Klaviatur bei „Akkorde spielen“ – mit Akkordnamen und Liedtext, aktueller Akkord grün, klingende Note rot; eigene Begleitungen als Kugel-Notenreihe mit Akkordwechseln. Davor: Akkorde zu meinem Lied – unter „Akkorde einspielen“ → „Zu meinem Lied“ eine eigene Melodie wählen, Akkorde vorschlagen lassen, beim Mitlaufen der Melodie per SW aufnehmen oder Töne antippen, anhören und speichern. Neu: Lautstärkeregler bei „Klang – Akkorde“ und „Klang – Melodie“ (auch während des Vorspielens), Hallregler kürzer; bei jedem Liedwechsel wieder Standard-Lautstärke. Gitarre: Akkorde klingen jetzt wie angeschlagen – 6 Saiten nacheinander von tief nach hoch. Synth-Streicher stehen jetzt ganz oben bei den Streichinstrumenten. Akkorde spielen: nur noch Lieder – Pop-Akkorde, Kadenz und Blues entfernt. Tempo − / + wirkt jetzt sofort auch während des Vorspielens. „Melodie: an“ immer gelb umrandet, „aus“ gestrichelt. Tempo springt beim Öffnen und bei jedem Liedwechsel wieder auf das Standard-Tempo des Liedes. Neu: Tempo-Anzeige neben „Melodie: an“ – zeigt das Tempo des Liedes, mit − / + anpassbar (wird je Lied gemerkt). Hallregler länger. Klang – Akkorde und Klang – Melodie exakt gleich groß untereinander; Vorhören jetzt auch für den Akkord-Klang. Lieder entfernt: O Tannenbaum, Vom Himmel hoch, Für Elise. Neu: „Klang – Melodie“ mit eigenem Vorhören und Hall (Standard Flöte), darüber „Klang – Akkorde“. Ode an die Freude jetzt in G-Dur nach Notenvorlage (Akkorde G, D7, D, A7). Leise rieselt der Schnee: Akkorde nach Notenvorlage (G D7 | G | C | G | D D7 | Em | C D7 | G). O du fröhliche: Akkorde nach Noten korrigiert. Schneeflöckchen: Akkorde nach Noten korrigiert (C – G7 – F, Schluss: C C G7 | C). 🎸 Akkorde spielen: alle Lieder der Liste mit Begleitung – die Melodie läuft mit und wartet auf den nächsten Akkord", neu: "🎻 Neue Klänge: Streichinstrumente – Violine, Bratsche, Cello, Kontrabass, Streichorchester, sanfte Streicher, Pizzicato, Synth-Streicher", neu: "🎵 Melodie an/aus jetzt auch oben beim Spielen (Kopf, Augen, Touchpad) · Vorspielen immer mit Melodie und Akkorden",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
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
    id: "kopf-webinar1",
    privat: 1,   // Wunsch Nutzer 13.12.2026: Kopie des Kopf-Keyboards, um die Verbesserungsvorschläge aus Webinar 1 erst privat auszuprobieren
    version: 4, update: "2026-12-13", neu: "🎸 Akkorde spielen: Verschieben, Größe und mehr Tasten nur noch in der Ansicht „nur Klaviatur“ – bei Noten und Kugeln wieder wie vorher. Davor: ✋ Verschieben jetzt auch bei Akkorde spielen (eigene Lage), ＋/− Tasten links und rechts für eine längere Klaviatur; Fehler behoben: Klaviatur und Kopf-Feld rutschten beim Wechseln nach rechts unten. Davor: ✋ Lied spielen mit Kopf oder Augen: Klaviatur und Kopf-Feld frei verschieben, Klaviatur größer/kleiner (zwei Finger, Mausrad oder gelber Griff), „✓ Fertig“ rastet ein und merkt es sich. Davor: Erste Version – Kopie des Kopf-Keyboards vom 13.12.2026 für die Verbesserungen aus dem Webinar.",
    zaehler: "/kopf-webinar1/",
    titel: "Kopf-Keyboard – Kopie 13.12.2026 Webinar 1",
    kurz: "Private Kopie des Kopf-Keyboards zum Ausprobieren der Verbesserungsvorschläge aus dem ersten Webinar. Ohne Freischaltung.",
    link: "https://pati2018.github.io/kopf-webinar1/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/kopf-webinar1",
    kategorie: "Musik",
    symbol: "🎹",
    bild: "kopf-webinar1/icons/kk-icon-192.png",
    datum: "2026-12-13"
  },
  {
    id: "kopf-einstellungen",
    privat: 1,   // Wunsch Nutzer 12.12.2026: Kopie des Kopf-Keyboards mit allen Einstellungen (Lied/Akkorde einspielen, Meine Lieder); nur im privaten Bereich
    version: 1, update: "2026-12-12", neu: "Erste Version – Kopie des Kopf-Keyboards mit allen Einstellungen.",
    zaehler: "/kopf-einstellungen/",
    titel: "Kopf-Keyboard mit Einstellungen",
    kurz: "Kopf-Keyboard mit allen Einstellungen: Lied einspielen, Akkorde einspielen, Akkorde zu meinem Lied und Meine Lieder. Ohne Freischaltung.",
    link: "https://pati2018.github.io/kopf-einstellungen/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/kopf-einstellungen",
    kategorie: "Musik",
    symbol: "⚙️",
    bild: "kopf-einstellungen/icons/kk-icon-192.png",
    datum: "2026-12-12"
  },
  {
    id: "kopf-steuerung",
    privat: 1,   // Wunsch Nutzer 09.12.2026: Kopie des Kopf-Keyboards, hier soll die Bedienung ganz ohne Hände (Kopf-Maus) entstehen; nur im privaten Bereich
    version: 15, update: "2026-12-12", neu: "🎯 Kopf-Maus richtet sich beim Einschalten ein: auf den Kreis in der Mitte schauen, 1 – 2 – 3 – fertig. Davor: 😑 Neue Klick-Art: Augen lange schließen – normales Blinzeln zählt nicht, Reden und Lächeln stören nicht. Davor: 🖱 Klick mit Lächeln oder Taster: jetzt klickt nur noch das Lächeln bzw. der Taster – kein Verweilen mehr nebenher; Lächeln wird leichter erkannt. Davor: ⌖ „Mitte neu setzen“ mit Zähler: erst Zeit zum Hinsetzen, dann 1 – 2 – 3, danach klappen die Einstellungen von selbst zu. Davor: 🟢🟡🔴 Akkord-Lieder nach Schwierigkeit sortiert: Leicht (höchstens ein Wechsel pro Takt), Mittel (Wechsel nach halbem Takt), Schwer (schnelle Wechsel). Davor: 🖱 Klicken wie bei Profi-Systemen: Verweilen (1–3 s), Lächeln oder Taster. ⌨ Große Buchstaben-Tafel für Namen, Speichern ohne Rückfrage (sonst „Name (2)“), Ja/Nein-Fenster beim Löschen. Davor: 🖱 Akkorde zu meinem Lied gehen jetzt mit der Kopf-Maus: Akkord-Knopf verweilen, dann auf dem Ton verweilen. Davor: 🖱 Lied und Klang mit dem Kopf wählen: Auswahlliste verweilen öffnet eine große Tafel – erst die Gruppe, dann den Eintrag, mit ▲/▼ und ↩ Zurück. Davor: 😮 Mund kurz auf und zu = Ansicht wechseln (Noten → Kugeln → nur Klaviatur) – auch mitten beim Kopf-Spielen; Mund lange offen bleibt „Kopf aus“. Davor: Kopf-Maus: − / + Knöpfe neben Hall und Lautstärke (verweilen = ein Schritt, weiter verweilen = jede Sekunde ein Schritt); Ansicht wechseln (Noten → Kugeln → nur Klaviatur) durch Verweilen auf den Noten bzw. der Klaviatur. Davor: Kopf-Maus: Klicken jetzt erst nach 2 Sekunden Verweilen (weniger aus Versehen). Davor: Kopf-Maus: Zeiger bleibt nicht mehr am Bildschirmrand hängen – Kopf gerade = Zeiger in der Mitte. Davor: 😮 Mund öffnen und 2 Sekunden halten = Kopf-Spielen beenden – ganz ohne Hände, danach ist die Kopf-Maus wieder da. Davor: 🖱 Kopf-Maus: ein runder Zeiger folgt dem Kopf, auf einem Knopf ruhig bleiben = klicken (grüner Ring füllt sich). Davor: Erste Version – Kopie des Kopf-Keyboards.",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/kopf-steuerung/",
    titel: "Kopf-Keyboard – mit Kopfsteuerung",
    kurz: "Kopie des Kopf-Keyboards: schwarz-weiße Klaviatur, jede Kopfbewegung spielt den nächsten Ton. Hier soll die ganze App ohne Hände bedienbar werden – auch die Menüs per Kopfsteuerung.",
    link: "https://pati2018.github.io/kopf-steuerung/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/kopf-steuerung",
    kategorie: "Musik",
    symbol: "🎹",
    bild: "kopf-steuerung/icons/kk-icon-192.png",
    datum: "2026-12-09"
  },
  {
    id: "kopf-impro",
    privat: 1,   // Wunsch Nutzer 08.12.2026: Kopie des Kopf-Keyboards mit Improvisation, nur im privaten Bereich
    version: 11, update: "2026-12-10", neu: "⌖ „Mitte neu setzen“ mit Zähler: erst Zeit zum Hinsetzen, dann 1 – 2 – 3, danach klappen die Einstellungen von selbst zu. Davor: 🟢🟡🔴 Akkord-Lieder nach Schwierigkeit sortiert: Leicht (höchstens ein Wechsel pro Takt), Mittel (Wechsel nach halbem Takt), Schwer (schnelle Wechsel). Davor: Kugel-Ansicht: weiße Punkte mit schwarzem Rand, eine schwarze Kugel wandert mit dem klingenden Ton. Davor: Kugel-Ansicht: nur noch gelbe Kreise ohne Tonnamen – übersichtlicher. Davor: Nur Klaviatur: die kleine Klaviatur gleitet jetzt sanft nach oben in die Mitte – dorthin, wo sonst Noten und Kugeln stehen. Davor: Lied einspielen und Akkorde einspielen: Klang, Vorhören, Hall und Lautstärke stehen jetzt in einer Zeile. Davor: Nur Klaviatur (Noten weggetippt): Klaviatur jetzt kleiner und mittig – nicht mehr riesig, vor allem am Handy. Davor: Noten antippen geht jetzt im Kreis: Noten → Kugeln → nur Klaviatur → Klaviatur antippen → wieder Noten. Bei eigenen Begleitungen: Kugeln → nur Klaviatur → Kugeln. Davor: Noten antippen schaltet um: Bei „Akkorde spielen“ wechselt ein kurzes Tippen auf die Noten zur einfachen Kugel-Ansicht (Töne als Kugeln, Akkorde darüber) und wieder zurück – das Gerät merkt sich die Wahl. Davor: „↺ Von vorne“ löscht jetzt auch die rote Markierung in der Kugel-Notenreihe. Davor: Erste Version – Kopie des Kopf-Keyboards mit allen Improvisations-Funktionen (🎲 Improvisieren, Backing-Track, Live Kopf, Live Augen).", neu: "🎻 Neue Klänge: Streichinstrumente – Violine, Bratsche, Cello, Kontrabass, Streichorchester, sanfte Streicher, Pizzicato, Synth-Streicher", neu: "🎵 Melodie an/aus jetzt auch oben beim Spielen (Kopf, Augen, Touchpad) · Vorspielen immer mit Melodie und Akkorden",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/kopf-impro/",
    titel: "Kopf-Keyboard mit Improvisation",
    kurz: "Eine echte schwarz-weiße Klaviatur über den Tonumfang des Liedes. Lied, Akkorde oder Improvisieren wählen, auf „▶ Spielen“ tippen – jede Kopfbewegung (links/rechts oder Nicken) spielt den nächsten Ton. Auch antippen oder mit SoundWhackern 1–5.",
    link: "https://pati2018.github.io/kopf-impro/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/kopf-impro",
    kategorie: "Musik",
    symbol: "🎹",
    bild: "kopf-impro/icons/kk-icon-192.png",
    datum: "2026-12-08"
  },
  {
    id: "band-kopf",
    // seit 09.12.2026 wieder auf der Übersicht, aber mit Freischaltung (Webinar-Code oder E-Mail) – Wunsch Nutzer
    version: 151, update: "2026-12-12", neu: "📌 Die Startseite steht jetzt auch am iPad ganz fest. Davor: 🎵 Liedauswahl aufgeräumt: ohne ⭐ und ohne „Meine Lieder“. Davor: 📌 Die Startseite steht jetzt fest – am iPad lässt sie sich nicht mehr mit dem Finger verschieben. Davor: 🖱 Neu: Kopf-Maus – die ganze App ohne Hände bedienen: der Zeiger folgt dem Kopf, klicken durch Verweilen, Lächeln, Augen schließen oder Taster; Mund 2 Sekunden offen = Kopf-Spielen beenden. Davor: Aufgeräumt: nur noch Lied spielen und Akkorde spielen – der Knopf „👆 Zeige-Finger“ steht jetzt direkt über dem Logo. Davor: 👆 Zeige-Finger: beim Bildschirm-Teilen in Zoom sehen alle, wo du tippst. Davor: 🎵 Lied spielen: die Klaviatur ist beim Vorspielen jetzt so groß wie beim Spielen mit Kopf oder Augen. Davor: 🔓 Freischaltung: die App bittet den Browser, den Speicher dauerhaft zu behalten. Davor: 🎵 Lied spielen: Klaviatur so groß wie bei Akkorde spielen, ohne Tonnamen auf den Tasten. Davor: 🔴 Die Tasten werden eine halbe Sekunde früher rot. Davor: Akkorde spielen (nur Klaviatur): kurz vor dem Akkordwechsel werden die grünen Tasten rot – jetzt den Kopf bewegen. Keine Lampe und keine Akkordnamen über der Klaviatur. Davor: Signalleuchte blinkt nicht mehr, sie geht einfach rot an. Davor: 🟡 Zum Geburtstag viel Glück jetzt bei Mittel (statt Schwer). Davor: 🔴 Signalleuchte bei Akkorde spielen (nur Klaviatur): blinkt rot kurz vor dem nächsten Akkordwechsel und leuchtet rot, wenn er dran ist – daneben steht der nächste Akkord. Davor: 🟢 Leicht / 🔴 Schwer bei Akkorde spielen: bei Leicht geht der nächste Akkord erst, wenn die Melodie an der Wechselstelle ist. Davor: 🎚 Hall- und Lautstärkeregler länger, Lied- und Klang-Leisten gleich breit. Davor: 🎸 Akkorde spielen startet mit der Klaviatur, der gespielte Akkord steht groß darüber. 🎤 Neue Rubrik Chor & Stimmen (Konzertchor, Chor „Uuh“, Synth-Chor, Sphären-Chor, Solo-Stimme). Davor: 🎹 Neue Tasten-Klänge für Akkorde und Melodie: Jazz-Orgel, Rock-Orgel, Kirchenorgel, Harmonium, Akkordeon, Cembalo, Clavinet und helles E-Piano. Davor: 🎵 Klang – Melodie und „Lied spielen“: Tasten, Schlaginstrumente, Gitarren, Blasinstrumente und vier Streicher-Klänge. 🎸 Klang – Akkorde: Klavier, E-Piano, Marimba, Vibraphon, Gitarre, Harfe, drei Streicher-Klänge, Geräusche – jeweils ohne Schlagzeug. Davor: 💡 Neuer Knopf auf der Startseite: Idee oder Verbesserung per E-Mail schicken. Davor: ⌖ „Mitte neu setzen“ mit Zähler: erst Zeit zum Hinsetzen, dann 1 – 2 – 3, danach klappen die Einstellungen von selbst zu. Davor: 🟢🟡🔴 Akkord-Lieder nach Schwierigkeit sortiert: Leicht (höchstens ein Wechsel pro Takt), Mittel (Wechsel nach halbem Takt), Schwer (schnelle Wechsel). Davor: Code per E-Mail anfordern: freiwilliges Häkchen „Ja, du darfst mich kontaktieren“. Davor: Beschreibung und Anleitung: gespielt wird nur mit Kopf oder Augen. Davor: Beschreibung und Anleitung ohne SoundWhacker. Davor: 🔒 Jetzt für alle: einmal freischalten mit dem Code aus dem Webinar – ohne Webinar den Code einfach per E-Mail anfordern. Davor: Schellenkranz wieder entfernt. Davor: Kugel-Ansicht: weiße Punkte mit schwarzem Rand, eine schwarze Kugel wandert mit dem klingenden Ton. Davor: Kugel-Ansicht: nur noch gelbe Kreise ohne Tonnamen – übersichtlicher. Davor: Nur Klaviatur: die kleine Klaviatur gleitet jetzt sanft nach oben in die Mitte – dorthin, wo sonst Noten und Kugeln stehen. Davor: Lied einspielen und Akkorde einspielen: Klang, Vorhören, Hall und Lautstärke stehen jetzt in einer Zeile. Davor: Nur Klaviatur (Noten weggetippt): Klaviatur jetzt kleiner und mittig – nicht mehr riesig, vor allem am Handy. Davor: Noten antippen geht jetzt im Kreis: Noten → Kugeln → nur Klaviatur → Klaviatur antippen → wieder Noten. Bei eigenen Begleitungen: Kugeln → nur Klaviatur → Kugeln. Davor: Noten antippen schaltet um: Bei „Akkorde spielen“ wechselt ein kurzes Tippen auf die Noten zur einfachen Kugel-Ansicht (Töne als Kugeln, Akkorde darüber) und wieder zurück – das Gerät merkt sich die Wahl. Davor: „↺ Von vorne“ löscht jetzt auch die rote Markierung in der Kugel-Notenreihe. Davor: Aufgeräumt: nur noch Lieder spielen – mit und ohne Akkordbegleitung. Improvisieren gibt es jetzt in der eigenen App „Kopf-Keyboard mit Improvisation“. Davor: Eigene Begleitungen: beim Spielen steht die Melodie als Kugelreihe über der kleinen Klaviatur, darüber die Akkordwechsel – aktueller Akkord grün, klingender Ton rot. Neu: Akkorde zu meinem Lied – unter „Akkorde einspielen“ → „Zu meinem Lied“ eine eigene Melodie wählen, Akkorde vorschlagen lassen, beim Mitlaufen der Melodie per SW aufnehmen oder Töne antippen, anhören und speichern. Neu: Lautstärkeregler bei „Klang – Akkorde“ und „Klang – Melodie“ (auch während des Vorspielens), Hallregler kürzer; bei jedem Liedwechsel wieder Standard-Lautstärke. Gitarre: Akkorde klingen jetzt wie angeschlagen – 6 Saiten nacheinander von tief nach hoch. Synth-Streicher stehen jetzt ganz oben bei den Streichinstrumenten. Akkorde spielen: nur noch Lieder – Pop-Akkorde, Kadenz und Blues entfernt. Tempo − / + wirkt jetzt sofort auch während des Vorspielens. „Melodie: an“ immer gelb umrandet, „aus“ gestrichelt. Tempo springt beim Öffnen und bei jedem Liedwechsel wieder auf das Standard-Tempo des Liedes. Neu: Tempo-Anzeige neben „Melodie: an“ – zeigt das Tempo des Liedes, mit − / + anpassbar (wird je Lied gemerkt). Hallregler länger. Klang – Akkorde und Klang – Melodie: Auswahl, Vorhören und Hall exakt gleich groß untereinander. Lieder entfernt: O Tannenbaum, Vom Himmel hoch, Für Elise. Neu: „Klang – Melodie“ mit eigenem Vorhören und Hall (Standard Flöte), darüber „Klang – Akkorde“. Ode an die Freude jetzt in G-Dur nach Notenvorlage (Akkorde G, D7, D, A7). Roter Knopf „Kopf aus“ (auch Augen aus, Live spielen aus): einmal antippen genügt, kein Halten mehr. Leise rieselt der Schnee: Akkorde nach Notenvorlage (G D7 | G | C | G | D D7 | Em | C D7 | G). Roter runder Knopf „Kopf aus (halten)“ jetzt unten rechts, die vier Knöpfe oben mittig über den Noten. Melodie an/aus wirkt jetzt auch während des Vorspielens sofort. Klaviatur unter den Noten antippen = aus- und wieder einblenden. Stopp/Weiter-Knopf dunkel mit gelbem Rand wie „Von vorne“. Kopf/Augen: Einstellungen im Kästchen zum Auf- und Zuklappen (⚙), alle Knöpfe oben gleich breit in einer Reihe (Stopp links neben Von vorne, gelbe Ränder). Noten jetzt auch auf der normalen Spielen-Seite (Vorspielen) mit kleiner Klaviatur. Kopf/Augen: neuer Knopf „■ Stopp“ unter „Von vorne“ – Kopfbewegungen spielen dann nichts, bis „▶ Weiter“. Noten größer, Klaviatur viel kleiner darunter. 🎼 Noten: die gerade klingende Melodienote ist zusätzlich rot mit orangem Feld markiert. 🎼 Noten beim Kopf-Spielen: bei „Akkorde spielen“ stehen über der (etwas kleineren) Klaviatur die Noten mit Akkordnamen und Liedtext – der aktuelle Akkord ist grün markiert. O du fröhliche: Akkorde nach Noten korrigiert. Kopf/Augen: Einstell-Kästchen oben in der Mitte, „Von vorne“ links und „Melodie“ rechts daneben. Schneeflöckchen: Akkorde nach Noten korrigiert (C – G7 – F, Schluss: C C G7 | C). 🎸 Akkorde spielen: alle Lieder der Liste mit Begleitung – die Melodie läuft mit und wartet auf den nächsten Akkord",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
    zaehler: "/band-kopf/",
    titel: "Kopf-Keyboard",
    kurz: "Eine echte schwarz-weiße Klaviatur über den Tonumfang des Liedes. Lied oder Akkorde wählen, auf „▶ Spielen“ tippen – jede Kopfbewegung (links/rechts oder Nicken) spielt den nächsten Ton. Auch mit den Augen. 🔒 Einmal freischalten mit dem Code aus dem Webinar – oder den Code kostenlos per E-Mail anfordern.",
    link: "https://pati2018.github.io/band-kopf/",
    repo: "https://github.com/pati2018/pati2018.github.io/tree/main/band-kopf",
    kategorie: "Musik",
    symbol: "🎹",
    bild: "band-kopf/icons/kk-icon-192.png",
    datum: "2026-12-04"
  },
  {
    id: "whacker-band",
    version: 92, update: "2026-12-08", neu: "Lieder entfernt: O Tannenbaum, Vom Himmel hoch, Für Elise. Ode an die Freude jetzt in G-Dur nach Notenvorlage (Akkorde G, D7, D, A7). 🎻 Neue Klänge: Streichinstrumente – Violine, Bratsche, Cello, Kontrabass, Streichorchester, sanfte Streicher, Pizzicato, Synth-Streicher", neu: "Liederliste aufgeräumt: 23 Lieder entfernt (u. a. englische Weihnachtslieder, Tonleiter-Übung)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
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
    version: 7, update: "2026-12-08", neu: "Lieder entfernt: O Tannenbaum, Vom Himmel hoch, Für Elise. Ode an die Freude jetzt in G-Dur nach Notenvorlage (Akkorde G, D7, D, A7). Liederliste aufgeräumt: 23 Lieder entfernt (u. a. englische Weihnachtslieder, Tonleiter-Übung)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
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
    version: 45, update: "2026-12-08", neu: "Lieder entfernt: O Tannenbaum, Vom Himmel hoch, Für Elise. Ode an die Freude jetzt in G-Dur nach Notenvorlage (Akkorde G, D7, D, A7). Liederliste aufgeräumt: 23 Lieder entfernt (u. a. englische Weihnachtslieder, Tonleiter-Übung)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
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
    version: 110, update: "2026-12-08", neu: "Lieder entfernt: O Tannenbaum, Vom Himmel hoch, Für Elise. Gemeinsame Melodie: Ode an die Freude jetzt in G-Dur nach Notenvorlage. Liederliste aufgeräumt: 23 Lieder entfernt (u. a. englische Weihnachtslieder, Tonleiter-Übung)",   // bei jedem Update: version +1, update = Datum, neu = kurz was neu ist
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
