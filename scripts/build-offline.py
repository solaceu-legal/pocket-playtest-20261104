#!/usr/bin/env python3
"""Rebuild the verified offline file list after changing a game or the catalog."""
from pathlib import Path
import hashlib,json,re
root=Path(__file__).resolve().parent.parent
sw=root/'sw.js';source=sw.read_text()
old=json.loads(re.search(r'const FILES = (\[.*?\]);',source).group(1))
paths=[item['url'] for item in old]
for path in ['catalog.css','catalog.js','play.html','didaozhan.html','harbor-raid.html','assets/covers/didaozhan.jpg','assets/covers/harbor.svg','assets/covers/night.svg']:
 if path not in paths:paths.append(path)
(root/'offline-shell.txt').write_bytes((root/'index.html').read_bytes())
files=[]
for name in paths:
 row={'url':name,'sha256':hashlib.sha256((root/name).read_bytes()).hexdigest()}
 if name=='index.html':row['download']='offline-shell.txt'
 files.append(row)
version=hashlib.sha256(json.dumps(files,sort_keys=True).encode()).hexdigest()[:16]
source=re.sub(r'const VERSION = "[^"]+";',f'const VERSION = "{version}";',source)
source=re.sub(r'const FILES = \[.*?\];','const FILES = '+json.dumps(files,separators=(',',':'))+';',source)
sw.write_text(source)
print(f'Offline version {version}: {len(files)} verified files, {sum((root/p).stat().st_size for p in paths):,} bytes')
