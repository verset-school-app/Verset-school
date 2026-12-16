from playwright.sync_api import sync_playwright
URL="file:///tmp/claude-0/-home-claude/222e68ea-5f6a-555f-ac16-72aa1de1444f/scratchpad/out/index.html"
INIT="localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Test',log:[],goal:3}));"
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":400,"height":820},device_scale_factor=2)
    pg.add_init_script(INIT); pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.goto(URL); pg.wait_for_timeout(400); pg.evaluate("document.querySelectorAll('.splash').forEach(s=>s.remove())")
    pg.evaluate("verse(all().find(v=>v.ref==='Psaume 91:11'))"); pg.wait_for_timeout(300)
    print("open details:",pg.evaluate("document.querySelector('.cxmore').open"))
    print("sections:",pg.evaluate("[...document.querySelectorAll('.cxh')].map(x=>x.textContent)"))
    pg.screenshot(path="/home/claude/ctx_verse.png",full_page=True)
    pg.fill("textarea[id^=note-]","Pourquoi le diable cite-t-il ce psaume ?"); pg.wait_for_timeout(800)
    print("saved note:",pg.evaluate("JSON.parse(localStorage.getItem('verset-school')).notes"))
    pg.evaluate("verse(all().find(v=>v.ref==='Jean 3:16'))"); pg.wait_for_timeout(200)
    print("NT label:",pg.evaluate("[...document.querySelectorAll('.cxh')].map(x=>x.textContent)"))
    pg.evaluate("me()"); pg.wait_for_timeout(200)
    print("notes in Progrès:",pg.evaluate("[...document.querySelectorAll('.card .kicker')].map(x=>x.textContent).filter(t=>t.includes('notes'))"))
    pg.screenshot(path="/home/claude/ctx_me.png")
    pg.evaluate("learn()"); pg.wait_for_timeout(200); pg.click("details.howto summary"); pg.wait_for_timeout(200)
    pg.screenshot(path="/home/claude/ctx_learn.png")
    pg.evaluate("done(all().find(v=>v.ref==='Jean 3:16'),true,'hide')"); pg.wait_for_timeout(600)
    print("meditation:",pg.evaluate("(document.querySelector('.card.med p:last-child')||{}).textContent"))
    pg.screenshot(path="/home/claude/ctx_done.png")
    # lv>0 => details closed
    pg.evaluate("verse(all().find(v=>v.ref==='Jean 3:16'))"); pg.wait_for_timeout(200)
    print("details open after learning:",pg.evaluate("document.querySelector('.cxmore').open"))
    b.close()
print("ERRORS",errs)
