"""Run python check.py <ViceHook sdk/inc> with MinGW g++ on PATH."""
import json
import re
import subprocess
import sys
from pathlib import Path

data = Path(__file__).with_name('natives.js').read_text(encoding='utf8')
rows = json.loads(data.removeprefix('const natives = ').strip().removesuffix(';'))
headers = Path(sys.argv[1])
lines = (headers / 'natives.h').read_text().splitlines()
assert len(rows) == len({r['id'] for r in rows}) == 81
for r in rows:
    line = lines[r['line'] - 1]
    assert r['id'] in line and r['signature'] in line
    assert len(re.findall(r' p\d+', r['signature'])) == len(r['params'])
    assert r['ns'] + '::' + r['name'] + '(' in r['code']
    assert all(r['info']) and len(r['info']) == 2
    assert all(len(p) == 3 and all(p) for p in r['params'])
src = '#include "natives.h"\n' + '\n'.join(r['code'] for r in rows)
subprocess.run(['g++', '-std=c++17', '-fsyntax-only', '-I', str(headers), '-x', 'c++', '-'],
               input=src, text=True, check=True)
print(len(rows), 'examples checked,', sum(len(r['params']) for r in rows), 'parameters')
