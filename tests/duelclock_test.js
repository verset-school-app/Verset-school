// Duel : le chrono de chaque question (15 s au Grand quiz) suit l'heure réelle, le même sur les deux téléphones,
// même si l'un met l'appli en pause ou ralentit ses minuteurs ; à 0 la question compte comme ratée et la suivante arrive
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));await p.clock.install();
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.clock.runFor(1500);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());duel('TEST1')});await p.clock.runFor(300);
const clock=()=>p.evaluate(()=>{const c=[...document.querySelectorAll('main .chip')].find(x=>/\d+ s$/.test(x.textContent.trim()));return c&&c.textContent.trim()});
const k0=await p.evaluate(()=>document.querySelector('main .kicker').textContent);
await p.clock.fastForward(9000);await p.clock.runFor(600);const c1=await clock();
if(c1!=='6 s'&&c1!=='5 s')E.push(L+' après 9 s de pause : '+c1);
await p.clock.fastForward(7000);await p.clock.runFor(2500);
const k1=await p.evaluate(()=>document.querySelector('main .kicker').textContent);if(k1===k0)E.push(L+' question suivante absente après le temps écoulé : '+k1);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
