// Touche Entrée dans les formulaires : champ suivant, puis validation.
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['Pixel 5']});const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Marie',goal:3,log:[],lv:{},due:{},plusPop:true}))});await pg.goto(URL);await pg.waitForTimeout(1500);await pg.evaluate(()=>{document.querySelectorAll('[class*=splash]').forEach(e=>e.remove());window.checkBadges=()=>{};window.track=()=>{}});
// créer un groupe au clavier
await pg.evaluate(()=>groupSetup());await pg.fill('#gname','Jeunes');await pg.press('#gname','Enter');
if(await pg.evaluate(()=>document.activeElement.id)!=='gme')errs.push('gname Enter ne passe pas au prénom');
await pg.press('#gme','Enter');await pg.waitForTimeout(500);if(!(await pg.evaluate(()=>S.group&&S.group.name==='Jeunes')))errs.push('groupe non créé avec Entrée');
// rejoindre avec un code
await pg.evaluate(()=>{S.group=null;groupSetup()});await pg.fill('#gcode','K7PM');await pg.press('#gcode','Enter');
if(await pg.evaluate(()=>document.activeElement.id)!=='gjname')errs.push('gcode Enter ne passe pas au nom');
await pg.press('#gjname','Enter');await pg.press('#gme2','Enter');await pg.waitForTimeout(500);if(!(await pg.evaluate(()=>S.group&&S.group.code==='K7PM')))errs.push('groupe non rejoint avec Entrée');
// invitation
await pg.evaluate(()=>{S.group=null;groupInvite('AB12','Famille')});await pg.press('#gme3','Enter');await pg.waitForTimeout(500);if(!(await pg.evaluate(()=>S.group&&S.group.code==='AB12')))errs.push('invitation non acceptée avec Entrée');
// prénom dans Réglages
await pg.evaluate(()=>me('reglages'));await pg.fill('#pname2','paul');await pg.press('#pname2','Enter');await pg.waitForTimeout(300);if(!(await pg.evaluate(()=>S.name==='Paul')))errs.push('prénom non enregistré avec Entrée');
console.log('ERRORS',JSON.stringify(errs));await b.close()})()
// (suite) champs de code des duels : Entrée lance la même action que le bouton
;(async()=>{const {chromium,devices}=require('playwright');const b=await chromium.launch();const c=await b.newContext({...devices['Pixel 5']});const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Marie',goal:3,log:[],lv:{},due:{},plusPop:true}))});await pg.goto(URL);await pg.waitForTimeout(1500);await pg.evaluate(()=>{document.querySelectorAll('[class*=splash]').forEach(e=>e.remove());window.liveJoin=c=>{window.__lj=c}});
await pg.evaluate(()=>duelHome());await pg.fill('#dcode','ab12');await pg.press('#dcode','Enter');await pg.waitForTimeout(200);if(await pg.evaluate(()=>window.__lj)!=='AB12')errs.push('dcode Entrée ne rejoint pas');
await pg.fill('#dcode','x');await pg.press('#dcode','Enter');await pg.waitForTimeout(200);if(!/4/.test(await pg.evaluate(()=>document.querySelector('main [aria-live]').textContent)))errs.push('dcode Entrée : pas de message d’erreur');
console.log('ERRORS',JSON.stringify(errs));await b.close()})();
