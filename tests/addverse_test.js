// Ajouter puis modifier un verset personnel, dans les 3 langues (régression v52 : l'écran plantait à l'ouverture).
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch();const errs=[];for(const L of ['fr','en','es']){const c=await b.newContext({...devices['Pixel 5']});const pg=await c.newPage();pg.on('pageerror',e=>errs.push(L+': '+e.message));
await pg.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'M',goal:3,log:[],lv:{},due:{}}))},L);
await pg.goto(URL);await pg.waitForTimeout(1500);await pg.evaluate(()=>{document.querySelectorAll('[class*=splash]').forEach(e=>e.remove());window.checkBadges=()=>{};addVerse()});
await pg.fill('#ref','Abdias 1:4');await pg.fill('#txt','On t\'a fait connaître, ô homme, ce qui est bien');await pg.click('main .card .btn.block');await pg.waitForTimeout(400);
const n=await pg.evaluate(()=>S.mine.length);if(n!==1)errs.push(L+': ajout raté ('+n+')');
await pg.evaluate(()=>addVerse(S.mine[0]));await pg.fill('#txt','On t\'a fait connaître, ô homme, ce qui est bien; et ce que l\'Éternel demande');await pg.click('main .card .btn.block');await pg.waitForTimeout(400);
const t=await pg.evaluate(()=>S.mine.length+'|'+S.mine[0].txt.slice(-10));if(!/^1\|/.test(t)||!t.endsWith(' demande'))errs.push(L+': modification ratée '+t);
await c.close()}console.log('ERRORS',JSON.stringify(errs));await b.close()})()
