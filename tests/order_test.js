// « Remets en ordre » : consigne visible dans la case vide (traduite), remplacée par le verset dès le 1er bon morceau,
// exercice faisable jusqu'au bout ; « Écris de mémoire » : pas de soulignement des fautes, champ nommé
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const hint={fr:'Touche les morceaux',en:'Tap the pieces',es:'Toca los fragmentos'};
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:360,height:740}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);
await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());window.__v=all().find(x=>x.ref==='Josué 1:9');order(window.__v)});await p.waitForTimeout(200);
const box=()=>p.evaluate(()=>document.querySelector('main section.card p.verse').textContent);
if(!(await box()).startsWith(hint[L]))E.push(L+' consigne absente : '+await box());
// on joue dans le bon ordre
const parts=await p.evaluate(()=>{const w=__v.txt.split(" "),n=w.length>16?4:w.length>6?3:1,P=[];for(let k=0;k<w.length;k+=n)P.push(w.slice(k,k+n).join(" "));return P});
for(let i=0;i<parts.length;i++){await p.locator('main .bank button',{hasText:parts[i]}).filter({visible:true}).first().click();if(i===0&&(await box())!==parts[0])E.push(L+' 1er morceau : '+await box())}
await p.waitForTimeout(800);if(await p.evaluate(()=>!!document.querySelector('main .bank')))E.push(L+' exercice pas terminé');
await p.evaluate(()=>{document.querySelectorAll('.bdgpop').forEach(e=>e.remove());write(__v)});await p.waitForTimeout(200);
const t=await p.evaluate(()=>{const t=document.getElementById('mem');return {sp:t.spellcheck,al:t.getAttribute('aria-label')}});if(t.sp!==false||!t.al)E.push(L+' champ mémoire : '+JSON.stringify(t));
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
