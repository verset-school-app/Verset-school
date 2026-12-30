// Barres des jeux (livres dans l'ordre, qui suis-je, memory, mots mêlés…) : nommées, et leur valeur annoncée suit la partie
// (avant : la barre avançait à l'écran mais restait à 0 pour le lecteur d'écran) ; FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:['Livres placés','Questions répondues','Paires trouvées'],en:['Books placed','Questions answered','Pairs found'],es:['Libros colocados','Preguntas respondidas','Parejas encontradas']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],motion:'off'}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 const pb=()=>p.evaluate(()=>{const x=document.querySelector('main [role=progressbar]');return x?[x.getAttribute('aria-label'),x.getAttribute('aria-valuenow')]:null});
 // livres dans l'ordre : on touche le bon livre
 await p.evaluate(()=>bookOrder());await p.waitForTimeout(300);let r=await pb();if(!r||r[0]!==W[L][0])E.push(L+' livres : '+JSON.stringify(r));
 // on touche les livres un par un jusqu'à trouver le premier dans l'ordre biblique (un mauvais choix ne fait pas avancer la barre)
 for(let k=0;k<6;k++){await p.evaluate(k=>{const bs=[...document.querySelectorAll('main button')].filter(x=>x.textContent.trim()&&!x.disabled&&!x.closest('.top'));bs[k]&&bs[k].click()},k);await p.waitForTimeout(250);const v=await pb();if(v&&v[1]!=='0')break}
 r=await pb();if(!r||r[1]!=='1')E.push(L+' livres après 1 bon : '+JSON.stringify(r));
 // qui suis-je : une réponse
 await p.evaluate(()=>{clearTimers();document.querySelectorAll('.sheet').forEach(x=>x.remove());who()});await p.waitForTimeout(300);r=await pb();if(!r||r[0]!==W[L][1])E.push(L+' qui suis-je : '+JSON.stringify(r));
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
