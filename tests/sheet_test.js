// Après une réponse, le bouton « Continuer » de la fenêtre de correction reste visible à l'écran, même téléphone
// à l'horizontale (360 px de haut) où la correction est longue ; FR/EN/ES, bonne et mauvaise réponse
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,w,h,k] of [['fr',740,360,1],['en',740,360,1],['es',740,360,0],['fr',360,740,1],['fr',320,480,1]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);
for(const g of ['findRef()','who()','missing()']){await p.evaluate(g=>{document.querySelectorAll('.splash,.bdgpop,.sheet').forEach(e=>e.remove());eval(g)},g);await p.waitForTimeout(350);
await p.evaluate(k=>{const o=[...document.querySelectorAll('main button')].filter(x=>x.offsetParent&&/^[A-D]/.test(x.textContent));o[k%o.length].click()},k);await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const s=document.querySelector('.sheet');if(!s)return 'pas de fenêtre';const b=s.querySelector('.btn.block');const r=b.getBoundingClientRect();const at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.top>=0&&r.bottom<=innerHeight+1&&(at===b||b.contains(at))?'':'bouton hors écran '+Math.round(r.bottom)+'/'+innerHeight});
if(r)E.push(L+' '+w+'x'+h+' '+g+' '+r)}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
