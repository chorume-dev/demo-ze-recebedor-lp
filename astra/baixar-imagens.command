#!/bin/zsh
cd "$(dirname "$0")" || exit 1
python3 - <<'PY'
import json, pathlib, urllib.request, subprocess, tempfile
assets = pathlib.Path('assets')
links = json.loads((assets/'higgsfield-imagens.json').read_text())
for name in ('hero-3d-ze-recebedor.png','card-qr-porteiro.png','card-palavra-solar.png'):
    target = assets/name
    url = links[name]
    if target.exists():
        print('Já existe', target)
        continue
    if not url.startswith('https://d8j0ntlcm91z4.cloudfront.net/'):
        raise ValueError(url)
    with urllib.request.urlopen(url,timeout=60) as response, tempfile.NamedTemporaryFile(suffix='.png') as tmp:
        data = response.read()
        if not data.startswith(b'\x89PNG\r\n\x1a\n'):
            raise ValueError(name)
        tmp.write(data)
        tmp.flush()
        subprocess.run(['sips','-g','pixelWidth','-g','pixelHeight',tmp.name],check=True)
        with target.open('xb') as f:
            f.write(data)
        print('Salvo', target)
PY
