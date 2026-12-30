import json,re,subprocess,os
subprocess.run(['python3','build_lang.py'],check=True)
subprocess.run(['python3','legal.py'],check=True)  # pages légales FR/EN/ES à la racine
LANGJ=json.load(open('lang.json',encoding='utf-8'))
KEYS=set(LANGJ['ui']['en'])
def _ev(raw):
    try: return json.loads('"'+raw+'"')
    except Exception: return None
_PAT=re.compile(r'"((?:[^"\\\n]|\\.)*)"')
_CMP=re.compile(r'(===|!==|==|!=|case\s*|includes\(|indexOf\(|startsWith\(|endsWith\(|\bin\b)\s*$')
_CMPA=re.compile(r'^\s*(===|!==|==|!=|\bin\b|\?\?)')
def _scan(s):
    sem=set();hits=[]
    for m in _PAT.finditer(s):
        v=_ev(m.group(1))
        if v is None or v not in KEYS: continue
        a=s[max(0,m.start()-14):m.start()];b=s[m.end():m.end()+6]
        if re.match(r'\s*:',b) and re.search(r'[{,]\s*$',a): continue
        if re.search(r'T\($',a): continue
        if _CMP.search(a) or _CMPA.match(b) or (re.search(r'\[\s*$',a) and re.match(r'\s*\]',b)): sem.add(v);continue
        hits.append((m.start(),m.end(),v))
    return sem,hits
def tw(s,sem):
    out=[];p=0
    for a,b,v in _scan(s)[1]:
        if v in sem: continue
        out.append(s[p:a]);out.append((' ' if a and (s[a-1].isalnum() or s[a-1] in '_$') else '')+'T('+s[a:b]+')');p=b
    out.append(s[p:]);return ''.join(out)
_src={f:open(f,encoding='utf-8').read() for f in ['app.js','live.js','online.js']}
SEM=set().union(*[_scan(x)[0] for x in _src.values()])
I18NJS='const I18N=(typeof LUI!=="undefined"&&LUI)||{ui:{},books:{},labels:{}};\n'+open('i18n.js',encoding='utf-8').read()
css=open('style.css',encoding='utf-8').read();data=open('data.js',encoding='utf-8').read()+'\n'+open('data2.js',encoding='utf-8').read()+'\n'+open('refs.js',encoding='utf-8').read()+'\n'+open('context.js',encoding='utf-8').read()+'\n'+open('prayer.js',encoding='utf-8').read()+'\n'+open('pbible.js',encoding='utf-8').read()+'\n'+tw(_src['live.js'],SEM)+'\n'+re.sub(r'const VT=\{.*?\}\};\n','const VT=typeof LVT!=="undefined"?{[LANG]:LVT}:{};\n',open('tr.js',encoding='utf-8').read(),count=1,flags=re.S)+'\n'+open('trcontent.js',encoding='utf-8').read();data=I18NJS+'\n'+data+'\nconst HAS_LOUANGE='+('true' if os.path.exists('../audio/louange.mp3') else 'false')+';';app=tw(_src['online.js'],SEM)+'\n'+tw(_src['app.js'],SEM)
meta='''<title>Verset School</title>
<meta name="description" content="Apprends la Bible par cœur, un verset court à la fois : jeux, duels entre amis, prière avec la Bible et voix naturelle. Gratuit, en français, anglais et espagnol.">
<meta property="og:title" content="Verset School">
<meta property="og:description" content="Apprends la Bible par cœur, un verset court à la fois, en jouant.">
<meta property="og:type" content="website">
<meta name="claude:search" content="Application pour apprendre par cœur des versets courts de la Bible (Louis Segond 1910), avec une colombe animée. Plus de 300 versets en 14 thèmes, chacun avec son contexte, son sens, des repères juifs et une question pour méditer. Cinq méthodes, Memory par familles de versets, quiz à trois niveaux avec explications, mini-jeux, plans de 7 jours, Le savais-tu sur les mots hébreux et grecs, badges et progression.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preload" href="fonts/nunito-latin.woff2" as="font" type="font/woff2" crossorigin><style>FONTCSS</style>
'''
body='<div id="preboot" class="splash" aria-hidden="true"></div>\n<main id="app" aria-live="off"></main>\n<nav id="nav" aria-label="Navigation principale"></nav>\n<script>var vl=null;try{vl=localStorage.getItem("vs-lang")}catch(e){}vl=vl||(location.search.match(/[?&]lang=(fr|en|es)(?:&|$)/)||[])[1];if(vl==="en"||vl==="es")document.write(\'<script src="lang/\'+vl+\'.js"><\\/script>\')</script>\n<script>\n'+data+'\n'+app+'\n</script>\n'
page=meta+'<style>\n'+css+'</style>\n'+body
open('../out/lampe.html','w',encoding='utf-8').write(page)  # version sans en-tête, hors du dépôt
head='<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#6A45F5">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Verset School">\n<link rel="manifest" href="manifest.json">\n<link rel="icon" type="image/png" href="icon-192.png">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<script data-goatcounter="https://verset-school.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n<style>body{margin:0}[hidden]{display:none!important}:root{padding-top:env(safe-area-inset-top,0px)}</style>\n'
html=head+meta+'<style>\n'+css+'</style>\n</head>\n<body>\n'+body+'<script>if("serviceWorker" in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("sw.js").catch(function(){})}</script>\n</body>\n</html>\n'
# Politique de sécurité du contenu : seuls nos scripts (empreintes) et les services listés.
import hashlib,base64
def _h(x):return "'sha256-"+base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode()+"'"
_ins=re.findall(r'<script>(.*?)</script>',html,flags=re.S)
CSP=("default-src 'self'; script-src 'self' "+' '.join(_h(x) for x in _ins)+" https://gc.zgo.at https://cdn.jsdelivr.net; "
 "style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob: https://verset-school.goatcounter.com; media-src 'self' blob:; "
 "connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://verset-school.goatcounter.com https://0.peerjs.com wss://0.peerjs.com http://127.0.0.1:8085 http://127.0.0.1:9099; "
 "object-src 'none'; base-uri 'self'; form-action 'self'")
html=html.replace('FONTCSS',open('fonts.css',encoding='utf-8').read().replace('\n',''))
html=html.replace('<meta charset="utf-8">\n','<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="'+CSP+'">\n',1)
open('../out/index.html','w',encoding='utf-8').write(html)
print(len(page))
