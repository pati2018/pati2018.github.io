#!/bin/bash
# Holt alle echten Instrumenten-Aufnahmen und Programme für die Backing-Tracks (einmal je neuer Arbeitsumgebung, danach geht bauen.sh)
# Aufruf: bash klaenge-holen.sh        (Ziel ist fest /home/claude/gitklang, änderbar mit ZIEL=…; dann auch GITKLANG, METAKLANG, FLUEGEL, RHODES setzen)
set -e; Z=${ZIEL:-/home/claude/gitklang}; mkdir -p "$Z"; cd "$Z"
which fluidsynth ffmpeg >/dev/null || (apt-get update -qq; apt-get install -y -qq fluidsynth fluid-soundfont-gm ffmpeg)
python3 -c 'import mido,pedalboard,scipy,numpy' 2>/dev/null || pip install -q --break-system-packages mido pedalboard scipy numpy
G=https://github.com
[ -d emily ] || git clone -q --depth 1 $G/sfzinstruments/karoryfer.emilyguitar emily                                       # E-Gitarre, CC0
[ -d meta ] || { git clone -q --depth 1 --filter=blob:none --sparse $G/facebookincubator/Meta-open-sound meta; (cd meta; git sparse-checkout add systems/instruments/meta-electric-bass systems/instruments/meta-steel-guitar systems/instruments/meta-nylon-guitar); }   # Bass, Western- und Konzertgitarre, CC0
[ -d SalamanderGrandPiano ] || { git clone -q --depth 1 --filter=blob:none --no-checkout $G/sfzinstruments/SalamanderGrandPiano; (cd SalamanderGrandPiano; git sparse-checkout set --no-cone /LICENSE /README.md /Data/ '/Samples/*v2.flac' '/Samples/*v4.flac' '/Samples/*v6.flac' '/Samples/*v8.flac' '/Samples/*v10.flac' '/Samples/*v12.flac' '/Samples/*v14.flac' '/Samples/rel*.flac'; git checkout -q HEAD); }   # Flügel, CC BY 3.0 (Namensnennung!)
[ -d jlearman.jRhodes3d ] || git clone -q --depth 1 $G/sfzinstruments/jlearman.jRhodes3d                                     # Rhodes, fertige Musik frei
du -sh */ ; echo FERTIG
