// Clavier / lecteur d'écran : un bouton qui redessine le même écran (onglets Versets/Plans, Jeux, Progrès, filtres de
// Découvrir, thèmes d'Écouter, choix des offres) garde le focus sur le même bouton, au lieu de le perdre (page) ;
// Mots brouillés : « Commencer » met le focus dans le champ ; un vrai changement d'écran met toujours le focus sur son titre ;
// FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];let n=0;
const CASES=[['learn',1],['games',1],['games',2],['discover',3],['discover',6],['me',1],['me',2],['prayerGuide',0],['listenHome',0],['plusScreen',1]];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
for(const [s,i] of CASES){const r=await p.evaluate(async([s,i])=>{window[s]();await new Promise(x=>setTimeout(x,600));const bs=[...document.querySelectorAll('main .seg button,main .chips button,main button.item,main .plan button,main button')].filter(b=>b.offsetParent);const bt=[...new Set(bs)][i];if(!bt)return {miss:1};
 const lbl=(bt.getAttribute('aria-label')||bt.textContent).trim().replace(/\s+/g,' ');const h1=document.querySelector('main h1').textContent;bt.focus();bt.click();await new Promise(x=>setTimeout(x,600));
 const a=document.activeElement,h2=document.querySelector('main h1')?.textContent,sheet=!!document.querySelector('.sheet,dialog[open]');return {lbl,same:h1===h2,body:a===document.body,a:(a.getAttribute&&a.getAttribute('aria-label')||a.textContent||'').trim().replace(/\s+/g,' ').slice(0,60),tag:a.tagName,sheet}},[s,i]);
 if(r.miss){E.push(L+' '+s+'#'+i+' bouton absent');continue}if(r.sheet)continue;n++;
 if(r.body)E.push(L+' '+s+' «'+r.lbl.slice(0,30)+'» focus perdu');else if(r.same&&r.tag!=='H1'&&r.a!==r.lbl.slice(0,60)&&!r.lbl.startsWith(r.a))E.push(L+' '+s+' «'+r.lbl.slice(0,30)+'» focus sur «'+r.a+'»')}
const g=await p.evaluate(async()=>{anagramGame();await new Promise(x=>setTimeout(x,500));const bt=[...document.querySelectorAll('main button.block')].pop();bt.focus();bt.click();await new Promise(x=>setTimeout(x,500));return document.activeElement.tagName});if(g!=='INPUT')E.push(L+' anagramme : focus '+g);
const t=await p.evaluate(async()=>{home();await new Promise(x=>setTimeout(x,500));const bt=document.querySelector('nav button:nth-child(3)');bt.focus();bt.click();await new Promise(x=>setTimeout(x,700));return document.activeElement.tagName});if(t!=='H1'&&t!=='BUTTON')E.push(L+' changement d\'écran : focus '+t);
await p.close()}
if(n<20)E.push('trop peu de cas : '+n);
console.log('ERRORS',JSON.stringify(E),n);await b.close()})()
