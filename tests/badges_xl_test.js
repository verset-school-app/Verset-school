// Badges : avec le texte « Très grande » ou « Grande », aucun nom de badge ne dépasse de sa case (320 à 768 px,
// FR/EN/ES) ; en taille normale sur téléphone il reste 3 badges par ligne
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,w,f] of [['fr',320,'xl'],['fr',320,'big'],['en',320,'xl'],['es',360,'xl'],['fr',768,'xl'],['fr',360,'']]){const p=await b.newPage({viewport:{width:w,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(([L,f])=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,fsz:f}))},[L,f]);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());me('badges')});await p.waitForTimeout(200);
const r=await p.evaluate(()=>{const bs=[...document.querySelectorAll('.bdg')];const out=bs.filter(x=>[...x.children].some(c=>{const r=c.getBoundingClientRect(),o=x.getBoundingClientRect();return r.left<o.left-1||r.right>o.right+1||c.scrollWidth>c.clientWidth+1})).map(x=>x.querySelector('b').textContent);const top=bs[0].getBoundingClientRect().top;return {out,cols:bs.filter(x=>Math.abs(x.getBoundingClientRect().top-top)<2).length,n:bs.length}});
if(!r.n)E.push(L+w+' aucun badge');if(r.out.length)E.push(L+w+f+' dépasse : '+r.out.join(', '));if(!f&&w<=360&&r.cols!==3)E.push(L+w+' colonnes '+r.cols);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
