/* Pseudo (sources/online.js) contre les émulateurs Firebase : choix, format, doublon, recherche par un ami (en anglais),
   changement, aucune liste possible, usurpation refusée, écran caché avec les anciennes règles (lecture refusée).
   Prérequis : comme online_test.js. Lancer : node tests/pseudo_test.js */
const {chromium}=require('playwright');
const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const CFG={apiKey:'fake',projectId:'demo-vs',emu:'http://127.0.0.1:9099',fs:'http://127.0.0.1:8085'};
const errs=[],ok=(c,m)=>{if(!c)errs.push(m)};
(async()=>{const b=await chromium.launch();const R=Math.random().toString(36).slice(2,7),PS='marie_'+R;
 async function phone(name,lang='fr'){const ctx=await b.newContext({viewport:{width:390,height:844}}),pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(name+' page: '+e.message));
  await pg.addInitScript(([name,cfg,lang])=>{if(!localStorage.getItem('verset-school')){localStorage.setItem('vs-fb-test',JSON.stringify(cfg));localStorage.setItem('vs-lang',lang);localStorage.setItem('verset-school',JSON.stringify({seen:true,name,log:[],goal:3}))}},[name,CFG,lang]);
  await pg.goto(URL);await pg.waitForTimeout(700);await pg.evaluate(()=>document.querySelectorAll('[class*=splash]').forEach(e=>e.remove()));await pg.evaluate(async()=>{await oActivate()});return pg}
 const main=pg=>pg.evaluate(()=>document.querySelector('main').innerText);
 const wait=(pg,t,ms=8000)=>pg.waitForFunction(t=>document.querySelector('main').innerText.toLowerCase().includes(t.toLowerCase()),t,{timeout:ms}).then(()=>true,()=>false);
 const A=await phone('Marie'),Bp=await phone('Ben','en'),C=await phone('Carl');
 await A.evaluate(()=>friendsHome());ok(await wait(A,'Choisir ce pseudo'),'carte pseudo visible : '+(await main(A)).slice(0,300));
 await A.fill('#psin','9ab');await A.click('#pseudo button');ok(await wait(A,'3 à 20 lettres'),'format vérifié');
 await A.fill('#psin','Admin');await A.click('#pseudo button');ok(await wait(A,'3 à 20 lettres'),'pseudo réservé refusé');
 await A.fill('#psin','  Marié_'+R+' ');await A.click('#pseudo button');ok(await wait(A,'@'+PS),'pseudo choisi (accents et majuscules normalisés) : '+(await main(A)).slice(0,400));
 ok(await A.evaluate(()=>S.on.ps)===PS,'pseudo enregistré');
 await C.evaluate(()=>friendsHome());await wait(C,'Choisir ce pseudo');await C.fill('#psin',PS);await C.click('#pseudo button');ok(await wait(C,'déjà pris'),'doublon refusé');
 // B (anglais) trouve A par son pseudo
 await Bp.evaluate(()=>friendsHome());await wait(Bp,'Add a friend');await Bp.fill('#fcode','@'+PS);await Bp.click('button:has-text("Add")');ok(await wait(Bp,'Friend request sent to Marie'),'ami trouvé par pseudo : '+(await main(Bp)).slice(0,300));
 ok(await A.evaluate(async()=>(await fList('/users/'+S.on.uid+'/inbox')).some(m=>m.type==='freq'&&m.fromName==='Ben')),'demande d ami reçue par Marie');
 await Bp.fill('#fcode','personne_'+R);await Bp.click('button:has-text("Add")');ok(await wait(Bp,'No friend with this code or username'),'pseudo inconnu');
 // changement : l'ancien pseudo est libéré
 await A.fill('#psin','marie2_'+R);await A.click('#pseudo button');await wait(A,'@marie2_'+R);await A.waitForTimeout(800);
 ok(await A.evaluate(async p=>!(await fGet('/pseudos/'+p)),PS),'ancien pseudo libéré');
 // sécurité : pas de liste, pas d'usurpation
 const lst=await C.evaluate(async()=>{try{await fList('/pseudos');return 'liste'}catch(e){return e.status}});ok(lst===403,'liste des pseudos refusée : '+lst);
 const usurp=await C.evaluate(async p=>{try{await fSet('/users/'+S.on.uid,{ps:p});return 'ok'}catch(e){return e.status}},'marie2_'+R);ok(usurp===403,'afficher le pseudo d un autre refusé : '+usurp);
 const steal=await C.evaluate(async p=>{try{await fSet('/pseudos/'+p,{uid:S.on.uid});return 'ok'}catch(e){return e.status}},'marie2_'+R);ok(steal===403,'voler un pseudo refusé : '+steal);
 // suppression du compte : pseudo libéré
 await A.evaluate(async()=>{await oAccountDelete()});ok(await C.evaluate(async p=>!(await fGet('/pseudos/'+p)),'marie2_'+R),'pseudo libéré à la suppression');
 // anciennes règles (lecture refusée) : carte « Bientôt »
 await C.route('**/documents/pseudos/zz-verif',r=>r.fulfill({status:403,contentType:'application/json',body:'{"error":{"code":403}}'}));
 await C.evaluate(()=>{OPSON=null;friendsHome()});ok(await wait(C,'Bientôt : choisis un pseudo'),'carte cachée avec les anciennes règles');
 console.log('ERRORS',JSON.stringify(errs));await b.close()})().catch(e=>{console.log('ERRORS',JSON.stringify([String(e).slice(0,300)]));process.exit(1)})
