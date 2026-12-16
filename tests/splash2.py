from playwright.sync_api import sync_playwright
URL="file:///tmp/claude-0/-home-claude/222e68ea-5f6a-555f-ac16-72aa1de1444f/scratchpad/out/index.html"
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page()
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('verset-school',JSON.stringify({seen:true,log:[{d:'2026-12-10',id:'x',ok:true,m:0,t:1}],goal:3}))")
    pg.goto(URL); pg.wait_for_timeout(8000)
    print("utilisateur connu, encore là à 8 s :",pg.locator(".splash").count()==1,"| le savais-tu :",pg.locator(".sp-fact").count()==1)
    pg.wait_for_timeout(2800); print("parti après 10 s :",pg.locator(".splash").count()==0)
    pg.reload(); pg.wait_for_timeout(1000); pg.click(".splash"); pg.wait_for_timeout(600)
    print("touche pour passer :",pg.locator(".splash").count()==0)
    b.close()
print("ERRORS",errs)
