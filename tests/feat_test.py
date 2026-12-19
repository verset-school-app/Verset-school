from playwright.sync_api import sync_playwright
URL="file:///tmp/claude-0/-home-claude/222e68ea-5f6a-555f-ac16-72aa1de1444f/scratchpad/out/index.html"
errs=[]
def st(due=None,extra=""):
    import json
    return "localStorage.setItem('verset-school',JSON.stringify(Object.assign({seen:true,name:'T',log:[{d:'2026-12-10',id:'x',ok:true,m:0,t:1}],goal:3},"+(extra or "{}")+")));"
with sync_playwright() as p:
    b=p.chromium.launch()
    # 1. splash first launch vs returning
    pg=b.new_page(viewport={"width":400,"height":820}); pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.goto(URL); pg.wait_for_timeout(3000); print("1. 1er lancement, splash encore là après 3 s :",pg.locator(".splash").count()==1)
    pg.close()
    pg=b.new_page(viewport={"width":400,"height":820},device_scale_factor=2); pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.add_init_script(st(extra="{lv:{'Psaume 23:1':2,'Jean 3:16':1,'Romains 8:28':3},due:{'Psaume 23:1':'2026-12-01','Jean 3:16':'2026-12-02','Romains 8:28':'2099-01-01'}}"))
    pg.goto(URL); pg.wait_for_timeout(1200); print("   retour : splash présent à 1,2 s :",pg.locator(".splash").count()==1)
    pg.wait_for_timeout(1700); print("   retour : splash parti à 2,9 s :",pg.locator(".splash").count()==0)
    # 3. review
    print("3. carte révision :",pg.locator("text=versets à réviser").count()==1)
    pg.screenshot(path="/home/claude/f_home.png")
    pg.click("text=versets à réviser"); pg.wait_for_timeout(300)
    pg.evaluate("done(all().find(v=>v.ref==='Psaume 23:1'),true,'x')"); pg.wait_for_timeout(300)
    print("   bouton suivant :",pg.locator("text=Verset suivant à réviser (1)").count()==1)
    print("   intervalle après réussite niv.3 :",pg.evaluate("S.due['Psaume 23:1']"))
    pg.click("text=Verset suivant à réviser"); pg.wait_for_timeout(300)
    pg.evaluate("done(all().find(v=>v.ref==='Jean 3:16'),false,'x')"); pg.wait_for_timeout(300)
    print("   fin des révisions (même après un échec) :",pg.locator("text=Révisions du jour terminées").count()==1)
    # 4. share image fallback
    pg.evaluate("verse(all().find(v=>v.ref==='Jean 3:16'))"); pg.wait_for_timeout(200)
    pg.click("text=Partager en image"); pg.wait_for_timeout(1500)
    src=pg.evaluate("(document.querySelector('main img')||{}).src||''")
    print("4. image créée :",src.startswith("blob:"))
    data=pg.evaluate("""async()=>{const b=await verseImage(all().find(v=>v.ref==='Jean 3:16'));const r=new FileReader();return await new Promise(ok=>{r.onload=()=>ok(r.result);r.readAsDataURL(b)})}""")
    import base64; open("/home/claude/f_share.png","wb").write(base64.b64decode(data.split(",")[1]))
    # 5. kids
    pg.evaluate("me('reglages')"); pg.wait_for_timeout(200)
    pg.click("[aria-label='Mode enfants']"); pg.wait_for_timeout(200)
    print("5. mode enfants :",pg.evaluate("S.kids"))
    pg.evaluate("learn()"); pg.wait_for_timeout(200)
    print("   versets longs masqués :",pg.evaluate("[...document.querySelectorAll('main .stack button')].some(b=>b.textContent.includes('Jean 3:16'))")==False)
    pg.evaluate("learn('paths')"); pg.wait_for_timeout(200)
    print("   1er plan affiché :",pg.evaluate("document.querySelector('main .tile b').textContent"))
    pg.evaluate("verse(all().find(v=>v.ref==='Psaume 23:1'))"); pg.wait_for_timeout(200)
    print("   explication enfant :",pg.evaluate("document.querySelector('.ctx p:nth-of-type(2)').textContent")[:60])
    pg.screenshot(path="/home/claude/f_kids.png",full_page=True)
    pg.evaluate("me()"); pg.wait_for_timeout(200)
    print("7. lien confidentialité :",pg.locator("text=Politique de confidentialité").count()==1)
    b.close()
print("ERRORS",errs)
