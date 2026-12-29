// Espacement du texte élargi (critère WCAG 1.4.12 : interligne 1,5, lettres +0,12 em, mots +0,16 em, paragraphes +2 em),
// à 360 px, FR/EN/ES, sur tous les écrans : aucune phrase coupée (descriptions des tuiles, salutation, titres…) ;
// seuls les extraits marqués .ex (texte de verset, note, références, texte complet à un appui) et les textes pour
// lecteur d'écran (.sr-only) peuvent l'être, ainsi que la salutation (2 lignes au plus, voulu, voir hello_test) ; la page ne déborde pas en largeur
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const SC=JSON.parse(fs.readFileSync(__dirname+'/screens_test.js','utf8').match(/const SCREENS=(\[[^\]]*\])/)[1]);const b=await chromium.launch();const E=new Set();let n=0;
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:360,height:780}});p.on('pageerror',e=>E.add(L+' '+e.message));
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Benjamin',goal:3,log:[]}))},L);
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
await p.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
for(const s of SC){await p.evaluate(s=>{try{window[s]()}catch(e){}},s);await p.waitForTimeout(650);
 const r=await p.evaluate(()=>{const o=[];let k=0;if(document.documentElement.scrollWidth>innerWidth+1)o.push('page plus large que l\'écran');
  document.querySelectorAll('main *, nav *').forEach(e=>{if(!e.offsetParent||e.closest('.sr-only,.ex,.hello'))return;const t=[...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim().length>1);if(!t)return;k++;const cs=getComputedStyle(e);
   if(cs.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+2)o.push('coupé en « … » : '+e.textContent.trim().slice(0,30));
   if(/(hidden|clip)/.test(cs.overflowY+cs.overflow)&&e.scrollHeight>e.clientHeight+3)o.push('coupé : '+e.tagName+' «'+e.textContent.trim().slice(0,30)+'»')});return {o,k}});
 n+=r.k;r.o.forEach(x=>E.add(s+'/'+L+' '+x))}await p.close()}
if(n<2000)E.add('trop peu de textes : '+n);
console.log('ERRORS',JSON.stringify([...E].slice(0,20)),n);await b.close()})()
