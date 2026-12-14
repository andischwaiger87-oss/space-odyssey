from pathlib import Path
from base64 import b64decode
import os
os.chdir(Path(__file__).resolve().parent)
def file(p):return Path(p).read_text(encoding="utf-8")
def b(k):return ''.join(file(k+'.b64').split())
if Path('app.html').exists():
 html=file('app.html').replace('/*styles*/',file('style.css')).replace('/*code*/','\n'.join(file(k+'.js') for k in ['ext','data','render','game','hud','lexicon','ui'])).replace('/*maps*/',file('maps.json')).replace('@sky@',file('sky.txt').strip())
 for font in ['spacegrotesk','manrope','orbitron']:
  html=html.replace('@'+font+'@',b(font)).replace('<!--'+font+'-->','<!-- '+b64decode(b(font+'license')).decode()+' -->')
 Path("../index.html").write_text(html,encoding="utf-8")



