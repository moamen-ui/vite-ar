"""Translation kit. Pages are named as below docs/, without .md (guide/features, blog/announcing-vite8).
python3 tools/translate.py prep            work/<page>.en.md: the English page without its code blocks, scripts and styles (⟦CODE n⟧)
python3 tools/translate.py check [page …]  compares work/<page>.ar.md with the English page;
                                           'hint' lines (named pages only): a first use in a section that may lack its brackets
python3 tools/translate.py join [page …]   writes the checked pages, with code and the English heading ids, into docs/
The English pages come from the git commit in .baseline (the unchanged docs); their heading ids from work/ids.json (tools/heading-ids.mjs)."""
import re, os, sys, json, subprocess, collections
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = R + '/work/'
OWN = ('index', 'live')   # index: our own home page; live: the page of a past event, left out
rd = lambda p: open(p, encoding='utf8').read()
def wr(p, t):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf8').write(t)
def git(*a): return subprocess.run(['git', '-C', R, *a], check=True, capture_output=True, text=True).stdout
BASE = rd(R + '/.baseline').strip()
def pages(): return sorted(x[5:-3] for x in git('ls-tree', '-r', '--name-only', BASE, 'docs').split('\n') if x.endswith('.md') and x[5:-3] not in OWN)
def source(p): return git('show', f'{BASE}:docs/{p}.md')

# Places that differ from vite.dev on purpose, replaced after join (English text of the code or tag -> ours).
SITE = 'https://moamen-ui.github.io/vite-ar/'
PATCH = {
    'team': [("} from '@voidzero-dev/vitepress-theme'", "} from 'vitepress/theme-without-fonts'")],
    'acknowledgements': [
        ("import { computed } from 'vue'\nimport { data } from './_data/acknowledgements.data'\nimport { useSponsor } from './.vitepress/theme/composables/sponsor'\nimport VPSponsors from '@components/vitepress-default/VPSponsors.vue'\n\nconst sponsors = useSponsor()\n",
         "import data from './_data/acknowledgements.json'\n"),
        ('<div class="sponsors-container">\n  <VPSponsors :data="sponsors ?? []" />\n</div>', 'تجد قائمة الرعاة الحالية في [صفحة Vite الأصلية](https://vite.dev/acknowledgements#sponsors).'),
        ('  margin-left: 0.5rem;', '  margin-inline-start: 0.5rem;'),
        ('packages.length - 1">, </template>', 'packages.length - 1">، </template>')],
    'guide/troubleshooting': [("location.pathname + location.search", "location.pathname.replace('/vite-ar', '') + location.search")],
    # The guides of those versions have moved: these anchors are dead on vite.dev too.
    'blog/announcing-vite5': [('](/guide/migration#', '](https://v5.vite.dev/guide/migration#')],
    'blog/announcing-vite6': [('](/guide/migration#', '](https://v6.vite.dev/guide/migration#')],
}

def split(t):
    """The page without fenced code, <script> and <style> blocks, and those blocks."""
    out, code, end, block = [], [], None, []
    for l in t.split('\n'):
        if end is None:
            m = re.match(r'[ \t>]*(`{3,}|~{3,})', l); s = re.match(r'<(script|style)\b[^>]*>$', l)
            if m: end, block = r'[ \t>]*' + m[1] + r'+[ \t]*$', [l]
            elif s: end, block = f'</{s[1]}>$', [l]
            else: out.append(l)
        else:
            block.append(l)
            if re.match(end, l): code.append('\n'.join(block)); out.append(f'⟦CODE {len(code)}⟧'); end = None
    if end: raise SystemExit('open code block')
    return '\n'.join(out), code

def front(t):
    m = re.match(r'---\n(.*?)\n---\n', t, re.S)
    return (m[1].split('\n'), t[m.end():]) if m else ([], t)
FREE = r'og:title|og:description'
def front_keys(lines):
    """Front matter with the values that are translated taken out."""
    out = []
    for i, l in enumerate(lines):
        if re.match(r'(title|titleTemplate|description):', l): l = l.split(':')[0] + ': …'
        elif re.match(r'\s+(- )?name: (The Vite Team|فريق Vite)$', l): l = '  name: …'
        elif i and re.search(r'(property|name): (' + FREE + r'|description)$', lines[i - 1]) and re.match(r'\s+content:', l): l = '      content: …'
        out.append(l)
    return out

