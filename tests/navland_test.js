// Téléphone à l'horizontale : la barre du bas est compacte (icône et nom côte à côte) pour laisser plus de place
// au contenu, tout en gardant des boutons de 44 px ; en portrait elle ne change pas ; noms visibles en FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,w,h,max] of [['fr',740,360,56],['en',640,360,56],['es',740,360,56],['fr',360,740,90]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());home()});await p.waitForTimeout(200);
const r=await p.evaluate(()=>{const n=document.getElementById('nav');const bs=[...n.querySelectorAll('button')];return {h:Math.round(n.getBoundingClientRect().height),min:Math.min(...bs.map(x=>x.getBoundingClientRect().height)),cut:bs.filter(x=>x.scrollWidth>x.clientWidth+1||x.getBoundingClientRect().right>innerWidth+1).map(x=>x.textContent),n:bs.length}});
if(r.n!==5)E.push(L+' boutons '+r.n);if(r.h>max)E.push(L+w+'x'+h+' barre haute '+r.h);if(r.min<44)E.push(L+' bouton '+r.min+' px');if(r.cut.length)E.push(L+' coupé '+r.cut);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
