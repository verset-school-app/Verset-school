// En mode « Plus de temps », l'écran de fin précise que le record est celui de ce mode (records à part) ; en temps normal, inchangé.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:['Meilleur score avec plus de temps : 7.','Meilleur score : 7.'],en:['Best score with more time: 7.','Best score: 7.'],es:['Mejor puntuación con más tiempo: 7.','Mejor puntuación: 7.']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es'])for(const tm of ['calm','']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([L,tm])=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],tm,etBest:7,etBestC:7}))},[L,tm]);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.clock.install();await p.goto(URL);await p.clock.runFor(1500);
 await p.evaluate(()=>{etoilesGame();const bt=[...document.querySelectorAll('main button')].find(x=>/Commencer|Start|Empezar/.test(x.textContent));bt&&bt.click()});
 await p.clock.runFor(80000);await p.waitForTimeout(500);
 const t=await p.evaluate(()=>document.querySelector('main').innerText);const w=W[L][tm?0:1];
 if(!t.includes(w))E.push(L+'/'+(tm||'normal')+' : '+JSON.stringify((t.match(/.{0,10}(Meilleur|Best|Mejor)[^\n]*/)||[t.slice(0,200)])[0]));
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
// Mots brouillés : accord en espagnol (« palabras encontradas », féminin) et record du mode à part
for(const [L,w] of [['es','0 palabras encontradas. Mejor puntuación con más tiempo: 0.'],['en','0 words found. Best score with more time: 0.'],['fr','0 mot trouvé. Meilleur score avec plus de temps : 0.']]){const p=await b.newPage();
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],tm:'calm'}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.clock.install();await p.goto(URL);await p.clock.runFor(1500);
 await p.evaluate(()=>{anagramGame();const bt=[...document.querySelectorAll('main button')].find(x=>/Commencer|Start|Empezar/.test(x.textContent));bt&&bt.click()});await p.clock.runFor(100000);await p.waitForTimeout(400);
 const t=await p.evaluate(()=>document.querySelector('main').innerText);if(!t.includes(w))E.push(L+' mots brouillés : '+JSON.stringify((t.match(/[^\n]*(Meilleur|Best|Mejor)[^\n]*/)||[''])[0]));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
