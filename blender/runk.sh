(setsid nohup sh -c "python3 kit.py $* > kit.log 2>&1; echo DONE >> kit.log" >/dev/null 2>&1 &)
for i in $(seq 1 36); do sleep 3; grep -q ^DONE kit.log && break; done
grep -a "^KO" -A14 kit.log | cut -c1-230 | head -${H:-40}; grep -ac fait kit.log