HEAD = r'(?m)^(#{1,6}) +(.+?)[ \t]*$'
A = '\u0600-\u06ff'
P = rf'(?<![{A}])(?:و|ف)?(?:ال|لل|بال|كال|ب|ل)?'
# TERMS.md: these stay in English, so their Arabic translations must not appear.
WRONG = [(P + ar + rf'(?![{A}])', en) for ar, en in (
    ('(?:إضافات|ملحقات|ملحق|مكوّن إضافي|مكونات إضافية)', 'plugins'), ('(?:حزمة|حزم|حُزم|تحزيم|يحزم|تُحزَّم)', 'package / bundle / bundling'), ('(?:مُ?حز[ّ]?م|مُ?جم[ّ]?ِ?ع الحزم)', 'bundler'),
    ('(?:اعتمادية|اعتماديات|تبعية|تبعيات)', 'dependency'), ('خادم (?:ال)?(?:تطوير|مطوّ?رين)', 'dev server'), ('(?:خط[ّ]?اف|خطافات)', 'hook'),
    ('(?:مُ?كو[ّ]?نات|مُ?كو[ّ]?ن)', 'component'), ('(?:ترحيل|ترحيلات)', 'migration'), ('تقسيم الشيفرة', 'code splitting'), ('(?:مُ?جم[ّ]َ?عة?|تجميع)', 'bundled / bundling'), ('تم(?:ّ?ت)? (?=ال)', 'a verb instead of «تم»; not a word that stays'), ('(?:تصغير|مصغّ?ر|مصغّ?رة)', 'minify / minified'),
    ('(?:خرائط|خريطة) (?:ال)?(?:مصدر|شيفرة|مصادر)', 'source map'), ('وسيط برمجي|برمجيات? وسيطة', 'middleware'), ('(?:وكيل|بروكسي)', 'proxy'),
    ('(?:وحدات|وحدة|وحدتين|وحدتان)(?! (?:ال)?(?:تحكم|زمنية|زمن|معالجة|قياس|التخزين))', 'module'), ('(?:هزّ? الشجرة)', 'tree-shaking'), ('(?:قطعة|قطع) الشيفرة', 'chunk'),
    ('التخزين المؤقت|ذاكرة التخزين المؤقت|الذاكرة المؤقتة', 'cache'), ('(?:عامل|عمّال|عمال) (?:ال)?(?:ويب|خدمة)', 'worker'))]
ONLY = rf'[{A}] \((?:plugins?|packages?|bundles?|bundlers?|bundling|chunks?|modules?|dependency|dependencies|hooks?|dev server|middleware|proxy|assets?|entry|migration|cache|minify|minification|source maps?|polyfills?|components?|externalize|transpile|HMR|SSR)\)'
def bare(a): return re.sub(r'`[^`\n]*`|<[^>]*>|\]\([^)]*\)|⟦[^⟧]*⟧|\{\{.*?\}\}', '', a)
def terms(a):
    a, w = bare(front(a)[1]), []
    for rx, en in WRONG:
        for m in re.finditer(rx, a): w.append(f'"{a[max(0, m.start() - 12):m.end() + 12]}": write {en} in English'.replace('\n', ' '))
    m = re.search(ONLY, a)
    if m: w.append(f'"{m[0]}": English only, without Arabic and brackets')
    m = re.search(rf'(?:ال|لل)ـ?[A-Za-z]|(?:ال|لل)ـ(?=[A-Za-z`])', a)
    if m: w.append(f'"{a[m.start():m.end() + 10]}": a space between «الـ» and the English word')
    for part in re.split(r'(?m)^#{1,6} ', a):
        twice = [k for k, n in collections.Counter(x.lower() for x in re.findall(rf'[{A}] \(([A-Za-z][a-z -]+)\)', part)).items() if n > 1]
        if twice: w.append(f'brackets twice in the section "{part.strip()[:30]}": {twice[:4]}')
    for m in re.finditer(HEAD, a):
        if re.search(rf'[{A}] \((?:function|object|property|class|method|argument|parameter|array|option|type|environment|framework|runtime)\)', m[2]): w.append(f'brackets in the heading "{m[2][:40]}"')
    return w

