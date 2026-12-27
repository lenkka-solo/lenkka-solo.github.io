import asyncio, sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width':794,'height':1123})
        for lang, out in [('ru','Elena_Soloveva_CV_RU'),('en','Elena_Soloveva_CV_EN')]:
            await pg.goto(f'file://' + __import__('os').path.abspath('cv.html') + f'?lang={lang}'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
            info = await pg.evaluate("""(()=>{const p=document.querySelector('.page');return {sh:p.scrollHeight,ch:p.clientHeight,main:document.querySelector('.bd>section').getBoundingClientRect().bottom,side:document.querySelector('.bd>aside').getBoundingClientRect().bottom,ft:document.querySelector('.ft').getBoundingClientRect().top,fonts:[...document.fonts].filter(f=>f.status=='loaded').length}})()""")
            print(lang, info)
            await pg.screenshot(path=f'{out}.png', full_page=True)
            await pg.pdf(path=f'{out}.pdf', format='A4', print_background=True, prefer_css_page_size=True)
        await b.close()
asyncio.run(main())
