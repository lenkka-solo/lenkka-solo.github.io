# Исходники сайта lenkka-solo.github.io

Ветка только для исходников. GitHub Pages публикует ветку `main`, эту ветку он не показывает.

## Что где
- `site/index.html` — исходник сайта (один файл: стили, разметка, скрипт, данные кейсов, FAQ, SEO-названия кейсов `SEOT`).
- `site/build_site.py` — сборка: пререндер 16 страниц (EN/RU главная + 7 кейсов × 2), head с canonical/hreflang/og, JSON-LD, sitemap.xml, robots.txt, llms.txt, og-картинки. Коды подтверждения Google/Bing/Яндекса — в `VERIFY`.
- `site/img`, `site/klaris`, `site/racemo-app` — картинки и встроенные прототипы.
- `helpers/` — вспомогательные скрипты и тесты (bt.py — переходы, ov.py — переполнение на 390/1024/1440).

## Как собрать
1. Положить ветку так, чтобы получилось `$SITE_SCRATCH/v2/site/…` (папка `site` этой ветки = `v2/site`).
2. Шрифты для пререндера: `mkdir -p $SITE_SCRATCH/cvnew && cd $SITE_SCRATCH/cvnew && npm i @fontsource/onest @fontsource/jetbrains-mono @fontsource/manrope @fontsource/instrument-serif @fontsource/cormorant`.
3. Склонировать ветку main и запустить `SITE_SCRATCH=… python3 $SITE_SCRATCH/v2/site/build_site.py <путь к клону main>/`. Результат — в `$SITE_SCRATCH/v2/_build/`.
4. Скопировать в клон main: index.html, ru/index.html, cases/, ru/cases/, og/, racemo-app/, 404.html, llms.txt, sitemap.xml, robots.txt, site.webmanifest, og-en.png, og-ru.png, clients/index.html, ru/clients/index.html, img/*.

## Скрытые проекты
- Кейс можно спрятать с сайта, не удаляя: его id вписывается в `HIDDEN` в `site/index.html` и в `HIDDEN_IDS` в `site/build_site.py` (сборка проверяет, что списки совпадают), а из `CASE_IDS` убирается. Страницы кейса при этом заменяются переадресацией на главную. Сейчас так скрыт Unite.
- Карточка «Скоро на сайте» для SaveFlow лежит в `SOON_OFF`: чтобы вернуть ее, строку нужно перенести в `SOON`.

## Нельзя удалять из main
`google5528d2483880f140.html`, `google034a496688a5ba95.html` и мета-теги google-site-verification, msvalidate.01, yandex-verification — это подтверждение сайта в Google Search Console, Bing Webmaster Tools и Яндекс Вебмастере.

## CV
`cv/cv.html` is the resume template (RU and EN in one file, `?lang=en`). Edit the data at the top of its script, then run `python3 render.py` inside `cv/` (needs Playwright) and copy the two PDFs to `cv/` in the main branch.