# First uses that probably lack the English word in brackets: hints to look at, not problems.
FIRST = (('(?:دالة|دوال)(?! الصنف)', 'function'), ('(?:كائن|كائنات|كائنًا)', 'object'), ('(?:خاصية|خصائص|خاصيتين|خاصيتان)', 'property'), ('(?:حدث|أحداث|حدثًا)', 'event'),
    ('(?:واجهة|واجهات)(?! (?:ال)?(?:مستخدم|سطر|رسومية|ويب))', 'interface'), ('(?:صنف|أصناف|صنفًا)', 'class'), ('(?:مصفوفة|مصفوفات)', 'array'), ('(?:وسيط|وسائط|وسيطًا)', 'argument'),
    ('(?:معامل|معاملات|معاملًا)', 'parameter'), ('(?:نص برمجي|سلسلة نصية|سلاسل نصية)', 'string'), ('(?:إطار|أطر) (?:ال)?عمل', 'framework'), ('(?:بيئة|بيئات)(?! (?:ال)?(?:إنتاج|تطوير|تشغيل|عمل))', 'environment'),
    ('(?:بيئة|بيئات|وقت) (?:ال)?تشغيل', 'runtime'), ('(?:متغير|متغيرات)(?! (?:ال)?بيئة)', 'variable'), ('(?:نوع|أنواع)(?= TypeScript)', 'type'))
def hints(p):
    a, out = re.sub(r'<[^>]*>|\]\([^)]*\)|⟦[^⟧]*⟧|(?m:^[ \t]*\|.*$)', '', front(rd(f'{W}{p}.ar.md'))[1]), []
    for part in re.split(r'(?m)^#{1,6} ', a):
        head, _, body = part.partition('\n')
        for ar, en in FIRST:
            for m in re.finditer(P.replace('|ب|', '|ب|ك|') + ar + rf'(?![{A}])', body):
                if re.match(r'[^\n(.،]{0,30}\([A-Za-z]', body[m.end():]): break
                if body[m.end():].startswith(' `'): continue   # right before a name it may be left out
                if en == 'environment' and re.search(r'(?:متغير|متغيرات) $', body[:m.start()]): continue
                out.append(f'"{head.strip()[:25]}": {en}: …{body[max(0, m.start() - 15):m.end() + 20].strip()}…'.replace('\n', ' '))
                break
    return out

