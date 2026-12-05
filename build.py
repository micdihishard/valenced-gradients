from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile, ZIP_DEFLATED
import json

root = Path(__file__).resolve().parent
base = 'https://raw.githubusercontent.com/micdihishard/valenced-gradients/main/plugins/'
bundle = root / 'plugins/valenced-gradients.zip'
m = json.loads((root/'color-deck/manifest.json').read_text())
m.update(id='dev.vez.gradients', name='Valenced Gradients', version='1.0.0', description='Deepwater and Color Deck together in one theme picker.')
parts = []
with ZipFile(bundle,'w',ZIP_DEFLATED) as z:
    z.writestr('manifest.json',json.dumps(m))
    for pack in ['deepwater','color-deck']:
        folder = root/pack
        source = (folder/'index.js').read_text().replace("'assets/'",repr('assets/'+pack+'/'))
        parts.append('(function(plugin){return '+source.strip()+'})(x=>x).default.preInit(api);')
        for asset in sorted((folder/'assets').iterdir()):
            z.write(asset,'assets/'+pack+'/'+asset.name)
    z.writestr('index.js','(() => ({default:plugin({preInit(api){'+''.join(parts)+'}})}))()')
index = dict(format=1,name='Valenced Gradients',description='Gradient theme packs for Valenced.',plugins={})
for file in sorted((root/'plugins').glob('*.zip')):
    with ZipFile(file) as z:
        meta=json.loads(z.read('manifest.json'))
    v=meta['version']; entry={k:meta[k] for k in ['name','description','author']}
    entry.update(channels={'latest':v},versions={v:dict(url=base+file.name,sha256=sha256(file.read_bytes()).hexdigest(),size=file.stat().st_size,dependencies=meta['dependencies'])})
    index['plugins'][meta['id']]=entry
(root/'index.json').write_text(json.dumps(index,indent=2)+'\n')
