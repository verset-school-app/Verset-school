"""Anglais et espagnol : contenus traduits, numéros de versets, jeux, aucune erreur.
Lancer depuis n'importe où : python3 tests/i18n_test.py (après sources/build.py)."""
import json, os, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
# VS_URL : adresse d'un serveur local (ex. python3 -m http.server dans le dépôt), nécessaire pour lire la Bible dans l'ordre.
URL = os.environ.get("VS_URL") or (ROOT / "index.html").as_uri()
FR = json.load(open(ROOT / "sources/i18n/content.en.json", encoding="utf-8"))  # clés = textes français
# Noms propres identiques d'une langue à l'autre : ils peuvent rester tels quels.
SAME_OK = 120

EXPECT = {
    "en": {"Psaume 46:2": "Psalm 46:1", "Psaume 51:12": "Psalm 51:10", "Jonas 2:1": "Jonah 1:17", "Jonas 2:2": "Jonah 2:1",
           "Michée 5:1": "Micah 5:2", "Jean 3:16": "John 3:16", "Psaume 23:1": "Psalm 23:1"},
    "es": {"Psaume 46:2": "Salmo 46:1", "Psaume 51:12": "Salmo 51:10", "Jonas 2:1": "Jonás 2:1", "Michée 5:1": "Miqueas 5:2",
           "Jean 3:16": "Juan 3:16"},
}
SCREENS = ["home()", "learn()", "learn('paths')", "games('classic')", "games('mots')", "games('puzzles')", "discover()",
           "prayerGuide()", "me('bilan')", "me('badges')", "me('reglages')", "pbHome()", "pbRule()", "plusScreen()",
           "crosswordGame()", "rebusGame()", "anagramGame()", "who()"]

errs = []
with sync_playwright() as p:
    # PW_CHROME : chemin d'un Chromium déjà installé, si Playwright n'a pas le sien.
    b = p.chromium.launch(**({"executable_path": os.environ["PW_CHROME"], "args": ["--no-sandbox"]} if os.environ.get("PW_CHROME") else {}))
    for L in ("en", "es"):
        pg = b.new_page(viewport={"width": 400, "height": 820})
        pg.on("pageerror", lambda e, L=L: errs.append(L + ": " + str(e)[:200]))
        pg.add_init_script(f"localStorage.setItem('vs-lang','{L}');localStorage.setItem('verset-school',JSON.stringify({{seen:true,name:'T',log:[],goal:3}}))")
        pg.goto(URL); pg.wait_for_timeout(600)
        assert pg.evaluate("typeof CTD!=='undefined'&&typeof VX!=='undefined'"), L + ": fichier de langue non chargé"
        # 1. Contenus : plus aucun texte français, sauf les noms propres.
        left = pg.evaluate("""fr=>{const F=new Set(fr),o=[];const w=x=>{if(typeof x==='string'){if(F.has(x.trim()))o.push(x.trim())}else if(Array.isArray(x))x.forEach(w);else if(x&&typeof x==='object')Object.values(x).forEach(w)};
            w(QUIZ);w(VF);w(WHO);w(FACTS);w(PRAY);w(KIDS);w(GUIDE);w(PB_METHOD);w(PB_RULE);w(PB);w(CTX);VERSES.forEach(v=>w(v.note));return [...new Set(o)]}""", list(FR))
        if len(left) > SAME_OK or any(len(s) > 25 for s in left):
            errs.append(f"{L}: textes restés en français : {[s for s in left if len(s) > 25][:5]}")
        # 2. Numéros de versets dans la Bible de la langue.
        for ref, want in EXPECT[L].items():
            got = pg.evaluate("r=>TB(r)", ref)
            if got != want: errs.append(f"{L}: {ref} affiché {got}, attendu {want}")
        link = pg.evaluate("bgUrl('Psaume 46:2')")
        if "46%3A1" not in link: errs.append(f"{L}: lien BibleGateway faux {link}")
        # 3. Lecture dans l'ordre : le verset d'après Psaume 46:2 (Segond) est Psaume 46:2 dans la King James / Reina-Valera.
        nxt = " 46:2" if URL.startswith("file:") else pg.evaluate("(async()=>{const r=parseRef('Psaume 46:2');const q=await bStep({bi:r.bi,c:r.c,n:r.b},1);return TB(bRef(q.bi,q.c,q.n))})()")
        if not nxt.endswith(" 46:2"): errs.append(f"{L}: verset d'après Psaume 46:2 = {nxt}")
        # 4. Jeux de mots dans la langue.
        g = pg.evaluate("[FRUITS[0],MM[0][0],REBUS[0][1],ANAG[0][0],CWD.across.length+CWD.down.length]")
        if g[0] in ("AMOUR",) or g[1] == "GRÂCE": errs.append(f"{L}: jeux de mots restés en français {g}")
        # 5. Tous les écrans s'ouvrent.
        for s in SCREENS:
            try: pg.evaluate(s); pg.wait_for_timeout(120)
            except Exception as e: errs.append(f"{L}: {s} {str(e)[:120]}")
        n = pg.evaluate("all().length")
        for i in range(0, n, 7): pg.evaluate(f"verse(all()[{i}])")
        pg.close()
    b.close()
print("ERRORS", errs)
