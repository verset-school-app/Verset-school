// Animations dessinées en JavaScript (confettis, colombe qui traverse, mot qui saute, onde au toucher, fondu d'écran,
// défilement glissé) : réglage de l'appli « Aucune » → aucune ; « Douces » → pas de grands mouvements ; « Toutes » → toutes ;
// réglage « réduire les animations » du téléphone → aucune, même s'il change appli ouverte
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const run=async(motion,os,flip)=>{const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:os?'reduce':'no-preference'});const p=await c.newPage();p.on('pageerror',e=>E.push(e.message));
 await p.addInitScript(m=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],motion:m}));window.__A={big:0,small:0,smooth:0};const oa=Element.prototype.animate;Element.prototype.animate=function(...a){const big=this.classList&&(this.classList.contains('fly')||this.classList.contains('popw')||this.closest&&this.closest('.burst,.conf')||this.parentElement===document.body&&!this.id);window.__A[big?'big':'small']++;return oa.apply(this,a)};const os=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(o){if(o&&o.behavior==='smooth')window.__A.smooth++;return os.call(this,o)}},motion);
 await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
 if(flip)await p.emulateMedia({reducedMotion:'reduce'});
 await p.evaluate(()=>{window.__A={big:0,small:0,smooth:0};burst(document.querySelector('main h1'));flyDove();popWord('Bravo','#f00');ripple(document.querySelector('main button'),null);learn();discover();});await p.waitForTimeout(300);
 await p.evaluate(()=>{try{mannaGame()}catch(e){}});await p.waitForTimeout(400);
 const a=await p.evaluate(()=>window.__A);await c.close();return a};
const full=await run('full',false),soft=await run('soft',false),off=await run('off',false),os=await run('full',true),flip=await run('full',false,true);
if(!(full.big>0&&full.small>0))E.push('Toutes : animations absentes '+JSON.stringify(full));
if(soft.big>0)E.push('Douces : grands mouvements '+JSON.stringify(soft));if(!(soft.small>0))E.push('Douces : plus aucune animation '+JSON.stringify(soft));
for(const [n,a] of [['Aucune',off],['téléphone',os],['téléphone changé appli ouverte',flip]])if(a.big||a.small||a.smooth)E.push(n+' : animations encore jouées '+JSON.stringify(a));
console.log('ERRORS',JSON.stringify(E),JSON.stringify({full,soft,off,os,flip}));await b.close()})()
