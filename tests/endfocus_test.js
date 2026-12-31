// Fin d'une partie chronométrée (Sprint, Mots brouillés, Étoiles, Manne) : le focus va sur le titre du résultat (« Temps écoulé »,
// « Fin du temps »…), pour que le lecteur d'écran l'annonce ; il ne reste ni sur la page ni sur le titre du jeu en haut.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();p.on('pageerror',e=>E.push('erreur : '+e.message));
await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.clock.install();await p.goto(URL);await p.clock.runFor(1500);
for(const g of ['sprint','anagramGame','etoilesGame','mannaGame']){await p.evaluate(g=>{document.querySelectorAll('.splash').forEach(x=>x.remove());window[g]();const bt=[...document.querySelectorAll('main button')].find(x=>/^(Commencer|Jouer|C'est parti)/.test(x.textContent.trim()));bt&&bt.click();const c=document.querySelector('main canvas');if(c){const r=c.getBoundingClientRect();c.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.x+10,clientY:r.y+10,bubbles:true}))}},g);
 await p.clock.runFor(130000);await p.waitForTimeout(300);
 const r=await p.evaluate(()=>{const a=document.activeElement;return {res:!!document.querySelector('main .result'),inRes:!!(a&&a.closest&&a.closest('.result')),tag:a&&a.tagName,txt:(a&&a.textContent||'').slice(0,30)}});
 if(!r.res)E.push(g+' : pas d\'écran de fin');else if(!r.inRes||r.tag!=='H1')E.push(g+' : focus sur '+r.tag+' « '+r.txt+' »')}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
