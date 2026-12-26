/* Compte e-mail (sources/online.js) contre les émulateurs Firebase : création qui garde le compte anonyme, sauvegarde,
   connexion sur un autre téléphone, mauvais mot de passe, suppression RGPD, écran caché si le fournisseur e-mail est coupé.
   Prérequis : comme online_test.js. Lancer : node tests/account_test.js */
const {chromium}=require('playwright');
const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const CFG={apiKey:'fake',projectId:'demo-vs',emu:'http://127.0.0.1:9099',fs:'http://127.0.0.1:8085'};
const errs=[],ok=(c,m)=>{if(!c)errs.push(m)};
(async()=>{const b=await chromium.launch();const R=Math.random().toString(36).slice(2,8),EM='anne.'+R+'@test.fr',PW='Psaume23-1';
 async function phone(name,lang='fr',log=[]){const ctx=await b.newContext({viewport:{width:390,height:844}}),pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(name+' page: '+e.message));
  await pg.addInitScript(([name,cfg,lang,log])=>{if(!localStorage.getItem('verset-school')){localStorage.setItem('vs-fb-test',JSON.stringify(cfg));localStorage.setItem('vs-lang',lang);localStorage.setItem('verset-school',JSON.stringify({seen:true,name,log,goal:3}))}},[name,CFG,lang,log]);
  await pg.goto(URL);await pg.waitForTimeout(700);await pg.evaluate(()=>document.querySelectorAll('[class*=splash]').forEach(e=>e.remove()));return pg}
 const card=pg=>pg.evaluate(()=>{const c=document.getElementById('compte');return c?c.innerText:''});
 const waitCard=(pg,t,ms=8000)=>pg.waitForFunction(t=>{const c=document.getElementById('compte');return c&&c.innerText.toLowerCase().includes(t.toLowerCase())},t,{timeout:ms}).then(()=>true,()=>false);
 const btn=(pg,t)=>pg.locator('#compte button',{hasText:t}).first().click();
 const fill=async(pg,e,p)=>{await pg.fill('#compte input[type=email]',e);await pg.fill('#compte input[type=password]',p)};
 const day=new Date().toLocaleDateString('fr-CA');
 const A=await phone('Anne','fr',[{d:day,id:'x',ok:true,m:'hide',t:1},{d:day,id:'y',ok:true,m:'hide',t:1}]);
 // A active les amis (compte anonyme), puis crée son compte e-mail
 const anon=await A.evaluate(async()=>{await oActivate();return [S.on.uid,S.on.code]});
 await A.evaluate(()=>{S.notes={x:'Ma note'};S.journal=[{t:'Prière test',d:Date.now()}];save();me('reglages')});
 ok(await waitCard(A,'Créer mon compte'),'formulaire de compte visible : '+await card(A));
 await fill(A,EM,PW);await btn(A,'Créer mon compte');ok(await waitCard(A,'Coche la case'),'consentement exigé');ok(await A.evaluate(()=>[...document.querySelectorAll('#compte a')].map(a=>a.getAttribute('href')).join(' '))==='conditions.html?lang=fr confidentialite.html?lang=fr','liens du consentement');
 await fill(A,'pas-une-adresse',PW);await A.check('#cgu');await btn(A,'Créer mon compte');ok(await waitCard(A,'Adresse e-mail invalide'),'adresse vérifiée');
 await fill(A,EM,'court');await btn(A,'Créer mon compte');ok(await waitCard(A,'trop court'),'mot de passe vérifié');
 await fill(A,EM,PW);await btn(A,'Créer mon compte');ok(await waitCard(A,'Connecté'),'compte créé : '+await card(A));
 const st=await A.evaluate(()=>[S.on.uid,S.on.code,S.on.em]);ok(st[0]===anon[0]&&st[1]===anon[1],'le compte anonyme est gardé (amis, code) '+JSON.stringify([anon,st]));
 const bk=await A.evaluate(async()=>{const d=await fGet('/users/'+S.on.uid+'/private/backup');return d&&d.data||''});
 ok(bk.includes('Prière test')&&bk.includes('Anne'),'progrès sauvegardés sur le compte');ok(!/"rt"|refresh/i.test(bk),'la sauvegarde ne contient pas la clé de connexion');
 // un autre joueur ne peut pas lire la sauvegarde
 const O=await phone('Olga');const spy=await O.evaluate(async u=>{await oActivate();try{await fGet('/users/'+u+'/private/backup');return 'lu'}catch(e){return e.status}},anon[0]);ok(spy===403,'sauvegarde illisible par un autre : '+spy);
 // autre téléphone (anglais) : mauvais mot de passe, puis connexion
 const B=await phone('Nouveau','en',[{d:day,id:'z',ok:true,m:'hide',t:1}]);await B.evaluate(()=>me('reglages'));ok(await waitCard(B,'Create my account'),'formulaire en anglais : '+await card(B));
 await fill(B,EM,'MauvaisMot1');await btn(B,'I already have an account');await btn(B,'Tap again to sign in');ok(await waitCard(B,'Wrong email or password'),'mauvais mot de passe : '+await card(B));
 await fill(B,EM,PW);await btn(B,'Tap again to sign in');
 ok(await waitCard(B,'Signed in'),'connexion sur un autre téléphone : '+await card(B));
 const got=await B.evaluate(()=>[S.name,S.on.uid,S.on.code,(S.journal||[]).length,S.notes&&S.notes.x,S.log.length]);
 ok(got[0]==='Anne'&&got[1]===anon[0]&&got[2]===anon[1]&&got[3]===1&&got[4]==='Ma note'&&got[5]===2,'progrès, prénom et code retrouvés : '+JSON.stringify(got));
 // mot de passe oublié : message neutre
 await B.evaluate(()=>{oAccountOut();me('reglages')});await waitCard(B,'Forgot password');await B.fill('#compte input[type=email]',EM);await B.locator('#compte button',{hasText:'Forgot password'}).click();ok(await waitCard(B,'If an account exists'),'mot de passe oublié : '+await card(B));
 // suppression RGPD depuis A
 await A.evaluate(()=>me('reglages'));await waitCard(A,'Supprimer mon compte');await btn(A,'Supprimer mon compte');ok(await waitCard(A,'seront effacés'),'confirmation de suppression');
 await btn(A,'Toucher encore pour tout supprimer');await A.waitForTimeout(2500);
 const gone=await O.evaluate(async([u,c])=>[await fGet('/users/'+u),await fGet('/codes/'+c)],anon);ok(!gone[0]&&!gone[1],'profil et code supprimés : '+JSON.stringify(gone));
 ok(await A.evaluate(()=>!S.on&&S.log.length===2),'progression gardée sur le téléphone après suppression');
 const relog=await B.evaluate(async([e,p])=>{try{await oAccountLogin(e,p);return 'connecté'}catch(x){return x.message}},[EM,PW]);ok(/EMAIL_NOT_FOUND|INVALID_LOGIN/.test(relog),'compte effacé : '+relog);
 // fournisseur e-mail coupé (comme aujourd'hui sur le vrai Firebase) : écran caché
 const D=await phone('Dora');await D.route('**/accounts:signInWithPassword**',r=>r.fulfill({status:400,contentType:'application/json',body:JSON.stringify({error:{code:400,message:'PASSWORD_LOGIN_DISABLED'}})}));
 await D.evaluate(()=>{OEM=null;me('reglages')});ok(await waitCard(D,'Bientôt'),'écran caché si e-mail coupé : '+await card(D));ok(!(await card(D)).includes('Créer mon compte'),'pas de formulaire si e-mail coupé');
 console.log('ERRORS',JSON.stringify(errs));await b.close()})().catch(e=>{console.log('ERRORS',JSON.stringify([String(e).slice(0,300)]));process.exit(1)})
