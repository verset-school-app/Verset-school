// Points : un double appui très rapide (ou un appui répété) ne donne les points qu'une fois :
// « J'ai lu ce chapitre · +10 », « J'ai compris · +5 », « J'ai prié avec » (+2, un seul jour de prière compté),
// « Je le proclame » (on peut proclamer à volonté, le point ne compte qu'une fois par verset et par jour)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1100);
await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());speechSynthesis.speak=()=>{}});
const tap=async(open,re,n,want,name)=>{const r=await p.evaluate(async([open,re,n])=>{eval(open);await new Promise(x=>setTimeout(x,300));const R=new RegExp(re);const bt=[...document.querySelectorAll('main button')].find(x=>R.test(x.textContent));if(!bt)return null;const b0=S.bonus||0;for(let i=0;i<n;i++){bt.click();await new Promise(x=>setTimeout(x,40))}return (S.bonus||0)-b0},[open,re,n]);
 if(r===null)E.push(name+' : bouton introuvable');else if(r!==want)E.push(name+' : '+r+' points au lieu de '+want)};
await tap('chapter(0)',"J'ai lu ce chapitre",2,10,'chapitre');
await tap('pbRule()',"J'ai compris",2,5,'règle');
await tap('pbTheme(0)',"J'ai prié avec",2,2,'prié avec');
await tap('declarations()','Je le proclame',3,1,'proclamer');
await p.waitForTimeout(1200);
// le lendemain, la même déclaration rapporte de nouveau son point
const nxt=await p.evaluate(async()=>{S.declp={d:'2000-01-01',r:(S.declp&&S.declp.r)||[]};declarations();await new Promise(x=>setTimeout(x,300));const bt=[...document.querySelectorAll('main button')].find(x=>/Je le proclame/.test(x.textContent));const b0=S.bonus;bt.click();return S.bonus-b0});
if(nxt!==1)E.push('proclamer un autre jour : '+nxt+' point(s) au lieu de 1');
// sauvegarde abîmée
const p2=await b.newPage();p2.on('pageerror',e=>E.push('abîmé '+e.message));await p2.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],declp:'x'})));await p2.goto(URL);await p2.waitForTimeout(1100);
const ok=await p2.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());declarations();const bt=[...document.querySelectorAll('main button')].find(x=>/Je le proclame/.test(x.textContent));const b0=S.bonus||0;bt.click();return (S.bonus||0)-b0});if(ok!==1)E.push('sauvegarde abîmée : '+ok);
console.log('ERRORS',JSON.stringify(E));await b.close()})()
