// Focus clavier visible partout : sur chaque écran (clair et nuit), en avançant avec Tab, chaque élément focalisé a une
// marque nette (contour ou halo) qui n'est coupée par aucun bord (bandes de filtres qui défilent comprises), et un filtre
// à moitié caché glisse entièrement en vue ; FR, 390 px
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const SC=JSON.parse(fs.readFileSync(__dirname+'/screens_test.js','utf8').match(/const SCREENS=(\[[^\]]*\])/)[1]);const b=await chromium.launch();const E=new Set();let n=0;
for(const look of ['light','night']){const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>E.add(look+' '+e.message));
await p.addInitScript(lk=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],look:{mode:lk}}))},look);
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1000);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
for(const s of SC){await p.evaluate(s=>{try{window[s]()}catch(e){}},s);await p.waitForTimeout(350);await p.evaluate(()=>{document.activeElement&&document.activeElement.blur();window.scrollTo(0,0)});
 for(let k=0;k<25;k++){await p.keyboard.press('Tab');await p.waitForTimeout(30);const r=await p.evaluate(()=>{const a=document.activeElement;if(!a||a===document.body||!document.querySelector('main').contains(a))return null;const cs=getComputedStyle(a);const ring=(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>=2)||(cs.boxShadow&&cs.boxShadow!=='none')||a.matches('input,textarea,select');const r=a.getBoundingClientRect();let clip=null;
  for(let e=a.parentElement;e&&e!==document.body;e=e.parentElement){const s=getComputedStyle(e);if(/(hidden|auto|scroll|clip)/.test(s.overflow+s.overflowX+s.overflowY)){const q=e.getBoundingClientRect();if(r.left-4<q.left||r.right+4>q.right||r.top-4<q.top||r.bottom+4>q.bottom){clip=(e.className||e.tagName)+'';break}}}
  return {id:(a.tagName+' '+(a.getAttribute('aria-label')||a.textContent||'').trim().slice(0,24)).replace(/\s+/g,' '),ring,clip}});if(!r)continue;n++;
  if(!r.ring)E.add(s+'/'+look+' sans marque : '+r.id);if(r.clip)E.add(s+'/'+look+' marque coupée par .'+r.clip+' : '+r.id)}}
await p.close()}
if(n<200)E.add('trop peu d\'éléments : '+n);
console.log('ERRORS',JSON.stringify([...E].slice(0,15)),n);await b.close()})()
