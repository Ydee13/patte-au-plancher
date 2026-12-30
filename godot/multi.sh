mkdir -p mm
for s in $1; do timeout 400 xvfb-run -a ./godot --path proj --rendering-method gl_compatibility --rendering-driver opengl3 --audio-driver Dummy --write-movie /home/claude/gd/mm/$s.png --fixed-fps 10 --quit-after ${2:-26} -- --petit --course --auto --s=$s 2>&1 | grep -E "^(SCRIPT )?ERROR|res:" & done; wait; echo fini
