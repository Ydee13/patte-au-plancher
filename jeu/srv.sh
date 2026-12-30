curl -s -o /dev/null localhost:8099/ || (cd /home/claude/rallye && (setsid nohup python3 -m http.server 8099 >/dev/null 2>&1 &)); sleep 1
