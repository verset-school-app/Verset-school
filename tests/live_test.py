from playwright.sync_api import sync_playwright
import json,re,subprocess,time
srv=subprocess.Popen(["python3","-m","http.server","8765","-d","/home/claude/verset-school"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
U="http://localhost:8765/index.html";MOCK=open("tests/live_mock.js").read()
errs=[]
def mk(ctx,name):
  pg=ctx.new_page();pg.on("pageerror",lambda e:errs.append(name+": "+str(e)))
  pg.route("**/peerjs.min.js",lambda r:r.fulfill(body=MOCK,content_type="application/javascript"))
  pg.route("**/fonts.googleapis.com/**",lambda r:r.abort());pg.route("**/gc.zgo.at/**",lambda r:r.abort())
  return pg
def clear(pg): pg.evaluate("document.querySelectorAll('.splash').forEach(x=>x.remove())")
with sync_playwright() as p:
  b=p.chromium.launch()
  ca=b.new_context();ca.add_init_script("localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Dada',sound:false}))")
  cb=b.new_context();cb.add_init_script("localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Paul',sound:false}))")
  # BroadcastChannel needs same context -> use one context, two pages, different names via sessionless trick
  ctx=b.new_context(viewport={"width":400,"height":860});ctx.add_init_script("if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Dada',sound:false}))")
  A=mk(ctx,"A");A.goto(U);A.wait_for_timeout(500);clear(A)
  A.evaluate("duelHome()");A.wait_for_timeout(300);A.screenshot(path="/tmp/0home.png")
  A.get_by_text("Créer un duel en direct").click();A.wait_for_timeout(300);A.get_by_text("Choisir ce jeu").click();A.wait_for_timeout(800)
  t=A.locator("h1").first.inner_text();code=re.search(r"([A-Z0-9]{4})$",t).group(1);print("code",code)
  A.screenshot(path="/tmp/1wait.png")
  B=mk(ctx,"B");B.add_init_script("S_NAME='Paul'");B.goto(U+"#live-"+code);B.wait_for_timeout(400);clear(B)
  B.wait_for_timeout(1500);A.screenshot(path="/tmp/2count.png")
  A.wait_for_timeout(2500)
  for pg,good in ((A,True),(B,False)):pass
  # play: A answers correctly-ish by clicking first, B lets some time out
  for q in range(10):
    for pg in (A,B):
      pg.wait_for_selector(".opt:not([disabled])",timeout=20000);pg.locator(".opt").first.click()
    if q==3:A.screenshot(path="/tmp/3game.png")
    A.wait_for_timeout(1800)
  A.wait_for_timeout(2000);A.screenshot(path="/tmp/4end.png");B.screenshot(path="/tmp/4endB.png")
  print("A:",A.locator("h1").first.inner_text(),"|",A.locator(".vs").first.inner_text().replace("\n"," "))
  print("B:",B.locator("h1").first.inner_text(),"|",B.locator(".vs").first.inner_text().replace("\n"," "))
  # rematch
  A.get_by_role("button",name="Revanche").click();B.wait_for_timeout(300);B.get_by_role("button",name="Revanche").click();A.wait_for_timeout(1500);print("rematch A:",A.locator("h1").first.inner_text())
  # leave
  B.locator(".x").first.click();A.wait_for_timeout(800);print("after leave A:",A.locator("h1").first.inner_text())
  # bad code
  C=mk(ctx,"C");C.goto(U+"#live-ZZZZ");C.wait_for_timeout(2500);clear(C);print("bad code:",C.locator("h1").first.inner_text())
  b.close()
srv.kill();print("ERRORS",errs)
