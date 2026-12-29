// Recherche : un mot mal écrit sans résultat propose « Essaie : <mot le plus proche> » (FR/EN/ES), le bouton lance la
// recherche corrigée et trouve des versets ; pas de suggestion pour du charabia, un mot juste ou un mot court ; jamais
// de suggestion qui ne trouverait rien
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const C={fr:[['esperence','espérance'],['fidelle','fidèle'],['xyzwq',null],['peur',null],['amour',null]],en:[['hopee','hope'],['forgivness','forgiveness'],['strenght','strength']],es:[['esperansa','esperanza'],['corason','corazón']]};
const LBL={fr:'Essaie : ',en:'Try: ',es:'Prueba: '};
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());learn()});await p.waitForTimeout(400);
for(const [q,want] of C[L]){const r=await p.evaluate(async q=>{const i=document.getElementById('q');i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,600));const bt=[...document.querySelectorAll('main .stack button')].find(x=>/^(Essaie|Try|Prueba)/.test(x.innerText.trim()));return bt?bt.innerText.trim():null},q);
 if(!want){if(r)E.push(L+' «'+q+'» : suggestion inattendue '+r);continue}
 if(r!==LBL[L]+want){E.push(L+' «'+q+'» → '+r);continue}
 const n=await p.evaluate(async()=>{[...document.querySelectorAll('main .stack button')].find(x=>/^(Essaie|Try|Prueba)/.test(x.innerText.trim())).click();await new Promise(r=>setTimeout(r,600));return [document.getElementById('q').value,[...document.querySelectorAll('main .stack .item')].length]});
 if(n[0]!==want||n[1]<1)E.push(L+' «'+q+'» après le bouton : '+JSON.stringify(n))}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
