// Verset mystère terminé : compte à rebours clair et traduit (« Prochain verset dans 5 h 07. »),
// titre de fin qui reçoit le focus sans cadre visible ; aucune erreur (FR/EN/ES)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const want={fr:/Prochain verset dans (\d+ h \d\d|\d+ min)\./,en:/Next verse in (\d+ h \d\d|\d+ min)\./,es:/Próximo versículo en (\d+ h \d\d|\d+ min)\./};
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:360,height:740}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);
await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());mystery()});await p.waitForTimeout(200);
const good=await p.evaluate(()=>TB(mystToday().v.ref));
for(let i=0;i<3;i++){await p.evaluate(g=>{const x=[...document.querySelectorAll('main .opts button.opt')].find(x=>!x.disabled&&x.textContent!==g);x&&x.click()},good);await p.waitForTimeout(300)}
const r=await p.evaluate(()=>{const c=document.querySelector('main .card');const a=document.activeElement,cs=getComputedStyle(a);return {txt:c?c.textContent:'',tag:a.tagName,ol:cs.outlineStyle,bs:cs.boxShadow}});
if(!want[L].test(r.txt))E.push(L+' compte à rebours : '+r.txt.slice(0,160));
if(r.tag!=='H2'||r.ol!=='none'||(r.bs&&r.bs!=='none'))E.push(L+' focus : '+JSON.stringify(r));
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
