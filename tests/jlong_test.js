// Journal de prière très rempli (300 sujets, dont 100 exaucés) : 15 sujets et 10 exaucés d'abord, « Afficher plus (N autres) »
// ajoute les suivants sans remonter en haut ; prier pour un sujet garde la liste ouverte ; rouvrir le journal remet la liste
// courte ; « Copier tout mon journal » contient bien les 300 ; les dates s'affichent dans la langue ; FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const MORE={fr:/^Afficher plus \((\d+) autres?\)$/,en:/^Show more \((\d+) (more|other)/,es:/^(Mostrar|Ver) más \((\d+)/};
for(const L of ['fr','en','es']){const c=await b.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']});const p=await c.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);if(localStorage.getItem('jl'))return;localStorage.setItem('jl','1');const j=[];for(let i=0;i<300;i++)j.push({id:'j'+i,t:'Sujet '+i,d:Date.UTC(2026,5,1)+i*864e5,n:1,...(i%3?{}:{a:Date.UTC(2026,9,1)+i*36e5,r:'R'})});
 localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],journal:j}))},L);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());openJournal(home)});await p.waitForTimeout(700);
const st=()=>p.evaluate(()=>({open:document.querySelectorAll('main .jcard:not(.ans)').length,ans:document.querySelectorAll('main .jcard.ans').length,more:[...document.querySelectorAll('main button')].map(b=>b.innerText.trim()).filter(t=>/^(Afficher|Show|Mostrar|Ver) /.test(t)),y:scrollY,dates:[...document.querySelectorAll('main .jcard .muted.small')].slice(0,2).map(e=>e.textContent)}));
let s=await st();if(s.open!==15||s.ans!==10)E.push(L+' départ '+s.open+'/'+s.ans);if(s.more.length!==2)E.push(L+' boutons plus '+JSON.stringify(s.more));else{const m=s.more[0].match(MORE[L]);if(!m)E.push(L+' libellé '+s.more[0]);else if(!s.more[0].includes('185'))E.push(L+' compte '+s.more[0])}
if(L==='en'&&!/June|July|August/.test(s.dates.join(' ')))E.push('en dates '+s.dates);if(L==='es'&&!/junio|julio|agosto/.test(s.dates.join(' ')))E.push('es dates '+s.dates);
const b1=p.locator('main button',{hasText:/^(Afficher|Show|Mostrar|Ver) /}).first();await b1.scrollIntoViewIfNeeded();const y0=await p.evaluate(()=>scrollY);await b1.click();await p.waitForTimeout(600);s=await st();
if(s.open!==35)E.push(L+' après plus '+s.open);if(Math.abs(s.y-y0)>40)E.push(L+' remonte '+y0+'→'+s.y);
await p.evaluate(()=>[...document.querySelectorAll('main .jcard:not(.ans) button')].find(b=>/prié|prayed|oré/i.test(b.innerText)).click());await p.waitForTimeout(700);s=await st();if(s.open!==35)E.push(L+' après prière '+s.open);
await p.evaluate(()=>{home();openJournal(home)});await p.waitForTimeout(500);s=await st();if(s.open!==15)E.push(L+' réouverture '+s.open);
await p.evaluate(()=>[...document.querySelectorAll('main button.link')].find(b=>/Copier tout|Copy my whole|Copiar todo/i.test(b.innerText)).click());await p.waitForTimeout(500);
const clip=await p.evaluate(()=>navigator.clipboard.readText().catch(()=>''));const k=(clip.match(/Sujet \d+/g)||[]).length;if(k!==300)E.push(L+' copie '+k);
await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
