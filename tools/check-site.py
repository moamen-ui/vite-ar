"""python3 tools/check-site.py <built site>: every internal link, file and #anchor of every page exists; heading ids are those of vite.dev (work/ids.json)."""
import sys, os, re, json, html, glob, urllib.parse
D = sys.argv[1].rstrip('/'); R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = json.load(open(R + '/docs/.vitepress/site.json'))['url']; HOST, B = re.match(r'(https://[^/]+)(/.*)', SITE).groups()
rd = lambda p: open(p, encoding='utf8').read()
P = {f[len(D) + 1:-5]: rd(f) for f in glob.glob(D + '/**/*.html', recursive=True)}
ids = {p: set(re.findall(r'\bid="([^"]*)"', s)) for p, s in P.items()}; bad = []; n = 0
def find(u):
    p = u[len(B):]
    for x in ((p + 'index',) if p == '' or p.endswith('/') else (p, p[:-5] if p.endswith('.html') else p)):
        if x in P: return x
    return True if p and os.path.isfile(f'{D}/{p}') else None
for p, s in P.items():
    here = B + re.sub(r'(^|/)index$', r'\1', p)
    for u in set(re.findall(r'\b(?:href|src)="([^"]*)"', s)):
        u = html.unescape(u)
        if re.match(r'(https?:|//|mailto:|data:|javascript:)', u) and not u.startswith(SITE): continue
        u = urllib.parse.urljoin(HOST + here, u); n += 1
        path, _, frag = u[len(HOST):].partition('#')
        if not path.startswith(B): bad.append((p, u, 'outside the site')); continue
        t = find(urllib.parse.unquote(path.split('?')[0]))
        if t is None: bad.append((p, u, 'no such page or file'))
        elif frag and t is not True and urllib.parse.unquote(frag) not in ids[t]: bad.append((p, u, 'no such anchor'))
for p, l in (json.load(open(R + '/work/ids.json')).items() if os.path.exists(R + '/work/ids.json') else ()):
    if p in ('index', 'live'): continue
    if p not in P: bad.append((p, '', 'page missing')); continue
    h = re.findall(r'<h[1-6][^>]*?\bid="([^"]*)"', P[p])
    if h != l and p != 'team': bad.append((p, '', f'heading ids differ {[x for x in l if x not in h][:3]}'))
for b in bad: print(*b, sep=' | ')
print(len(P), 'pages', n, 'internal addresses', len(bad), 'problems')
sys.exit(bool(bad))
