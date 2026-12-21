import io, sys
p = sys.argv[1]; s = io.open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
ENT = "Product designer (UX/UI), seven years in design. I design data-heavy web platforms and dashboards, as well as mobile apps: from user flows to a design system. I build prototypes and small products in code with AI. Working remotely."
RUT = "Продуктовый дизайнер (UX/UI), 7 лет в дизайне. Проектирую веб-платформы с данными и дашбордами, а также мобильные приложения: от сценариев до дизайн-системы. Прототипы и небольшие продукты собираю в коде с помощью ИИ. Работаю удалённо."
rep("title='Elena Soloveva — Product Designer (UX/UI) | data platforms and AI products'", "title='Elena Soloveva — Product Designer (UX/UI) | data-heavy web platforms, dashboards, coded prototypes'")
rep("desc='Product designer (UX/UI), seven years in design. Data-heavy platforms, mobile apps and products of my own: from user flows and structure to mockups, a design system and a prototype. Working remotely.'", "desc='" + ENT + "'")
rep("title='Елена Соловьева — продуктовый дизайнер (UX/UI) | платформы с данными и AI-продукты'", "title='Елена Соловьева — продуктовый дизайнер (UX/UI) | веб-платформы с данными, дашборды, прототипы в коде'")
rep("desc='Продуктовый дизайнер (UX/UI), 7 лет в дизайне. Платформы с данными, мобильные приложения и собственные продукты: от сценариев и структуры до макетов, дизайн-системы и прототипа. Работаю удалённо.'", "desc='" + RUT + "'")
rep("> Product designer (UX/UI), seven years in design. Data-heavy platforms, mobile apps and products of my own: from user flows and structure to mockups, a design system and a prototype. Working remotely.", "> " + ENT)
rep("knowsAbout=['Product design', 'UX/UI design', 'Dashboard design', 'Design systems', 'Prototyping', 'AI products', 'Web design', 'Brand identity']",
    "knowsAbout=['Web platform design', 'Dashboard design', 'Product design', 'UX/UI design', 'Mobile app design', 'Design systems', 'Interactive prototyping', 'Coded prototypes', 'AI products']")
# FAQ + SEO titles parsed from the site source
rep("LOCK = 'const LOCK = true;' in script\n", "LOCK = 'const LOCK = true;' in script\nFAQ = json.loads(re.search(r'const FAQ = (\\[.*?\\]);\\n', script).group(1))\nSEOT = json.loads(re.search(r'const SEOT = (\\{.*?\\});\\n', script).group(1))\n")
rep("        if n['@type'] == 'WebSite': n['name'] = 'Elena Soloveva — Portfolio'\n",
    "        if n['@type'] == 'WebSite': n['name'] = 'Elena Soloveva — Portfolio'\n    if not c.get('case'):\n        g['@graph'].append({'@type': 'FAQPage', '@id': BASE + c['path'] + '#faq', 'inLanguage': c['lang'], 'mainEntity': [{'@type': 'Question', 'name': x['q'][c['lang']], 'acceptedAnswer': {'@type': 'Answer', 'text': x['a'][c['lang']]}} for x in FAQ]})\n")
rep("title=(f'{name} — кейс Елены Соловьевой, продуктового дизайнера (UX/UI)' if lg == 'ru' else f'{name} — case study by Elena Soloveva, Product Designer (UX/UI)'),\n                     desc=lead",
    "title=f\"{name} — {SEOT[cid][lg]} | {'Елена Соловьева' if lg == 'ru' else 'Elena Soloveva'}\",\n                     desc=SEOT[cid][lg][:1].upper() + SEOT[cid][lg][1:] + '. ' + lead")
io.open(p, 'w', encoding='utf-8').write(s); print('ok')
