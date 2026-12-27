// Clavier ouvert (écran bas) : quand on écrit dans le journal de prière ou un autre champ, la barre du bas
// se retire pour ne pas cacher le champ, puis revient quand on quitte le champ ; sur grand écran elle reste
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,h] of [['fr',330],['en',330],['es',330],['fr',800]]){const p=await b.newPage({viewport:{width:360,height:h}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());openJournal(home)});await p.waitForTimeout(300);
const ta=p.locator('main textarea').first();await ta.click();await p.waitForTimeout(150);
const r=await p.evaluate(()=>{const n=document.querySelector('nav#nav'),t=document.querySelector('main textarea');const nv=n.offsetParent!==null||getComputedStyle(n).display!=='none';const nr=n.getBoundingClientRect(),tr=t.getBoundingClientRect();return {nv,hidden:nv&&tr.bottom>nr.top+1&&nr.height>0}});
if(h<500&&r.nv)E.push(L+' barre encore visible en écrivant');if(h>=500&&!r.nv)E.push(L+' barre cachée sur grand écran');if(r.hidden)E.push(L+' champ caché par la barre');
await ta.fill('Pour ma famille');await p.evaluate(()=>document.activeElement.blur());await p.waitForTimeout(200);
if(await p.evaluate(()=>getComputedStyle(document.querySelector('nav#nav')).display==='none'))E.push(L+h+' barre pas revenue');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
