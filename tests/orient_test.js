// Appli installée : l'orientation n'est pas bloquée en portrait (tablettes, clavier, paysage) ; le manifeste reste valide
// (nom, icônes 192/512 et masquable, raccourcis vers des écrans qui existent) ; en paysage, aucun écran principal ne déborde.
const fs=require('fs');const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const E=[];const m=JSON.parse(fs.readFileSync(__dirname+'/../manifest.json','utf8'));
if(m.orientation&&/portrait|landscape/.test(m.orientation))E.push('orientation bloquée : '+m.orientation);
if(!m.name||!m.short_name)E.push('nom manquant');for(const s of ['192x192','512x512'])if(!m.icons.some(i=>i.sizes===s))E.push('icône '+s+' manquante');
if(!m.icons.some(i=>/maskable/.test(i.purpose||'')))E.push('icône masquable manquante');
for(const i of m.icons)if(!fs.existsSync(__dirname+'/../'+i.src))E.push('fichier absent '+i.src);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:844,height:390}});p.on('pageerror',e=>E.push('erreur : '+e.message));
await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
for(const sc of m.shortcuts||[]){await p.goto(URL.replace(/index\.html$/,'')+sc.url.replace('./','index.html'));await p.waitForTimeout(900);
 const t=await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());const h=document.querySelector('main h1');return h?h.textContent.trim():''});
 const w=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 if(!t||/^Bonjour|Verset du jour$/.test(t)&&sc.url!=='./')E.push('raccourci '+sc.url+' : écran « '+t+' »');if(w>1)E.push('raccourci '+sc.url+' déborde en paysage de '+w+' px')}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
