// Recherche par mot : le mot cherché est surligné (<mark>) dans chaque résultat et reste visible dans les 2 lignes
// affichées (le texte commence par « … » juste avant s'il est loin) ; FR/EN/ES, 320 et 768 px, grand texte ; le texte
// du verset reste entier après « … » ; recherche par référence : pas de surlignage
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];let n=0;
const Q={fr:['pardon','paix','Dieu amour','lumière'],en:['forgive','peace','light'],es:['perdón','paz','luz']};
for(const L of ['fr','en','es'])for(const [w,fs] of [[320,'xl'],[768,'m']]){const p=await b.newPage({viewport:{width:w,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(([L,fs])=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],fsz:fs}))},[L,fs]);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());learn()});await p.waitForTimeout(400);
for(const q of Q[L]){const r=await p.evaluate(async q=>{const i=document.getElementById('q');i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,900));
 return [...document.querySelectorAll('main .stack .item')].map(it=>{const s=it.querySelector('small'),m=s.querySelector('mark');return {ref:it.querySelector('b').textContent,has:!!m,vis:m?m.getBoundingClientRect().bottom<=s.getBoundingClientRect().bottom+1:false,txt:s.textContent}})},q);
 if(!r.length)E.push(L+' '+w+' «'+q+'» aucun résultat');
 for(const x of r){n++;if(!x.has)E.push(L+' '+w+' «'+q+'» '+x.ref+' sans surlignage');else if(!x.vis)E.push(L+' '+w+' «'+q+'» '+x.ref+' mot caché');}
 const full=await p.evaluate(()=>{const v=all();return [...document.querySelectorAll('main .stack .item small')].every(s=>{const t=s.textContent.replace(/^…/,'');return v.some(x=>x.txt.endsWith(t))})});if(!full)E.push(L+' '+w+' «'+q+'» texte tronqué/altéré')}
const rf=await p.evaluate(async()=>{const i=document.getElementById('q');i.value='3:16';i.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,600));return document.querySelectorAll('main .stack mark').length});if(rf)E.push(L+' référence surlignée');
await p.close()}
if(n<60)E.push('trop peu de résultats contrôlés : '+n);
console.log('ERRORS',JSON.stringify(E.slice(0,15)),n);await b.close()})()
