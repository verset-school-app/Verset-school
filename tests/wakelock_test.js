// Temps de prière minuté : l'écran reste allumé (Screen Wake Lock) pendant les étapes, est rendu en quittant la prière ou à « Amen »,
// redemandé au retour dans l'appli ; aucun autre écran ne le garde ; sans l'API (vieux téléphone), aucune erreur.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const api of [true,false]){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(api=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}));window.__W={held:0,req:0};
  const mk=()=>{const l=new EventTarget();l.released=false;l.release=()=>{if(!l.released){l.released=true;__W.held--;l.dispatchEvent(new Event('release'))}return Promise.resolve()};return l};
  if(api)Object.defineProperty(navigator,'wakeLock',{value:{request:t=>{__W.req++;__W.held++;return Promise.resolve(mk())}},configurable:true});
  else try{delete Navigator.prototype.wakeLock}catch(e){}},api);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 const W=()=>p.evaluate(()=>({...__W}));const tag=api?'':'(sans API) ';
 await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());home();prayTime()});await p.waitForTimeout(200);
 if(api&&(await W()).held!==0)E.push('écran gardé avant le début');
 await p.evaluate(()=>prayStep(0,5));await p.waitForTimeout(200);if(api&&(await W()).held!==1)E.push('étape 1 : '+JSON.stringify(await W()));
 await p.evaluate(()=>prayStep(1,5));await p.waitForTimeout(200);if(api&&(await W()).held!==1)E.push('étape 2 : '+JSON.stringify(await W()));
 await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));WK.s&&WK.s.release()});await p.waitForTimeout(100);
 await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await p.waitForTimeout(200);
 if(api&&(await W()).held!==1)E.push('pas redemandé au retour : '+JSON.stringify(await W()));
 await p.evaluate(()=>home());await p.waitForTimeout(200);if(api&&(await W()).held!==0)E.push('gardé après avoir quitté : '+JSON.stringify(await W()));
 await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await p.waitForTimeout(200);if(api&&(await W()).held!==0)E.push('redemandé hors prière');
 await p.evaluate(()=>prayStep(7,5));await p.waitForTimeout(200);await p.evaluate(()=>{const bt=[...document.querySelectorAll('main button')].find(x=>/Amen/.test(x.textContent));bt.click()});await p.waitForTimeout(300);
 if(api&&(await W()).held!==0)E.push('gardé après Amen : '+JSON.stringify(await W()));
 if(errs.length)E.push(tag+'erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
