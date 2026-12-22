"""Build the GitHub Pages site from the preview source.
   index.html (EN) and ru/index.html (RU) are the same app; the address decides the language.
   While LOCK is true in the source, case content is cut out of the published file."""
import asyncio, io, json, os, re, shutil, subprocess, sys, time, html
from playwright.async_api import async_playwright

S = os.environ.get('SITE_SCRATCH', '/tmp/claude-0/-home-claude/2bf917d8-2c67-52c9-9d8a-e684ce352cd4/scratchpad/')
SRC = S + 'v2/site/'
REPO = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/lenkka-solo.github.io/'
FONTS = S + 'cvnew/node_modules/@fontsource/'
BASE = 'https://lenkka-solo.github.io'
import datetime
TODAY = datetime.date.today().isoformat()
rd = lambda p: io.open(p, encoding='utf-8').read()
# site verification: paste only the content value from Google Search Console, Yandex Webmaster, Bing Webmaster
VERIFY = {'google-site-verification': 'EQERDk7aeHVjLIzkw0EPR5FrewIlQuEFuxq6TnBmAiw', 'yandex-verification': 'c4b5c10b165d2a65', 'msvalidate.01': 'CAFE5D6DD59BAAECFFE90BE7B6B50725'}
CASE_IDS = ['makefolk', 'klaris', 'racemo', 'circa', 'watchtogether', 'trainers', 'aura']
# hidden for now (const HIDDEN in index.html): no page, no sitemap entry, the old address sends people to the home page
HIDDEN_IDS = ['unite']
def wr(p, t):
    os.makedirs(os.path.dirname(p), exist_ok=True); io.open(p, 'w', encoding='utf-8').write(t)

src = rd(SRC + 'index.html')
assert src.count('<style>') == 1 and src.count('<script>') == 1
style = src[src.index('<style>'):src.index('</style>') + 8]
body = src[src.index('</style>') + 8:src.index('<script>')].strip()
script = src[src.index('<script>'):].strip()
LOCK = 'const LOCK = true;' in script
assert json.loads(re.search(r'^const HIDDEN = (\[.*?\]);$', script, re.M).group(1)) == HIDDEN_IDS
FAQ = json.loads(re.search(r'const FAQ = (\[.*?\]);\n', script).group(1))
SEOT = json.loads(re.search(r'const SEOT = (\{.*?\});\n', script).group(1))
if LOCK:
    i = script.index('const CASES = ['); j = script.index('const BY = ', i)
    script = script[:i] + 'const CASES = [];\n' + script[j:]

L = {
 'en': dict(path='/', lang='en', loc='en_US', alt='ru_RU', og='og-en.png',
   title='Elena Soloveva — Product Designer (UX/UI) | data-heavy web platforms, dashboards, coded prototypes',
   desc='Product designer (UX/UI), seven years in design. I design data-heavy web platforms and dashboards, as well as mobile apps: from user flows to a design system. I build prototypes and small products in code with AI. Working remotely.'),
 'ru': dict(path='/ru/', lang='ru', loc='ru_RU', alt='en_US', og='og-ru.png',
   title='Елена Соловьева — продуктовый дизайнер (UX/UI) | веб-платформы с данными, дашборды, прототипы в коде',
   desc='Продуктовый дизайнер (UX/UI), 7 лет в дизайне. Проектирую веб-платформы с данными и дашбордами, а также мобильные приложения: от сценариев до дизайн-системы. Прототипы и небольшие продукты собираю в коде с помощью ИИ. Работаю удалённо.'),
}
old = rd(REPO + 'index.html')
ld = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', old, re.S).group(1)) if 'ld+json' in old and 'Design by Elena' in old else json.loads(rd(S + 'v2/ld_base.json'))
wr(S + 'v2/ld_base.json', json.dumps(ld, ensure_ascii=False))

