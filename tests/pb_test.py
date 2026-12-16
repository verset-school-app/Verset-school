from playwright.sync_api import sync_playwright
URL="file:///tmp/claude-0/-home-claude/222e68ea-5f6a-555f-ac16-72aa1de1444f/scratchpad/out/index.html"
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={"width":390,"height":844})
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('verset-school',JSON.stringify({name:'Test',log:[],mine:[],seenSplash:1,onb:1,badgesInit:1}))")
    pg.goto(URL);pg.wait_for_timeout(400);pg.mouse.click(195,400);pg.wait_for_timeout(11000)
    pg.evaluate("prayerGuide()");pg.wait_for_timeout(300)
    pg.locator(".pbentry").click();pg.wait_for_timeout(500)
    pg.screenshot(path="/home/claude/pbshots/1-accueil.png")
    pg.screenshot(path="/home/claude/pbshots/1b-accueil-full.png",full_page=True)
    pg.locator(".pbrule").first.click();pg.wait_for_timeout(400)
    pg.screenshot(path="/home/claude/pbshots/2-regle.png")
    n=pg.locator(".pq").count(); empty=pg.evaluate("[...document.querySelectorAll('.pq .verse')].filter(e=>e.textContent.length<6).length")
    print("regle: citations",n,"vides",empty)
    pg.get_by_text("J'ai compris").click();pg.wait_for_timeout(1500)
    for k in range(5):
        pg.evaluate(f"pbTheme({k})");pg.wait_for_timeout(300)
        cards=pg.locator(".pbv").count(); empty=pg.evaluate("[...document.querySelectorAll('.pq .verse')].filter(e=>e.textContent.length<8).length")
        print("theme",k,"cartes",cards,"vides",empty)
        if k in (3,4): pg.screenshot(path=f"/home/claude/pbshots/3-theme{k}.png")
    pg.evaluate("pbTheme(0)");pg.wait_for_timeout(300)
    pg.locator(".pbv").first.get_by_text("J'ai prié avec").click();pg.wait_for_timeout(900)
    print("chip prié:",pg.locator(".pbv").first.get_by_text("Prié").count(), "save:",pg.evaluate("JSON.parse(localStorage.getItem('verset-school')).pbd"))
    pg.evaluate("pbHome()");pg.wait_for_timeout(300);print("progress:",pg.locator(".hero .small").first.inner_text())
    pg.emulate_media(color_scheme="dark");pg.evaluate("pbTheme(4)");pg.wait_for_timeout(300);pg.screenshot(path="/home/claude/pbshots/4-dark.png")
    print("ERRORS",errs)
