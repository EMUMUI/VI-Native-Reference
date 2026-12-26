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
pending = Path(__file__).with_name('pending.js').read_text(encoding='utf8')
extra = json.loads(pending.removeprefix('const pending = ').strip().removesuffix(';'))
assert len(extra) == 1956
assert len({r['id'] for r in rows + extra}) == len({r['name'] for r in rows + extra}) == 2037
for r in extra:
    assert r['confidence'] in {'corroborated', 'guide', 'inferred-high', 'inferred-medium'}
    line = lines[r['line'] - 1]
    assert r['id'] in line and r['signature'] in line
    assert r['signature'].count(',') + 1 == max(1, len(re.findall(r' p\d+', r['signature'])))
    assert 'lua' not in r and 'code' not in r
for r in rows:
    assert r['confidence'].startswith('verified-') and r['confidence'] != 'verified-deny'
    fun = r['ns'] + '::' + r['name']
    args = r['lua'].split('vh.native("' + fun + '"')[1].split(')')[0]
    assert args.count(',') == len(r['params'])
subprocess.run(['luac', '-p', '-'], input='\n'.join(r['lua'] for r in rows), text=True, check=True)
print('1956 unverified declarations and 81 Lua examples checked')
raw = Path(__file__).with_name('unnamed.js').read_text(encoding='utf8')
unknown = json.loads(raw.removeprefix('const unnamed = ').strip().removesuffix(';'))
assert len(unknown) == 4737
assert len({r['id'] for r in rows + extra + unknown}) == 6774
for r in unknown:
    assert re.fullmatch('0x[A-F0-9]{16}', r['id']) and r['name'] == '_' + r['id']
    assert r['confidence'] == 'unnamed'
    line = lines[r['line'] - 1]
    assert r['signature'] in line and '(' + r['id'] + 'ull' in line
print('4737 unnamed declarations checked, 6774 unique hashes')

raw = Path(__file__).with_name('hypotheses.js').read_text(encoding='utf8')
claims = json.loads(raw.removeprefix('const hypotheses = ').strip().removesuffix(';'))
classified = {r['id']: r['ns'] for r in unknown if r['ns'] != '_UNNAMED'}
assert len(classified) == 1924 and len(claims) == 722
for key, claim in claims.items():
    assert key in classified and claim['confidence'].startswith('inferred-')
    assert claim['alias'] and claim['en'] and claim['line'] > 0
for group, count in [('PLAYER', 109), ('PED', 156), ('VEHICLE', 78)]:
    subset = [v for key, v in claims.items() if classified[key] == group]
    assert len(subset) == count and all(v['zh'] for v in subset)
print('722 hypotheses, 343 bilingual priority entries')
