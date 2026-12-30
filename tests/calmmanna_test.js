// « Plus de temps » s'applique aussi à Attrape la manne : 60 → 90 s (chrono, consigne et description dans la liste des jeux, FR/EN/ES), chrono qui part de 90,
// record gardé à part ; en temps normal, toujours 60 s
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:'90 secondes',en:'90 seconds',es:'90 segundos'};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],manBest:40,tm:'calm',motion:'off'}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 const D={fr:'Recueille la manne en 90 secondes',en:'90 seconds',es:'90 segundos'};const tiles=await p.evaluate(async()=>{games();const tb=[...document.querySelectorAll('main button,main [role=tab]')].find(x=>/arcade/i.test(x.textContent));if(tb)tb.click();await new Promise(r=>setTimeout(r,300));return document.querySelector('main').innerText});if(!tiles.includes(D[L]))E.push(L+' liste des jeux sans 90 s');
 await p.evaluate(()=>mannaGame());await p.waitForTimeout(400);
 const t=await p.evaluate(()=>document.querySelector('main').innerText);if(!t.includes(W[L]))E.push(L+' consigne sans 90 s');
 const chrono=await p.evaluate(()=>[...document.querySelectorAll('main b')].map(x=>x.textContent));if(!chrono.includes('90'))E.push(L+' chrono '+chrono.join(','));
 if(L==='fr'){ // le chrono part bien de 90 et descend ; le record de ce mode est rangé à part
  await p.evaluate(()=>{const c=document.querySelector('main canvas');const r=c.getBoundingClientRect();c.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.x+r.width/2,clientY:r.y+r.height-10,bubbles:true,pointerId:1}))});await p.waitForTimeout(3000);
  const bs=await p.evaluate(()=>[...document.querySelectorAll('main b')].map(x=>x.textContent));const n=+bs[bs.indexOf('90')>=0?-1:0];if(bs.includes('90')||!bs.some(x=>+x<90&&+x>=80))E.push('chrono après 3 s : '+bs.join(','));
  if(await p.evaluate(()=>RK('manBest'))!=='manBestC')E.push('record de la manne non séparé')}
 await p.evaluate(()=>{S.tm='';save();clearTimers();mannaGame()});await p.waitForTimeout(400);
 const c2=await p.evaluate(()=>[...document.querySelectorAll('main b')].map(x=>x.textContent));if(!c2.includes('60'))E.push(L+' temps normal changé '+c2.join(','));
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
