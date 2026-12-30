// Réglage « Plus de temps » (Réglages › Apparence) : +50 % au Sprint (45 → 70 s), aux Mots brouillés (60 → 90 s) et aux Étoiles (45 → 70 s),
// affiché partout (chrono, barre, consigne, nom du Sprint) ; « Temps normal » ne change rien ; traduit en anglais et en espagnol
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:['Jeux chronométrés','Plus de temps','Sprint 70 s','70 secondes'],en:['Timed games','More time','70-second sprint','70 seconds'],es:['Juegos con tiempo','Más tiempo','Sprint de 70 s','70 segundos']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 const w=W[L];
 const normal=await p.evaluate(()=>{const o={};sprint();o.sp=document.querySelector('main .chip').textContent;anagramGame();o.an=document.querySelector('main').innerText.match(/\b(60|90)\b/)?.[1];etoilesGame();o.et=document.querySelector('main').innerText;return o});
 if(!/45 s/.test(normal.sp)||normal.an!=='60'||!/45/.test(normal.et))E.push(L+' temps normal changé '+JSON.stringify([normal.sp,normal.an]));
 // le réglage, comme un utilisateur
 await p.evaluate(()=>me());await p.waitForTimeout(300);
 const opened=await p.evaluate(t=>{const bt=[...document.querySelectorAll('main button')].find(x=>x.textContent.trim()===t);if(bt)bt.click();return !!bt},w[1]);
 if(!opened){await p.evaluate(()=>{const x=[...document.querySelectorAll('main button,main summary')].find(x=>/Apparence|Appearance|Apariencia|Réglages|Settings|Ajustes/.test(x.textContent));if(x)x.click()});await p.waitForTimeout(400);
  const ok2=await p.evaluate(t=>{const bt=[...document.querySelectorAll('main button')].find(x=>x.textContent.trim()===t);if(bt)bt.click();return !!bt},w[1]);if(!ok2){E.push(L+' bouton « '+w[1]+' » introuvable');await p.close();continue}}
 await p.waitForTimeout(300);
 const t=await p.evaluate(()=>document.querySelector('main').innerText);if(!t.includes(w[0]))E.push(L+' titre du réglage absent');
 const r=await p.evaluate(()=>{const o={tm:S.tm};games();o.tile=document.querySelector('main').innerText;const t0=Date.now();sprint();o.sp=document.querySelector('main .chip').textContent;
  anagramGame();o.an=document.querySelector('main').innerText.match(/\b(60|90)\b/)?.[1];etoilesGame();o.et=document.querySelector('main').innerText;o.bar=document.querySelector('main [role=progressbar]').getAttribute('aria-valuemax');return o});
 if(r.tm!=='calm')E.push(L+' réglage non enregistré');if(!/70 s/.test(r.sp))E.push(L+' sprint '+r.sp);if(r.an!=='90')E.push(L+' mots brouillés '+r.an);if(!r.et.includes(w[3])||r.bar!=='70')E.push(L+' étoiles '+r.bar);
 if(!r.tile.includes(w[2]))E.push(L+' nom du sprint dans la liste des jeux');
 await p.reload();await p.waitForTimeout(1200);if(await p.evaluate(()=>S.tm)!=='calm')E.push(L+' réglage perdu au rechargement');
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
