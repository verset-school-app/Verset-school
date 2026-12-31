// Quitter un jeu en cours (Sprint, Mots brouillés, Étoiles, Manne, Colombe, Mots mêlés, Mots croisés, Memory), trois fois de suite :
// aucun écouteur de document ne doit rester accroché une fois qu'un événement est passé (pas d'accumulation au fil des parties).
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();p.on('pageerror',e=>E.push('erreur : '+e.message));
await p.addInitScript(()=>{const n={};const A=EventTarget.prototype.addEventListener,R=EventTarget.prototype.removeEventListener;window.__L=n;
 EventTarget.prototype.addEventListener=function(t,f,o){if(this===document||this===window){(n[t]=n[t]||new Set()).add(f)}return A.call(this,t,f,o)};
 EventTarget.prototype.removeEventListener=function(t,f,o){if((this===document||this===window)&&n[t])n[t].delete(f);return R.call(this,t,f,o)};
 localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
const fire=()=>p.evaluate(()=>{document.dispatchEvent(new KeyboardEvent('keydown',{key:'x',bubbles:true}));document.dispatchEvent(new KeyboardEvent('keyup',{key:'x',bubbles:true}));document.dispatchEvent(new Event('visibilitychange'))});
const cnt=()=>p.evaluate(()=>Object.fromEntries(Object.entries(__L).map(([k,v])=>[k,v.size])));
await fire();const base=await cnt();
for(const g of ['sprint','anagramGame','etoilesGame','mannaGame','arcadeDove','mmGame','crosswordGame','memory']){for(let i=0;i<3;i++){await p.evaluate(g=>{window[g]();const bt=[...document.querySelectorAll('main button')].find(x=>/^(Commencer|Jouer|C'est parti)/.test(x.textContent.trim()));bt&&bt.click()},g);await p.waitForTimeout(300);await p.evaluate(()=>home());await p.waitForTimeout(150)}
 await fire();await p.waitForTimeout(100);const c=await cnt();const d=Object.keys(c).filter(k=>c[k]>(base[k]||0));if(d.length)E.push(g+' : '+d.map(k=>k+' +'+(c[k]-(base[k]||0))).join(', '))}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
