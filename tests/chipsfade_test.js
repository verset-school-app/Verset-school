// Rangées de choix qui défilent (catégories d'Apprendre, Découvrir…) : un fondu au bord droit indique qu'il en reste à voir ;
// après défilement jusqu'au bout, le fondu passe à gauche ; une rangée qui tient en entier (réglages) n'a aucun fondu ;
// au clavier, le bouton atteint n'est pas caché sous le fondu.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage({viewport:{width:390,height:800}});p.on('pageerror',e=>E.push('erreur : '+e.message));
await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
const st=()=>p.evaluate(()=>{const el=[...document.querySelectorAll('main .chips')].find(x=>x.scrollWidth>x.clientWidth+2);if(!el)return null;return {fl:el.classList.contains('fl'),fr:el.classList.contains('fr'),mask:getComputedStyle(el).maskImage||getComputedStyle(el).webkitMaskImage}});
for(const f of ['learn()','discover()']){await p.evaluate(f=>{document.querySelectorAll('.splash').forEach(x=>x.remove());(0,eval)(f)},f);await p.waitForTimeout(300);
 let r=await st();if(!r){E.push(f+' : pas de rangée qui défile');continue}
 if(!r.fr||r.fl||!/gradient/.test(r.mask))E.push(f+' : au départ '+JSON.stringify(r));
 await p.evaluate(()=>{const el=[...document.querySelectorAll('main .chips')].find(x=>x.scrollWidth>x.clientWidth+2);el.scrollLeft=1e5;el.dispatchEvent(new Event('scroll'))});await p.waitForTimeout(150);
 r=await st();if(!r.fl||r.fr)E.push(f+' : au bout '+JSON.stringify(r));
 // clavier : on revient au début et on avance de 5 boutons, le bouton reste hors du fondu
 await p.evaluate(()=>{const el=[...document.querySelectorAll('main .chips')].find(x=>x.scrollWidth>x.clientWidth+2);el.scrollLeft=0;el.querySelector('button').focus()});
 for(let i=0;i<5;i++){await p.keyboard.press('Tab');await p.waitForTimeout(80)}
 const k=await p.evaluate(()=>{const a=document.activeElement;const el=a.closest('.chips');if(!el)return 'sorti';const r=a.getBoundingClientRect(),c=el.getBoundingClientRect();return {left:r.left-c.left,right:c.right-r.right,fr:el.classList.contains('fr'),fl:el.classList.contains('fl')}});
 if(k!=='sorti'&&((k.fr&&k.right<30)||(k.fl&&k.left<30)||k.left<0||k.right<0))E.push(f+' : bouton au clavier sous le fondu '+JSON.stringify(k))}
await p.evaluate(()=>me('reglages'));await p.waitForTimeout(300);
const fix=await p.evaluate(()=>[...document.querySelectorAll('main .chips')].filter(x=>x.scrollWidth<=x.clientWidth+2&&(x.classList.contains('fl')||x.classList.contains('fr'))).length);if(fix)E.push(fix+' rangée(s) sans défilement avec un fondu');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
