/* Pages légales (générées par sources/legal.py) : 4 pages × 3 langues, une seule langue visible, contenus obligatoires,
   liens internes valides, liens de l'appli (Réglages, consentement) dans la bonne langue, pages en cache hors connexion.
   Lancer : node tests/legal_test.js (serveur local sur VS_URL, par défaut http://127.0.0.1:8766/) */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const BASE=(process.env.VS_URL||'http://127.0.0.1:8766/index.html').replace(/index\.html$/,'');
const ROOT=path.join(__dirname,'..'),errs=[];
const NEED={confidentialite:{fr:['Firebase','GoatCounter','PeerJS','15 ans','CNIL','Supprimer mon compte','6.1.b','6.1.f','portabilité','40 derniers messages'],en:['Firebase','GoatCounter','PeerJS','Under 15','CNIL','Delete my account','6(1)(b)','portability'],es:['Firebase','GoatCounter','PeerJS','14 años','AEPD','Eliminar mi cuenta','6.1.b','portabilidad']},
 conditions:{fr:['gratuite','15 ans','triche','droit français','médiateur'],en:['free','Under 15','cheating','French law','mediator'],es:['gratuita','14 años','trampas','ley francesa','mediador']},
 mentions:{fr:['Witness Factory','GitHub','SIREN','[À COMPLÉTER]'],en:['Witness Factory','GitHub','SIREN','[À COMPLÉTER]'],es:['Witness Factory','GitHub','SIREN','[À COMPLÉTER]']},
 credits:{fr:['Louis Segond 1910','King James','Reina-Valera 1909','Nunito','Literata','Open Font License','ElevenLabs','MIT'],en:['Louis Segond 1910','King James','Reina-Valera 1909','Nunito','Literata','Open Font License','ElevenLabs','MIT'],es:['Louis Segond 1910','King James','Reina-Valera 1909','Nunito','Literata','Open Font License','ElevenLabs','MIT']}};
(async()=>{const b=await chromium.launch(),pg=await b.newPage({viewport:{width:390,height:844}});pg.on('pageerror',e=>errs.push('page: '+e.message));
 for(const p of Object.keys(NEED)){if(!fs.existsSync(path.join(ROOT,p+'.html'))){errs.push(p+'.html manquant');continue}
  for(const l of ['fr','en','es']){await pg.goto(BASE+p+'.html?lang='+l);
   const r=await pg.evaluate(l=>({txt:document.body.innerText,lang:document.documentElement.lang,shown:[...document.querySelectorAll('section[lang]')].filter(s=>s.offsetParent).map(s=>s.lang),title:document.title,
     links:[...document.querySelectorAll('section[lang='+l+'] a')].map(a=>a.getAttribute('href')),ext:[...document.querySelectorAll('a[target=_blank]')].filter(a=>!/noopener/.test(a.rel)).length,wide:document.documentElement.scrollWidth>innerWidth}),l);
   if(r.lang!==l||r.shown.join()!==l)errs.push(p+' '+l+' : langue affichée '+r.lang+' / '+r.shown);
   for(const w of NEED[p][l])if(!r.txt.includes(w))errs.push(p+' '+l+' : manque « '+w+' »');
   if(!/Verset School/.test(r.title))errs.push(p+' '+l+' : titre');if(r.ext)errs.push(p+' '+l+' : lien externe sans noopener');if(r.wide)errs.push(p+' '+l+' : déborde sur téléphone');
   for(const h of r.links){const f=h.split(/[?#]/)[0];if(!f||/^(https?:|mailto:)/.test(h))continue;if(f!=='./'&&!fs.existsSync(path.join(ROOT,f)))errs.push(p+' '+l+' : lien cassé '+h)}}
  // choix de langue par les boutons
  await pg.goto(BASE+p+'.html?lang=fr');await pg.click('.langs button[value=es]');if(await pg.evaluate(()=>document.documentElement.lang)!=='es')errs.push(p+' : bouton Español');
  if(!(await pg.evaluate(()=>[...document.querySelectorAll('section[lang=es] nav a')].every(a=>/\?lang=es$/.test(a.href)))))errs.push(p+' : liens de navigation pas en espagnol')}
 // seules les mentions gardent des champs à compléter
 for(const p of ['confidentialite','conditions','credits'])if(fs.readFileSync(path.join(ROOT,p+'.html'),'utf8').includes('À COMPLÉTER'))errs.push(p+' : champ à compléter inattendu');
 // l'appli : liens des Réglages dans la langue choisie
 for(const l of ['fr','en']){const c=await b.newContext(),q=await c.newPage();await q.addInitScript(l=>{localStorage.setItem('vs-lang',l);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Test',log:[],goal:3}))},l);
  await q.goto(BASE+'index.html');await q.waitForTimeout(800);await q.evaluate(()=>me('reglages'));await q.waitForTimeout(400);
  const hs=await q.evaluate(()=>[...document.querySelectorAll('.legal a')].map(a=>a.getAttribute('href')+'|'+a.textContent+'|'+a.rel));
  if(hs.length!==4||!hs.every(x=>x.includes('?lang='+l)&&/noopener/.test(x)))errs.push('liens des Réglages '+l+' : '+hs.join(' '));
  if(l==='en'&&!hs.some(x=>x.includes('Legal notice')))errs.push('liens des Réglages non traduits : '+hs.join(' '));await c.close()}
 const sw=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8');for(const p of Object.keys(NEED))if(!sw.includes('"./'+p+'.html"'))errs.push('sw.js : '+p+'.html pas en cache');
 console.log('ERRORS',JSON.stringify(errs));await b.close()})().catch(e=>{console.log('ERRORS',JSON.stringify([String(e).slice(0,300)]));process.exit(1)})
