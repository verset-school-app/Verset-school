// Mots croisés : grille entièrement remplie mais avec une lettre fausse : un message (annoncé) le dit et renvoie vers « Vérifier »,
// sans terminer la partie ; corrigée, la grille se termine. FR/EN/ES.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:/grille est pleine.*Vérifier/,en:/grid is full.*Check/,es:/cuadrícula está llena.*Comprobar/};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' erreur : '+e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());crosswordGame()});await p.waitForTimeout(300);
 const n=await p.evaluate(()=>document.querySelectorAll('main .cwcell input').length);
 // l'indice remplit les cases une à une : on s'arrête quand il n'en reste qu'une vide
 for(let i=0;i<n;i++){const e=await p.evaluate(()=>[...document.querySelectorAll('main .cwcell input')].filter(x=>!x.value).length);if(e<=1)break;
  await p.evaluate(()=>[...document.querySelectorAll('main button')].find(x=>/^(Indice|Clue|Pista)$/.test(x.textContent.trim())).click());await p.waitForTimeout(10)}
 let msg=false,fin=false;
 for(const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){const r=await p.evaluate(ch=>{const x=[...document.querySelectorAll('main .cwcell input')].find(x=>!x.value||x.dataset.t);if(!x)return 'none';x.dataset.t='1';x.value=ch;x.dispatchEvent(new Event('input',{bubbles:true}));
   return document.querySelector('main .result')?'fin':[...document.querySelectorAll('main [aria-live]')].map(y=>y.textContent).join('|')},ch);
  if(r==='none'){E.push(L+' : pas de case vide');break}if(r==='fin'){fin=true;break}
  if(!W[L].test(r)){E.push(L+' : pas de message, '+JSON.stringify(r.slice(0,120)));break}msg=true}
 if(!msg&&!E.some(x=>x.startsWith(L)))E.push(L+' : message jamais vérifié');if(!fin)E.push(L+' : corrigée, la grille ne se termine pas');
 await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
