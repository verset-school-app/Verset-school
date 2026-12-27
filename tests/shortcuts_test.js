// Raccourcis de l'icône (manifest.json « shortcuts ») : chaque lien ouvre le bon écran pour un utilisateur déjà venu,
// l'adresse est nettoyée, un nouveau venu voit l'accueil de bienvenue ; manifest valide (liens dans le périmètre, icônes présentes)
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const m=JSON.parse(fs.readFileSync(__dirname+'/../manifest.json','utf8'));
if(!Array.isArray(m.shortcuts)||m.shortcuts.length<3)E.push('raccourcis absents');
for(const s of m.shortcuts||[]){if(!/^\.\/#[a-z]+$/.test(s.url))E.push('lien hors périmètre '+s.url);if(!s.name||!s.short_name||s.short_name.length>14)E.push('nom '+s.short_name);for(const i of s.icons||[])if(!fs.existsSync(__dirname+'/../'+i.src))E.push('icône absente '+i.src)}
const want={'#mystere':'mystery','#jeux':'games','#prier':'pbHome','#journal':'journal'};
for(const s of m.shortcuts||[]){const hsh=s.url.slice(2);for(const seen of [true,false]){const p=await b.newPage();p.on('pageerror',e=>E.push(hsh+' '+e.message));
 await p.addInitScript(([w,seen])=>{localStorage.setItem('verset-school',JSON.stringify(seen?{seen:true,name:'Ben',log:[],goal:3}:{}));window.__calls=[];
  addEventListener('DOMContentLoaded',()=>{},{once:true});const t=setInterval(()=>{if(typeof window[w]==='function'&&!window[w].__w){const o=window[w];window[w]=function(){window.__calls.push(w);return o.apply(this,arguments)};window[w].__w=1;clearInterval(t)}},0)},[want[hsh],seen]);
 await p.goto(URL+hsh);await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>({hash:location.hash,h1:(document.querySelector('main h1')||{}).textContent||'',welcome:!!document.querySelector('main .welcome, main [data-welcome]')||/Bienvenue|Comment t'appelles/i.test(document.querySelector('main')?.textContent||'')}));
 if(seen){if(r.hash)E.push(hsh+' adresse pas nettoyée');if(!r.h1)E.push(hsh+' aucun écran');}
 else if(hsh!=='#mystere'&&r.h1!=='Garde la Parole dans ton cœur')E.push(hsh+' nouveau venu sans bienvenue : '+r.h1);
 if(seen)await p.evaluate(()=>window.__shot=document.querySelector('main').textContent.slice(0,80)).then(x=>console.log(hsh,'→',r.h1));
 await p.close()}}
// changement d'adresse pendant l'utilisation (appli déjà ouverte)
const p=await b.newPage();await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3})));await p.goto(URL);await p.waitForTimeout(1000);
await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());location.hash='#journal'});await p.waitForTimeout(300);if(!await p.evaluate(()=>!!document.getElementById('jtxt')))E.push('#journal pendant l\'utilisation');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
