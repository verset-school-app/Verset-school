// Apprendre › « Comprendre avant d'apprendre » : « 5 étapes » tient sur une ligne, une flèche montre que la case s'ouvre
// et se retourne une fois ouverte, zone à toucher d'au moins 44 px (FR/EN/ES, 320 et 360 px)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,w] of [['fr',320],['fr',360],['en',320],['es',320]]){const p=await b.newPage({viewport:{width:w,height:740}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());learn()});await p.waitForTimeout(200);
const st=()=>p.evaluate(()=>{const s=document.querySelector('main .howto summary'),sm=s.querySelector('small'),a=getComputedStyle(s,'::after');return {h:s.getBoundingClientRect().height,smH:sm.getBoundingClientRect().height,lh:parseFloat(getComputedStyle(sm).lineHeight)||16,arrow:a.content,tr:a.transform,open:s.parentElement.open}});
const a=await st();if(a.smH>a.lh*1.5)E.push(L+w+' « étapes » sur 2 lignes');if(a.arrow!=='""')E.push(L+w+' pas de flèche');if(a.h<44)E.push(L+w+' hauteur '+a.h);
await p.locator('main .howto summary').click();await p.waitForTimeout(350);const c=await st();if(!c.open||c.tr===a.tr)E.push(L+w+' flèche ne tourne pas');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
