// « Ta croissance cette semaine » : dans chaque case, l'icône à gauche, le chiffre et son libellé alignés à droite de l'icône
// (avant : le libellé passait sous l'icône), sur téléphone et tablette, FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,w] of [['fr',360],['en',360],['es',320],['fr',820]]){const p=await b.newPage({viewport:{width:w,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[{d:new Date().toISOString().slice(0,10),id:'Jean 3:16',k:'fill'}],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());me()});await p.waitForTimeout(300);
const r=await p.evaluate(()=>[...document.querySelectorAll('main .gst')].map(g=>{const i=g.firstElementChild.getBoundingClientRect(),n=g.querySelector('b').getBoundingClientRect(),s=g.querySelector('small').getBoundingClientRect(),c=g.getBoundingClientRect();return {ir:i.right,nl:n.left,sl:s.left,nb:n.bottom,st:s.top,in:s.right<=c.right+1&&n.right<=c.right+1}}));
if(r.length!==4)E.push(L+w+' cases '+r.length);
r.forEach((x,k)=>{if(x.nl<x.ir||x.sl<x.ir||Math.abs(x.nl-x.sl)>2||x.st<x.nb-1||!x.in)E.push(L+w+' case '+k+' '+JSON.stringify(x))});
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
