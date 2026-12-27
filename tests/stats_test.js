// Progrès : les 3 tuiles (flamme, versets, points) ont leurs chiffres et icônes à la même hauteur,
// même quand un libellé fait 2 lignes (« points / niveau 1 ») ; téléphone, tablette, FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,w] of [['fr',360],['fr',1024],['en',768],['es',320]]){const p=await b.newPage({viewport:{width:w,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());me()});await p.waitForTimeout(200);
const r=await p.evaluate(()=>[...document.querySelectorAll('main .stats .tile')].map(t=>({b:Math.round(t.querySelector('b').getBoundingClientRect().top),i:Math.round(t.firstElementChild.getBoundingClientRect().top),s:t.querySelector('small').getBoundingClientRect().bottom<=t.getBoundingClientRect().bottom+1})));
if(r.length!==3)E.push(L+w+' tuiles '+r.length);
if(new Set(r.map(x=>x.b)).size>1)E.push(L+w+' chiffres décalés '+r.map(x=>x.b));if(new Set(r.map(x=>x.i)).size>1)E.push(L+w+' icônes décalées '+r.map(x=>x.i));
if(r.some(x=>!x.s))E.push(L+w+' libellé qui déborde');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
