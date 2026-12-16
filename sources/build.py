css=open('style.css',encoding='utf-8').read();data=open('data.js',encoding='utf-8').read()+'\n'+open('data2.js',encoding='utf-8').read()+'\n'+open('refs.js',encoding='utf-8').read()+'\n'+open('context.js',encoding='utf-8').read()+'\n'+open('prayer.js',encoding='utf-8').read()+'\n'+open('pbible.js',encoding='utf-8').read();app=open('app.js',encoding='utf-8').read()
meta='''<title>Verset School</title>
<meta name="claude:search" content="Application pour apprendre par cœur des versets courts de la Bible (Louis Segond 1910), avec une colombe animée. Plus de 300 versets en 14 thèmes, chacun avec son contexte, son sens, des repères juifs et une question pour méditer. Cinq méthodes, Memory par familles de versets, quiz à trois niveaux avec explications, mini-jeux, plans de 7 jours, Le savais-tu sur les mots hébreux et grecs, badges et progression.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=Literata:opsz,wght@7..72,500&display=swap">
'''
body='<main id="app" aria-live="off"></main>\n<nav id="nav" aria-label="Navigation principale"></nav>\n<script>\n'+data+'\n'+app+'\n</script>\n'
page=meta+'<style>\n'+css+'</style>\n'+body
open('../lampe.html','w',encoding='utf-8').write(page)
head='<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#6A45F5">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Verset School">\n<link rel="manifest" href="manifest.json">\n<link rel="icon" type="image/png" href="icon-192.png">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<script data-goatcounter="https://verset-school.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>\n<style>body{margin:0}[hidden]{display:none!important}:root{padding-top:env(safe-area-inset-top,0px)}</style>\n'
open('../out/index.html','w',encoding='utf-8').write(head+meta+'<style>\n'+css+'</style>\n</head>\n<body>\n'+body+'<script>if("serviceWorker" in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("sw.js").catch(function(){})}</script>\n</body>\n</html>\n')
print(len(page))
