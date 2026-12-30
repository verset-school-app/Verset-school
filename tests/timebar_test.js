// Barres de temps des jeux chronométrés (Mots brouillés, Étoiles de Bethléem) : annoncées « Temps restant (secondes) » au lecteur d'écran,
// dans les 3 langues, avec la bonne valeur maximale (et non « Progression »)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:'Temps restant (secondes)',en:'Time left (seconds)',es:'Tiempo restante (segundos)'};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 for(const [g,max] of [['anagramGame','60'],['etoilesGame','45']]){
  const r=await p.evaluate(g=>{clearTimers();window[g]();const x=document.querySelector('main [role=progressbar]');return x?[x.getAttribute('aria-label'),x.getAttribute('aria-valuemax')]:null},g);
  if(!r||r[0]!==W[L]||r[1]!==max)E.push(L+' '+g+' '+JSON.stringify(r))}
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
