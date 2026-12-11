"""Verifica las rutas de las páginas generadas sin dependencias externas."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import sys,re,json
root=Path('dist');github=sys.argv[1]=='github';base='/itele/' if github else '/';site='https://sabel96.github.io' if github else 'https://www.itele.es'
class Page(HTMLParser):
 def __init__(self,text):
  super().__init__();self.tags=[];self.feed(text)
 def handle_starttag(self,tag,attrs): self.tags.append((tag,dict(attrs)))
count=0
for p in root.rglob('*.html'):
 text=p.read_text();page=Page(text);ids=[a['id'] for t,a in page.tags if 'id' in a];assert len(ids)==len(set(ids)),p
 for tag,a in page.tags:
  for key in ['href','src','action']:
   value=a.get(key,'');parts=urlsplit(value)
   if not value or parts.scheme or parts.netloc:continue
   if value.startswith('#'):
    assert value[1:] in ids,(p,value)
    continue
   if parts.path.startswith('/api/'):assert not github;continue
   assert parts.path.startswith(base),(p,value,base)
   rel=unquote(parts.path[len(base):]);target=root/rel
   if target.is_dir():target=target/'index.html'
   assert target.exists(),(p,value,target)
   if parts.fragment:
    dest=Page(target.read_text());assert parts.fragment in [b.get('id') for _,b in dest.tags],(p,value)
  if 'data-bs-target' in a:assert a['data-bs-target'][1:] in ids
  if a.get('rel')=='canonical':
   relative=p.relative_to(root).as_posix().replace('index.html','')
   assert a['href']==site+base+relative,(p,a['href'])
  if a.get('property')=='og:image':assert a['content']==site+base+'img/itele-social.jpg'
  if a.get('name')=='robots':
   expected=github or p.parts[-2] in ['guias','privacidad','cookies','aviso-legal'] or p.name=='404.html'
   assert ('noindex' in a['content'])==expected,(p,a)
 assert base+'img/edificios-referencia-tenue.svg' in text
 count+=1
assert ('formularioContacto' in (root/'contacto/index.html').read_text()) != github
assert len(Page((root/'ite/index.html').read_text()).tags)>0
assert (root/'ite/index.html').read_text().count('class="accordion-item"')==12
assert (root/'iee/index.html').read_text().count('class="accordion-item"')==9
assert (root/'.nojekyll').exists()
if github:assert not list(root.glob('sitemap*.xml'))
else:
 assert 'https://www.itele.es/sitemap-index.xml' in (root/'robots.txt').read_text()
 sitemap=(root/'sitemap-0.xml').read_text()
 for route in ['guias','privacidad','cookies','aviso-legal','404']:assert f'/{route}' not in sitemap
print(f'{sys.argv[1]}: {count} páginas verificadas; enlaces, imágenes, anclas, metadatos, FAQ y formulario correctos')
