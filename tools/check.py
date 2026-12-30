"""فحص البيانات والملفات قبل النشر · Validate bundled data and assets.
python3 tools/check.py"""
import json,re
from pathlib import Path
R=Path(__file__).resolve().parents[1];D=R/'assets/data';J=lambda f:json.loads((D/f).read_text(encoding='utf8'))
q=J('quran.json');assert len(q['surahs'])==114 and len(q['ayahs'])==6236
rules={r['code'] for r in q['rules']}
for s,a,page,juz,quarter,text in q['ayahs']:
    codes=re.findall(r'\[([a-z])\[[^\[\]]*\]',text);plain=re.sub(r'\[[a-z]\[([^\[\]]*)\]',r'\1',text)
    assert set(codes)<=rules and not re.search(r'[\[\]a-z0-9]',plain),(s,a)
    assert 'ٱلْأَخِر' not in plain,(s,a)
    assert 1<=page<=604 and 1<=juz<=30 and 1<=quarter<=240
assert [sum(x[0]==s[0] for x in q['ayahs']) for s in q['surahs']]==[s[2] for s in q['surahs']]
people=len(J('narrators.json'));h=J('hadith.json');total=0
for b in h['books']:
    seen=set();n=0
    for c in b['chapters']:
        rows=J(f"hadith/{b['id']}/{c[0]}.json");assert len(rows)==c[2]
        for r in rows:
            assert r[1].strip() and r[0] not in seen and all(0<=i<people for i in r[2]);seen.add(r[0]);n+=1
    assert n==b['count']==len((D/f"search/{b['id']}.txt").read_text(encoding='utf8').splitlines());total+=n
a=J('audio.json');k=a['bukhari'];used={}
for c in next(b for b in h['books'] if b['id']=='bukhari')['chapters']:
    for r in J(f"hadith/bukhari/{c[0]}.json"):
        n=r[0]
        if n!=int(n) or n>k['max'] or n in k['skip']:continue
        f=n+([0]+[s for x,s in k['shift'] if n>=x])[-1];assert 1<=f<=7563 and f not in used,(n,f,used.get(f));used[f]=n
assert len(used)>7500
for b in h['books']:assert set(a['books']['files'].get(b['id'],{}))<={str(c[0]) for c in b['chapters']}
assert len(J('tadabbur.json'))==604
c=J('creed.json');assert len(c['tahawiyya'])==106 and len(c['tawhid'])==67
m=J('matn/malik.json');assert len(m)==82 and [x[1] for x in m]==[1+sum(len(y[2]) for y in m[:i]) for i in range(82)] and sum(len(x[2]) for x in m)==1002 and all(a.strip() and z.strip() for x in m for a,z in x[2])
assert sum(len(x[2]) for x in J('matn/suyuti.json'))==994 and len(J('matn/bayquni.json')[0][2])==34
assert [x[0] for x in J('matn/nawawi.json')]==list(range(1,43)) and all(x[3] and x[4] for x in J('matn/nawawi.json'))
assert len(J('matn/cards.json'))==36 and all(1<=n<=34 for x in J('matn/cards.json') for n in x[2])
books=J('books.json');assert len({x[1] for x in books})==len(books)
src=''.join(p.read_text(encoding='utf8') for p in [R/'index.html',*(R/'assets/js').glob('*.js')])
assert not re.search(r'github\.io/(quran|wahat-al-hadith)',src),'رابط إلى تطبيق آخر'
for f in re.findall(r"'(assets/[^']+)'",(R/'sw.js').read_text(encoding='utf8')):assert (R/f).exists(),f
core=(R/'assets/js/core.js').read_text(encoding='utf8');sw=(R/'sw.js').read_text(encoding='utf8')
assert re.search(r'DATA_VERSION=(\d+)',core)[1]==re.search(r"DATA='data-(\d+)'",sw)[1],'رقما البيانات مختلفان'
print('سليم · OK:',len(q['ayahs']),'آية،',total,'حديث،',people,'راوٍ،',len(books),'كتاب')
