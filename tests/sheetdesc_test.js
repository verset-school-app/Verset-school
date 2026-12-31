// Fenêtre de résultat d'un quiz : le lecteur d'écran lit, avec « Mauvaise réponse », la bonne réponse et l'explication
// (aria-describedby), même si le focus va sur « Continuer » ; espacement visuel inchangé ; FR/EN/ES.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:'Bonne réponse : ',en:'Right answer: ',es:'Respuesta correcta: '};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 for(let tries=0;tries<12;tries++){await p.evaluate(()=>{document.querySelectorAll('.sheet').forEach(x=>x.remove());(0,eval)('trueFalse()')});await p.waitForTimeout(200);
  const r=await p.evaluate(()=>{const os=[...document.querySelectorAll('main .opts .opt')];const good=null;os[0].click();return true});await p.waitForTimeout(300);
  const d=await p.evaluate(()=>{const s=document.querySelector('.sheet');if(!s)return null;const id=s.getAttribute('aria-describedby');const el=id&&document.getElementById(id);return {bad:s.classList.contains('bad'),id,txt:el?el.textContent:'',inside:!!(el&&s.contains(el)),gap:el?getComputedStyle(el).rowGap:''}});
  if(!d){E.push(L+' pas de fenêtre');break}
  if(d.bad){if(!d.txt.startsWith(W[L])||!d.inside)E.push(L+' description : '+JSON.stringify(d));if(d.gap!=='10px')E.push(L+' espacement : '+d.gap);break}
  if(tries===11)E.push(L+' jamais de mauvaise réponse')}
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
