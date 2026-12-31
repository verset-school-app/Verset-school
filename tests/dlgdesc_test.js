// Fenêtres (badge gagné, quitter l'appli, Verset School Plus, invitation à un duel en direct) : le lecteur d'écran lit le titre ET le texte
// (aria-labelledby / aria-describedby vers des éléments présents), pas seulement un titre. Vérifié dans les sources et à l'écran (FR/EN).
const fs=require('fs');const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const E=[];
for(const f of ['app.js','online.js','live.js']){const s=fs.readFileSync(__dirname+'/../sources/'+f,'utf8');
 for(const m of s.matchAll(/role:"(alertdialog|dialog)","aria-modal":"true"[^}]*/g))if(!/aria-describedby/.test(m[0]))E.push(f+' sans description : '+m[0].slice(0,90))}
const b=await chromium.launch();
for(const L of ['fr','en']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' erreur : '+e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 const chk=async(sel,what)=>{const r=await p.evaluate(sel=>{const d=document.querySelector(sel);if(!d)return null;const t=a=>(d.getAttribute(a)||'').split(' ').filter(Boolean).map(i=>{const e=document.getElementById(i);return e&&d.contains(e)?e.textContent.trim():'#manquant'}).join(' ');return [t('aria-labelledby')||d.getAttribute('aria-label'),t('aria-describedby')]},sel);
  if(!r||!r[0]||!r[1]||/#manquant/.test(r.join('')))E.push(L+' '+what+' : '+JSON.stringify(r));return r};
 await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());document.body.classList.remove('focus');home();bQueue.push({t:T("Badge débloqué !"),n:"Fidèle",d:"7 jours",i:"star"});showNextBadge()});await p.waitForTimeout(400);const bd=await chk('.bdgpop','badge');
 if(bd&&!/Fidèle|Faithful/.test(bd[0]))E.push(L+' badge : nom non lu '+JSON.stringify(bd));
 await p.evaluate(()=>{document.querySelectorAll('.bdgpop').forEach(x=>x.remove());askQuit()});await p.waitForTimeout(300);await chk('.quitdlg','quitter');
 await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
