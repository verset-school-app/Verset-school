// Aucun nom (aria-label) posé sur un élément sans rôle (div, span, p…) : les lecteurs d'écran l'ignorent. Vérifié dans les sources
// et à l'écran : accueil de la première ouverture (points d'étape annoncés « Étape 1 sur 5 »), Mots brouillés (lettres en groupe nommé)
const fs=require('fs');const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const E=[];
for(const f of fs.readdirSync(__dirname+'/../sources').filter(f=>f.endsWith('.js'))){const s=fs.readFileSync(__dirname+'/../sources/'+f,'utf8');
 for(const m of s.matchAll(/h\("(div|span|p|section|b|small|i|li)",\{[^}]*"aria-label"[^}]*\}/g))if(!/role:/.test(m[0])&&!/"aria-hidden":"true"/.test(m[0]))E.push(f+' : '+m[0].slice(0,90))}
const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>E.push('erreur : '+e.message));
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(500);
const st=await p.evaluate(()=>{welcome();const x=document.querySelector('.steps');return x&&[x.getAttribute('role'),x.getAttribute('aria-label')]});if(!st||st[0]!=='img'||!/1/.test(st[1]))E.push('étapes : '+JSON.stringify(st));
await p.evaluate(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))});await p.reload();await p.waitForTimeout(1500);
const an=await p.evaluate(()=>{anagramGame();const bt=[...document.querySelectorAll('main button')].find(x=>/Commencer/.test(x.textContent));bt&&bt.click();const x=document.querySelector('.anag-l');return x&&[x.getAttribute('role'),x.getAttribute('aria-label'),x.textContent.length]});
if(!an||an[0]!=='group'||!an[2])E.push('lettres : '+JSON.stringify(an));
console.log('ERRORS',JSON.stringify(E));await b.close()})()
