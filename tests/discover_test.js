// Découvrir › Le savais-tu ? : 10 cartes par page (au lieu de 20), « Afficher plus » ajoute 10 cartes sans remonter en haut,
// les mots déjà appris passent après ceux à découvrir ; « Je l'ai appris » ne réordonne pas la page sous le doigt
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const p=await b.newPage({viewport:{width:360,height:740}});p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>{const facts={};localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,facts}))});
await p.goto(URL);await p.waitForTimeout(900);
// marque comme appris les 3 premiers mots de la liste (hors carte du jour)
await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());const today=FACTS[dayIndex()%FACTS.length];window.__k=FACTS.filter(f=>f!==today).slice(0,3).map(f=>f.id);__k.forEach(id=>S.facts[id]=1);save();discover()});await p.waitForTimeout(300);
const cards=()=>p.evaluate(()=>document.querySelectorAll('main article.fact').length);
const n0=await cards();if(n0!==11)E.push('1re page '+n0+' cartes');
const order=await p.evaluate(()=>{const bs=[...document.querySelectorAll('main article.fact button.btn.sm')].slice(1).map(x=>x.textContent);return bs});
if(order.some(t=>/Appris|Learned/.test(t)))E.push('appris en tête : '+order.join('|'));
const more=p.locator('main button',{hasText:'Afficher plus'});await more.scrollIntoViewIfNeeded();const y0=await p.evaluate(()=>scrollY);await more.click();await p.waitForTimeout(300);
const n1=await cards(),y1=await p.evaluate(()=>scrollY);if(n1!==21)E.push('après « Afficher plus » '+n1);if(Math.abs(y1-y0)>5)E.push('défilement '+y0+'→'+y1);
// toucher « Je l'ai appris » laisse la carte à sa place
const t=await p.evaluate(()=>{const bs=[...document.querySelectorAll('main article.fact button.btn.sm')];const i=bs.findIndex((x,k)=>k>0&&/Je l'ai appris/.test(x.textContent));bs[i].click();const after=[...document.querySelectorAll('main article.fact button.btn.sm')];return {i,same:after[i]===bs[i],txt:after[i].textContent}});
if(!t.same||!/Appris/.test(t.txt))E.push('appris : '+JSON.stringify(t));
// en bout de liste, les 3 appris sont derniers
await p.evaluate(()=>discover('Tout',999));await p.waitForTimeout(200);
const last=await p.evaluate(()=>[...document.querySelectorAll('main article.fact button.btn.sm')].slice(-4).map(x=>/Appris/.test(x.textContent)));if(last.filter(Boolean).length<3)E.push('appris pas à la fin '+last);
console.log('ERRORS',JSON.stringify(E));await b.close()})()
