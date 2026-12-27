// « Lire et cacher » et « Premières lettres » : un mot dévoilé se recache d'un second toucher (pour se retester),
// le lecteur d'écran entend le mot une fois dévoilé ; bouton Écouter à la 1re étape (FR/EN/ES)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:360,height:740}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);
await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());window.__v=all().find(x=>x.ref==='Josué 1:9');hide(__v,0)});await p.waitForTimeout(150);
if(await p.locator('main button[data-say]').count()!==1)E.push(L+' pas de bouton Écouter à la 1re étape');
await p.evaluate(()=>hide(__v,2));await p.waitForTimeout(150);
if(await p.locator('main button[data-say]').count())E.push(L+' Écouter aux étapes suivantes');
const g=p.locator('main button.gap').first();const st=()=>g.evaluate(x=>({seen:x.classList.contains('seen'),pr:x.getAttribute('aria-pressed'),al:x.getAttribute('aria-label')}));
await g.click();let s=await st();if(!s.seen||s.pr!=='true'||s.al)E.push(L+' mot pas dévoilé : '+JSON.stringify(s));
await g.click();s=await st();if(s.seen||s.pr!=='false'||!s.al)E.push(L+' mot pas recaché : '+JSON.stringify(s));
await p.evaluate(()=>initials(__v));await p.waitForTimeout(150);
const i=p.locator('main button.ini').nth(1);const t0=await i.textContent();await i.click();const t1=await i.textContent();await i.click();const t2=await i.textContent();
if(t1.length<=t0.length||t2!==t0)E.push(L+' initiale : '+[t0,t1,t2].join(' → '));
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
