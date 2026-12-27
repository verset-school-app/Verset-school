// Sprint 45 s : après chaque réponse, on lit « Juste ! » ou la bonne réponse (« Raté : c'était l'Ancien Testament »),
// puis le score, sans le « -1 · 1 point » ambigu ; traduit FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const W={fr:{ok:'Juste !',at:"Raté : c'était l'Ancien Testament",nt:"Raté : c'était le Nouveau Testament"},en:{ok:'Right!',at:'Missed: it was the Old Testament',nt:'Missed: it was the New Testament'},es:{ok:'¡Correcto!',at:'Fallaste: era el Antiguo Testamento',nt:'Fallaste: era el Nuevo Testamento'}};
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:360,height:740}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());sprint()});await p.waitForTimeout(300);
for(let i=0;i<6;i++){const r=await p.evaluate(i=>{const nm=document.querySelector('main .sprint h1').textContent;const k=BOOKS.findIndex(x=>x===nm||(typeof TB==='function'&&TB(x+' 1:1').replace(/ 1:1$/,'')===nm));if(k<0)return {err:nm};const nt=k>=39;const bs=[...document.querySelectorAll('main button.btn.block')];const good=i%2===0;const want=good?nt:!nt;bs[want?1:0].click();return {nt,good,sc:document.querySelector('main p.kicker').textContent}},i);
 if(r.err){E.push(L+' livre inconnu '+r.err);continue}const exp=r.good?W[L].ok:(r.nt?W[L].nt:W[L].at);if(!r.sc.startsWith(exp+' · '))E.push(L+' '+JSON.stringify(r));if(/^[+-]1/.test(r.sc))E.push(L+' ancien format '+r.sc);await p.waitForTimeout(220)}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
