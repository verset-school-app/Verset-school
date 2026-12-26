// Journal de prière à 360 px (FR/EN/ES) : « J'ai prié » et « Dieu a répondu » côte à côte, Modifier / Effacer en dessous ;
// les actions marchent (prié +1, modifier, effacer en deux touches)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:360,height:780}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,journal:[{id:'a',t:'Sujet A',d:Date.now()-864e5*3,n:2},{id:'b',t:'Sujet B',d:Date.now()-864e5,n:0}]}))}},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());openJournal(()=>me())});await p.waitForTimeout(300);
const lay=await p.evaluate(()=>[...document.querySelectorAll('.jcard')].map(c=>{const bs=[...c.querySelectorAll('.jbtn>*')].map(x=>x.getBoundingClientRect());const ls=c.querySelector('.jlinks')?.getBoundingClientRect();return {n:bs.length,same:bs.length===2&&Math.abs(bs[0].top-bs[1].top)<2,below:ls&&bs[0]&&ls.top>=bs[0].bottom-1,ovf:c.scrollWidth>c.clientWidth+1}}));
lay.forEach((x,i)=>{if(x.n!==2||!x.same)E.push(L+' carte '+i+' : boutons pas côte à côte');if(!x.below)E.push(L+' carte '+i+' : liens mal placés');if(x.ovf)E.push(L+' carte '+i+' déborde')});
// J'ai prié
await p.locator('.jcard').first().locator('.jbtn button').first().click();await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelectorAll('.bdgpop').forEach(e=>e.remove()));
if(await p.evaluate(()=>S.journal.find(x=>x.id==='a').n)!==3)E.push(L+' « J\'ai prié » sans effet');
// Effacer (deux touches) sur le sujet B
const del=()=>p.locator('.jcard',{hasText:'Sujet B'}).locator('.jlinks button').nth(1);
await del().dispatchEvent('click');await p.waitForTimeout(100);if(await p.evaluate(()=>S.journal.length)!==2)E.push(L+' effacé dès la 1re touche');
await del().dispatchEvent('click');await p.waitForTimeout(300);if(await p.evaluate(()=>S.journal.length)!==1)E.push(L+' pas effacé');
// Modifier ouvre une zone de texte
await p.locator('.jcard').first().locator('.jlinks button').first().dispatchEvent('click');await p.waitForTimeout(200);if(!await p.evaluate(()=>!!document.querySelector('.jcard textarea')))E.push(L+' « Modifier » sans effet');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
