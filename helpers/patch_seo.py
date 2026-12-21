import io, json, sys
p = sys.argv[1]; s = io.open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:60], s.count(a)); s = s.replace(a, b)
FAQ = [
 {"q": {"ru": "Чем вы занимаетесь?", "en": "What do you do?"},
  "a": {"ru": "Я продуктовый дизайнер (UX/UI). Чаще всего проектирую веб-платформы с данными: дашборды, сложные формы, рабочие места для разных ролей. Делаю и мобильные приложения. Веду задачу от сценариев и структуры до дизайн-системы и передачи в разработку.",
        "en": "I’m a product designer (UX/UI). Most often I design data-heavy web platforms: dashboards, complex forms, workspaces for different roles. I also design mobile apps. I take a task from user flows and structure to a design system and developer handoff."}},
 {"q": {"ru": "Какой у вас опыт?", "en": "What is your experience?"},
  "a": {"ru": "7 лет в дизайне. Работала над государственными цифровыми платформами для сельского хозяйства с дашбордами (под NDA), над сервисом страхования путешествий и над сайтами. Сейчас развиваю собственный продукт Makefolk.",
        "en": "Seven years in design. I worked on government digital platforms for agriculture with dashboards (under NDA), on a travel insurance service and on websites. Now I’m growing my own product, Makefolk."}},
 {"q": {"ru": "В каких сферах есть кейсы?", "en": "Which industries do your cases cover?"},
  "a": {"ru": "Фармацевтическое производство (Klaris), виноделие (Racemo), образование (тренажеры для школьников), AI-сервисы (Aura, Makefolk), кино и досуг (WatchTogether), приложения для пар (Unite). Часть кейсов — концепты, это указано на их страницах.",
        "en": "Pharmaceutical manufacturing (Klaris), winemaking (Racemo), education (brain trainers for school students), AI services (Aura, Makefolk), films and leisure (WatchTogether), apps for couples (Unite). Some cases are concepts; their pages say so."}},
 {"q": {"ru": "Вы только рисуете макеты?", "en": "Do you only make mockups?"},
  "a": {"ru": "Нет, собираю интерактивные прототипы и небольшие продукты в коде с помощью ИИ. Прототипы в кейсах на этом сайте можно прощелкать, а Makefolk я спроектировала, собрала и запустила сама.",
        "en": "No, I also build interactive prototypes and small products in code with AI. The prototypes in the cases on this site are clickable, and Makefolk I designed, built and launched myself."}},
 {"q": {"ru": "Как с вами связаться?", "en": "How can I reach you?"},
  "a": {"ru": "Работаю удаленно. Ищу постоянную работу в продуктовой команде или агентстве, проектные задачи тоже рассматриваю. Telegram: @lenkka_solo, почта: lenkka.solo@gmail.com.",
        "en": "I work remotely. I’m looking for a permanent role in a product team or an agency and also consider project work. Telegram: @lenkka_solo, email: lenkka.solo@gmail.com."}},
]
SEOT = {
 "klaris": {"ru": "дизайн платформы для фармацевтического производства", "en": "pharmaceutical manufacturing platform design"},
 "racemo": {"ru": "дизайн веб-платформы и мобильного приложения для виноделия", "en": "web platform and mobile app design for winemaking"},
 "makefolk": {"ru": "рабочее пространство для дизайнеров, спроектировано и собрано с ИИ", "en": "a workspace for designers, designed and built with AI"},
 "watchtogether": {"ru": "дизайн iOS-приложения для совместного просмотра фильмов", "en": "iOS app design for watching films together"},
 "trainers": {"ru": "редизайн EdTech-платформы и дизайн-система", "en": "EdTech platform redesign and design system"},
 "aura": {"ru": "дизайн лендинга для AI-продукта", "en": "landing page design for an AI product"},
 "unite": {"ru": "дизайн мобильного приложения для пар", "en": "mobile app design for couples"},
}
rep("const NAV = [", "const FAQ = " + json.dumps(FAQ, ensure_ascii=False) + ";\nconst SEOT = " + json.dumps(SEOT, ensure_ascii=False) + ";\nconst NAV = [")
rep("nWork:'Кейсы', ", "nWork:'Кейсы', qP:'Вопросы', qH:'Коротко обо мне', ")
rep("nWork:'Work', ", "nWork:'Work', qP:'Questions', qH:'In short, about me', ")
rep("sub:'От сценариев и структуры до макетов, дизайн-системы и прототипа.'", "sub:'От сценариев и структуры до дизайн-системы и прототипа в коде.'")
rep("sub:'From user flows and structure to mockups, a design system and a prototype.'", "sub:'From user flows and structure to a design system and a coded prototype.'")
rep("""${esc(t('iL'))} →</a></div>
   </section>`;
}""", """${esc(t('iL'))} →</a></div>
   </section>
   <section class="sec" id="faq">
     ${split(t('qP'), t('qH'))}
     <ul class="lst faq rv">${FAQ.map(x => `<li><b>${esc(T(x.q))}</b><span>${esc(T(x.a))}</span></li>`).join('')}</ul>
   </section>`;
}""")
rep(".lst span{color:var(--muted)}\n", ".lst span{color:var(--muted)}\n.faq b{font-size:16px}\n.faq span{font-size:16px;line-height:1.55;max-width:64ch}\n")
rep("document.title = c ? `${T(c.name)} — ${lang === 'ru' ? 'кейс' : 'case study'} | ", "document.title = c ? `${T(c.name)} — ${SEOT[c.id] ? SEOT[c.id][lang] : (lang === 'ru' ? 'кейс' : 'case study')} | ")
io.open(p, 'w', encoding='utf-8').write(s); print('ok')
