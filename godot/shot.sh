# shot.sh images args...
n=$1;shift;rm -f f/*.png
timeout 100 xvfb-run -a -s "-screen 0 1280x720x24" ./godot --path proj --rendering-method gl_compatibility --rendering-driver opengl3 --audio-driver Dummy --resolution ${RES:-960x540} --write-movie /home/claude/gd/f/a.png --fixed-fps ${FPS:-20} --quit-after $n -- "$@" 2>&1 | grep -v "^$" | grep -v wav | tail -${TL:-25} | cut -c1-240
ls f | tail -2
