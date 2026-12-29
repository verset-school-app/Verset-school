/* Test des fonctions en ligne (amis, messages, classement de groupe, défis) contre les émulateurs Firebase.
   Prérequis : `firebase emulators:start --only auth,firestore --project demo-vs` avec firestore.rules,
   et un serveur local sur VS_URL (par défaut http://127.0.0.1:8766/index.html). Lancer : node tests/online_test.js */
const {chromium}=require('playwright');
const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const CFG={apiKey:'fake',projectId:'demo-vs',emu:'http://127.0.0.1:9099',fs:'http://127.0.0.1:8085'};
const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return x.toLocaleDateString('fr-CA')};
const errs=[],fail=m=>{errs.push(m);console.log('ÉCHEC',m)},ok=(c,m)=>c?console.log('ok',m):fail(m);
(async()=>{await fetch('http://127.0.0.1:8085/emulator/v1/projects/demo-vs/databases/(default)/documents',{method:'DELETE'});await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-vs/accounts',{method:'DELETE'});
 const b=await chromium.launch();
 const fs_=require('fs'),PAGES=[],MOCK=fs_.readFileSync(__dirname+'/live_mock.js','utf8').replace('const ch=()=>new BroadcastChannel("mockpeer");','const ch=()=>{const c={postMessage:m=>window.__relay(m),onmessage:null};(window.__mockch=window.__mockch||[]).push(c);return c};');
 async function player(name,lang='fr'){const ctx=await b.newContext({viewport:{width:390,height:844}}),pg=await ctx.newPage();pg.on('pageerror',e=>fail(name+' page: '+e.message));PAGES.push(pg);await pg.route('**/peerjs.min.js',r=>r.fulfill({body:MOCK,contentType:'application/javascript'}));
  await pg.exposeFunction('__relay',m=>{for(const q of PAGES)q.evaluate(m=>(window.__mockch||[]).forEach(c=>c.onmessage&&c.onmessage({data:m})),m).catch(()=>{})});
  await pg.addInitScript(([name,cfg,log,lang])=>{if(!localStorage.getItem('verset-school')){localStorage.setItem('vs-fb-test',JSON.stringify(cfg));localStorage.setItem('vs-lang',lang);localStorage.setItem('verset-school',JSON.stringify({seen:true,name,log,goal:3}))}},[name,CFG,[-2,-1].map(k=>({d:d(k),id:'x',ok:true,m:'hide',t:1})),lang]);
  await pg.goto(URL);await pg.waitForTimeout(700);await pg.evaluate(()=>document.querySelectorAll('[class*=splash]').forEach(e=>e.remove()));
  /* jeux remplacés : le score est donné par le test (les jeux eux-mêmes sont testés ailleurs) */
  await pg.addStyleTag({content:'.bdgpop,.pluspop{display:none!important}'});await pg.evaluate(()=>{window.__score=5;dPicker=(t,go)=>go({m:'mix',t:-1});dPlay=o=>o.onEnd(window.__score,[],[])});return pg}
 const txt=pg=>pg.evaluate(()=>document.querySelector('main').innerText);
 const wait=(pg,t,ms=6000)=>pg.waitForFunction(t=>document.querySelector('main').innerText.toLowerCase().includes(t.toLowerCase()),t,{timeout:ms}).then(()=>true,()=>false);
 const A=await player('Anne'),B=await player('Ben','en'),C=await player('Carl','es');
 for(const p of [A,B,C]){await p.evaluate(()=>friendsHome());await p.click('button:has-text("Activer"), button:has-text("Turn on"), button:has-text("Activar")');}
 ok(await wait(A,'Ton code ami'),'A activé');ok(await wait(B,'Your friend code'),'B activé (anglais)');ok(await wait(C,'Tu código de amigo'),'C activé (espagnol)');
 const codeA=await A.$eval('.ocode',e=>e.innerText);ok(/^[A-Z0-9]{6}$/.test(codeA),'code ami '+codeA);
 await B.fill('#fcode',codeA);await B.click('button:has-text("Add")');ok(await wait(B,'Friend request sent to Anne'),'B envoie une demande à A');
 ok(await B.evaluate(async()=>(await fList('/users/'+S.on.uid+'/friends')).length===0),'pas encore amis avant acceptation');
 await A.evaluate(()=>{OIN.ts=0;home()});ok(await wait(A,'1 nouveau message'),'accueil A : 1 nouveau message');
 await A.evaluate(()=>friendsHome());ok(await wait(A,'Ben veut devenir ton ami'),'demande reçue');await A.click('button:has-text("Accepter")');
 await A.waitForTimeout(800);await A.evaluate(()=>friendsHome());ok(await wait(A,'Série'),'profil de Ben visible');
 await B.evaluate(()=>friendsHome());ok(await wait(B,'Anne accepted'),'B apprend que A a accepté');
 // C demande A, A refuse
 await C.fill('#fcode',codeA);await C.click('button:has-text("Añadir"), button:has-text("Ajouter")');await C.waitForTimeout(800);
 await C.evaluate(()=>friendsHome());ok(await wait(C,'Solicitud enviada'),'C voit sa demande en attente');
 ok(!/\bnull\b/.test(await C.evaluate(()=>document.querySelector('main').innerText)),'pas de « null » dans Mes amis');
 await A.evaluate(()=>friendsHome());ok(await wait(A,'Carl veut devenir ton ami'),'demande de C reçue');await A.click('.item:has-text("Carl") button:has-text("Refuser")');await A.waitForTimeout(800);
 ok(await C.evaluate(async()=>(await fList('/users/'+S.on.uid+'/friends')).length===0),'refus : C et A ne sont pas amis');
 // défi entre amis : B lance (7), A répond (9)
 await B.evaluate(()=>{window.__score=7;friendsHome()});await wait(B,'Anne');await B.click('button[aria-label^="Challenge"]');ok(await wait(B,'Challenge sent to Anne'),'B envoie un défi');
 await A.evaluate(()=>{window.__score=9;friendsHome()});ok(await wait(A,'Ben te lance un défi'),'A reçoit le défi');await A.click('button:has-text("Relever")');ok(await wait(A,'Tu gagnes le défi'),'A gagne');
 await B.evaluate(()=>friendsHome());ok(await wait(B,'Anne won the challenge'),'B reçoit le résultat');
 // verset et encouragement
 await B.click('button[aria-label^="Encourage"]');await B.waitForTimeout(600);await B.click('button[aria-label^="Send a verse"]');await B.click('.item >> nth=0');await B.waitForTimeout(800);
 await A.evaluate(()=>friendsHome());ok(await wait(A,'Ben t\'encourage'),'encouragement reçu');ok(await wait(A,'Ben t\'envoie un verset'),'verset reçu');
 // groupe : A crée, B et C rejoignent
 for(const [p,me] of [[A,'Anne'],[B,'Ben'],[C,'Carl']]){await p.evaluate(me=>{S.group={code:'K7PM',name:'Église Test',me};save();groupOnline()},me);await wait(p,'Carl'==me?'Carl':me,8000);await p.waitForTimeout(500)}
 await A.evaluate(()=>groupOnline());ok(await wait(A,'Réglages du responsable'),'A est responsable');
 const order=async p=>p.$$eval('.item b',e=>e.map(x=>x.innerText).filter(x=>/^(Anne|Ben|Carl)/.test(x)));
 ok(JSON.stringify(await order(A))===JSON.stringify(['Anne (toi)','Ben','Carl']),'Couronne : ordre initial '+(await order(A)));
 // places en double (deux arrivées au même moment) : Carl a la même place que Ben
 await C.evaluate(async()=>{const r=await fetch(FBU.fs+'/groups/K7PM/members/'+S.on.uid+'?updateMask.fieldPaths=rank',{method:'PATCH',headers:{'Authorization':'Bearer owner','Content-Type':'application/json'},body:JSON.stringify({fields:{rank:{integerValue:'2'}}})});if(!r.ok)throw new Error('admin '+r.status)}); // accès administrateur de l'émulateur : contourne les règles
 // C (dernier) défie A (premier) à la Couronne et gagne
 await C.evaluate(()=>{window.__score=8;groupOnline()});await wait(C,'Anne');await C.click('.item:has-text("Anne") button:has-text("Desafiar"), .item:has-text("Anne") button:has-text("Défier")');ok(await wait(C,'48'),'C lance un défi Couronne');
 await C.evaluate(()=>groupOnline());await wait(C,'Anne');const t2=await txt(C);ok(/Ben[\s\S]*(Desafiar|Défier)/.test(t2),'écran C chargé');
 await A.evaluate(()=>{window.__score=5;groupOnline()});ok(await wait(A,'veut ta place'),'A voit le défi Couronne');await A.click('button:has-text("Relever")');ok(await wait(A,'Ton adversaire gagne'),'C gagne');
 await A.evaluate(()=>groupOnline());await wait(A,'Carl');ok(JSON.stringify(await order(A))===JSON.stringify(['Carl','Ben','Anne (toi)']),'places échangées : '+(await order(A)));
 const rk=await A.evaluate(async()=>(await fList('/groups/K7PM/members')).map(m=>m.name+':'+m.rank).sort().join(','));ok(rk==='Anne:3,Ben:2,Carl:1','places renumérotées : '+rk);
 await A.click('.item:has-text("Carl") button:has-text("Défier")');ok(await wait(A,'Protégé encore'),'Carl protégé 24 h');
 // Points : B défie A (A est 3e aux points ? on vérifie seulement le calcul)
 await B.evaluate(()=>{window.__score=4;groupOnline('pts')});await wait(B,'Anne');await B.click('.item:has-text("Anne") button:has-text("Challenge")');ok(await wait(B,'48'),'B lance un défi Points');
 await A.evaluate(()=>{window.__score=9;groupOnline('pts')});await wait(A,'te défie aux points');await A.click('button:has-text("Relever")');ok(await wait(A,'+20 points'),'A gagne +20');
 const pts=await A.evaluate(async()=>(await fList('/groups/K7PM/members')).map(m=>m.name+':'+m.pts).sort().join(','));ok(pts==='Anne:20,Ben:5,Carl:0','points '+pts);
 // forfait : C défie B aux points, délai dépassé
 await C.evaluate(()=>{window.__score=6;groupOnline('pts')});await wait(C,'Ben');await C.click('.item:has-text("Ben") button:has-text("Desafiar"), .item:has-text("Ben") button:has-text("Défier")');await C.waitForTimeout(1500);
 await C.evaluate(async()=>{const cs=await fList('/groups/K7PM/challenges');const c=cs.find(x=>x.st==='open');const r=await fetch(FBU.fs+'/groups/K7PM/challenges/'+c._id+'?updateMask.fieldPaths=dl',{method:'PATCH',headers:{'Authorization':'Bearer owner','Content-Type':'application/json'},body:JSON.stringify({fields:{dl:{integerValue:String(Date.now()-1000)}}})});if(!r.ok)throw new Error('admin '+r.status)}); // délai dépassé simulé (administrateur de l'émulateur)
 await B.evaluate(()=>groupOnline('pts'));await wait(B,'Carl');await B.waitForTimeout(1500);await A.evaluate(()=>groupOnline('pts'));await wait(B,'Carl');await wait(A,'Carl');await B.waitForTimeout(1500);
 const pts2=await A.evaluate(async()=>(await fList('/groups/K7PM/members')).map(m=>m.name+':'+m.pts).sort().join(','));ok(pts2==='Anne:20,Ben:5,Carl:20','forfait : '+pts2);
 const ffm=await C.evaluate(async()=>(await fList('/users/'+S.on.uid+'/inbox')).filter(m=>m.type==='gres'&&m.forfeit).map(m=>m.opp));ok(ffm.length===1&&ffm[0]==='Ben','forfait : un seul message, contre '+ffm.join('|'));
 const lfm=await B.evaluate(async()=>(await fList('/users/'+S.on.uid+'/inbox')).filter(m=>m.lostff).map(m=>m.opp+':'+m.my));ok(lfm.length===1&&lfm[0].startsWith('Carl'),'perdu par forfait : '+lfm.join('|'));
 // responsable : couper la Couronne ; un membre ne peut pas
 await A.evaluate(()=>groupOnline());await wait(A,'Désactiver');await A.click('button:has-text("Désactiver le défi Couronne")');ok(await wait(A,'désactivé dans ce groupe'),'Couronne désactivée');
 const denied=await B.evaluate(async()=>{try{await fSet('/groups/K7PM',{crown:true});return 'ACCEPTÉ'}catch(e){return e.status}});ok(denied===403,'règles : un membre ne change pas les réglages ('+denied+')');
 const denied2=await B.evaluate(async()=>{const a=(await fList('/groups/K7PM/members')).find(m=>m.name==='Anne');try{await fSet('/users/'+a._id,{name:'Pirate'});return 'ACCEPTÉ'}catch(e){return e.status}});ok(denied2===403,'règles : pas de modification du profil d\'un autre ('+denied2+')');
 const denied3=await C.evaluate(async()=>{const a=(await fList('/groups/K7PM/members')).find(m=>m.name==='Anne');try{await fList('/users/'+a._id+'/inbox');return 'ACCEPTÉ'}catch(e){return e.status}});ok(denied3===403,'règles : pas de lecture des messages d\'un autre ('+denied3+')');
 // quitter le groupe retire du classement
 await B.evaluate(()=>{groupHome()});await B.click('text=Leave the group');await B.click('text=Tap again to leave').catch(()=>B.click('button.link'));await B.waitForTimeout(800);
 const n=await A.evaluate(async()=>(await fList('/groups/K7PM/members')).length);ok(n===2,'B a quitté le classement ('+n+')');
 // duel en direct sans lien : A invite B, B reçoit l'invitation dans l'appli et rejoint
 await A.evaluate(()=>friendsHome());await wait(A,'Ben');await A.click('button[aria-label^="Duel en direct avec Ben"]');ok(await wait(A,'Invitation envoyée',8000),'A invite B en direct');
 await B.evaluate(()=>home());ok(await B.waitForSelector('.livepop',{timeout:12000}).then(()=>true,()=>false),'B reçoit l\'invitation à l\'écran');
 ok(/Anne invites you to a live duel/.test(await B.$eval('.livepop',e=>e.innerText)),'invitation traduite');
 await B.click('.livepop button:has-text("Join")');
 ok(await A.waitForFunction(()=>LIVE&&LIVE.conn&&LIVE.conn.open&&LIVE.started,null,{timeout:10000}).then(()=>true,()=>false),'duel en direct lancé chez A');
 ok(await B.waitForFunction(()=>LIVE&&LIVE.conn&&LIVE.conn.open,null,{timeout:5000}).then(()=>true,()=>false),'B connecté');
 await A.evaluate(()=>{liveStop();home()});await B.evaluate(()=>{liveStop();home()});await A.waitForTimeout(800);
 // B refuse
 await A.evaluate(()=>friendsHome());await wait(A,'Ben');await A.click('button[aria-label^="Duel en direct avec Ben"]');await wait(A,'Invitation envoyée',8000);
 await B.evaluate(()=>home());await B.waitForSelector('.livepop',{timeout:12000});await B.click('.livepop button:has-text("Not now")');
 ok(await wait(A,'ne peut pas jouer maintenant',10000),'A apprend que B ne peut pas');
 // A annule : la fenêtre de B se ferme
 await A.evaluate(()=>friendsHome());await wait(A,'Ben');await A.click('button[aria-label^="Duel en direct avec Ben"]');await wait(A,'Invitation envoyée',8000);
 await B.evaluate(()=>home());await B.waitForSelector('.livepop',{timeout:12000});await A.click('button:has-text("Annuler")');
 ok(await B.waitForSelector('.livepop',{state:'detached',timeout:12000}).then(()=>true,()=>false),'annulation : la fenêtre de B se ferme');
 let left=1;for(let k=0;k<10&&left;k++){left=await B.evaluate(async()=>(await oQuery('live')).length);if(left)await B.waitForTimeout(500)}ok(left===0,'invitations marquées lues : '+left);
 // A retire Ben de ses amis (double appui) : le lien disparaît des deux côtés
 await A.evaluate(()=>friendsHome());await wait(A,'Ben');const rm='button[aria-label="Retirer Ben de mes amis"]';await A.click(rm);const toastHas=(pg,t)=>pg.waitForFunction(t=>[...document.querySelectorAll('.toast')].some(x=>x.innerText.includes(t)),t,{timeout:6000}).then(()=>true,()=>false);
 ok(await toastHas(A,'Touche encore'),'retrait : confirmation demandée');await A.click(rm);
 ok(await toastHas(A,'ne fait plus partie de tes amis'),'ami retiré');await A.waitForTimeout(500);
 ok(await B.evaluate(async()=>(await fList('/users/'+S.on.uid+'/friends')).length===0),'retrait des deux côtés');
 await b.close();console.log(errs.length?'ERREURS '+errs.length:'ERRORS []');process.exit(errs.length?1:0)})();
