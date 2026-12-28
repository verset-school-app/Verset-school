// Lecture dans la Bible : « Apprendre ce verset » ouvre « Mon verset » prérempli avec la référence et le texte
// de la Bible de la langue ; un appui sur « Ajouter et apprendre » le range dans Mes versets ; le bouton est absent
// sur le verset qu'on apprend déjà ; un voisin déjà dans les 301 versets est signalé au lieu d'être dupliqué
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const Q={fr:['Jean 3:18','Jean 3:18','Celui qui croit en lui'],en:['John 3:18','John 3:18','He that believeth on him'],es:['Juan 3:18','Juan 3:18','El que en él cree']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:320,height:640}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());learn()});
await p.evaluate(q=>{const i=document.getElementById('q');i.value=q;i.oninput()},Q[L][0]);await p.waitForTimeout(60);
await p.evaluate(()=>[...document.querySelectorAll('main .stack button')].find(b=>/Bible|Biblia/.test(b.textContent)).click());await p.waitForTimeout(600);
const lb=await p.evaluate(()=>{const b=[...document.querySelectorAll('main button')].find(b=>b.querySelector('.ic')&&/Apprendre ce verset|Learn this verse|Aprender este versículo/.test(b.textContent));if(!b)return null;const r=b.getBoundingClientRect();b.click();return r.right<=innerWidth+1});
if(lb===null){E.push(L+' bouton absent');await p.close();continue}if(!lb)E.push(L+' bouton dépasse');await p.waitForTimeout(200);
const f=await p.evaluate(()=>({r:document.getElementById('ref')&&document.getElementById('ref').value,t:document.getElementById('txt')&&document.getElementById('txt').value}));
if(f.r!==Q[L][1])E.push(L+' référence '+f.r);if(!f.t||!f.t.startsWith(Q[L][2]))E.push(L+' texte '+f.t);
await p.evaluate(()=>[...document.querySelectorAll('main .card button.btn.block')][0].click());await p.waitForTimeout(300);
const m=await p.evaluate(()=>S.mine.map(v=>v.ref));if(m.length!==1||m[0]!==Q[L][1])E.push(L+' Mes versets '+m);
// sur le verset qu'on apprend (Jean 3:16 depuis sa fiche) : pas de bouton
await p.evaluate(async()=>{const v=all().find(x=>x.id==='Jean 3:16')||all()[0];const r=parseRef(v.ref);const bk=await bibleBook(r.bi);bibleView(v,{bi:r.bi,c:r.c,n:r.a,txt:bk[r.c-1][r.a-1]})});await p.waitForTimeout(200);
if(await p.evaluate(()=>[...document.querySelectorAll('main button')].some(b=>/Apprendre ce verset|Learn this verse|Aprender este versículo/.test(b.textContent))))E.push(L+' bouton sur le verset appris');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
