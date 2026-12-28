// Temps de prière : le compte à rebours suit l'heure réelle (juste même si le téléphone met l'appli en pause ou
// ralentit ses minuteurs), et les minutes ajoutées au total sont celles vraiment passées (au moins 1, au plus le double)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.clock.install();
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,ptime:0}))},L);
await p.goto(URL);await p.clock.runFor(1500);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());prayStep(0,5)});
// 30 s passent sans que les minuteurs tournent (appli en arrière-plan)
await p.clock.fastForward(30000);await p.clock.runFor(1100);
const t=await p.evaluate(()=>{const c=[...document.querySelectorAll('main .chip')].find(x=>/\d:\d\d/.test(x.textContent));return c&&c.textContent.trim()});
if(t!=='0:07'&&t!=='0:08')E.push(L+' compte à rebours après 30 s : '+t);
await p.clock.fastForward(20000);await p.clock.runFor(1100);
const t2=await p.evaluate(()=>[...document.querySelectorAll('main .chip')].map(x=>x.textContent.trim()).join('|'));if(/\d:\d\d/.test(t2))E.push(L+' temps non écoulé : '+t2);
// aller à la dernière étape, 6 min après le début, puis Amen
await p.evaluate(()=>{for(let k=0;k<7;k++){const b=[...document.querySelectorAll('main button.btn.block')].find(x=>x.offsetParent);b.click()}});
await p.clock.fastForward(6*60000-50000);await p.evaluate(()=>{const b=[...document.querySelectorAll('main button.btn.block')].find(x=>x.offsetParent);b.click()});await p.clock.runFor(1200);
const pt=await p.evaluate(()=>S.ptime);if(pt!==6)E.push(L+' minutes comptées '+pt+' (attendu 6)');
// Amen tout de suite : 1 minute
await p.evaluate(()=>{S.ptime=0;prayStep(7,20)});await p.evaluate(()=>{const b=[...document.querySelectorAll('main button.btn.block')].find(x=>x.offsetParent);b.click()});await p.clock.runFor(1200);
if(await p.evaluate(()=>S.ptime)!==1)E.push(L+' Amen immédiat : '+(await p.evaluate(()=>S.ptime)));
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
