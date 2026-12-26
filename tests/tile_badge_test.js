// Pastille « Nouveau » des tuiles de jeux : ne recouvre jamais l'icône (FR/EN/ES, 320 à 768 px)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,w] of [['fr',320],['fr',360],['en',320],['es',320],['es',768]]){const p=await b.newPage({viewport:{width:w,height:740}});p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(L=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));if(L!=='fr')localStorage.setItem('vs-lang',L)},L);
await p.goto(URL);await p.waitForTimeout(1000);await p.evaluate(()=>document.querySelectorAll('.splash').forEach(e=>e.remove()));
for(const f of ['gamesWords','gamesPuzzles','games']){await p.evaluate(f+'()');await p.waitForTimeout(150);
 E.push(...await p.evaluate(([f,L,w])=>[...document.querySelectorAll('.tile')].map(t=>{const a=t.querySelector('.badge'),i=t.querySelector('.ic svg');if(!a||!i)return null;const r1=a.getBoundingClientRect(),r2=i.getBoundingClientRect();const ox=Math.min(r1.right,r2.right)-Math.max(r1.left,r2.left),oy=Math.min(r1.bottom,r2.bottom)-Math.max(r1.top,r2.top);return ox>1&&oy>1?L+' '+w+' '+f+' : '+t.innerText.split('\n')[1]:null}).filter(Boolean),[f,L,w]))}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