def jsonld(c):
    g = json.loads(json.dumps(ld))
    for n in g['@graph']:
        if n['@type'] == 'Person':
            for k in ('address', 'homeLocation', 'workLocation', 'nationality'): n.pop(k, None)
            n.update(jobTitle='Product Designer (UX/UI)', description=L['en']['desc'], image=BASE + '/img/me.webp',
                     sameAs=list(dict.fromkeys(n.get('sameAs', []) + ['https://github.com/lenkka-solo'])),
                     knowsAbout=['Web platform design', 'Dashboard design', 'Product design', 'UX/UI design', 'Mobile app design', 'Design systems', 'Interactive prototyping', 'Coded prototypes', 'AI products'])
        if n['@type'] == 'WebSite': n['name'] = 'Elena Soloveva — Portfolio'
    if not c.get('case'):
        g['@graph'].append({'@type': 'FAQPage', '@id': BASE + c['path'] + '#faq', 'inLanguage': c['lang'], 'mainEntity': [{'@type': 'Question', 'name': x['q'][c['lang']], 'acceptedAnswer': {'@type': 'Answer', 'text': x['a'][c['lang']]}} for x in FAQ]})
        if n['@type'] == 'ProfilePage':
            n.update(url=BASE + c['path'], name=c['title'], inLanguage=c['lang'])
            if c.get('cases'): n['hasPart'] = [{'@type': 'CreativeWork', 'name': x['name'], 'url': BASE + x['path']} for x in c['cases']]
    if c.get('case'):
        x = c['case']; url = BASE + c['path']
        g['@graph'] = [n for n in g['@graph'] if n['@type'] != 'ProfilePage'] + [
            {'@type': 'CreativeWork', '@id': url + '#work', 'name': x['name'], 'headline': x['lead'], 'description': c['desc'], 'url': url, 'inLanguage': c['lang'],
             'image': BASE + '/' + c['og'], 'genre': 'UX/UI case study', 'author': {'@id': BASE + '/#elena'}, 'creator': {'@id': BASE + '/#elena'}, 'isPartOf': {'@id': BASE + '/#site'},
             'mainEntityOfPage': url},
            {'@type': 'BreadcrumbList', 'itemListElement': [
                {'@type': 'ListItem', 'position': 1, 'name': 'Портфолио' if c['lang'] == 'ru' else 'Portfolio', 'item': BASE + ('/ru/' if c['lang'] == 'ru' else '/')},
                {'@type': 'ListItem', 'position': 2, 'name': x['name'], 'item': url}]}]
    return json.dumps(g, ensure_ascii=False)

def head(c):
    e = html.escape
    return f'''<!DOCTYPE html>
<html lang="{c['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(c['title'])}</title>
<meta name="description" content="{e(c['desc'])}">
<meta name="author" content="Elena Soloveva">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#FFFFFF">
{''.join(f'<meta name="{k}" content="{e(v)}">' + chr(10) for k, v in VERIFY.items() if v)}<link rel="canonical" href="{BASE}{c['path']}">
<link rel="alternate" hreflang="en" href="{BASE}{c.get('en', '/')}">
<link rel="alternate" hreflang="ru" href="{BASE}{c.get('ru', '/ru/')}">
<link rel="alternate" hreflang="x-default" href="{BASE}{c.get('en', '/')}">
<meta property="og:type" content="{'article' if c.get('case') else 'website'}">
<meta property="og:site_name" content="Elena Soloveva">
<meta property="og:title" content="{e(c['title'])}">
<meta property="og:description" content="{e(c['desc'])}">
<meta property="og:url" content="{BASE}{c['path']}">
<meta property="og:image" content="{BASE}/{c['og']}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(c['title'])}">
<meta property="og:locale" content="{c['loc']}"><meta property="og:locale:alternate" content="{c['alt']}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(c['title'])}">
<meta name="twitter:description" content="{e(c['desc'])}">
<meta name="twitter:image" content="{BASE}/{c['og']}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<script type="application/ld+json">{jsonld(c)}</script>
<script>window.__SITE=true;window.__TITLE={json.dumps({k: v['title'] for k, v in L.items()}, ensure_ascii=False)};</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Cormorant:ital,wght@0,500;1,500&display=swap">
<style>html{{-webkit-text-size-adjust:100%}}:root{{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}}body{{margin:0;font:14px system-ui,sans-serif}}img{{max-width:100%}}[hidden]{{display:none!important}}</style>
{style}
</head>
<body>
'''

