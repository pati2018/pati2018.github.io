# Instrumentenklänge

Einzeltöne (je 10 Töne von fis bis a″, Abstand eine kleine Terz) für die Klangauswahl der Tischharfe.

Erzeugt aus `SoundWhacker-Auswahl.sf2` (aus dem SoundWhacker-Looper / MIGA), einer Auswahl aus
**GeneralUser GS v2.0** von S. Christian Collins – https://schristiancollins.com/generaluser.php.
Lizenz: `LIZENZ-GeneralUser-GS.txt` (erlaubt die Nutzung und Veränderung in eigenen Projekten).

Gerendert mit spessasynth_core (ohne Halleffekte; der Hall kommt in der Tischharfe dazu), pro Instrument gemeinsam
auf −3 dBFS normalisiert, Anfangsstille entfernt, als Mono-MP3 (112 kbit/s) gespeichert. Dateiname = MIDI-Tonnummer.

## Verzerrte Gitarren (für die SoundWhacker Band)

`overdrive/` (Overdrive Guitar, Bank 0 Programm 29), `distortion/` (Distortion Guitar, 0:30), `feedback/` (Feedback Guitar, 8:30)
und `wah/` (Wah Guitar, 11:29, CC21 = 90) – direkt aus **GeneralUser GS v2.0** gerendert, gleiche Töne (54–81, Abstand 3) und
gleiche Aufbereitung wie oben. Die Tischharfe nutzt sie (noch) nicht; die SoundWhacker Band bietet sie in der Klangauswahl an.

**Blasinstrumente (SoundWhacker Band):** `floete/` (Flute, 0:73), `blockfloete/` (Recorder, 0:74), `panfloete/` (Pan Flute, 0:75),
`piccolo/` (Piccolo, 0:72), `okarina/` (Ocarina, 0:79), `klarinette/` (Clarinet, 0:71), `sopransax/` (0:64), `altsax/` (0:65),
`tenorsax/` (0:66), `trompete/` (Trumpet, 0:56, 01.01.2027 für Musikkompass Plus) – aus **GeneralUser GS v2.0**, gleiche Töne (54–81), je ca. 6 s lang (damit gehaltene Töne lange klingen).

**Schlagzeug (SoundWhacker Band):** `schlag-standard/` (Kit 0), `schlag-rock/` (Power, 16), `schlag-elektro/` (Electronic, 24),
`schlag-808/` (808/909, 25), `schlag-jazz/` (32), `schlag-besen/` (Brush, 40) – aus **GeneralUser GS v2.0**. Anders als oben:
Dateien `55.mp3` … `84.mp3` = Klaviertasten g bis c‴, jede Taste ein Schlaginstrument (Liste `SCHLAG_NAME` in `whacker-band/index.html`).

**Geräusche (SoundWhacker Band):** `effekte/55.mp3` … `84.mp3` – GM/GS-Effekte (Programme 122–127 mit Varianten) aus
**GeneralUser GS v2.0**, dazu **Hupe** (60) und **Fahrradklingel** (74) selbst synthetisiert. Namen: `FX_NAME` in `whacker-band/index.html`.

**Streichinstrumente (SoundWhacker Band, Kopf- und Touch-Keyboard, 07.12.2026):** `violine/` (Violin, 0:40), `viola/` (0:41), `cello/` (0:42),
`kontrabass/` (Contrabass, 0:43), `streicher/` (String Ensemble, 0:48), `streicherlangsam/` (Slow Strings, 0:49), `pizzicato/` (0:45, nur 2,5 s lang),
`synthstreicher/` (Synth Strings, 0:50) – aus **GeneralUser GS v2.0**, gleiche Töne (54–81) und Aufbereitung wie oben, je ca. 6 s lang.

**Tasteninstrumente (Kopf-Keyboard, 11.12.2026):** `fmpiano/` (FM-E-Piano, 0:5), `cembalo/` (Harpsichord, 0:6), `clavinet/` (0:7), `jazzorgel/` (Drawbar Organ, 0:16),
`rockorgel/` (Rock Organ, 0:18), `kirchenorgel/` (Church Organ, 0:19), `harmonium/` (Reed Organ, 0:20), `akkordeon/` (Accordion, 0:21) – aus **GeneralUser GS v2.0**
mit fluidsynth (ohne Hall/Chorus) gerendert, gleiche Töne (54–81) und Aufbereitung wie oben; Orgeln, Harmonium und Akkordeon ca. 5,5 s lang.

**Chor & Stimmen (Kopf-Keyboard, 11.12.2026):** `chor/` (Concert Choir, 0:52), `choruuh/` (Voice Oohs, 0:53), `synthchor/` (Synth Voice, 0:54),
`sphaerenchor/` (Space Voice, 0:91), `solostimme/` (Solo Vox, 0:85) – aus **GeneralUser GS v2.0** mit fluidsynth, gleiche Aufbereitung, ca. 5–7 s lang.

`tenorsaxvib/` (28.12.2026) – Tenorsaxophon mit echtem Vibrato aus der **Versilian Community Sample Library (VCSL)** von Versilian Studios, Spieler Brett, Lizenz **CC0 1.0** (gemeinfrei) – https://github.com/sgossner/VCSL. Gleiche Töne (54–81, Abstand 3), Lautstärke an `tenorsax/` angeglichen.
