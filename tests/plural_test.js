// Pluriels et guillemets selon la langue : en français 0 et 1 au singulier, en anglais et espagnol seul 1.
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const WANT={fr:['0 vie|1 vie|2 vies','0 chapitre lu|1 chapitre lu|2 chapitres lus'],en:['0 lives|1 life|2 lives','0 chapters read|1 chapter read|2 chapters read'],es:['0 vidas|1 vida|2 vidas','0 capítulos leídos|1 capítulo leído|2 capítulos leídos']};
(async()=>{const b=await chromium.launch();const errs=[];for(const L of ['fr','en','es']){const c=await b.newContext({...devices['Pixel 5']});const pg=await c.newPage();pg.on('pageerror',e=>errs.push(L+' '+e.message));
await pg.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'M',goal:3,log:[],lv:{},due:{},journal:[{id:'j1',t:'x',d:1,n:1}]}))},L);await pg.goto(URL);await pg.waitForTimeout(1500);
const got=await pg.evaluate(()=>[[0,1,2].map(n=>n+PW(T(" vie"),n)).join('|'),[0,1,2].map(n=>n+PW(T(" chapitre"),n)+PW(T(" lu"),n)).join('|')]);
got.forEach((g,i)=>{if(g!==WANT[L][i])errs.push(L+': '+g+' ≠ '+WANT[L][i])});
const q=await pg.evaluate(()=>T('« ')+'x'+T(' »'));const wq={fr:'« x »',en:'“x”',es:'«x»'}[L];if(q!==wq)errs.push(L+': guillemets '+q);
await pg.evaluate(()=>{document.querySelectorAll('[class*=splash]').forEach(e=>e.remove());openJournal()});const j=await pg.evaluate(()=>document.querySelector('main').innerText);
if(!/(prié une fois|prayed once|orado una vez)/.test(j))errs.push(L+': journal « une fois » absent');await c.close()}
console.log('ERRORS',JSON.stringify(errs));await b.close()})()