def page(c, pre=None):
    b = body
    if pre:
        for k, tag in [('side', 'aside class="side" id="side"'), ('hd', 'header class="hd" id="hd"'), ('main', 'main id="main"'), ('ft', 'footer class="ft" id="ft"')]:
            a = f'<{tag}></{tag.split()[0]}>'; assert b.count(a) == 1, a
            b = b.replace(a, f'<{tag}>{pre[k]}</{tag.split()[0]}>')
    return head(c) + b + '\n' + script + '\n</body>\n</html>\n'

def stub(to, lang):
    t = 'Перенаправление' if lang == 'ru' else 'Redirecting'
    return f'''<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><title>{t}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="{BASE}{to}">
<meta http-equiv="refresh" content="0; url={to}">
<script>location.replace("{to}")</script></head>
<body><p><a href="{to}">{BASE}{to}</a></p></body></html>
'''

P404 = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>404 · Elena Soloveva</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500&family=JetBrains+Mono:wght@400&display=swap">
<style>
:root{--bg:#fff;--ink:#121211;--muted:#6B6B64;--line:#E6E6E1}
@media(prefers-color-scheme:dark){:root{--bg:#0B0B0C;--ink:#F3F3EF;--muted:#A4A49D;--line:#262628;color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px max(16px,env(safe-area-inset-right,0px)) 24px max(16px,env(safe-area-inset-left,0px));background:var(--bg);color:var(--ink);font:400 16px/1.5 'Onest',system-ui,sans-serif;text-align:center}
em{display:block;font:400 13px/1 'JetBrains Mono',ui-monospace,monospace;font-style:normal;color:var(--muted)}
h1{margin:18px 0 0;font:500 clamp(34px,7vw,64px)/1.05 'Onest',system-ui,sans-serif;letter-spacing:-.04em;text-wrap:balance}
p{margin:14px auto 0;max-width:26em;color:var(--muted)}
div{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:28px}
a{display:inline-flex;align-items:center;height:48px;padding:0 22px;border-radius:15px;background:var(--ink);color:var(--bg);font-weight:500;text-decoration:none}
a+a{background:none;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
</style></head>
<body><main>
<em>404</em>
<h1>This page doesn’t exist</h1>
<p>Такой страницы нет. Возможно, ссылка устарела: сайт недавно обновился.</p>
<div><a href="/">Open the portfolio</a><a href="/ru/">Открыть портфолио</a></div>
</main></body></html>
'''

LLMS = f'''# Elena Soloveva — Product Designer (UX/UI)

> Product designer (UX/UI), seven years in design. I design data-heavy web platforms and dashboards, as well as mobile apps: from user flows to a design system. I build prototypes and small products in code with AI. Working remotely.

- Site: {BASE}/ (English), {BASE}/ru/ (Russian)
- Contact: Telegram https://t.me/lenkka_solo, email lenkka.solo@gmail.com
- CV: {BASE}/cv/Elena_Soloveva_CV_EN.pdf, {BASE}/cv/Elena_Soloveva_CV_RU.pdf

## Experience
- Makefolk, own product, 2026 to now: a workspace for designers, live at https://makefolk.app
- AgroPromCifra, UX/UI designer, Apr 2025 to 2026: government digital platforms with dashboards and solutions for agriculture (NDA)
- Travel insurance (NDA), UX/UI designer, Jan 2024 to Feb 2025
- Project Wave, web designer, Sep 2021 to Mar 2025

## Projects
Case studies on the site (each has its own page; Russian versions live at {BASE}/ru/cases/<name>/):
- [Makefolk]({BASE}/#makefolk): own product, a live workspace for designers, designed and built with AI; try the demo without sign-up at https://makefolk.app/demo
- [Klaris]({BASE}/#klaris): concept, pharmaceutical operations platform with a coded prototype
- [Racemo]({BASE}/#racemo) ([Behance](https://www.behance.net/gallery/260015127/Racemo-Smart-Vineyard-Platform-UXUI)): concept, a smart vineyard platform that tells a winery which day to harvest each plot: a web app for the winemaker and a phone app for the agronomist
- [Circa]({BASE}/#circa) ([Behance](https://www.behance.net/gallery/260314487/Circa-Energy-Forecast-Dashboard-UXUI)): an energy forecast dashboard for web and iOS: sleep, heart rate and habits folded into an hour-by-hour forecast, with a sandbox for tomorrow, self-trials and a body map
- [WatchTogether]({BASE}/#watchtogether): concept, a mobile app for watching films together; the case page embeds the working prototype (veto roulette, mood wheel, shared watchlist, live session with reactions)
- [Brain Trainers]({BASE}/#trainers) ([Behance](https://www.behance.net/gallery/259006155/Brain-Trainers-EdTech-Platform-Redesign-UXUI)): personal concept, online brain trainers for school students: audit, user journey, design system and 55 screens
- [Aura AI]({BASE}/#aura) ([Behance](https://www.behance.net/gallery/250208511/Aura-AI-SaaS-Landing-Page-Design)): concept, landing page for an AI workspace assistant; the case page embeds the full landing that scrolls with the page

More work:
- [Aura AI](https://www.behance.net/gallery/250208511/Aura-AI-SaaS-Landing-Page-Design): AI SaaS landing page
- [Profreza24](https://www.behance.net/gallery/254563699/Profreza24-Website-for-Manufacturing-Company): manufacturing company website

## Profiles
- Behance: https://www.behance.net/lenkka_solo
- LinkedIn: https://www.linkedin.com/in/lenkka-solo/
- Dprofile: https://dprofile.ru/lenkka_solo
'''

def og_html(c):
    ff = ''.join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('file://{FONTS}{pkg}/files/{pkg}-{sub}-{w}-normal.woff2') format('woff2');unicode-range:{rng}}}"
                 for fam, pkg, ws in [('Onest', 'onest', [400, 500]), ('JetBrains Mono', 'jetbrains-mono', [400])] for w in ws
                 for sub, rng in [('latin', 'U+0000-00FF,U+2000-206F'), ('cyrillic', 'U+0400-045F')])
    ru = c['lang'] == 'ru'
    im = lambda n: 'file://' + SRC + 'img/' + n + '.webp'
    lg = c['lang']
    tiles = [im(f'makefolk-{lg}-00-card-1200'), im(f'klaris-{lg}-00-card-1200'), im(f'watchtogether-{lg}-00-card-1200'), im(f'klaris-{lg}-10-dark-1200')]
    return f'''<!doctype html><meta charset="utf-8"><style>{ff}
*{{box-sizing:border-box}}body{{margin:0;width:1200px;height:630px;background:#121211;color:#fff;font-family:'Onest';display:grid;grid-template-columns:1fr 456px;gap:40px;padding:56px}}
.l{{display:flex;flex-direction:column}}
.me{{display:flex;align-items:center;gap:22px}}.me img{{width:96px;height:96px;border-radius:30px;object-fit:cover}}
.me b{{display:block;font:500 34px/1.1 'Onest';letter-spacing:-.03em}}.me span{{display:block;margin-top:6px;font-size:22px;color:#A4A49D}}
h1{{margin:auto 0 0;font:500 62px/1.06 'Onest';letter-spacing:-.04em}}
.u{{margin-top:30px;font:400 19px/1 'JetBrains Mono';color:#7A7A73}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-content:center}}.g img{{width:100%;aspect-ratio:1;border-radius:34px;object-fit:cover;display:block}}
</style><div class="l"><div class="me"><img src="{im('me')}"><div><b>{'Елена Соловьева' if ru else 'Elena Soloveva'}</b><span>{'Продуктовый дизайнер (UX/UI)' if ru else 'Product Designer (UX/UI)'}</span></div></div>
<h1>{'Платформы с данными и AI-продукты' if ru else 'Data-heavy platforms and AI products'}</h1><div class="u">lenkka-solo.github.io</div></div>
<div class="g">{''.join(f'<img src="{t}" style="object-position:{p}">' for t, p in zip(tiles, ['0% 0%', '30% 30%', '50% 45%', '50% 40%']))}</div>'''

ROBOTS = f"""# Search engines and AI assistants are welcome to read this portfolio.
User-agent: *
Allow: /

# AI search and assistants, named so that nothing blocks them by default
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: GPTBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: ClaudeBot
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot-Extended
Allow: /

Sitemap: {BASE}/sitemap.xml
"""

def cpath(lg, cid): return ('/ru' if lg == 'ru' else '') + '/cases/' + cid + '/'

async def main():
    tmp = S + 'v2/_build/'; shutil.rmtree(tmp, ignore_errors=True)
    pages = {}
    for lg in ('en', 'ru'):
        pages[L[lg]['path']] = (lg, None)
        for cid in CASE_IDS: pages[cpath(lg, cid)] = (lg, cid)
    for path, (lg, cid) in pages.items(): wr(tmp + path.lstrip('/') + 'index.html', page(L[lg]))
    # only the images the published page really uses
    used = {'me'} | set(re.findall(r"'(soon-[a-z]+)'", script)) | set(re.findall(r"img\('([a-z0-9-]+)'\)", script))
    AS = json.loads(re.search(r"^const AS = (\{.*\});$", script, re.M).group(1))
    refs = set(re.findall(r"ca\('([a-z]+)','([a-z]+)'\)", script)) | set(re.findall(r"\['(makefolk|klaris|racemo|circa|watchtogether|trainers|aura|unite)','([a-z]+)',", script))
    for p_, k_ in sorted(refs):
        n, w = AS[p_][k_][0], AS[p_][k_][1]
        for lg in ('ru', 'en'): used |= {f'{p_}-{lg}-{n}-1200', f'{p_}-{lg}-{n}-{w}'}
    for cid in CASE_IDS:
        for lg in ('ru', 'en'): used |= {f'{cid}-{lg}-01-cover-1200'}
    os.makedirs(tmp + 'img'); os.makedirs(tmp + 'og')
    vids = [f'{p_}-{lg}-{k}' for k, p_ in re.findall(r"^ (\w+): \[\d+, .*, '([a-z]+)'\]", script, re.M) for lg in ('ru', 'en')]
    assert len(vids) == 6, vids
    used |= {v + '-poster' for v in vids}
    for n in sorted(used): shutil.copy(SRC + 'img/' + n + '.webp', tmp + 'img/' + n + '.webp')
    for v in vids: shutil.copy(SRC + 'img/' + v + '.mp4', tmp + 'img/' + v + '.mp4')
    # live blocks load their own files: the Aura landing, the WatchTogether prototype, textures
    for f in sorted(os.listdir(SRC + 'img')):
        if re.fullmatch(r'(aura|unite|wave|wt)-(landing\.html|app\.html|[a-z-]+\.(woff2|webp))', f) and not re.match(r'(aura|unite|wave|wt)-(ru|en)-', f): shutil.copy(SRC + 'img/' + f, tmp + 'img/' + f)
    # coded prototypes that case pages embed: Racemo is published from here, Klaris already lives in the repo
    shutil.copytree(SRC + 'racemo-app', tmp + 'racemo-app')
    shutil.copytree(SRC + 'klaris', tmp + 'klaris')
    # a share picture for every case page, cut from its cover
    from PIL import Image
    for cid in CASE_IDS:
        for lg in ('ru', 'en'):
            im = Image.open(SRC + f'img/{cid}-{lg}-01-cover-1200.webp').convert('RGB'); W, H = im.size
            h = round(W * 630 / 1200); top = max(0, (H - h) // 2)
            im.crop((0, top, W, top + min(h, H))).resize((1200, 630), Image.LANCZOS).save(tmp + f'og/{cid}-{lg}.jpg', quality=84)
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8811', '--directory', tmp], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    pre, meta = {}, {}
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for path in pages:
            pg = await b.new_page(viewport={'width': 1440, 'height': 900})
            await pg.goto('http://localhost:8811' + path); await pg.wait_for_timeout(1500)
            pre[path] = await pg.evaluate("Object.fromEntries(['side','hd','main','ft'].map(k => [k, document.getElementById(k).innerHTML]))")
            meta[path] = await pg.evaluate("({name: (document.querySelector('.ch h1') || {}).textContent || '', lead: (document.querySelector('.ch .lead') || {}).textContent || '', facts: [...document.querySelectorAll('.ch .facts div')].map(d => d.querySelector('dt').textContent + ': ' + d.querySelector('dd').textContent)})")
            await pg.close()
        for k, c in L.items():
            pg = await b.new_page(viewport={'width': 1200, 'height': 630})
            wr(tmp + '_og.html', og_html(c)); await pg.goto('file://' + tmp + '_og.html'); await pg.wait_for_timeout(700)
            await pg.screenshot(path=tmp + c['og']); await pg.close()
        await b.close()
    srv.terminate(); os.remove(tmp + '_og.html')
    nb = lambda x: re.sub(r'\s+', ' ', x.replace('\u00a0', ' ')).strip()
    cases = {lg: [dict(name=nb(meta[cpath(lg, cid)]['name']), path=cpath(lg, cid)) for cid in CASE_IDS] for lg in ('en', 'ru')}
    for path, (lg, cid) in pages.items():
        c = dict(L[lg])
        if cid:
            m = meta[path]; name, lead = nb(m['name']), nb(m['lead'])
            assert name and lead, path
            c.update(path=path, en=cpath('en', cid), ru=cpath('ru', cid), og='og/' + cid + '-' + lg + '.jpg', case=dict(name=name, lead=lead),
                     title=f"{name} — {SEOT[cid][lg]} | {'Елена Соловьева' if lg == 'ru' else 'Elena Soloveva'}",
                     desc=SEOT[cid][lg][:1].upper() + SEOT[cid][lg][1:] + '. ' + lead + ('. ' if not lead.endswith(('.', '!', '?')) else ' ') + '; '.join(nb(f) for f in m['facts'][:3]) + '.')
        else: c.update(cases=cases[lg])
        wr(tmp + path.lstrip('/') + 'index.html', page(c, pre[path]))
    wr(tmp + 'clients/index.html', stub('/', 'en')); wr(tmp + 'ru/clients/index.html', stub('/ru/', 'ru'))
    for cid in HIDDEN_IDS: wr(tmp + 'cases/' + cid + '/index.html', stub('/', 'en')); wr(tmp + 'ru/cases/' + cid + '/index.html', stub('/ru/', 'ru'))
    wr(tmp + '404.html', P404); wr(tmp + 'robots.txt', ROBOTS)
    llms = LLMS.rstrip() + '\n\n## In short\n' + ''.join(f"- {x['q']['en']} {x['a']['en']}\n" for x in FAQ)
    for cid in CASE_IDS: llms = llms.replace(f'({BASE}/#{cid})', f'({BASE}{cpath("en", cid)})')
    wr(tmp + 'llms.txt', llms)
    urls = []
    for path, (lg, cid) in pages.items():
        en, ru = (cpath('en', cid), cpath('ru', cid)) if cid else ('/', '/ru/')
        alt = f'<xhtml:link rel="alternate" hreflang="en" href="{BASE}{en}"/><xhtml:link rel="alternate" hreflang="ru" href="{BASE}{ru}"/><xhtml:link rel="alternate" hreflang="x-default" href="{BASE}{en}"/>'
        urls.append(f'<url><loc>{BASE}{path}</loc><lastmod>{TODAY}</lastmod>{alt}</url>')
    wr(tmp + 'sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + '\n'.join(urls) + '\n</urlset>\n')
    wr(tmp + 'site.webmanifest', json.dumps({"name": "Elena Soloveva — Portfolio", "short_name": "Elena", "start_url": "/", "display": "browser", "background_color": "#FFFFFF", "theme_color": "#121211", "icons": [{"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"}]}, ensure_ascii=False) + '\n')
    print('built', tmp, 'LOCK', LOCK, 'pages', len(pages), 'images', len(os.listdir(tmp + 'img')))
    for f in ['index.html', 'ru/index.html', 'cases/makefolk/index.html']: print(f, os.path.getsize(tmp + f))
asyncio.run(main())
