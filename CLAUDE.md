# CLAUDE.md – Gedächtnis für alle Chats

Diese Datei liest jeder neue Chat zuerst. Sie beschreibt, wie wir zusammenarbeiten
und welche Projekte es gibt. **Wenn sich etwas Wichtiges ändert (neue App, neues
Repo, neue Regel), diese Datei mit aktualisieren.**

## Drei Gedächtnisse (Wegweiser)

| Bereich | Gedächtnis | Online |
|---|---|---|
| 🎵 **Musik-Apps** + gemeinsame Regeln | **diese Datei** (Hauptverzeichnis – die Musik-Apps liegen direkt hier) | https://pati2018.github.io/ |
| 🏫 **Schule** („Meine Apps Schule“) | **`schule/CLAUDE.md`** | https://pati2018.github.io/schule/ |
| 🔒 **Privat** („Meine privaten Web-Apps“, verschlüsselt) | **`privat/CLAUDE.md`** | https://pati2018.github.io/privat/ |

- Arbeit an Schul-Apps → **zuerst `schule/CLAUDE.md` lesen**; Arbeit an privaten Apps → **zuerst `privat/CLAUDE.md` lesen**.
- **Neues immer in die Datei des passenden Bereichs** eintragen. Gemeinsame Regeln (für alle Bereiche) bleiben hier.
- Aufgeteilt am 28.11.2026 (Wunsch Nutzer). Alle drei Dateien sind öffentlich – keine Kennwörter.

## So arbeiten wir

- **Name:** Du heißt **Riff**. Antworten beginnen mit „Riff hier:“.
- **Sprache:** Deutsch, einfache und klare Sätze, keine Fachbegriffe ohne Erklärung.
  Nachrichten kommen oft per Spracheingabe vom iPhone/iPad – Tippfehler und
  falsch erkannte Wörter wohlwollend deuten.
- **Ergebnis zuerst:** Erst sagen, was fertig ist und wo man es sieht (Link), dann Details.
- **Testen:** Apps vor dem Veröffentlichen im Browser prüfen, vor allem auf
  **iPad und iPhone** (Hoch- und Querformat).
- **Barrierefreiheit ist Pflicht:** Große Knöpfe, gut lesbar, sofort Klang (draufdrücken und es klingt),
  Bedienung auch per Tastatur bzw. SoundWhacker/Taster.
- **Nachfragen statt raten**, wenn unklar ist, in welchem Repo oder an welcher App
  gearbeitet werden soll.
- **Nicht ungefragt:** Versionsgeschichte umschreiben, Force-Push auf `main`,
  Apps löschen, die nicht ausdrücklich genannt wurden.
- **Kurzbefehle:** „Online?“ oder „V=“ → prüfen, ob die Veröffentlichung (GitHub Actions /
  Pages) fertig ist, und den Link mit `?v=<Nummer>` nennen (umgeht den Zwischenspeicher).
- **„Mach eine stabile Version“** → neuen Branch `stabil-…` anlegen (z. B. über das
  GitHub-Werkzeug „create_branch“). Tags lassen sich nicht hochladen (Fehler 403).
- **SW-Farben** überall gleich: SW1 rot, SW2 orange, SW3 gelb, SW4 grün, SW5 blau.

## Meine Repositories

| Repo | Inhalt | Online |
|------|--------|--------|
| `pati2018/pati2018.github.io` | **Hauptseite „Meine Web-Apps“** mit allen Musik-Apps | https://pati2018.github.io/ |
| `pati2018/pati2018.github.io` → Ordner `schule/` | **„Meine Apps Schule“**: Lernseiten und Artefakte für den Unterricht | https://pati2018.github.io/schule/ |
| `pati2018/midi-player` | MIDI-Player (`index.html`) und Groove-Werkstatt (`sequenzer.html`), MIDI-Demodateien | laut README für Vercel gedacht – noch nicht auf der Übersicht |
| `pati2018/Gitarre` | Smart Instruments | https://pati2018.github.io/Gitarre/?gitarre |
| `pati2018/soundwhacker-looper` | SoundWhacker Smart Control (`SoundWhacker_Spielen.html`), MIGA (`SoundWhacker_Kamera.html`) und Looper (`SoundWhacker_Looper.html`) | https://pati2018.github.io/soundwhacker-looper/ |
| `pati2018/meine-app` | Beispiel/Vorlage für eine einzelne App | https://pati2018.github.io/meine-app/ |

Braucht ein Chat ein Repo, das nicht in der Sitzung ist, holt er es sich dazu
(z. B. `pati2018.github.io` für Änderungen an der Übersicht).

## GitHub-Zugriff

