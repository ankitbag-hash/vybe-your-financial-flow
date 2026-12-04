#!/bin/bash
# build: shell.html + core.b.js + ui.b.js -> dev.html (readable) and out.html (minified)
set -e
cd "$(dirname "$0")"
node --check core.b.js && node --check ui.b.js
python3 - <<'PY'
s=open('shell.html',encoding='utf8').read()
c=open('core.b.js',encoding='utf8').read(); u=open('ui.b.js',encoding='utf8').read()
open('dev.html','w',encoding='utf8').write(s.replace('/*CORE*/',c,1).replace('/*UI*/',u,1))
PY
npx terser core.b.js -c -m -o core.min.js
npx terser ui.b.js -c -m -o ui.min.js
python3 - <<'PY'
s=open('shell.html',encoding='utf8').read()
c=open('core.min.js',encoding='utf8').read(); u=open('ui.min.js',encoding='utf8').read()
open('out.html','w',encoding='utf8').write(s.replace('/*CORE*/',c,1).replace('/*UI*/',u,1))
import os; print('out', os.path.getsize('out.html'))
PY
