// Suite de singular_test : score final de « Qui suis-je ? » à 0 point (0 au singulier en français),
// étiquette sous le score animé (« point » à 0 en français), « En 1 essai. » à la fin d'une série de familles, « 1 verset maîtrisé » sur la ligne d'un ami ; FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:['0 point','En 1 essai.','En 3 essais.','1 verset maîtrisé','4 versets maîtrisés'],en:['0 points','In 1 try.','In 3 tries.','1 verse mastered','4 verses mastered'],es:['0 puntos','En 1 intento.','En 3 intentos.','1 versículo dominado','4 versículos dominados']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
const main=()=>p.evaluate(()=>document.querySelector('main').innerText.replace(/\s+/g,' '));
// Qui suis-je : 5 mauvaises réponses
await p.evaluate(()=>who());await p.waitForTimeout(300);
for(let r=0;r<5;r++){await p.evaluate(()=>{const tr=x=>typeof T==='function'?T(x):x,c=document.querySelector('main .clue p:last-child').textContent.trim(),e=WHO.find(w=>w[2]===c||tr(w[2])===c);
  const o=[...document.querySelectorAll('main .opt')],w=o.find(x=>{const t=x.querySelector('span:last-child').textContent.trim();return e&&t!==e[0]&&t!==tr(e[0])});w&&w.click()});await p.waitForTimeout(250);
 const fixed=await p.evaluate(()=>{const w=document.querySelector('main .opt.wrong');return !!w});if(!fixed){E.push(L+' qui suis-je : mauvaise réponse non trouvée');break}
 await p.evaluate(()=>{const s=document.querySelector('.sheet');s.querySelector('button.btn.block').click()});await p.waitForTimeout(400)}
let t=await main();{const k=await p.evaluate(()=>document.querySelector('main .result .kicker').textContent.trim().toLowerCase());const want={fr:'point',en:'points',es:'puntos'}[L];if(k!==want)E.push(L+' étiquette du score à 0 : '+k)}
if(!new RegExp('(^|\\D)'+W[L][0].replace(/ /,' ')+'(\\b|$)').test(t))E.push(L+' qui suis-je : attendu « '+W[L][0]+' » · '+t.slice(0,90));
// Familles
for(const [n,k] of [[1,1],[3,2]]){await p.evaluate(n=>{const th=Object.keys(typeof FAMS!=='undefined'?FAMS:{})[0]||all()[0].th;memDone(all()[0].th,0,n)},n);await p.waitForTimeout(300);t=await main();if(!t.includes(W[L][k]))E.push(L+' familles '+n+' : attendu « '+W[L][k]+' » · '+t.slice(0,90))}
// Ligne d'ami
for(const [m,k] of [[1,3],[4,4]]){t=await p.evaluate(m=>{const d=oFriendRow({uid:'u1',name:'Anne'},{name:'Anne',streak:2,xp:30,mast:m});document.querySelector('main').replaceChildren(d);return new Promise(r=>setTimeout(()=>r(document.querySelector('main').innerText.replace(/\s+/g,' ')),300))},m);if(!t.includes(W[L][k]))E.push(L+' ami '+m+' : attendu « '+W[L][k]+' » · '+t.slice(0,90))}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
