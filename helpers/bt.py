import asyncio, sys
sys.argv=['x','x','x','0','0']
exec(open('shot.py').read().split('async def main')[0])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1440,'height':900})
        errs=[]; bad=[]
        pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
        pg.on('response',lambda r: r.status>=400 and bad.append((r.status,r.url)))
        await pg.route('https://fonts.googleapis.com/**',lambda r: r.fulfill(status=200,content_type='text/css',body=css()))
        async def ff(r): await r.fulfill(status=200,content_type='font/woff2',body=open(F+r.request.url.split('fonts.local/')[1],'rb').read())
        await pg.route('https://fonts.local/**',ff)
        B='http://localhost:8811'
        await pg.goto(B+'/'); await pg.wait_for_timeout(1200)
        await pg.locator('.works a.work').nth(3).click(); await pg.wait_for_timeout(800)
        print('1', pg.url, await pg.title())
        await pg.go_back(); await pg.wait_for_timeout(600); print('2', pg.url, await pg.locator('#works').count())
        await pg.goto(B+'/#unite'); await pg.wait_for_timeout(1000); print('3', pg.url, await pg.locator('.ch h1').text_content())
        await pg.locator('#side [data-lang=ru]').click(); await pg.wait_for_timeout(600); print('4', pg.url, await pg.title())
        await pg.goto(B+'/ru/cases/watchtogether/'); await pg.wait_for_timeout(2500); print('5', await pg.locator('.pt-ph.on').count(), await pg.locator('.ch h1').text_content())
        await pg.locator('.cnv a').nth(3).click(); await pg.wait_for_timeout(900); print('6', pg.url, await pg.evaluate('scrollY'))
        await pg.locator('.ch .back').click(); await pg.wait_for_timeout(700); print('7', pg.url)
        await pg.locator('.ct').first.click(force=True); await pg.wait_for_timeout(700); print('8', pg.url)
        await pg.goto(B+'/cases/racemo/'); await pg.wait_for_timeout(800)
        await pg.locator('.nx a.work').first.click(); await pg.wait_for_timeout(700); print('9', pg.url, await pg.title())
        await pg.locator('#side button[data-to="exp"], #side [data-to="exp"]').first.click(); await pg.wait_for_timeout(1200); print('10', pg.url, await pg.evaluate("Math.round(document.getElementById('exp').getBoundingClientRect().top)"))
        print('errs', errs[:6]); print('bad', bad[:10]); await b.close()
asyncio.run(main())
