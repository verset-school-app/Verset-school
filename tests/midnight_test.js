// Appli restée ouverte sur l'accueil pendant le passage à minuit : en revenant dans l'appli (ou au plus tard une
// minute après), l'accueil montre le nouveau jour (objectif remis à zéro) ; un exercice en cours n'est jamais interrompu
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const vis=p=>p.evaluate(()=>{for(const [k,v] of [['hidden',true],['visibilityState','hidden']])Object.defineProperty(document,k,{value:v,configurable:true});document.dispatchEvent(new Event('visibilitychange'));for(const [k,v] of [['hidden',false],['visibilityState','visible']])Object.defineProperty(document,k,{value:v,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
for(const [L,how] of [['fr','retour'],['en','minute'],['es','retour'],['fr','exercice']]){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.clock.install({time:new Date('2026-12-28T23:58:00')});
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);const G=[];for(let i=0;i<3;i++)G.push({d:'2026-12-28',id:'Jean 3:16',ok:true,m:'fill',t:new Date('2026-12-28T20:00:00').getTime()+i});localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:G,goal:3}))},L);
await p.goto(URL);await p.clock.runFor(12000);await p.evaluate(how=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());if(how==='exercice')fill(all()[0]);else home()},how);
const goal=()=>p.evaluate(()=>{const m=document.querySelector('main').innerText;const r=m.match(/(\d)\s*\/\s*3/);return r?r[1]:null});
const before=await goal();if(how!=='exercice'&&before!=='3')E.push(L+' avant minuit objectif '+before);
const h0=await p.evaluate(()=>document.querySelector('main h1').textContent);
await p.clock.fastForward(4*60000);if(how==='minute')await p.clock.runFor(61000);else await vis(p);await p.clock.runFor(500);
if(how==='exercice'){const h1=await p.evaluate(()=>document.querySelector('main h1').textContent);if(h1!==h0)E.push('exercice interrompu : '+h1)}
else{const g=await goal();if(g!=='0')E.push(L+' '+how+' : objectif après minuit '+g)}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
