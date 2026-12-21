import asyncio, sys
sys.argv=['x','x','x','0','0']
exec(open('shot.py').read().split('async def main')[0])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w in (390, 1024, 1440):
            for lg in ('en','ru'):
                for h in ('', '#makefolk', '#watchtogether', '#unite', '#racemo', '#trainers', '#klaris', '#aura'):
                    pg=await b.new_page(viewport={'width':w,'height':844}, is_mobile=w<700, has_touch=w<700)
                    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
                    await pg.route('https://fonts.googleapis.com/**',lambda r: r.fulfill(status=200,content_type='text/css',body=css()))
                    await pg.goto('http://localhost:8810/'+h); await pg.wait_for_timeout(500)
                    if lg=='ru': await pg.evaluate("document.querySelector('[data-lang=ru]').click()"); await pg.wait_for_timeout(300)
                    await pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); await pg.wait_for_timeout(900)
                    r=await pg.evaluate("""(()=>{const W=document.documentElement.clientWidth;const sw=document.documentElement.scrollWidth;
                      const wide=[...document.querySelectorAll('main *')].filter(e=>{if(e.closest('.tick,.pt-ph,.lv,.cnv,.un-out,.phs,.dt,.ios,.dm-w'))return false;const r=e.getBoundingClientRect();return r.width>0&&r.right>W+1}).slice(0,3).map(e=>e.className||e.tagName);
                      const tiny=[...document.querySelectorAll('main *')].filter(e=>{if(e.closest('.tick,.pt-ph,.lv,.dt,.ios,.anim,.dm-w,.fig'))return false;if(!e.childNodes.length||![...e.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim()))return false;return parseFloat(getComputedStyle(e).fontSize)<12}).slice(0,3).map(e=>(e.className||e.tagName)+':'+getComputedStyle(e).fontSize);
                      return {sw,W,wide,tiny}})()""")
                    if r['sw']>r['W'] or r['wide'] or r['tiny'] or errs: print(w,lg,h or 'home',r,errs[:2])
                    await pg.close()
        print('done'); await b.close()
asyncio.run(main())
