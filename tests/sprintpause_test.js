// Sprint : le chrono s'arrête quand l'appli passe en arrière-plan (appel, autre appli) et reprend au retour, comme les autres jeux chronométrés
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__off=0;const r=Date.now.bind(Date);Date.now=()=>r()+window.__off;window.__hid=false;Object.defineProperty(document,'hidden',{get:()=>window.__hid,configurable:true});
 if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
await p.evaluate(()=>sprint());await p.waitForTimeout(1200);
const t0=await p.evaluate(()=>parseInt(document.querySelector('main .chip').textContent.replace(/\D/g,'')));
// 5 min en arrière-plan
await p.evaluate(()=>{window.__hid=true;document.dispatchEvent(new Event('visibilitychange'));window.__off+=300000});await p.waitForTimeout(600);
await p.evaluate(()=>{window.__hid=false;document.dispatchEvent(new Event('visibilitychange'))});await p.waitForTimeout(800);
const r=await p.evaluate(()=>({t:parseInt(document.querySelector('main .chip')?.textContent.replace(/\D/g,'')||'-1'),over:!document.querySelector('main .sprint')}));
if(r.over)E.push('partie terminée pendant l\'arrière-plan');else if(!(r.t>=t0-2&&r.t<=t0))E.push('chrono '+t0+' → '+r.t);
// on peut encore répondre, et la partie finit bien après le temps restant
if(!r.over){await p.evaluate(()=>[...document.querySelectorAll('main button.btn')].find(x=>/Ancien/.test(x.textContent)).click());await p.waitForTimeout(300);
 const sc=await p.evaluate(()=>document.querySelector('main .kicker').textContent);if(!/Juste|Raté/.test(sc))E.push('réponse ignorée après le retour');
 await p.evaluate(()=>{window.__off+=60000});await p.waitForTimeout(800);if(await p.evaluate(()=>!!document.querySelector('main .sprint')))E.push('pas de fin après le temps restant')}
if(errs.length)E.push('erreurs : '+errs.slice(0,2).join(' | '));console.log('ERRORS',JSON.stringify(E),JSON.stringify([t0,r.t]));await b.close()})()
