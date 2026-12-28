// Aucun reste de français pendant les jeux, en anglais et en espagnol : début, fenêtres de correction et fin de partie
// de 14 jeux (réponses jouées au hasard) ; vérifié : sur l'appli en français, ce parcours repère du texte dans 12 jeux
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';(async()=>{const b=await chromium.launch();const found=new Map();
const FRW=/(?<![\p{L}'’])(les|des|du|une|est|pour|avec|dans|aux|qui|pas|cette|été|être|très|même|déjà|où|ça|ton|tes|mais|chaque|ou|et|bonne|réponse|bravo|encore|essaie)(?![\p{L}'’])/giu;
const GAMES=['who()','trueFalse()','findRef()','missing()','bookOrder()','runQuizAny','fill(all()[0])','order(all()[0])','initials(all()[0])','mystery()','sprint()','anagramGame()','rebusGame()','crosswordGame()','groupQuiz()'];
for(const L of ['en','es']){const p=await b.newPage({viewport:{width:390,height:800}});p.on('dialog',d=>d.dismiss());const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,80)));
await p.route(/goatcounter|gc\.zgo|peerjs|identitytoolkit|firestore|googleapis/,r=>r.abort());
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],group:{name:'Jeunes',code:'ABC123',me:'Ben'}}))},L);
await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
const grab=async nm=>{await p.waitForTimeout(450);const t=await p.evaluate(()=>{const a=[...document.querySelectorAll('[aria-label],[title],[placeholder]')].map(e=>[e.getAttribute('aria-label'),e.getAttribute('title'),e.getAttribute('placeholder')].filter(Boolean).join(' '));return document.body.innerText+'\n'+a.join('\n')});
 for(const line of t.split(/\n+/)){const ws=[...line.matchAll(FRW)];if(ws.length>=2){const k=L+' «'+line.trim().slice(0,80)+'»';if(!found.has(k))found.set(k,nm)}}};
for(const g of GAMES){if(g==='runQuizAny')continue;try{await p.evaluate(g);await grab(g+' début');
 for(let r=0;r<6;r++){const ok=await p.evaluate(()=>{const s=document.querySelector('.sheet');if(s){const c=s.querySelector('button.btn.block');if(c){c.click();return 'next'}}const o=document.querySelector('main .opt:not([disabled]), main .bank button:not([disabled])');if(o){o.click();return 'opt'}return null});if(!ok)break;await grab(g+' tour '+r)}}catch(e){found.set(L+' X '+g+' '+e.message.slice(0,60),1)}}
if(errs.length)found.set(L+' pageerror '+errs.slice(0,3).join(' / '),1);await p.close()}
console.log('ERRORS',JSON.stringify([...found].map(([k,v])=>k+' ← '+v)));await b.close()})()
