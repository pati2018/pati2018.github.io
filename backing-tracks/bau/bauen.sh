#!/bin/bash
# Baut einen Track komplett: Bauskript -> Mix -> MP3 (-14,3 LUFS, 320 kbit/s) -> Einzelspuren fürs Mischpult (dauert je Track etwa 3 bis 8 Minuten)
# Aufruf: bash bauen.sh <id> "Backing Track <Titel>"      z. B. bash bauen.sh groove-a-moll-84 "Backing Track Easy Jazz Groove A-Moll 84 BPM"
# Im Hintergrund starten; höchstens zwei Tracks gleichzeitig. Danach die ?v=-Nummern erhöhen (siehe privat/CLAUDE.md).
t=$1; titel=${2:-Backing Track $1}; BAU=$(cd "$(dirname "$0")"; pwd); BT=${ZIEL_BT:-$(dirname "$BAU")}; W=${ARBEIT:-/home/claude/neu}/$t; mkdir -p "$W/sp" "$BT/spuren/$t"; cd "$W"
python3 -W ignore "$BAU/$t.py" > lauf.log 2>&1 || { echo "FEHLER $t"; tail -5 lauf.log; exit 1; }
I=$(ffmpeg -hide_banner -nostats -i mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(-14.3-($I))")
ffmpeg -v error -y -i mix.wav -af "volume=${G}dB,aresample=176400,alimiter=limit=0.80:attack=4:release=80:level=0,aresample=44100" -b:a 320k -metadata title="$titel" $t.mp3 && cp $t.mp3 "$BT/$t.mp3"
(cd sp && python3 -W ignore "$BAU/spuren.py" "$BAU/$t.py" "$BT/spuren/$t" | tail -7) > sp.log 2>&1
echo "$t $(ffmpeg -hide_banner -nostats -i $t.mp3 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2 | tr -s ' \n' ' ')"; tr '\n' ';' < sp.log; echo; rm -rf "$BAU/__pycache__"; echo "FERTIG $t"
