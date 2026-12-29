python3 - <<'E'
s=open('/home/claude/rallye/index.html').read();s=s[s.rindex('<script>')+8:s.rindex('</script>')];open('/home/claude/t/chk.js','w').write(s)
E
node --check chk.js 2>&1 | cut -c1-300 | head -8
