from playwright.sync_api import sync_playwright
URL="file:///tmp/claude-0/-home-claude/222e68ea-5f6a-555f-ac16-72aa1de1444f/scratchpad/out/index.html"
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":400,"height":820})
    pg.add_init_script("localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'T',log:[],goal:3}))")
    pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.goto(URL); pg.wait_for_timeout(400)
    for s in ["home()","learn()","learn('paths')","games('classic')","games('mots')","games('puzzles')","discover()","prayerGuide()","me()"]: pg.evaluate(s)
    n=pg.evaluate("all().length")
    for i in range(n): pg.evaluate(f"verse(all()[{i}]);done(all()[{i}],{str(i%2==0).lower()},'hide')")
    print("verses",n,"missing cx",pg.evaluate("all().filter(v=>!v.cx).map(v=>v.ref)"))
    b.close()
print("ERRORS",errs)
