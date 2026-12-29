// Clavier / lecteur d'écran : on avance dans plusieurs parcours (verset mystère, ordre des livres, mode écoute, notes,
// verset, mémoire…) en touchant 12 boutons de suite ; après chaque appui le focus n'est jamais perdu (sur la page), même quand
// le bouton disparaît, devient grisé ou que sa liste est remplacée ; FR/EN
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];let n=0;
const FL=['mystery()','bookOrder()','notesList()','listenHome()','verse(all()[3])','memory()','who()','session()','openJournal(home)'];
for(const L of ['fr','en'])for(const code of FL){const p=await b.newPage({viewport:{width:390,height:844}});p.on('dialog',d=>d.dismiss());p.on('pageerror',e=>E.push(L+' '+code+' '+e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],journal:[{id:'j1',t:'Sujet',d:Date.now(),n:1}]}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1000);
 await p.evaluate(c=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());window.open=()=>null;navigator.share=undefined;speechSynthesis.speak=()=>{};eval(c)},code);await p.waitForTimeout(600);
 for(let k=0;k<12;k++){let r=null;try{r=await p.evaluate(async k=>{const bs=[...document.querySelectorAll('main button, .sheet button')].filter(b=>b.offsetParent&&!b.disabled&&!/Retour|Back|Volver|Quitter|Accueil|Home|Exit/.test(b.getAttribute('aria-label')||b.textContent));if(!bs.length)return null;const bt=bs[(k*7)%bs.length];const lbl=(bt.getAttribute('aria-label')||bt.innerText).trim().slice(0,30).replace(/\n/g,' ');bt.focus();bt.click();await new Promise(x=>setTimeout(x,700));const lost=()=>{const a=document.activeElement;return a===document.body||!a||!a.isConnected};/* un écran qui arrive (résultat) : une image sans focus avant son titre, on revérifie */if(lost())await new Promise(x=>setTimeout(x,400));return {lbl,lost:lost()}},k)}catch(e){break}
  if(!r)break;n++;if(r.lost)E.push(L+' '+code+' «'+r.lbl+'» focus perdu')}
 await p.close()}
if(n<120)E.push('trop peu d\'appuis : '+n);
console.log('ERRORS',JSON.stringify(E),n);await b.close()})()
