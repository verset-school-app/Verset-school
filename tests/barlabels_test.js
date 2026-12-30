// Barres de progression nommées pour le lecteur d'écran (au lieu de « Progression ») : niveau (accueil), questions d'un quiz (et valeur à jour après une réponse),
// guide de prière, découvertes ; dans les 3 langues
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:['Avancée vers le niveau suivant','Questions répondues','Découvertes apprises'],en:['Progress toward the next level','Questions answered','Discoveries learned'],es:['Avance hacia el siguiente nivel','Preguntas respondidas','Descubrimientos aprendidos']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[{d:'2026-12-01',id:'Jean 3:16',ok:1}]}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 const labels=async f=>p.evaluate(f=>{window[f]();return [...document.querySelectorAll('main [role=progressbar]')].map(x=>x.getAttribute('aria-label'))},f);
 const me=await labels('home');if(!me.includes(W[L][0]))E.push(L+' accueil : '+me.join(','));
 const q=await p.evaluate(()=>{trueFalse();return [...document.querySelectorAll('main [role=progressbar]')].map(x=>x.getAttribute('aria-label'))});if(!q.includes(W[L][1]))E.push(L+' quiz : '+q.join(','));
 const v=await p.evaluate(async()=>{document.querySelector('main .opt').click();await new Promise(r=>setTimeout(r,200));return document.querySelector('main [role=progressbar]').getAttribute('aria-valuenow')});if(v!=='1')E.push(L+' valeur après réponse : '+v);await p.evaluate(()=>document.querySelectorAll('.sheet').forEach(x=>x.remove()));
 const d=await labels('discover');if(!d.includes(W[L][2]))E.push(L+' découvertes : '+d.join(','));
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
