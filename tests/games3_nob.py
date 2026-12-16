from playwright.sync_api import sync_playwright
URL = "file:///tmp/claude-0/-home-claude/222e68ea-5f6a-555f-ac16-72aa1de1444f/scratchpad/out/index.html"
errors = []
def go_puzzles(page):
    page.evaluate("games('puzzles')")
def go_mots(page):
    page.evaluate("games('mots')")
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 400, "height": 820})
    ctx.add_init_script("if(!localStorage.getItem('verset-school')){localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Luc',log:[],goal:3}))}")
    ctx.add_init_script("window.addEventListener('load',()=>{window.checkBadges=()=>{}})")
    page = ctx.new_page(); page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(URL); page.wait_for_load_state("load"); page.wait_for_timeout(400)
    page.evaluate("document.querySelectorAll('.splash').forEach(s=>s.remove())")
    page.locator("nav button", has_text="Jeux").first.click()
    print("onglets :", page.get_by_role("button", name="Puzzles").count(), page.get_by_role("button", name="Mots & arcade").count())
    page.get_by_role("button", name="Puzzles").click()
    print("tuiles puzzles :", [t.strip().split("\n")[0] for t in page.locator("button.tile b").all_inner_texts()])

    # ---- Mots croisés
    page.locator("button.tile", has_text="Mots croisés").click()
    page.wait_for_timeout(200)
    print("grille :", page.locator(".cwcell").count(), "cases")
    page.get_by_role("button", name="Indice").click()
    filled = page.evaluate("[...document.querySelectorAll('.cwc')].filter(i=>i.value).length")
    print("indice -> lettres placées :", filled)
    sol = page.evaluate("CWD.grid")
    cells = [(r,c) for r in range(len(sol)) for c in range(len(sol[0])) if sol[r][c] != '#']
    # une mauvaise lettre d'abord
    r0,c0 = cells[0]
    page.locator(f'input[aria-label="Case ligne {r0+1}, colonne {c0+1}"]').fill("X")
    page.get_by_role("button", name="Vérifier").click(); page.wait_for_timeout(150)
    print("vérifier -> erreur signalée :", page.get_by_text("à corriger").count() > 0)
    # on remplit toute la grille avec les bonnes lettres
    for (r,c) in cells:
        ch = sol[r][c]
        loc = page.locator(f'input[aria-label="Case ligne {r+1}, colonne {c+1}"]')
        if loc.input_value() != ch:
            loc.fill(ch)
    page.wait_for_timeout(300)
    print("grille complète -> écran de fin :", page.get_by_text("Grille complète").count() > 0)
    go_puzzles(page)

    # ---- Puzzle biblique : niveau facile, résolution par échanges
    page.locator("button.tile", has_text="Puzzle biblique").click()
    page.locator("button.tile", has_text="Facile").click()
    page.wait_for_timeout(300)
    total = page.locator(".pz").count()
    print("puzzle facile : pièces =", total)
    for i in range(total):
        if page.get_by_text("Image complète").count() > 0:
            break
        cur = page.locator(".pz").nth(i).get_attribute("data-p")
        if int(cur) != i:
            j = page.evaluate(f"[...document.querySelectorAll('.pz')].findIndex(x=>x.dataset.p=='{i}')")
            page.locator(".pz").nth(i).click(); page.locator(".pz").nth(j).click()
    page.wait_for_timeout(400)
    print("puzzle résolu -> écran de fin :", page.get_by_text("Image complète").count() > 0)
    go_puzzles(page)

    # ---- Rébus : réponse juste -> verset à trous -> passer
    go_mots(page)
    page.locator("button.tile", has_text="Rébus").click()
    ans = page.evaluate("sshuffle(REBUS,rng(day()+'-rb')).slice(0,5)[0][1]")
    page.fill("#rbin", ans); page.keyboard.press("Enter"); page.wait_for_timeout(200)
    print("rébus juste -> verset à trous :", page.get_by_text("Complète le verset").count() > 0)
    page.locator("input.hole").first.fill("zzzz")
    page.get_by_role("button", name="Vérifier").click(); page.wait_for_timeout(150)
    print("verset faux -> il reste à corriger :", page.get_by_text("à corriger").count() > 0)
    page.get_by_role("button", name="Passer le verset").click(); page.wait_for_timeout(150)
    print("passer -> rébus suivant :", page.get_by_role("button", name="Rébus suivant").count() == 1)
    go_mots(page)

    # ---- Mots brouillés : bon mot -> verset à trous -> passer
    page.locator("button.tile", has_text="Mots brouillés").click()
    page.get_by_role("button", name="Commencer").click(); page.wait_for_timeout(200)
    word = page.evaluate("""(()=>{const L=[...document.querySelectorAll('.anag-c')].map(x=>x.textContent);const key=L.slice().sort().join('');
      const w=ANAG.find(([w])=>[...w].sort().join('')===key);return w?w[0]:null})()""")
    page.fill("#anin", word.lower()); page.keyboard.press("Enter"); page.wait_for_timeout(200)
    print("mot juste -> verset à trous :", page.get_by_text("Complète le verset").count() > 0)
    page.get_by_role("button", name="Passer le verset").click(); page.wait_for_timeout(150)
    print("passer -> nouveau mot :", page.locator(".anag-c").count() > 0 and page.get_by_text("Verset passé").count() > 0)
    page.get_by_role("button", name="Indice (−3 s)").click(); page.wait_for_timeout(100)
    print("indice mot -> texte :", page.get_by_text("commence par").count() > 0)
    go_mots(page)

    # ---- Mots mêlés : indice
    page.locator("button.tile", has_text="Mots mêlés").click(); page.wait_for_timeout(200)
    print("chips longueur :", page.get_by_text("lettres", exact=False).count() >= 6)
    page.get_by_role("button", name="Indice").click(); page.wait_for_timeout(100)
    print("indice mots mêlés :", page.get_by_text("surbrillance").count() > 0)
    go_mots(page)

    # ---- La colombe : mot demandé affiché
    page.locator("button.tile", has_text="La colombe").click(); page.wait_for_timeout(200)
    print("colombe : cible =", page.locator("b", has_text="AMOUR").count() >= 1, "| compteur =", page.get_by_text("0 / 9").count() > 0)
    b.close()
print("PAGE ERRORS:", errors or "aucune")
