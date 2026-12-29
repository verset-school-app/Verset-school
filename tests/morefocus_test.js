// « Afficher plus » (liste des versets, Découvrir, journal de prière) : après un appui au clavier, le focus va sur le
// premier élément ajouté (pas en haut de page), qui est visible à l'écran ; FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const MORE=/^(Afficher plus|Show more|Mostrar más) \(/;
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);const j=[];for(let i=0;i<60;i++)j.push({id:'j'+i,t:'Sujet '+i,d:Date.UTC(2026,5,1)+i*864e5,n:1,...(i%3?{}:{a:Date.UTC(2026,9,1)+i*36e5,r:'R'})});
 localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],journal:j}))},L);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
for(const [nm,open,sel,want,which] of [['learn',()=>learn(),'main .stack .item',20,0],['discover',()=>discover(),'main article.fact',11,0],['journal-o',()=>openJournal(home),'main .jcard:not(.ans)',15,0],['journal-a',()=>openJournal(home),'main .jcard.ans',10,1]]){
 await p.evaluate(open);await p.waitForTimeout(700);
 const bt=p.locator('main button',{hasText:MORE}).nth(which);if(!await bt.count()){E.push(L+' '+nm+' pas de bouton');continue}
 await bt.focus();await p.keyboard.press('Enter');await p.waitForTimeout(500);
 const r=await p.evaluate(sel=>{const a=document.activeElement,all=[...document.querySelectorAll(sel)];const r=a.getBoundingClientRect();return {i:all.indexOf(a),n:all.length,tag:a.tagName,vis:r.bottom>0&&r.top<innerHeight}},sel);
 if(r.i!==want)E.push(L+' '+nm+' focus sur '+r.tag+' index '+r.i+' (attendu '+want+', '+r.n+' éléments)');else if(!r.vis)E.push(L+' '+nm+' élément focalisé hors écran')}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
