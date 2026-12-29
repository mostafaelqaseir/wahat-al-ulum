"""Validate local module links, previews and catalogue consistency."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
home=(root/'index.html').read_text(encoding='utf8')
for name in ('quran','hadith'):
    assert f'href="{name}.html"' in home
    s=(root/(name+'.html')).read_text(encoding='utf8')
    assert './?home' in s
    for old in ('quran','wahat-al-hadith'):
        assert f'mostafaelqaseir.github.io/{old}/' not in s
for name in ('share','screens','quran','hadith'):
    assert (root/'assets'/(name+'.jpg')).read_bytes().startswith(bytes.fromhex('ffd8'))
def catalogue(name):
    data=json.loads((root/'assets'/(name+'.json')).read_text(encoding='utf8'))
    assert data and all(isinstance(book,int) and book>0 and title for cat,book,title,author in data)
    print(name,len(data))
    return data
rows=catalogue('shamela')
assert catalogue('quran')==[r for r in rows if 3<=r[0]<=5]
assert catalogue('hadith')==[r for r in rows if 6<=r[0]<=10]
assert any(cat==1 and 'التوحيد' in title for cat,book,title,author in rows)
print('Landing HTML bytes:',len(home.encode()))