VISIBLE = r'\b(alt|title|text|aria-label)="[^"]*"'
def problems(p):
    e, a, w = rd(f'{W}{p}.en.md'), rd(f'{W}{p}.ar.md'), []
    (fe, be), (fa, ba) = front(e), front(a)
    if front_keys(fe) != front_keys(fa): w.append(f'front matter {[x for x in front_keys(fe) if x not in front_keys(fa)][:3]} -> {[x for x in front_keys(fa) if x not in front_keys(fe)][:3]}')
    for n, rx in (('code marks', r'(?m)^.*⟦CODE \d+⟧.*$'), ('headings', r'(?m)^#{1,6}(?= )'), ('containers', r'(?m)^[ \t]*:{3,} ?[a-z-]*|^> \[![A-Z]+\]'), ('comments', r'<!--.*?-->'), ('{{ }}', r'\{\{.*?\}\}')):
        x, y = re.findall(rx, be), re.findall(rx, ba)
        if n == 'containers': x, y = [z.replace(' ', '') for z in x], [z.replace(' ', '') for z in y]
        if x != y: w.append(f'{n} {len(x)}->{len(y)} {[z for z in x if z not in y][:3]}')
    rows = lambda t: [l.count('|') - l.count('\\|') for l in re.sub(r'`[^`\n]*`', '', t).split('\n') if l.lstrip().startswith('|')]
    if rows(be) != rows(ba): w.append(f'table rows {len(rows(be))}->{len(rows(ba))}')
    items = lambda t: re.findall(r'(?m)^[ \t>]*(?:[-*+]|\d+\.) ', t)
    if items(be) != items(ba): w.append(f'list items or their indentation {len(items(be))}->{len(items(ba))}')
    links = lambda t: sorted(re.findall(r'\]\(([^)\s]+)', t))
    if links(be) != links(ba): w.append('links ' + str(list((collections.Counter(links(be)) - collections.Counter(links(ba))) + (collections.Counter(links(ba)) - collections.Counter(links(be))))[:4]))
    tags = lambda t: sorted(re.sub(r'\s+', ' ', re.sub(VISIBLE, r'\1', x)) for x in re.findall(r'</?[A-Za-z][^<>]*>', re.sub(r'`[^`\n]*`', '', t)))
    if tags(be) != tags(ba): w.append('tags ' + str(list(set(tags(be)) ^ set(tags(ba)))[:4]))
    inline = lambda t: collections.Counter(re.findall(r'`[^`\n]+`', t))
    miss = inline(be) - inline(ba); more = [x for x in inline(ba) if x not in inline(be)]
    if sum(miss.values()) > max(1, .05 * sum(inline(be).values())): w.append(f'inline code missing {list(miss)[:4]}')
    if more: w.append(f'inline code not in the English page {more[:4]}')
    if re.search('[\u200e\u200f\u202a-\u202e\u2066-\u2069]', a): w.append('direction mark')
    if re.search('[٠-٩]', a): w.append('Arabic-Indic digit')
    if 'اً' in a: w.append('tanween اً (write ًا)')
    if re.search(rf'[{A}]\s*[,;?](?=\s|$)', ba): w.append('Latin , ; or ? after an Arabic word')
    if re.search(r'\{#', ba): w.append('heading id (the kit adds them)')
    paragraphs = lambda t: len([x for x in re.split(r'\n\s*\n', t) if x.strip()])
    if paragraphs(be) != paragraphs(ba): w.append(f'paragraphs {paragraphs(be)}->{paragraphs(ba)}')
    left = [l.strip()[:60] for l in bare(ba).split('\n') if len(re.findall(r'[A-Za-z][A-Za-z-]+', l)) >= 6 and not re.search(f'[{A}]', l)
            and not (p == 'guide/troubleshooting' and l.startswith('>') and l in bare(be))]  # messages the tools print stay English
    if left: w.append(f'English lines {left[:3]}')
    return w + terms(a)

def join(p):
    _, code = split(source(p)); a = rd(f'{W}{p}.ar.md'); names = json.load(open(W + 'ids.json'))[p]
    f, body = front(a); heads = re.findall(HEAD, body)
    if len(names) != len(heads): raise SystemExit(f'{p}: {len(names)} heading ids, {len(heads)} headings')
    names = iter(names)
    body = re.sub(HEAD, lambda m: f'{m[1]} {m[2]} {{#{next(names)}}}', body)
    f = [re.sub(r'(content: )https://vite\.dev/(blog/\S+)$', rf'\1{SITE}\2', l) if i and f[i - 1].endswith('property: og:url') else l for i, l in enumerate(f)]
    t = ('---\n' + '\n'.join(f) + '\n---\n' if f else '') + body
    t = re.sub(r'⟦CODE (\d+)⟧', lambda m: code[int(m[1]) - 1], t)
    for x, y in PATCH.get(p, ()):
        if x not in t: raise SystemExit(f'{p}: patch does not fit: {x[:60]}')
        t = t.replace(x, y)
    wr(f'{R}/docs/{p}.md', t)

if __name__ == '__main__':
    c = sys.argv[1] if len(sys.argv) > 1 else ''
    if c == 'prep':
        n = 0
        for p in pages():
            t, code = split(source(p)); wr(f'{W}{p}.en.md', t); n += len(t)
        print(len(pages()), 'pages', n, 'characters without code')
    elif c in ('check', 'join'):
        todo = [re.sub(r'^(.*/)?work/|\.(ar|en)\.md$', '', x) for x in sys.argv[2:]] or pages(); bad = 0; miss = []
        for p in todo:
            if not os.path.exists(f'{W}{p}.ar.md'): miss.append(p); continue
            w = problems(p)
            if w: bad += 1; print(p, '|', ' ; '.join(w))
            elif c == 'join': join(p)
            if c == 'check' and len(sys.argv) > 2:
                for h in hints(p): print('hint', p, '|', h)
        print('pages', len(todo), 'missing', len(miss), miss[:5], 'with problems', bad)
        sys.exit(1 if bad or (miss and sys.argv[2:]) else 0)
    else: print(__doc__)
