// Accueil : la salutation n'utilise que le premier prénom (« Bonjour Marie-Bénédicte ») et tient sur 2 lignes au plus,
// même à 320 px ; les compteurs (flamme, points) restent visibles ; FR/EN/ES ; sans prénom : « Bonjour » seul
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,name,want] of [['fr','Marie-Bénédicte Ngoyi','Marie-Bénédicte'],['en','Jean Paul','Jean'],['es','Ana','Ana'],['fr','','']]){const p=await b.newPage({viewport:{width:320,height:700}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(([L,name])=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name,log:[],goal:3}))},[L,name]);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());home()});await p.waitForTimeout(200);
const r=await p.evaluate(()=>{const h=document.querySelector('main h1.hello');const lh=parseFloat(getComputedStyle(h).lineHeight)||26;const chips=[...document.querySelectorAll('main header.top .chip')].map(c=>c.getBoundingClientRect().right<=innerWidth);return {t:h.textContent,lines:Math.round(h.getBoundingClientRect().height/lh),chips}});
const words=r.t.trim().split(/\s+/);if(want&&words[words.length-1]!==want)E.push(L+' salutation '+r.t);if(!want&&words.length!==1)E.push(L+' sans prénom '+r.t);
if(r.lines>2)E.push(L+' '+r.lines+' lignes');if(r.chips.length<2||r.chips.some(x=>!x))E.push(L+' compteurs cachés');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
