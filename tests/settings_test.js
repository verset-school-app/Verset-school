// Réglages : « Apparence » n'apparaît qu'une fois (plus de titre en double dans la carte), l'interrupteur du mode enfants
// est à droite de son texte comme les autres interrupteurs, et tous ont une zone à toucher d'au moins 44 px (FR/EN/ES, 320/360)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const AP={fr:'Apparence',en:'Appearance',es:'Apariencia'};
for(const [L,w] of [['fr',320],['fr',360],['en',360],['es',320]]){const p=await b.newPage({viewport:{width:w,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());me('reglages')});await p.waitForTimeout(200);
const r=await p.evaluate(ap=>{const hs=[...document.querySelectorAll('main h2')].filter(x=>x.textContent.trim()===ap).length;
 const k=document.querySelector('main [role=switch][aria-label]');const kids=[...document.querySelectorAll('main [role=switch]')].find(x=>x.closest('section')&&x.closest('section').textContent.match(/Mode enfants|Kids mode|Modo niños|Modo infantil/i));
 const t=kids?kids.closest('.row').querySelector('.grow').getBoundingClientRect():null,kr=kids?kids.getBoundingClientRect():null;
 const sw=[...document.querySelectorAll('main [role=switch]')].map(x=>{const r=x.getBoundingClientRect(),b=getComputedStyle(x,'::before');const ins=-parseFloat(b.top)||0;return Math.min(r.width,r.height)+2*ins});
 return {hs,kidsRight:kids&&kr.left>=t.right-1&&Math.abs((kr.top+kr.bottom)/2-(t.top+t.bottom)/2)<t.height,sw}},AP[L]);
if(r.hs!==1)E.push(L+w+' titres Apparence : '+r.hs);if(!r.kidsRight)E.push(L+w+' interrupteur enfants pas à droite');if(r.sw.some(x=>x<44))E.push(L+w+' zone trop petite '+r.sw);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
