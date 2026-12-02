"""Review candidates, not a ranking or cannibalization verdict. No site mutations."""
import collections, json, math, pathlib, re
from bs4 import BeautifulSoup

root = pathlib.Path(__file__).resolve().parents[1]
output = []
for prefix in ['', 'es/', 'pt-br/', 'ar/']:
    rows = []
    for folder in ['articles', 'products']:
        for file in (root / prefix / folder).rglob('*.html'):
            if file.name == 'index.html':
                continue
            soup = BeautifulSoup(file.read_text(), 'html.parser')
            node = soup.find('article') or soup.find('main')
            if not node:
                continue
            for el in node.select('nav, footer, script, style, .related, .related-guides, .cta'):
                el.decompose()
            title = soup.h1.get_text(' ', strip=True) if soup.h1 else ''
            paragraphs = [p.get_text(' ', strip=True) for p in node.select('p, h2, h3, td, li')]
            words = re.findall(r'\b[\w.,×-]{2,}\b', (title+' '+ ' '.join(paragraphs)).lower())
            rows.append({'path': str(file.relative_to(root)), 'title': title, 'tokens': collections.Counter(words), 'words': len(words)})
    df = collections.Counter(w for row in rows for w in row['tokens'])
    vectors = []
    for row in rows:
        v = {w:(1+math.log(n))*math.log(1+len(rows)/(1+df[w])) for w,n in row['tokens'].items()}
        norm = math.sqrt(sum(n*n for n in v.values())) or 1
        vectors.append({w:n/norm for w,n in v.items()})
    pairs=[]
    for i,a in enumerate(vectors):
        for j in range(i+1,len(rows)):
            b=vectors[j]
            score=sum(n*b.get(w,0) for w,n in a.items())
            if score >= .35:
                pairs.append({'similarity':round(score,3),'a':rows[i]['path'],'b':rows[j]['path'],'titleA':rows[i]['title'],'titleB':rows[j]['title']})
    output.append({'language':prefix or 'en','pages':len(rows),'candidates':sorted(pairs,key=lambda p:-p['similarity'])[:35], 'blogCandidates':sorted([p for p in pairs if '/products/' not in '/'+p['a'] and '/products/' not in '/'+p['b']],key=lambda p:-p['similarity'])[:15]})
print(json.dumps(output,ensure_ascii=False,indent=2))
