from playwright.sync_api import sync_playwright
import re,subprocess,time
srv=subprocess.Popen(["python3","-m","http.server","8765","-d","/home/claude/verset-school"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
U="http://localhost:8765/index.html";MOCK=open("/home/claude/verset-school/tests/live_mock.js").read();errs=[]
def mk(ctx,n):
  pg=ctx.new_page();pg.on("pageerror",lambda e:errs.append(n+": "+str(e)))
  pg.route("**/peerjs.min.js",lambda r:r.fulfill(body=MOCK,content_type="application/javascript"))
  pg.route("**/fonts.googleapis.com/**",lambda r:r.abort());pg.route("**/gc.zgo.at/**",lambda r:r.abort());return pg
def clear(pg):pg.evaluate("document.querySelectorAll('.splash').forEach(x=>x.remove())")
def playall(pgs,shot=None):
  for q in range(10):
    for pg in pgs:
      pg.wait_for_selector(".opt:not([disabled])",timeout=25000)
      if q==2 and shot:pg.screenshot(path=shot)
      pg.locator(".opt").nth(q%2).click()
    pgs[0].wait_for_timeout(1800)
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(viewport={"width":400,"height":860})
  ctx.add_init_script("if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Dada',sound:false}))")
  A=mk(ctx,"A");A.goto(U);A.wait_for_timeout(500);clear(A);A.evaluate("duelHome()")
  A.get_by_text("Créer un duel en direct").click();A.wait_for_timeout(300);A.get_by_text("Le mot manquant").click();A.get_by_role("button",name="Paix").click();A.screenshot(path="/tmp/p1.png")
  A.get_by_text("Choisir ce jeu").click();A.wait_for_timeout(800)
  code=re.search(r"([A-Z0-9]{4})$",A.locator("h1").first.inner_text()).group(1);print("code",code,A.locator(".kicker").nth(1).inner_text())
  B=mk(ctx,"B");B.goto(U+"#live-"+code);B.wait_for_timeout(400);clear(B);B.wait_for_timeout(4000)
  print("kickers",A.locator("p.kicker").last.inner_text(),"|",B.locator("p.kicker").last.inner_text())
  print("same Q:",A.locator(".verse").first.inner_text()==B.locator(".verse").first.inner_text())
  playall([A,B],"/tmp/p2.png");A.wait_for_timeout(2500)
  print("A end:",A.locator("h1").first.inner_text(),"reviews",A.locator(".rv").count(),"op marks",A.locator(".rvm.op").count())
  A.screenshot(path="/tmp/p3.png",full_page=True)
  A.get_by_text("Changer de jeu").click();A.wait_for_timeout(300);A.get_by_text("Vrai ou faux",exact=True).click();A.get_by_text("Choisir ce jeu").click();A.wait_for_timeout(1000)
  print("new game:",A.locator("p.kicker").nth(1).inner_text() if A.locator("p.kicker").count()>1 else "?","|B:",B.locator("h1").first.inner_text())
  B.wait_for_timeout(3000);print("B question:",B.locator("p.kicker").last.inner_text())
  B.locator(".x").first.click();A.wait_for_timeout(800)
  # link duel
  C=mk(ctx,"C");C.goto(U);C.wait_for_timeout(400);clear(C);C.evaluate("duelHome()");C.get_by_text("Lancer un duel par lien").click();C.get_by_text("Qui suis-je ?").click();C.get_by_text("Choisir ce jeu").click()
  first=C.locator("h1.prompt").inner_text();playall([C]);C.wait_for_timeout(2500)
  print("link end:",C.locator("h1").first.inner_text(),"reviews",C.locator(".rv").count())
  url=C.evaluate("[...document.querySelectorAll('*')].length") 
  msg=C.evaluate("(()=>{let u=null;const o=navigator.share;return null})()")
  # rebuild link from code: read via kicker? simulate: get last generated hash by intercepting copy
  C.evaluate("navigator.share=undefined");C.get_by_text("Envoyer le défi").click();C.wait_for_timeout(500)
  txt=C.locator("textarea").input_value() if C.locator("textarea").count() else C.evaluate("document.body.innerText")
  m=re.search(r"#duel-[A-Z0-9]{4}-\d+-[a-z0-9.]+",txt);print("link",m and m.group(0))
  D=mk(ctx,"D");D.goto(U+m.group(0));D.wait_for_timeout(400);clear(D);print("invite:",D.locator("p.kicker").first.inner_text());D.get_by_text("Relever le défi").click();D.wait_for_timeout(300)
  print("same first Q:",D.locator("h1.prompt").inner_text()==first)
  E=mk(ctx,"E");E.goto(U+"#duel-K7PM-6");E.wait_for_timeout(400);clear(E);E.get_by_text("Relever le défi").click();E.wait_for_timeout(300);print("legacy Q:",E.locator("h1.prompt").inner_text()==E.evaluate("duelQs('K7PM')[0].q[0]"))
  b.close()
srv.kill();print("ERRORS",errs)