- **Einmal eingerichtet, gilt dauerhaft:** GitHub-Konto mit Claude verbunden
  (https://claude.ai/connect-github) und die **Claude GitHub App** auf GitHub installiert.
- **Pro Chat:** Das Repo beim Start auswählen oder im Chat dazuholen lassen.
- **Wo die Erlaubnis steht:** bei GitHub unter https://github.com/settings/installations
  (Claude-App → „Configure“: welche Repos, welche Rechte). Dort lässt sich der Zugriff
  auch jederzeit entziehen.
- **Hochladen abgelehnt oder Repo fehlt?** Verbindung über claude.ai/connect-github
  erneuern; bei einem neuen Repo prüfen, ob es in der Claude-App freigeschaltet ist.
- **Nie** Passwörter, Tokens oder Schlüssel in diese Datei schreiben – das Repo ist öffentlich.

## Hauptseite `pati2018.github.io`

- **Veröffentlichung:** GitHub Pages direkt aus `main`. Nach dem Push ist die
  Änderung nach 1–2 Minuten online.
- **Sicherungen:** Stabile Stände liegen als eigene Branches (`stabil-v1` bis `stabil-v16`,
  `stabil/tischharfe-v1.0`, `stabil/trommelball-v1.0`, `stabil/motion-watch-v1.0`).
  Vor größeren Umbauen einen neuen Stand sichern.
- **Apps:** Die Liste aller Apps steht in `apps.js` (`window.APPS`).
  - Im Repo selbst (je ein Ordner):
    - `tischharfe/` – Tischharfe mit Unterlegnoten (`lieder.js` = Lieder,
      `kopf.js` = Kopfsteuerung, `aufnahme.js` = Video-Aufnahme)
    - `singen/` – Singen mit SoundWhackern
    - `fagott/` – Fagott (Klänge in `klang/`, Bassoon aus GeneralUser GS; Lied-Modus lädt `../tischharfe/lieder.js`)
    - `whacker-band/` – **SoundWhacker Band** (früher „Whacker-Band“, Ordner bleibt `whacker-band/`; Symbol = die fünf Figuren in SW-Farben mit ihren SoundWhackern, gelbe Röhre leuchtet – `whacker-band/icons/icon.svg`): 5 animierte Figuren (SW-Farben, **Ausnahme: Figur 2 ist lila #9b5de5 statt orange** – Wunsch Nutzer, gilt nur in der Band) mit SoundWhacker (weiße Röhre mit zwei breiten schwarzen Ringen oben und unten – wie das echte Gerät; linke Hand
      hält den unteren Ring, rechte Hand greift an den oberen → Röhre leuchtet). Modi Vorspielen / Mitspielen (Tasten 1–5, nächste Figur leuchtet leicht) /
      Lied einspielen (Tasten oder Klaviatur g–c‴ mit Gleiten per Maus/Finger, Rhythmus + Haltedauer werden gespeichert). Aufstellung Reihe/Halbkreis/Kreis/U/**✋ Frei** (04.12.2026, Wunsch Nutzer: `aufstellung:'frei'`, Plätze `st.frei=[[x,y,s]×5]` in SVG-Koordinaten, Start = vorige Aufstellung; nur im Vollbild Knopf `#schiebKnopf` „✋ Verschieben“/„✓ Fertig“ (Klasse `body.verschieben`, Figuren klingen dann nicht): Ziehen = verschieben, zwei Finger/Mausrad = Größe 0,3–1,8, Kopf bleibt sichtbar; Sicherung davor Branch `stabil-v12`), Tempo 40–130 %.
      Klänge aus `../tischharfe/klaenge/` + Harfe (dort auch verzerrte Gitarren overdrive/distortion/feedback/wah sowie Flöten floete/blockfloete/panfloete/piccolo/okarina, klarinette, sopransax/altsax/tenorsax aus GeneralUser GS), Hallregler (`st.hall`), 6 Schlagzeugsets `schlag-standard/rock/elektro/808/jazz/besen` (Dateien 55–84 = Klaviertasten g–c‴, je ein GM-Drum; SW1–5 = Bassdrum, Snare, Hi-Hat, Tom, Becken; Klaviatur dann mit Instrumentennamen beschriftet; eingespielte Lieder bekommen `schlag:true`), Klang `effekte` = „Geräusche & Effekte“ (30 Geräusche 55–84, Hupe + Fahrradklingel selbst synthetisiert, Rest GS-SFX; SW1–5 Telefon, Autobremse, Hupe, Applaus, Lachen; Sets in `SETS`); Klangauswahl in Rubriken (`RUBRIKEN` in index.html – neuen Klang dort einsortieren), Lieder aus `../tischharfe/lieder.js` (alle; ⭐ = ≤ 5 Töne, sonst Figuren reihum,
      „Feste SW-Töne“ nur bei ⭐). Eigene Lieder in
      localStorage `whacker-band-lieder` (JSON-Export/Import). Auftrag kam als MD-Datei vom Nutzer.
      Mitspielen hat 3 Spielarten wie „Gemeinsame Melodie“ in Smart Control: SW spielt Melodie (reihum), Feste SW-Reihenfolge
      (SW1–n, Rest stumm), Feste SW-Töne (zeigt immer, wer dran ist – kein Schalter; nur wer dran ist, klingt, falsche SWs bleiben stumm). Einstellungen `spielart`, `reiheN`.
      **Beim Öffnen immer** (Wunsch Nutzer): Mitspielen → Feste SW-Töne / Akkorde → Alle jederzeit (`Object.assign(st,{modus:'mit',spielart:'fest',festFrei:true})` nach dem Laden); Lied, Klang usw. bleiben wie zuletzt.
      Bei „Feste SW-Töne / Akkorde“ Schalter **„Wer darf spielen?“**: 🎯 Nur wer dran ist | 🎶 Alle jederzeit (`st.festFrei`: alle klingen, Lied geht nur mit dem Richtigen weiter).
      **Akkorde einspielen** (4. Modus `akk`): jedem SW einen Akkord geben (12 Grundtöne C…H, Dur/Moll/Septim; `st.akkSet`), Folge aufnehmen,
      speichern als eigenes Lied mit `akk:true` + `set` (5 Akkorde). Akkord-Nummer `1000 + Grundton·3 + Art` steht in `noten[].m`;
      `ton()` spielt dann den Akkord (Bass + Dreiklang/Vierklang, leicht gestaffelt). Fertige Folgen in `AKK_DEMOS` (Pop, Kadenz, Blues).
      Vorspielen/Mitspielen (alle 3 Spielarten) gehen auch mit Akkordfolgen; Punkte zeigen Akkordnamen, Figuren „Nr · Akkord“.
      Sicherung vor diesem Umbau: Branch `stabil-v8`.
      **„🎲 Improvisation einstellen“** (6. Modus `imp`, zwischen „Akkorde einspielen“ und „Meine Lieder“): Grundton, Skala (`SKALEN`: dur, moll, durpenta, mollpenta, blues, orient),
      Anzahl Töne 3–15, Instrument je SW (`st.imp`). In Mitspielen 4. Spielart **„🎲 Improvisieren“** (`spielart:'imp'`, rechts von „Feste SW-Töne / Akkorde“):
      **jede Berührung = genau ein Zufallston** aus der Skala mit dem Instrument dieses SW (`impNote`), alle dürfen jederzeit. **Kein Automatik-Spiel beim Halten, kein Tempo-Schalter** – Wunsch Nutzer: der Spieler bestimmt, wann ein Ton kommt; Lied/Klang ausgeblendet (`body.impMit`).
      Kopfzeile: Modus-Knöpfe am PC/iPad quer in einer Zeile, „Anleitung“ in der Titelzeile links neben „⛶ Vollbild“. Sicherung vor diesem Umbau: Branch `stabil-v9`.
      **Menü „💾 Meine Lieder“** (5. Modus `lieder`, Knopf nach „Akkorde einspielen“): nur der Bereich Meine Lieder (Alle herunterladen, Datei hochladen,
      je Lied Auswählen/Umbenennen/Herunterladen/Löschen) – nicht mehr unter dem Einspielen.
      **Wunsch:** In „Lied einspielen“ und „Akkorde einspielen“ nur Klaviatur bzw. Akkord-Übersicht und die **Klangauswahl** zeigen –
      kein Lied/Aufstellung/Hall, keine Spielarten (CSS `body.einspielen #hauptLeiste > :not(#klangLabel)`). Spielart-Knöpfe heißen „SW spielt Melodie / Akkorde“, „Feste SW-Reihenfolge“, „Feste SW-Töne / Akkorde“.
      **Kein Markier-Menü am iPad:** `user-select:none` + `-webkit-touch-callout:none` auf `body`, Kontextmenü unterdrückt (nur Eingabefelder ausgenommen).
      **Gestaltung:** nicht aktive Knöpfe und alle Auswahlfelder haben einen zarten gelben Rand (1,5 px, `--gold`) – Wunsch Nutzer.
      Bei „SW spielt Melodie / Akkorde“ ist das Notenband **ausgeblendet** (jeder darf – Bühne größer); bei Akkordfolgen bleibt es (Akkordnamen).
      **Notenband in Zeilen** (03.12.2026, Wunsch Nutzer – das Mitlaufen der Reihe war irritierend): alle Kugeln stehen fest in mehreren Zeilen über die ganze Breite (`#band.zeilen`, `bandGroesse()` wählt die kleinste Zeilenzahl mit Kugeln ≥ 30 px, Handy ≥ 22 px, max. 56/40 px; Größe in `--k`, Abstand `--g`), nur die Markierung wandert; **gespielte Töne verschwinden** (`.fertig{opacity:0}`, Platz bleibt – Wunsch Nutzer). Ode an die Freude (62 Töne): PC 2, iPad quer 3, iPad hoch 4 Zeilen. Früher: Reihe lief mit (seitenweises Springen war auch schon verworfen). Sicherung davor: Branch `stabil-v11`.
      **Schalter „👥 Figuren ausblenden/einblenden“** (03.12.2026, Wunsch Nutzer) oben rechts auf der Bühne (`#figurKnopf`, `st.figurenAus`, Klasse `body.ohneFiguren`): Figuren weg, nur Notenreihen – Kugeln so groß, wie Breite und freie Höhe erlauben (max. 110 px, Handy 64), Zeilenabstand 75 % der Kugel (`--rg`). Notenband bleibt dann auch bei „SW spielt Melodie“ sichtbar. Der Schalter sitzt (Wunsch Nutzer) in der Knopfreihe neben „Start“ (`#ansichtKnoepfe`), im Vollbild wird die Gruppe per JS an `body` gehängt → unten mittig zwischen „Von vorne“ und „Vollbild aus“.
      **Markierung: immer der aktuelle (gerade gespielte) Ton** (04.12.2026, Wunsch Nutzer – Umschalter `#anzeigeKnopf` wieder entfernt, `anzeigeArt()` liefert fest `aktuell`; den nächsten Ton sieht man an der Reihe, gespielte verschwinden). Früher: Mitspielen markiert `pos` bzw. `pos-1`, Vorspielen `pos` bzw. `pos+1` (in `bandZeigen`). **„▶ Lied vorspielen“** (`#vorspielKnopf`, erster Knopf in `#ansichtKnoepfe`, Wunsch Nutzer): ruft `start()` in jedem Modus, danach `nachVorspielen()` (Mitspielen wieder ab Ton 1); während des Spielens „■ Vorspielen stoppen“; bei Improvisieren ausgeblendet. Im Vollbild sitzt die Knopfgruppe zwischen „Von vorne“ und „Vollbild aus“ (`left/right:190px`), unter 1000 px Breite eine Reihe darüber. **Vollbild-Leiste** (03.12.2026, Wunsch Nutzer): `#vollLeiste` (fixed unten, `justify-content:space-evenly`) – beim Vollbild werden „↺ Von vorne“, die Gruppe (`display:contents`) und „✕ Vollbild aus“ hineingehängt und danach zurückgestellt; kurze Beschriftungen „▶ Vorspielen“, „👥 Figuren aus/an“, „⏭ Nächster Ton“/„🔊 Aktueller Ton“; unter 900 px kleinere Schrift → iPad hoch/quer, PC, iPhone quer eine Reihe. Hauptseite: kein „↺ Von vorne“ beim Mitspielen (`vonVorneZeigen`). **Die drei Knöpfe (Vorspielen, Figuren, Markierung) gibt es nur im Vollbild** (Wunsch Nutzer 03.12.2026: `body:not(.vollbild) #ansichtKnoepfe{display:none}`); „Figuren ausblenden“ wirkt nur im Vollbild, auf der Hauptseite sind die Figuren immer da.
      **Keine Kopfsteuerung mehr** (04.12.2026 eingebaut, am selben Tag auf Wunsch wieder entfernt – „in der Band brauchen wir keine Kopfsteuerung, nur im Kopf-Keyboard“; Stand mit Kopfsteuerung: Branch `stabil-v16`). Nicht wieder einbauen.
      **Bühnenhöhe** passt sich per JS (`buehneAnpassen`) dem freien Bildschirm an – alle Figuren ohne Scrollen (Wunsch iPad). **⛶ Vollbild** = Klasse
      `body.vollbild`: nur Notenband + Bühne (+ echtes Vollbild, wo möglich; iPhone nur Bühnenansicht), Knopf „↺ Von vorne“ unten links (gleiche Reihe/Art, `vonVorne()`: Mitspielen → Lied wieder ab erstem Ton/Akkord, Vorspielen → neu vorspielen; nicht bei Improvisieren/Einspielen; in der Normalansicht ist es der Start-Knopf der Leiste), Knopf „✕ Vollbild aus“ unten rechts (nicht oben – liegt sonst in den Noten; hellblau #3f8ee8 wie „⛶ Vollbild“ – Wunsch Nutzer 04.12.2026; früher dunkelblau #243052, kein grelles Gelb); der Knopf „⛶ Vollbild“ steht in der Titelzeile ganz rechts (Titel links, Modus-Knöpfe darunter) und ist hellblau wie SW5 (#3f8ee8), Esc;
      **Kein echtes Vollbild auf iPad/iPhone** (nur am PC): Safari zeigt sonst bei jedem SW-Druck die Warnung „Eingabe im Vollbildmodus“
      (SW = Bluetooth-Tastatur). Im Vollbild ist die Seite festgestellt (`position:fixed`, touchmove unterdrückt) – sonst wackelt am iPad die Bühne beim Antippen der Figuren. **Zoom-Sperre im Vollbild** (Safari zoomt sonst trotz touch-action): `gesturestart/-change` + `dblclick` unterdrückt, Zwei-Finger-touchmove immer unterdrückt, Viewport `maximum-scale=1, user-scalable=no` nur im Vollbild (`zoomSperre`), überall `touch-action:manipulation`. In Einspiel-/Einstell-Modi (`body.einspielen`) darf im Vollbild nur `.wrap` senkrecht rollen, wenn der Inhalt nicht passt (iPhone) – die Klaviatur rollt nie. Anlass: Bildschirm wurde beim Einspielen im Vollbild plötzlich größer. Ohne Safari-Leiste: App zum Home-Bildschirm hinzufügen (manifest `standalone`, `apple-mobile-web-app-capable`).
      **Sprache Deutsch/English:** Knopf „🌐 English“ / „🌐 Deutsch“ in der Titelzeile (links neben „Anleitung“), `st.sprache`, Wechsel lädt die Seite neu.
      Namen (Instrumente, Skalen, Akkordarten, Grundtöne, Schlagzeug/Geräusche, Rubriken, Liedtitel `LIED_EN`, Tonnamen C4) werden im Block `if(EN)` übersetzt;
      alle Sätze/Knöpfe/Meldungen über die Wörterliste `UE` (genaue Texte) und `UE_RE` (zusammengesetzte Texte) + MutationObserver. **Neuer deutscher Text in der App → dort die englische Fassung ergänzen.**
      **Audio-Sitzung (28.11.2026):** überall `ambient` – **auch am iPhone soll GarageBand im Hintergrund laufen** (Wunsch Nutzer; `playback` am iPhone wurde ausprobiert und zurückgenommen, weil es GarageBand stoppt). Folge: Stummschalter muss aus sein (sonst nur Ton über Bluetooth-Box) → am iPhone bei **jedem Start** Hinweis zum Stummschalter, am iPad nur einmal. Gilt genauso für Trommelball und Musikkompass. Beides zugleich (mischen UND trotz Stumm hörbar) erlaubt iOS Web-Apps nicht.
      **Immer mit GarageBand mischen** (Wunsch Nutzer, Schalter entfernt): `sitzung()` setzt `navigator.audioSession.type='ambient'` – andere Musik läuft weiter, aber bei „Stumm“ (Glocke im Kontrollzentrum / Schalter am iPhone) ist die Band nicht zu hören → einmaliger Hinweis beim ersten Ton auf iPad/iPhone (`stummHinweis`, Speicher `whacker-band-stummhinweis`).
      **Offline:** `whacker-band/sw.js` (Service Worker) speichert App, `lieder.js` und alle Klänge (≈ 21 MB). Bei neuen Dateien
      oder neuer `lieder.js?v=…`-Nummer die Liste und `VERSION` in `sw.js` anpassen.
      **Offline sicher (seit v38):** Update nur „alles oder nichts“ (3 Versuche je Datei, sonst bleibt die alte vollständige Fassung);
      die Seite schickt bei Internet `pruefen` an den Service Worker → fehlende Dateien werden nachgeladen. Fehlgeschlagene Klänge werden beim nächsten Ton erneut geladen.
      Anlass: Nutzer hatte nach WLAN aus + GarageBand-Wechsel keinen Ton mehr (halb gefüllter Speicher nach Update).
      Eine Jarvis-Sprachsteuerung (Web Speech API) wurde ausprobiert und auf Wunsch wieder entfernt – nicht erneut einbauen.
      **Riffs „Ohr“ / Workshop-Kapitel 1 „Melodie üben“** (01.12.2026, auf Branch `riff-kapitel1-melodie-ueben` gebaut, am selben Tag in `main` übernommen; Sicherung davor Branch `stabil-v10`): Band ist fernsteuerbar (`../riff-steuerung.js?v=2`, Kürzel `band`, Block „Riffs Ohr“ am Ende des Skripts):
      `lied_waehlen`, `melodie_lesen` (Vorlage = wie beim Vorspielen: SW je Ton `figFuer`, Zeit), `vorspielen` (wartet bis Ende), `nachspielen_aufnehmen` (schaltet auf Mitspielen/Feste SW-Töne + Alle jederzeit, nimmt jede Taste/Berührung über die umhüllte `spielerTon` auf,
      Ende nach Stille; Vergleich `vergleichen()`: Tempo der Gruppe 0,6–1,6 suchen, dann Abgleich (Needleman-Wunsch mit Zeitkosten) → je SW richtig/im Takt/zu früh/zu spät/ausgelassen/falsch, Toleranz 40 % Schlag, min. 0,26 s; früheres Aufhören = „nicht mehr gespielt“, kein Fehler),
      `testmodus` (Knöpfe 1–5 unten + 🤖 Probe-Spieler fehlerfrei/wenige/viele; Knopf „🧪 Testmodus“ in der Mitspiel-Leiste, `?test`). Anzeige: Banner „🎤 Jetzt seid ihr dran!“ + Ergebnis „So habt ihr gespielt“. Befehle mit `stille:true` warten in Riff, bis er fertig gesprochen hat.
      **Ton-Freigabe (01.12.2026, Fehler: Band „spielte“ in Riffs Rahmen stumm und holte alles erst beim nächsten Tippen nach):** Browser (v. a. Safari) lassen den AudioContext erst nach einem Tippen IN der Seite laufen.
      Band stellt `window.__tonFrei()` bereit; Riff ruft es bei jedem echten Tippen/jeder Taste bei sich synchron auf (`tonImRahmenFrei`). `vorspielen` prüft vorher `tonSicherstellen()` – noch gesperrt → großer gelber Knopf „🔊 Einmal hier tippen“ + Fehlermeldung an Riff,
      zweiter Aufruf wartet bis 30 s aufs Tippen. Test mit nachgebildeter Sperre: Scratchpad `kap1/test-ton.js` (ohne / riff-tipp / band-tipp).
    - `band-kopf/` – **Kopf-Keyboard** (**nur im privaten Bereich verlinkt** – Wunsch Nutzer 04.12.2026: in `apps.js` `privat: 1` → nicht auf der Übersicht, Anleitung `app.html?id=band-kopf` bleibt; Eintrag mit `link: /band-kopf/` in der verschlüsselten Privat-Liste; Seite `noindex`; früher „SoundWhacker Band Kopfsteuerung“, am 04.12.2026 umbenannt – **Ordner bleibt `band-kopf/`**, Sicherung davor Branch `stabil-v15`; eigenständige Kopie der Band, Sicherung der Band davor Branch `stabil-v14`).
      **Keine Figuren mehr** (Wunsch Nutzer): SVG-Figuren nur versteckt (Logik `F`/`spielerTon` bleibt). Spielen-Seite = **echte schwarz-weiße Klaviatur** `#tasten` (Wunsch Nutzer 04.12.2026: „wie ein richtiges Klavier, nicht so bunt“ – eine bunte Boomwhacker-Fassung wurde am selben Tag verworfen, nicht wieder einbauen): Tonumfang tiefster–höchster Liedton (Ränder weiß), Liedtöne beschriftet, **keine SW-Nummern 1–5 auf den Tasten** (Wunsch Nutzer 04.12.2026); **Akkorde** = Klaviatur über alle Dreiklangtöne (`akkDrei` = `akkToene` ohne tiefen Bass) (keine Akkordnamen-Reihe darüber); der klingende Akkord macht **alle seine Tasten grün** (Wunsch Nutzer), Taste des nächsten Akkords antippen = Akkord spielt. Improvisieren = **nur die Tasten der eingestellten Tonart/Skala** (`impToene()`, beschriftet; Taste = dieser Ton, SW/Kopf = Zufallston aus der Skala, dessen Taste wird grün); „Improvisation einstellen“ hat Klang + Hall (Kasten `#klangLabel` wie beim Einspielen) und Tonart, Skala, **Oktave** (`#impOktave`, `st.imp.okt` −2…+2, sehr tief … sehr hoch, Wunsch Nutzer), Anzahl Töne (kein Instrument je SW – Instrument = `st.klang`; Klang auch auf der Hauptseite bei 🎲) – Wunsch Nutzer 04.12.2026. **„▶ Spielen“** steht groß und mittig unter den drei Wahl-Knöpfen (`#spielZeile`; in den Einstell-Bereichen unter dem jeweiligen Kasten), nicht mehr in der Titelzeile; Modus-Knöpfe mit Abstand zur Titelzeile und größer (72 px hoch, gelber Rand = einstellen); die drei Wahl-Knöpfe `#kWahl` **grün** (#46b37b Rand, gewählt grün gefüllt = spielen) – Wunsch Nutzer. Akkord-Knöpfe beim Einspielen zeigen nur den Akkordnamen (kein „SW1“). **Keine Akkordreihe** über der Klaviatur auf der Spielen-Seite (`#akkReihe` immer `hidden`, Wunsch Nutzer 04.12.2026 – nicht wieder einbauen). Beim Einspielen Knopf **„⌫ Letzten Ton/Akkord löschen“** (`#recZurueck` neben „Aufnahme“, beim Aufnehmen und danach, `recNoten()` rechnet neu; Wunsch Nutzer); **keine Bemerkung** „… Töne aufgenommen“ (`#recInfo` versteckt); stattdessen die aufgenommenen Töne/Akkorde als **kleine Kugeln** mit Tonnamen (`#recKugeln`, letzte grün, antippen = Ton hören; keine Notenwerte – Wunsch Nutzer); Knopf **„● Weiter aufnehmen“** (`#recWeiter`, grün, nach der Aufnahme: hinten weiter aufnehmen statt neu, neuer Ton schließt mit kleiner Pause an – `rec.weiter`; Wunsch Nutzer). **„▶ Anhören“** markiert die gerade klingende Kugel (`.spielt`, groß, grün) und lässt die Taste(n) der Einspiel-Klaviatur grün aufleuchten und nach unten gehen (`HOER`, `hoerZeige()` aus dem `ton`-Wrapper; Wunsch Nutzer). **Keine Erklärtexte** auf Hauptseite und in den Einstell-Bereichen (`#info` versteckt, Hinweis-Absätze entfernt). **Kleine Klaviatur** wie ein echtes Keyboard (weiße Taste max. 96 px breit, Höhe 4,2 × Breite, mittig, in `buehneAnpassen`). **Markiert ist immer der aktuelle (zuletzt gespielte) Ton/Akkord – grün, bleibt bis zum nächsten** (Wunsch Nutzer: nicht den nächsten zeigen; `tastenNaechst` nimmt `pos-1`, beim Vorspielen `pos`), **klingende Taste grün** (Wunsch Nutzer); jeder Ton startet eine **Anschlag-Animation** (`anschlag()` per `el.animate` – CSS-Keyframes waren am iPad nicht zu sehen; Taste kippt deutlich nach unten und federt zurück, 340 ms, auch bei mehrmaligem Drücken derselben Taste, bewusst auch bei „Bewegung reduzieren“). Im Kopf-Kästchen **kein Hinweistext** mehr („Nicken … = nächster Ton“ entfernt, `kopfHinweis()` liefert leer; nur noch Meldungen wie „Kein Gesicht erkannt“), Knopf **„⌖ Mitte neu setzen“ rot** (#e5484d) – Wunsch Nutzer. **👆 Touchpad** (04.12.2026, Wunsch Nutzer, Knopf `#touchKnopf` neben „😶 Kopf“): ganzer Bildschirm = eine Taste (`#touchPad`, fixed, z 9000, grüner Rand, Welle beim Tippen); jedes Tippen = `naechsteFig()` → `spielerTon`, klingt bis Finger hoch; **mehrere Finger = ein Finger** (Wunsch Nutzer: Ton nur beim ersten Finger, aus erst wenn alle oben sind – `TP.finger` Set, `TP.halt`); **Beenden nur durch 1,5 s Halten** von „✕ Touchpad aus (halten)“ oben rechts (rot, Balken füllt sich) oder Esc – damit Kinder es nicht aus Versehen beenden; solange das Touchpad an ist, sind die unteren Knöpfe (Von vorne, Vorspielen, Kopf, Touchpad, Zurück) ausgeblendet (`html.tpAn #vollLeiste`). Seite steht beim Touchpad fest (`html.tpAn` fixed/overscroll none, touchstart/-move/gesture auf `#touchPad` mit preventDefault – Wunsch Nutzer: „Bildschirm wackelt, ich kann wegwischen“); iPad-Systemgesten (4–5 Finger, Home) kann eine Web-App nicht sperren → Anleitung nennt „Geführter Zugriff“. **🎹 Live spielen Touch** (04.12.2026, Wunsch Nutzer – Name „Live spielen Touch“, nicht „Live spielen“; Knopf `#liveKnopf` neben Touchpad, nur bei Improvisieren): Bildschirm nur mit großer Klaviatur wie beim Touchpad (`html/body.liveAn`: Seite fest, untere Knöpfe + Kopf-Kästchen weg, weiße Taste bis 220 px breit, Tasten so hoch wie möglich, 96 px Platz oben), Beenden nur durch 1,5 s Halten von „✕ Live spielen aus (halten)“ oben rechts (`#liveAus`, rot) oder Esc, Finger gleitet über die Tasten = jede neue Taste klingt, die vorige hört auf (`LIVE`, `pointermove` + `elementFromPoint`); schaltet Touchpad aus und umgekehrt. **😶 Live spielen Kopf** (04.12.2026, Wunsch Nutzer, Knopf `#liveKopfKnopf`, `live(true,'kopf')`, `html.liveKopf`): gleicher Vollbild-Modus, startet die Kamera (falls aus; beim Beenden wieder aus – `LIVE.kopfVonLive`), große **Note** ♪ `#kopfZeiger` (Wunsch Nutzer: kein Mauszeiger, sondern eine Note; schwarz mit weißem Rand, 96 px, Mitte = Position; SVG, `toggleAttribute('hidden')` – `.hidden` wirkt bei SVG nicht!) auf 60 % Tastenhöhe; `KOPF.px` (Kopf links/rechts, geglättet, Empfindlichkeit = Kopf-Regler) = Position über die ganze Klaviatur (`lkZeiger`, Taste per `elementsFromPoint`), neue Taste klingt, vorige hört auf (`LKH`); kein „nächster Ton“ per Kopf in diesem Modus; Regler grob–fein regelt hier immer links/rechts (`kopfReglerNick()`; Fehler: bei gespeichertem „Nicken“ änderte er nur die Nick-Empfindlichkeit und wirkte nicht); Kopf-Kästchen klein oben links (nur Empfindlichkeit, Mitte neu setzen, Meldungen). Test: `?test` → `window.__lk(px,true)`. **🥁 Backing-Track G-Dur** (04.12.2026, Wunsch Nutzer „Studioqualität“, freie Tracks im Netz hatten keine passende Lizenz → selbst gebaut): Ordner `band-kopf/backing/` (`g-dur-80/95/110.mp3`, 16 Takte G–D–Em–C, nahtlose Schleife, LIESMICH.md); gebaut im Scratchpad `backing/` (`komp.py` = MIDI-Stems mit Humanisierung, fluidsynth + GeneralUser GS, `mix.py` = EQ, Kompressor, Hall, Nachhall vorne eingerechnet, −17 LUFS). Knopf `#btKnopf` („▶ Backing-Track starten“ / „■ Backing-Track stoppen“ – Wunsch Nutzer: starten, nicht laden) auf der Spielen-Seite nur bei Improvisieren (stellt Tonart auf G + Dur-Pentatonik, falls nötig), in „Improvisation einstellen“ Tempo `#btTempo` (`st.imp.bt`), Lautstärke `#btLaut` (`st.imp.btLaut`), „▶ Probe hören“; bei Touchpad und Live spielen zusätzlich Knopf `#btOben` oben direkt links neben dem roten Halte-Knopf (z 9600, Wunsch Nutzer; wenn das Kopf-Kästchen im Weg ist – iPhone – unter dem roten Knopf); **beim Improvisieren auf der Spielen-Seite klingt erst etwas, wenn der Backing-Track läuft – nur wenn G-Dur eingestellt ist (Grundton G + Dur/Dur-Pentatonik); andere Tonarten klingen sofort** (Wunsch Nutzer; `impWartet()` im `ton`-Wrapper und in `tastenHalten`, sonst blinkt der Start-Knopf – `btHinweis()`); läuft direkt in `ctx.destination` (nicht durch Hall/Kompressor), stoppt beim Zurück, startet nach `tonNeu()` neu; im Service Worker gespeichert. **😶 Kopf = Vollbild** (04.12.2026, Wunsch Nutzer): Kopf an → `html.kopfVoll` (`kopfVollZeigen()`, nur ohne Live spielen) wie Touchpad/Live: Seite fest, untere Knöpfe weg, große Klaviatur unter dem Kopf-Kästchen (oben links, mit allen Kopf-Einstellungen, ohne Ausblenden-Knopf), Kästchen im Vollbild (auch Live Kopf) 310 px breit, alles mittig, mehr Abstand, „Mitte neu setzen“ 88 % breit mittig, Knöpfe ohne Zeilenumbruch – Wunsch Nutzer; roter Halte-Knopf `#kopfAus` „✕ Kopf aus (halten)“ (1,5 s oder Esc), beim Improvisieren `#btOben` daneben. **Der untere Knopf `#btKnopf` ist immer versteckt** (Backing-Track nur oben in Touchpad/Kopf/Live); die G-Dur-Sperre `impWartet()` gilt darum nur in diesen drei Modi. **Lage `#btOben`** (Wunsch Nutzer): Kopf + Live Kopf = genau in der Mitte oben, Touchpad + Live Touch = ganz links oben; passt es nicht (iPad hoch, iPhone) → unter den roten Knopf. **Verlassen von Touchpad/Live/Kopf (roter Knopf, Esc) schaltet den Backing-Track aus** (`btAusBeimVerlassen()`, Wunsch Nutzer). **Kopf hält den Ton:** jede Kopfbewegung spielt den nächsten Ton/Akkord, der klingt (und bleibt grün), bis die nächste Bewegung kommt (`KOPF.halte`, `kopfLoslassen`, `tastenHalten`/`tastenFrei`) – Wunsch Nutzer, damit lange Töne gehen; Finger halten genauso bis zum Abheben (`ton`/`schlag` umhüllt). Mehr als 5 Töne: nur der richtige Ton bringt das Lied weiter, andere klingen frei. **Ton nach App-Wechsel** (04.12.2026, Fehler: GarageBand-Backing-Track gestartet, zurück → stumm): `audio()` läuft bei **jeder** Berührung/Taste (capture), setzt `ambient` neu, setzt fort; ist der Context `interrupted` oder hängt nach dem Laufen weiter → `tonNeu()` baut ihn im selben Tippen neu (Klänge bleiben, AudioBuffer gelten weiter); dazu Fortsetzen bei visibilitychange/pageshow/focus. Kopf allein kann den Ton nicht wecken (braucht ein Tippen/eine Taste). Gilt evtl. auch für die Band. **👀 Augensteuerung** (05.12.2026, Wunsch Nutzer, wie MIGA; Sicherung davor Branch `stabil-v19`): im Kopf-Kästchen Zeile `#kopfTeilZeile` „😶 Kopf | 👀 Augen“ (`KOPF.einst.teil`, geteilt über `whacker-band-kopf`), darunter wie beim Kopf „↔ Links/rechts | ↕ Hoch/runter“ (gleiche Einstellung `richtung`, bei Augen heißt „Nicken“ „Hoch/runter“ – Wunsch Nutzer); kein Kamerabild (wie Kopf). Blick links/rechts = Pupille im Auge (Augenwinkel 33/133 + 362/263, Iris 468/473), `tx=.5-(blick-g0)*gain*KOPF_AUGEN` (0,28); hoch/runter = Blendshapes eyeLookDown − eyeLookUp, `dy=(blickY-gy0)*2,5/nick`; Blinzeln (Blendshapes, `outputFaceBlendshapes:true`) zählt nicht; gilt für Kopf-Vollbild und Live spielen Kopf (Knöpfe heißen dann „👀 Augen“, „👀 Live spielen Augen“, „✕ Augen aus (halten)“). Test ohne Gesicht: `?test` → `window.__KOPF.face` durch Attrappe ersetzen (Scratchpad `augen.js`). `kopfBoxPlatz()`: auf schmalen Bildschirmen rutscht das Kopf-Kästchen unter roten Knopf/Backing-Track-Knopf. **Einstell-Knöpfe eingeklappt** (05.12.2026, Wunsch Nutzer; Sicherung davor Branch `stabil-v18`): Knopf `#einstKnopf` „⚙ Einstellungen ▾“ (in der Titelzeile, `.top.zu` klappt `.modi` per max-height/opacity sanft zu); beim Öffnen zu, in Einstell-Bereichen offen (Knopf dort versteckt), beim Zurück wieder zu (MutationObserver auf `body.einspielen`). **Beim Öffnen immer Jingle Bells** (Wunsch Nutzer): `st.lied_lied='lied:jinglebells'`, `st.lied_akk='akk:jingle'` (neue erste Akkordfolge in `AKK_DEMOS`: C C C C F C D7 G7 | C C C C F C G7 C, SW1–4 = C, F, G7, D7). **„↩ Zurück“ stoppt das Vorspielen** (05.12.2026, Wunsch Nutzer: `vollbild(false)` ruft bei `laeuft` `stopp(); nachVorspielen()` – wie der Stopp-Knopf). **Kein Stummschalter-Hinweis** (05.12.2026, Wunsch Nutzer): `stummHinweis()` kehrt sofort zurück – die Meldung „🔔 Kein Ton? Stummschalter …“ erscheint im Kopf-Keyboard nie (in der Band bleibt sie). Ebenso keine Meldung „✓ Jetzt auch ohne Internet spielbar“ (Offline-Speicher funktioniert weiter, nur still). **Kopf und Augen getrennt** (05.12.2026, Wunsch Nutzer): eigener Knopf `#augenKnopf` „👀 Augen“ neben „😶 Kopf“ (Lied, Akkorde, Improvisieren); Klick setzt `kopfTeil('augen')` bzw. `('kopf')` und startet; die Umschaltzeile `#kopfTeilZeile` im Kästchen ist versteckt; „😶 Live spielen Kopf“ nutzt immer den Kopf (kein Live spielen Augen mehr). Improvisieren-Reihenfolge (Wunsch Nutzer): Kopf · Live Kopf · Augen · Touchpad · Live Touch · Zurück. **Knöpfe heißen kurz „🎹 Live Touch“ und „😶 Live Kopf“** (ohne „spielen“, Wunsch Nutzer 05.12.2026). **„↺ Von vorne“ nur oben in Touchpad/Kopf** (05.12.2026, Wunsch Nutzer): unten auf der Spielen-Seite ist `#vonVorne` immer aus; bei Lied/Akkorde zeigt `#btOben` im Touchpad und im Kopf-Vollbild „↺ Von vorne“ (`dataset.vv`, Klick → `vonVorne()`), gleicher Platz wie der Backing-Track-Knopf beim Improvisieren (Touchpad links, Kopf Mitte, schmal unter dem roten Knopf). **Improvisieren-Spielseite = nur 5 Knöpfe** (05.12.2026, Wunsch Nutzer): bei `body.vollbild.impMit` ohne Touchpad/Live/Kopf-Vollbild ist `#buehne` unsichtbar (visibility, Maße bleiben), **Klang + Hall (`#spielOben`) bleiben oben** (Wunsch Nutzer); `#vollLeiste` senkrecht mittig, Knöpfe 440 px breit, 68 px hoch, Reihenfolge per `order`: 😶 Kopf · 😶 Live spielen Kopf · 👆 Touchpad · 🎹 Live spielen Touch · ↩ Zurück (unter 520 px Höhe: Leiste von 94 px bis unten, Knöpfe teilen sich die Höhe). In Touchpad/Live/Kopf bleibt die Klaviatur. **Kopf und Augen starten immer ganz fein** (06.12.2026, Wunsch Nutzer): `kopfStart()` setzt `KOPF.einst.gain=34`, `nick=.65` (= Regler 100 rechts) und speichert – auch bei Live Kopf; während des Spielens darf man den Regler verstellen, beim nächsten Start ist er wieder fein. **Kein Titel oben** (05.12.2026, Wunsch Nutzer): `.top h1` (Symbol + „Kopf-Keyboard“) nur noch für Bildschirmleser (visuell versteckt); oben links 🌐 English (Sprach-Knopf **ganz links, ohne gelben Rand**, Wunsch Nutzer), oben rechts Anleitung, darunter mittig „⚙ Einstellungen“ (Zeilenumbruch per `.top::before{order:2;flex-basis:100%}`). **Wahl-Knöpfe starten direkt** (05.12.2026, Wunsch Nutzer; Sicherung davor Branch `stabil-v20`): Antippen von 🎵 Lied spielen / 🎸 Akkorde spielen / 🎲 Improvisieren = `wahlSetzen()` + `$('vollbild').click()`; Pille „▶ Hier tippen zum Spielen“ entfernt; **die drei Knöpfe `#kWahl` sitzen IM Logo-Rahmen** unter der Grafik (Wunsch Nutzer: „in das Logo rein“; `#logoMitte` max. 900 px breit, ist selbst kein Knopf mehr, **keine grünen Pfeile mehr links/rechts im Logo** (Wunsch Nutzer, `.lgPfeil` entfernt), `#spielZeile` hängt im Mitspiel-Modus hinter `#logoMitte`). **Logo = Spielen-Knopf** (05.12.2026, Wunsch Nutzer; Sicherung davor Branch `stabil-v17`): auf der Hauptseite ist `#spielZeile` ausgeblendet (`body:not(.vollbild):not(.einspielen)`), `#logoMitte` ist `role=button` (Klick/Enter/Leertaste → `$('vollbild').click()`), grüner pulsierender Rahmen, animierte grüne Doppelpfeile links/rechts (`.lgPfeil`) und Pille „▶ Hier tippen zum Spielen“ (`#logoTipp`); Abstand über dem Logo = Abstand darunter (`#hauptLeiste` margin 0 auf der Hauptseite, Logo margin-top 30 px bzw. 12 px unter 700 px – Wunsch Nutzer); in den Einstell-Bereichen bleibt „▶ Spielen“ unter dem Kasten. **Hauptseite mit großem Logo** (04.12.2026, Wunsch Nutzer): Lied/Klang/Hall auf der Hauptseite ausgeblendet (`body:not(.vollbild):not(.einspielen) #kfLied, #klangLabel`), dafür `#logoMitte` (Inline-SVG vor `#kWahl`: Klaviatur mit grüner Taste, blauer Kopf mit Pfeilen links/rechts, schwingt leicht, Noten in SW-Farben; ohne Text, Bewegung aus bei „Bewegung reduzieren“). In den Einstell-Bereichen bleibt der Klang-Kasten. **Lied · Klang · Hall über der Klaviatur** (04.12.2026, Wunsch Nutzer): `vollbild()` hängt die echten Felder `#kfLied` und `#klangLabel` in die Reihe `#spielOben` (vor `#buehne`) und beim Zurück wieder in `#hauptLeiste`; bei Improvisieren nur Klang + Hall (`body.impMit #kfLied` aus); in Touchpad/Live/Kopf-Vollbild ausgeblendet; Hall ohne Erklärtext; Felder geben nach der Wahl den Fokus ab (sonst würden SW-Tasten 1–5 die Auswahl ändern). Hallregler `#hall` hat eigenes Ziehen per Pointer (setPointerCapture) und `#spielOben` ist vom touchmove-Sperren im Vollbild ausgenommen (Fehler: ließ sich dort nicht bedienen; Test mit echten Touch-Ereignissen per CDP, Scratchpad `kk42.js`). **Keine Notenkugeln** auf der Spielen-Seite (`body.vollbild #band` aus), kein „Figuren/Tasten aus“, keine Aufstellung. Klaviatur beim Einspielen normal schwarz-weiß. Gleicher Code wie `whacker-band/index.html` (bei Fehlerkorrekturen in der Band prüfen, ob sie auch hier hingehören), aber **Einstell-Hauptseite**:
      oben 4 Knöpfe Lied einspielen · Akkorde einspielen · Improvisation einstellen · Meine Lieder (Vorspielen/Mitspielen-Knöpfe ausgeblendet; aktiven Knopf nochmal tippen = zurück), darunter mit Abstand 3 Kästchen Lied | Klang + breiter Hallregler | Aufstellung (`.kFeld` im Gitter `#hauptLeiste`),
      darunter 3 große Knöpfe `#kWahl` 🎵 Lied spielen | 🎸 Akkorde spielen | 🎲 Improvisieren (`st.wahl`, `wahlSetzen()` klickt die versteckten Spielart-Knöpfe: fest + Alle jederzeit bzw. imp; Liedliste nach Wahl gefiltert, je Wahl eigenes Lied `st.lied_<wahl>`). Bühne nur im Spielen-Bildschirm.
      „⛶ Vollbild“ heißt **„▶ Spielen“**, „✕ Vollbild aus“ heißt **„↩ Zurück“**; Spielen-Bildschirm wie in der Band (Von vorne, Vorspielen, Figuren aus, 😶 Kopf …). Einstellungen in `band-kopf`, eigene Lieder geteilt (`whacker-band-lieder`), Kopf-Einstellungen geteilt (`whacker-band-kopf`).
      Eigener Service Worker (`sw-bandkopf-…`, löscht nur eigene Caches), GoatCounter `/band-kopf/`, Riff-Kürzel `bandkopf`, Symbol (05.12.2026 neu, Wunsch Nutzer) = blauer Kopf mittig oben mit weißen Pfeilen links/rechts über einer schwarz-weißen Klaviatur mit grüner Taste (wie das Logo der Hauptseite); PNGs per Playwright aus `icons/icon.svg` gerendert, Dateinamen `icons/kk-*.png` (06.12.2026 umbenannt, damit iPad/iPhone das neue Symbol statt des alten aus dem Zwischenspeicher laden; Home-Bildschirm-Symbol ändert sich erst nach Entfernen und neu Hinzufügen). Anleitung `anleitungen/band-kopf.md` (noch ohne englische Anleitung, noch ohne Kachel in `ki-betriebssystem/` – dort ist das Raster voll).
  - **Weihnachtslieder** (04.12.2026, Wunsch Nutzer): `tischharfe/lieder.js` hat die Gruppe `Weihnachten` (in `GRUPPEN` vor „Feste“) mit 29 Liedern (Stille Nacht, Jingle Bells, Morgen kommt der Weihnachtsmann + 26 neue: Alle Jahre wieder, O Tannenbaum, Ihr Kinderlein kommet, O du fröhliche, Leise rieselt der Schnee, Schneeflöckchen, Tochter Zion, Es ist ein Ros entsprungen, Vom Himmel hoch, Herbei o ihr Gläub'gen, Engel auf den Feldern singen, Freue dich Welt, We Wish You…, Deck the Halls, Hark the Herald, Away in a Manger, Good King Wenceslas, The First Noel, O Little Town of Bethlehem, O komm o komm Emmanuel, We Three Kings, The Holly and the Ivy, Up on the Housetop, Twelve Days, O Holy Night, In the Bleak Midwinter). Nur gemeinfreie Melodien (kein Zuckowski, kein „Last Christmas“ o. Ä.). Umgewandelt aus öffentlichen ABC-Noten mit eigenem Umwandler (Scratchpad `abc/abc2lied.py`, `baue.py`). Band und Kopf-Keyboard zeigen die Liederliste gruppiert: **🎄 Weihnachtslieder** (alphabetisch) · **🎵 Weitere Lieder** · **💾 Meine Lieder**; Tischharfe, Fagott, Smart Control gruppieren über `gruppe` selbst.
  - **Achtung:** `tischharfe/lieder.js` lädt auch SoundWhacker Spielen (Gemeinsame Melodie), das Fagott und die SoundWhacker Band.
    Wer Lieder ändert, ändert sie in beiden Apps – und erhöht in `SoundWhacker_Spielen.html`
    die Nummer bei `../tischharfe/lieder.js?v=…`, sonst bleibt dort die alte Liste im Speicher.
  - **Reihenfolge auf der Übersicht:** 1. SoundWhacker Band, 2. SoundWhacker Smart Control, 3. MIGA, 4. Smart Instruments, 5. Tischharfe (`ganzOben: 1–5` in `apps.js`, Wunsch Nutzer 22.11.2026),
    danach die übrigen nach Datum
    (neueste oben); Singen ganz unten (`ganzUnten: 1`). Die App **Atemklang** wurde auf Wunsch entfernt (Ordner und Eintrag gelöscht; steckt noch in der Git-Geschichte).
    Die Kacheln auf der Erklärseite `ki-betriebssystem/` stehen in derselben Reihenfolge.
    - `motion-watch/` – **Musikkompass** (26.11.2026, früher „Motion Watch“ – umbenannt auf Wunsch Nutzer, **Ordner bleibt `motion-watch/`**, GoatCounter-Pfad `/motion-watch/`).
      Symbol `motion-watch/icon.svg` = runde bunte Scheibe (10 Felder in Band-Farben) mit Kompassnadel; in `apps.js` als `bild`. Ansicht: Scheibe mit den Tönen der Skala, Zeiger am Rand, großer Tonname in der Mitte, Uhrzeit.
      **Bewegung `st.modus`** – nur noch zwei Arten: **🔄 `dreh`** (Standard) = Gerät liegt flach, z. B. auf dem Tisch am **E-Rolli**, und dreht sich mit, wenn der E-Rolli Kreise fährt –
      `alpha` (Gyro) relativ zur Mitte, 1 Umdrehung = alle Töne, Töne rundum (Ton 1 oben, im Uhrzeigersinn aufwärts); **↕ `vh`** = Neigen vorne/hinten (Handy wie eine Uhr am Handgelenk, `beta`, Bogen statt Kreis,
      ± `st.weit` 30/45/60°, Mitte = Haltung beim Einschalten, „⊕ Mitte“). Neues Feld = Ton (kleine Schwelle gegen Flattern), `st.richt` kehrt die Richtung um.
      **Auf Wunsch entfernt** (nicht wieder einbauen, stecken in der Git-Geschichte): „⭕ Im Kreis schieben“ (devicemotion), „↔ Neigen links/rechts“, „💪 Arm heben“. Alte Speicherstände mit diesen Arten → `dreh`.
      **Farben wie in der SoundWhacker Band** (rot #e5484d, lila #9b5de5, gelb #f2cf3a, grün #46b37b, blau #3f8ee8 – Wunsch Nutzer). Sicherung der ersten Fassung: Branch `stabil/motion-watch-v1.0`.
      Skalen `SKALEN`: Dur-/Moll-Pentatonik, Blues (Moll), Blues (Dur), Dur, Moll; Grundton C–H, 5–15 Töne, Instrumente aus `../tischharfe/klaenge/` (Samples 54–81 je 3 Halbtöne).
      **🎛 Synthesizer** (`SYNTHS`, Funktion `synth()`: im Browser erzeugt, keine Dateien): Synth-Lead, Trance-Pluck, Synth-Pad, Acid-Synth, 8-Bit Retro, FM-Glocke, Space-Synth (Echo), Synth-Orgel; in der Instrumentauswahl als eigene Gruppe.
      **„✕ App schließen“** (Wunsch Nutzer): Bewegung/Ton/Wake Lock aus, `ctx.suspend()`, `window.close()` versucht; sonst Endseite `#ende` („▶ Wieder starten“, „Zu meinen Musik-Apps“, Hinweis hochwischen) – echtes Schließen erlaubt Safari Web-Apps nicht.
      Standard A-Moll-Pentatonik, 10 Töne, Marimba. Auch antippen/streichen, Tasten/SW 1–9, Pfeile ↑↓. Bildschirm bleibt an (Wake Lock). Speicher `motion-watch`. Noch ohne Offline-Speicher und ohne Kachel in `ki-betriebssystem/`.
    - `trommelball/` – **Trommelball** (Entwurf aus einem Workshop, 26.11.2026): großer Ball mit 4 Flächen (links rot = SW1/Taste 1, oben orange = 2, rechts gelb = 3, unten grün = 4,
      auch Pfeiltasten). Jede Fläche spielt ein Schlagzeug-Instrument aus `../tischharfe/klaenge/schlag-<set>/55–84.mp3` (30 Instrumente, 6 Sets); Standard links Bassdrum, oben Snare,
      rechts Hi-Hat zu, unten Becken. „⚙ Flächen einstellen“ = je Fläche Instrument wählen, Speicher `trommelball`. Mehrere Finger gleichzeitig, Gleiten über Flächen spielt sie auch.
      **📱 Neigen** (Bewegungssensor, `deviceorientation`, iOS: `DeviceOrientationEvent.requestPermission()` beim Antippen): vorne = oben, hinten = unten, links, rechts;
      Mitte = Haltung beim Einschalten (Knopf „⊕ Mitte“), Schwelle `st.neigGrad` 15/25/35°, ein Schlag je Neigung, wieder bereit unter halber Schwelle; Querformat über `screen.orientation.angle` umgerechnet; weißer Punkt zeigt die Neigung.
      Sicherung vor dem Neigen: Branch `stabil/trommelball-v1.0`. Noch ohne Offline-Speicher (sw.js) und ohne Kachel in `ki-betriebssystem/`.
    - `akkord-gitarre/` – **Akkord-Gitarre** (29.11.2026, gebaut aus Issue #3): 5 Akkord-Knöpfe in SW-Farben (Tasten/SW 1–5, Anzahl 2–5), großer Akkordname + Griffbild (offene Griffe, sonst Barré E-/A-Form), Saiten zum Streichen,
      Grundton C–H × Dur/Moll/7/m7, Vorlagen (Lagerfeuer, Pop, Blues E, Moll, Weihnacht D), Anschlag Schlagen/Wechselschlag/Zupfen/Sanft, Klänge aus `../tischharfe/klaenge/` (Töne eine Oktave höher gespielt), Speicher `akkord-gitarre`. Noch ohne Offline-Speicher.
    - `beat-baukasten/` – **Beat-Baukasten** (29.11.2026, gebaut aus Issue #4, Wunsch „Beat-App für den Soundtracker“): Beat-Raster mit 5 Spuren in SW-Farben (Standard Bassdrum, Snare, Hi-Hat zu, Tom 4, Becken = 55/57/61/67/70 wie in der Band), 8 oder 16 Schritte,
      Tempo 50–180, Swing, 6 Schlagzeugsets aus `../tischharfe/klaenge/schlag-<set>/`, 9 fertige Beats (`MUSTER`). Tasten/SW 1–5 = Instrument sofort; Modus „⏺ Einspielen“ schreibt Schläge beim Laufen ins Raster. Leertaste Start/Stopp, Pfeile + Enter im Raster.
      **Austausch** („Soundtracker“ ist dem Bauer unbekannt – darum offene Formate): MIDI-Datei (Format 0, Kanal 10, GM-Noten in `GM`), Beat-Datei `.json`, lesbarer Code (`36 Bassdrum: x...x...`), Import von MIDI/JSON/Code,
      „📡 Live senden“ per BroadcastChannel `soundwhacker-beat` (Nachrichten `{typ:'beat', art, laeuft, tempo, beat}`; empfängt `beat-holen`, `beat-setzen`, `tempo`, `start`, `stopp`). Speicher `beat-baukasten`. Noch ohne Offline-Speicher.
    - `visitenkarte/` – **Digitale Visitenkarte** (Wunsch Nutzer, eigene Kachel auf der Übersicht, obwohl keine Musik-App): QR-Code enthält nur den Link
      `https://pati2018.github.io/visitenkarte/` (Fehlerkorrektur M, Bibliothek `qrcode.js` von Kazuhiko Arase, MIT, lokal). `?qr` = nur großer QR-Code zum Vorzeigen
      (Home-Bildschirm-Symbol startet dort, `start_url ./?qr`). „📇 Kontakt speichern“ = `patrick-schaefer.vcf` (vCard 3.0, UTF-8, CRLF).
      Daten: soundwhackers.de (groß, mit Band-Icon der fünf Figuren), Patrick Schäfer, Handy +49 178 5800773, pa.schaefer@schule.saarland, Band iband-saar.de.
      Bunter Verlauf Lila→Pink→Orange→Gelb, Equalizer-Deko, offline per `visitenkarte/sw.js` (`VERSION` bei Änderungen erhöhen). Kachel auch in `ki-betriebssystem/`.
  - In eigenen Repos (nur verlinkt):
    - Smart Instruments → Repo `pati2018/Gitarre`
    - SoundWhacker Smart Control und MIGA (Mimik, Gestik, Augensteuerung)
      → Repo `pati2018/soundwhacker-looper`
      Symbol von Smart Control auf der Übersicht: `icons/smart-control.svg`/`-192.png` = fünf Schieberegler in SW-Farben (wie die Regler der App) – keine Trommel. MIGA-Symbol: `icons/miga.svg` = das Logo aus der MIGA-App (Gesicht mit gelbem Rand und blauen Augen, grüne Hand, gelbe Noten) + Schriftzug „MIGA“ – keine Kamera.
- **Erklärseite** `ki-betriebssystem/index.html`: Schaubild „Mein KI-Betriebssystem für
  Musik-Apps“, oben auf der Übersicht verlinkt. Keine App, steht nicht in `apps.js`.
  Kommt eine neue App dazu, dort die App-Kachel (klickbarer Link) ergänzen.
- **Erklärseite** `ki-os/index.html`: allgemeines Schaubild „Mein KI-Betriebssystem“
  (Gedächtnis, Skills & Plugins, Connectors, Routinen). Von `ki-betriebssystem/` verlinkt
  und umgekehrt. Öffentlich: keine Noten-, Bewertungs- oder Prüfungs-Skills nennen.
- **Erklärseite** `ki-mensch/index.html`: „KI-Agent und Mensch“ – Menschenfigur, deren Körperteile den Bausteinen
  aus `ki-os/` entsprechen (Kopf = Verstand/Gedächtnis, Ohren = Auftrag, Können = Skills, Hände = Connectors,
  Gewohnheit = Routinen, Ergebnisse), dazu „Der Unterschied“. Verstand = Sprachmodell (z. B. Opus), Körper/Nerven = Harness (Claude Code, Farbe #b4236b).
  Von `ki-os/` verlinkt, gleiche Gestaltung, Hell/Dunkel.
  Darunter das **Erklärvideo** `ki-mensch/ki-agent-video.mp4` (2:51, Stimme ElevenLabs „Matilda“, Untertitel ins Bild
  eingebaut, Vorschaubild `ki-agent-video.jpg`). Gebaut aus einer animierten HTML-Seite (Playwright-Bilder + ffmpeg);
  ElevenLabs-Schlüssel liegt als Netzwerk-Geheimnis in der Cloud-Umgebung „MP3“ (Gratis-Plan wird über den Proxy gesperrt).
- **Claude Code baut Apps aus Issues** (29.11.2026, Wunsch Nutzer): Workflow `.github/workflows/claude-app-bauen.yml` (offizielle `anthropics/claude-code-action@v1`, **Agent-Modus mit festem `prompt`**,
  damit direkt auf `main` gepusht wird – im normalen @claude-Modus würde sie nur einen eigenen Zweig anlegen). Startet bei neuem Issue (oder Kommentar) mit „@claude“, **nur wenn der Absender
  der Repo-Besitzer ist** (`github.event.sender.login == github.repository_owner`; sonst könnte jeder Fremde die Seite ändern/Guthaben verbrauchen). Schritte: Kommentar „🛠️ … baut“ (`riff-status: in-arbeit`) →
  Claude Code (Modell `claude-opus-5-5`, max. 80 Runden, nur erlaubte Werkzeuge: Lesen/Schreiben, `gh issue view`, `git add/commit/push`) liest Issue + CLAUDE.md, baut die App in neuem Ordner, trägt sie in
  `apps.js`/Anleitung/README ein, pusht auf main, gibt per `--json-schema` `ordner/titel/kurz/erfolg` zurück → Schritt wartet bis zu 10 min, bis `https://pati2018.github.io/<ordner>/` antwortet,
  schreibt den Link als Kommentar (`<!-- riff-fertig: URL -->`) und schließt das Issue. Fehler → Kommentar `riff-status: fehler`. Neuer Kommentar mit „@claude“ = Nachbesserung derselben App.
  `concurrency` = immer nur ein Bau. **Braucht:** Repository-Secret `ANTHROPIC_API_KEY` und die installierte Claude GitHub App (beides vom Nutzer). Riff legt die Issues an (siehe `privat/CLAUDE.md`).
- **Riff-Fernsteuerung** `riff-steuerung.js` (Hauptverzeichnis, 29.11.2026, Wunsch Nutzer: Apps günstig und trotzdem sichtbar fernsteuern):
  einheitliche Steuer-Schnittstelle für Musik-Apps. Die App bindet `/riff-steuerung.js?v=1` ein (aus einem Unterordner `../riff-steuerung.js?v=1`) und ruft
  `RiffSteuerung.registriere({id, name, kuerzel, hinweis, befehle:[{name, beschreibung, parameter:{…JSON-Schema…}, aus:async(p,H)=>({text, ok})}], zustand:()=>({…})})`.
  Riff (privat) schickt Befehle per **BroadcastChannel „riff-steuerung“** + postMessage (Rahmen/Fenster), die App antwortet `riff-antwort` mit `ok`, `text`, `zustand`;
  aus der Befehlsliste macht Riff automatisch Werkzeuge `<kuerzel>_<befehl>`. Hilfen `H` = sichtbare Animation **in der App** (großer Zeiger 64 px, Schild 24 px, leuchtender Rahmen,
  Klick-Kreis, nachgebautes aufgeklapptes Menü, Regler wird gezogen): `H.klick(id,text)`, `H.druecke(id,text,ms)`, `H.waehle(select,wert,text)`, `H.regler(input,wert,text)`, `H.zeige`, `H.warte`, `H.sichtbar`.
  Befehle bedienen am besten die **echten Bedienelemente** (dann sieht man es und die App-Logik läuft normal). Animation an/aus + Tempo kommen von Riff mit jedem Befehl.
  **Neue App fernsteuerbar machen:** 1. Anleitung `anleitungen/<id>.md` lesen → sinnvolle Befehle wählen (5–12, kurze Beschreibungen, Parameter mit `enum`/`minimum`/`maximum`).
  2. Ids der Knöpfe/Regler/Auswahllisten im Code suchen. 3. Registrierung ans Ende der App-Seite (Muster: Smart Control, Repo `soundwhacker-looper`, Block „Riff-Fernsteuerung“).
  4. `zustand()` kurz halten (geht bei jeder Antwort an Claude). 5. In der App `version` in `apps.js` erhöhen. In Riff muss nichts geändert werden.
  Bei Änderungen an `riff-steuerung.js` die `?v=`-Nummer in allen Apps erhöhen (Service Worker der Apps speichern die Datei).
  **v2 (01.12.2026):** Befehle dürfen `stille:true` haben (Riff wartet vorher, bis er fertig gesprochen hat); Nachricht `riff-taste` (Riff reicht Ziffern-Tasten an die App im Rahmen weiter – SoundWhacker = Tasten 1–5, auch wenn Riff den Fokus hat). Band nutzt `?v=2`, Smart Control noch `?v=1` (abwärtskompatibel).
  **Datei-Stand 3 (02.12.2026, Wunsch Nutzer):** Zeiger und Rahmen verschwinden ~0,5 s nach jeder Aktion (`bald()` am Ende von klick/druecke/waehle/regler) und sofort, wenn der Nutzer die Seite scrollt (eigenes `scrollIntoView` zählt nicht) – nicht mehr erst am Ende eines langen Befehls (z. B. Vorspielen). Band lädt `?v=3`.
  Fernsteuerbar außerdem: **SoundWhacker Band** (Kürzel `band`, siehe dort).
  Fernsteuerbar bisher: **SoundWhacker Smart Control** – **die ganze App** (Wunsch Nutzer: „alle Befehle aus der Anleitung“), 31 Befehle, Kürzel `sc`:
  ansicht · SW einstellen: spielart, akkord, transponieren, ton, vorhoeren, instrument (GM-Ersatz ohne Liste), impro (+Oktave, im Takt), looper_modus, melodie_eingeben (Noten `{ton:"C4"|"pause", wert}` über HUB `/mel_add_step`,
  Dauer-Codes 0=Viertel 1=Achtel 2=16tel 3=punkt. Viertel 4=punkt. Halbe 5=Halbe 6=Ganze 7=Triole), melodie_loeschen, melodie_kopieren (`/melody_copy`), melodie_art · Startseite: lautstaerke, hall, spielen (0=alle), melodie,
  alle_melodien, von_vorne · Unterstützt Spielen: slots (`/slot_set`, `/slot_activate`), akkord_pad (gleiten, kopf) · Gemeinsame Melodie: gemeinsame_melodie (Lied, Spielart), naechster_ton ·
  Looper: looper (Start-Knopf ist in der App ausgeblendet → `$('startBtn').click()`; ohne Loops ehrliche Fehlermeldung), tempo (bpm oder plus/minus), looper_aktion (alle vorhören/anpassen, Gesamtlautstärke, ZIP – `exportBtn` ausgeblendet), kanal, loop_generator ·
  Arpeggio-Maker: arpeggio_maker (Instrument, Muster, Notenwert, Oktaven, Lage, Tempo, Tonart, 5 Akkorde, Hall, erzeugen – wartet auf „Fertig“ in `#sfInfo`) · preset (laden/speichern 1–8) · einstellung (Notennamen, Steuerung, Sprache).
  **Bewusst nicht:** „Alle Einstellungen löschen“, eigene SoundFont/WAV laden (Datei-Auswahl). Alle 31 Befehle einzeln getestet (Skript im Scratchpad `sc-alle.js`).
- **Workshop-Schaubild** `agenten-ablauf.html` (Hauptverzeichnis, 29.11.2026): Ablauf „Du im Workshop → Riff 2 (Rezeption) → GitHub Issue (Pinnwand) → GitHub Action (Hausmeister) → Claude Code in der Cloud
  (Handwerker) → Repository (Lager) → GitHub Pages (Schaufenster) → fertige Musik-App“ + Hinweis „Claude Code am Rechner (Architekt) hat die Werkstatt gebaut“. Reines HTML/CSS/SVG (keine Fremddateien),
  für den Beamer (16:9), Stationen leuchten per Klick/→/Leertaste nacheinander auf (← zurück, Pos1, F = Vollbild, Ziffern, `#n` in der Adresse), Schritt 8 zeigt „Link zurück an Riff“, Schritt 9 umrandet alles lila. Oben links Link „← Meine Musik-Apps“. Seite ist genau bildschirmhoch (`100dvh`, Gitterzeilen `minmax(0,1fr)`, Bilder schrumpfen mit), damit der Erklärtext unten nie in die Bilder ragt (geprüft 1024×600 bis 1920×1080).
  Keine App, nicht in `apps.js`. Verlinkt auf der Übersicht (Zeile „So entstehen meine Apps: mein KI-Betriebssystem · Vorher – Nachher · Agenten-Ablauf“) und in der Linkleiste von `ki-betriebssystem/`.
- **Erklärseite** `so-funktioniert-riff/index.html` (30.11.2026, Auftrag 1 aus „Aufträge für Claude Code: Riff 2“): „So funktioniert Riff“ – Stationen 1–6 untereinander (Du · Riff 2 mit Verstand + 3 Schaltern Speicherort/Modell/Stimme · Werkzeuge · privates Repo `riff-memory` · drei Wege in die Bibliothek · Gedächtnis vs. Bibliothek/RAG),
  erscheinen beim Scrollen; Abläufe (Rundgang, „Riff merkt sich etwas“, „Frage aus der Bibliothek“, „Neues PDF wird eingelesen“) mit wanderndem Punkt über die Mittellinie, Steuerleiste unten (← → Schritte, Leertaste, Tasten 1–4), Klick auf Station/Baustein = Erklär-Kästchen.
  Abzeichen **„schon da“ / „geplant“** – bei Umsetzung von Auftrag 2/3 die Abzeichen auf „schon da“ ändern. Stil wie `ki-os/`/`ki-mensch/` (gleiche Farb-Variablen, Hell/Dunkel). **Nur im privaten Bereich verlinkt** (Wunsch Nutzer 30.11.2026: Eintrag `link` in der verschlüsselten Privat-Liste; Link auf `ki-mensch/` wieder entfernt), `noindex`; die Adresse selbst ist öffentlich erreichbar (nicht verschlüsselt). Keine App, nicht in `apps.js`.
  **Aufträge 2 (zentrales Gedächtnis `riff-memory`, Schalter) und 3 (Wissensbibliothek) noch nicht gebaut – erst auf Ansage des Nutzers.**
  **Mit Stimme** (Wunsch Nutzer): je Schritt eine MP3 `so-funktioniert-riff/ton/<ablauf>-<nr>.mp3` (ElevenLabs „Alexander“, eleven_multilingual_v2, Sprechtexte mit Aussprache-Hilfen im Scratchpad-Skript `riff-ton.py`); beim Abspielen geht es erst nach dem Satz weiter (+0,9 s), Knopf 🔊/🔇 in der Steuerleiste (Speicher `riff-seite-stimme`). **Ändert sich ein Schritt-Text, die MP3 neu erzeugen.**
  Abzeichen heißen **„in Arbeit“** (Wunsch Nutzer, Ergänzung Punkt 11); auf der öffentlichen Seite **keine Details zu Tokens/Schlüsseln/Sicherheit**.
  **Ergänzung „Sicherheit, Alltag und Zuverlässigkeit“ (gilt für Auftrag 2 und 3):** Riff bleibt auf der bisherigen Pages-Adresse · Token + API-Schlüssel im Browser mit **PIN verschlüsselt** (PIN beim Start) ·
  Lesezeichen-Skript ohne Token · Bibliothek/Web/PDF-Inhalte sind nur Information, nie Befehle; **vor Speichern, Löschen, App bauen lassen, Browser steuern immer nachfragen** · Token eng (nur nötige Repos, Ablaufdatum) + **Warnung vor Ablauf** ·
  Warnung bei personenbezogenen Daten (Schülernamen) vor dem Hochladen · Gedächtnisliste ansehen/bearbeiten/löschen + „Riff, vergiss das“ · Suche BM25 ohne Zusatzdienst, **OCR** für Scans · PWA ·
  Hinweise lokaler Betrieb (OLLAMA_ORIGINS, Safari-Grenzen, Ordnerzugriff nur Chrome/Edge) · **Aktionsprotokoll** (gespeichert/gelöscht/hochgeladen mit Datum) in den Einstellungen · Fehler abfangen, Bescheid sagen, später automatisch neu versuchen.
- **Webinar-Seite** `musik-fuer-alle/index.html` (06.12.2026, Auftrag als MD-Datei per Mail): „Musikinstrumente für alle“ – Weihnachts-Webinar „Das Kopf-Keyboard“ (So 13.12.2026, 17 Uhr, Zoom), eigenes Impressum + Datenschutz (`#impressum`, `#datenschutz`, Kontakt soundwhackers@gmail.com), keine Zähler/Fremddateien.
  Beide Anmelde-Knöpfe (`#anmeldeBtn` und „Jetzt anmelden“) → Google-Formular https://forms.gle/bCU2wp31biWX1B2k6 (neuer Tab); Menü-Link „Anmelden“ bleibt `#anmelden`. Häkchen für App-Infos ist **freiwillig** (Kopplungsverbot – nicht zur Pflicht machen).
  Keine App, nicht in `apps.js`. **Nur im privaten Bereich verlinkt** (Wunsch Nutzer 06.12.2026, siehe `privat/CLAUDE.md`), nicht auf der Übersicht.
- **Erklärseite** `vorher-nachher/index.html`: „Vorher – Nachher“ – erste, unübersichtliche
  Version (Looper `stabil-16`, Link über raw.githack.com) gegen SoundWhacker Smart Control;
  Botschaft: Musik-Apps mit KI brauchen Gestaltung. Bilder `vorher.jpg`/`nachher.jpg`.
  Von der Übersicht und beiden KI-Erklärseiten verlinkt. Knapp halten, nicht überladen.
- **Vortrag** `veranstaltungen/praesentationen/`: Folien-App „Selbstgebaute barrierefreie digitale Musikinstrumente“
  (20 Folien als Bilder in `slides/`, 9 Videos in `video/`, Vorschaubilder in `poster/`, Wischen und
  Folienübersicht in `index.html`). Keine Musik-App, steht nicht in `apps.js`, mit `noindex`.
  Link: https://pati2018.github.io/veranstaltungen/praesentationen/ – Die Videos zeigen Schülerinnen und Schüler.
  Dazu die Teilnehmer-PDF `Praesentation_Teilnehmer.pdf` (alle Links anklickbar, Videos verlinken auf die App):
  https://pati2018.github.io/veranstaltungen/praesentationen/Praesentation_Teilnehmer.pdf
- **Hell/Dunkel auf den Erklärseiten:** Alle laden `../theme.js` und `../erklaer-dunkel.css`
  und folgen damit dem Schalter der Hauptseite (gemeinsamer Speicher „theme“). Neue Farben
  in den Schaubildern dort in der Umfärbe-Liste ergänzen.
- **Aufrufe zählen (GoatCounter, Konto `pati2018`, https://pati2018.goatcounter.com):** Jede App-Seite hat im
  `<head>` das Zählskript mit festem Pfad (`data-goatcounter-settings='{"path":"/fagott/"}'`). In `apps.js` steht
  je App `zaehler: "<Pfad>"`; die Übersicht holt die Zahl über `…/counter/<Pfad>.json` und zeigt „👁 n Aufrufe“.
  **Neue App:** Zählskript in die App-Seite und `zaehler` in `apps.js` eintragen. Gilt auch für Gitarre und
  soundwhacker-looper (Spielen, Kamera, Looper). In GoatCounter muss „Allow adding visitor counts“ an sein.
- **Datenschutz** `datenschutz/index.html`: gemeinsame Datenschutzerklärung für Musik- und Schul-Seite
  (GitHub Pages, GoatCounter, Mikrofon/Kamera nur lokal, PeerJS bei der Fernsteuerung, lokaler Speicher).
  Kontakt-E-Mail laut Nutzer: schaeferkbbz@googlemail.com. Unten auf beiden Übersichten verlinkt.
  **Kommt ein neuer externer Dienst dazu (Server, CDN, Zähler), dort ergänzen.**
- **Schriften** liegen lokal in `fonts/` (`/fonts/fonts.css`) – **keine Google Fonts** einbinden.
- **Als App installieren (PC/Chrome):** Jede App hat ein Manifest (`display: standalone`, Symbole 192 + 512) und ist installierbar
  (geprüft mit Chrome `Page.getInstallabilityErrors`). MIGA hat `miga.webmanifest`, Smart Control `spielen.webmanifest` (Repo soundwhacker-looper).
  In Chrome: Symbol rechts in der Adressleiste oder Menü ⋮ → „Streamen, speichern und teilen“ → „Seite als App installieren …“.
- **Englische Anleitungen:** In `apps.js` je App optional `en: { titel, kurz }` → Datei `anleitungen/<id>-en.md`, Aufruf `app.html?id=<id>&lang=en`
  (Seite dann ganz auf Englisch, englische Videos zuerst, Knopf „🌐 Deutsche Anleitung“ / „🌐 English guide“). Auf der Übersicht zusätzlich Knopf „Guide (English)“.
  Vorhanden für **SoundWhacker Band** (`whacker-band-en.md`) und **Smart Control** (`soundwhacker-spielen-en.md`). Die Band verlinkt im englischen Modus „Guide“ dorthin.
  **Ändert sich eine deutsche Anleitung, die englische mit anpassen.**
- **Kein „Quellcode“-Knopf** auf den Anleitungsseiten (`app.html`, `schule/app.html`) – Wunsch Nutzer; `repo` in `apps.js` bleibt nur als Notiz.
- **Weitere Dateien:** `index.html` (Übersicht), `app.html` (zeigt die Anleitung
  einer App), `anleitungen/<id>.md` (Anleitungen), `style.css`, `theme.js`
  (Hell/Dunkel), `manifest.webmanifest` (Home-Bildschirm), `lib/` (marked, DOMPurify).
- **Videos auf den Anleitungsseiten:** In `apps.js` je App optional `video: { src, bild, titel, datei }`; `app.html`
  zeigt dann den Player und den Knopf „⬇ Video herunterladen“ (`download`-Attribut, Dateiname = `datei`).
  **Feste Regel:** Jedes neue Video zu einer App kommt **immer** auf die Anleitungsseite dieser App – mit Download-Knopf
  (Datei nach `videos/`, Vorschaubild `.jpg`, Eintrag `video` in `apps.js`). Dazu einen YouTube-Text (Titel, Beschreibung, Kapitel, Tags) liefern.
  Die Videos liegen in `videos/`: `soundwhacker-smart-control.mp4` (Werbevideo, 1:34) und `miga.mp4` (1:30), je mit
  Vorschaubild `.jpg`. Gebaut wie das KI-Erklärvideo (animierte HTML-Seite + Playwright + ffmpeg), Stimme ElevenLabs
  „Alexander – Deep TV Narrator“ (deutsche Bibliotheksstimme, ID `kkJxCnlRCckmfFvzDW5Q`), Musik aus dem Loop-Generator
  der App (Pop 104 BPM bzw. Lo-Fi 90 BPM). Botschaft: inklusiv musizieren, „Damit alle Musik machen können.“
  Dazu `soundwhacker.mp4` (Hardware-Video, 1:47, aus den Fotos des Nutzers + Zeichnungen). `video` darf auch eine Liste sein.
  `soundwhacker-band.mp4` (2:34, Figur 2 lila, Szene „Improvisieren“ mit GarageBand-Hinweis, mit Szenen „Mit echten SoundWhackern“ (SW = Tasten 1–5 per Bluetooth + Shop-Hinweis), Vollbild und Akkorde einspielen; Schluss: inklusiv + PC/iPad/Tablet statt Beamer, Stimme Alexander, Pop 96 BPM in C passend zu „Ode an die Freude“): zeigt die **echte App** – Bild für Bild
  mit Playwright-Uhr (`page.clock`) gefilmt, Aktionen synchron zu Wörtern, Töne der App mitgeschnitten und als Band-Tonspur gemischt.
  **Wunsch des Nutzers:** Wo im Video die Klänge der App zu hören sind (Instrumente, Klaviatur), Hintergrundmusik ganz leise/aus.
  `soundwhacker-band-en.mp4` (2:19, englische Fassung des Band-Videos mit **englischer App-Oberfläche**, Stimme „Brian“, Bauordner im Scratchpad `band-en/`).
  Englische Fassung `soundwhacker-en.mp4` (1:39, Stimme „Brian“ `nPczCjzI2devNBz1zQrb`).
  Die chinesische Fassung `soundwhacker-zh.mp4` wurde auf Wunsch gelöscht (Datei und Eintrag; steckt noch in der Git-Geschichte).
  **SoundWhacker-Technik (für Texte):** Kunststoffröhre, zwei breite schwarze Ringe aus leitendem Filament (einer oben, einer unten – in Zeichnungen immer so darstellen), innen ESP32-C3 Mini, Akku (USB-C),
  Farb-LED im Rohr (leuchtet bei Berührung, z. B. grün), kleine LED vorne = nur Status (an/verbunden). Touch-Sensor unter dem
  kleinen Punkt; Body Touch = beide Ringe halten (auch im Kreis mit mehreren Menschen). Verbindet sich per Bluetooth direkt mit
  iPad/PC, wirkt wie eine Bluetooth-Tastatur (SW1 = Taste 1). Hub/Master-Slave nicht erwähnen – zu technisch.
  **Offen:** Shop-Link für die SoundWhacker in der YouTube-Beschreibung (Nutzer liefert ihn später).
- **Update-Anzeige (Wunsch Nutzer, 28.11.2026):** Jede App hat in `apps.js` `version` (Zahl), `update` (Datum JJJJ-MM-TT) und `neu` (kurz, was neu ist).
  Die Karte auf der Übersicht zeigt oben „🔄 Update TT.MM.JJJJ · Version N“ (in den letzten 7 Tagen gelb mit 🆕) und darunter „Neu: …“; die Anleitungsseite zeigt „Letztes Update …“.
  **Feste Regel: Bei jedem Update einer App `version` um 1 erhöhen, `update` auf das heutige Datum und `neu` neu schreiben** – auch für Apps aus anderen Repos (Smart Control, MIGA, Smart Instruments).
  Startwerte = Anzahl der bisherigen Änderungen in der Git-Geschichte.
- **Neue App hinzufügen (2 Schritte):**
  1. In `apps.js` einen neuen Block in `window.APPS` eintragen
     (`id`, `titel`, `kurz`, `link`, `repo`, `kategorie`, `symbol`, `datum`, dazu `version: 1`, `update`, `neu: "Erste Version"`).
  2. `anleitungen/_vorlage.md` kopieren nach `anleitungen/<id>.md` und ausfüllen.
  Dazu den Ordner in der Tabelle in der `README.md` ergänzen.
- **Inhaltlich:** Auf die Übersicht gehören **nur Musik-Apps**. Andere Apps
  (z. B. das wieder gelöschte Quiz Taubenschutz) kommen woanders hin.
  Schul-Apps und Lernseiten kommen nach **„Meine Apps Schule“** (Details in `schule/CLAUDE.md`), private Alltags-Apps nach **`privat/`** (Details in `privat/CLAUDE.md`).

## Repo `soundwhacker-looper`

- Veröffentlichung aus `main` über GitHub Actions („Seite veröffentlichen“).
- **Sicherungen:** `stabil-1` bis `stabil-36` als Tags, ab `stabil-37` als Branches.
- **Smart Control Deutsch/English:** Knopf „🌐 English“/„🌐 Deutsch“ auf der Startseite (neben „❓ Hilfe“), Speicher `swspielen.sprache`, Wechsel lädt neu.
  Die ganze Übersetzung steht in **`spielen-en.js`** (im `<head>` geladen): Wörterliste `UE`, zusammengesetzte Texte `UE_RE`, Liedtitel `LIEDER`,
  lange Hilfetexte als ganze `BLOECKE`, MutationObserver + übersetzte alert/confirm/prompt. **Neuer deutscher Text in Smart Control → dort ergänzen.**
  Sicherung davor: Branch `stabil-42`.
- **iPad 5. Generation (iPadOS 16):** Beim Antippen des Bildschirms kratzt der Klang – auch in der
  Tischharfe, also eine Grenze von Safari auf diesem Gerät. Mit SoundWhackern/Tasten klingt es sauber.
  Ausprobiert ohne Erfolg: halbe Abtastrate (24 kHz), größerer Puffer, „Klang schonen“, Leicht-Modus-Idee.

## Repo `midi-player`

- Reine HTML-Dateien, kein Build, kein Server.
- `index.html`: MIDI-Player mit Soundfonts (smplr), Synth-Fallback, Hall,
  Notenrolle, Playlist, Mixer.
- `sequenzer.html`: Groove-Werkstatt (Step-Sequencer), Export als MIDI,
  „Im MIDI-Player öffnen“.
- Details: siehe `README.md`.

## Offene Ideen

- MIDI-Player und Groove-Werkstatt auf die Übersicht „Meine Web-Apps“ bringen.

## Diese Datei ist das zentrale Gedächtnis

Dies ist die **Haupt-Fassung** (gemeinsame Regeln + Musik-Apps). Dazu gehören `schule/CLAUDE.md` und `privat/CLAUDE.md` (siehe Wegweiser oben).
Andere Repos (z. B. `midi-player`) haben nur eine kurze `CLAUDE.md` mit einem Verweis hierher.
Neues zu Musik und Allgemeinem **hier** eintragen, Schul- und Privat-Themen in ihre eigenen Dateien – nicht in den anderen Repos.
