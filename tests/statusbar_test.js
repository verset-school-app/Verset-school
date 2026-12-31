// Barre d'état du téléphone (meta theme-color) : elle prend la couleur du fond de la page dans chaque mode (Auto clair, Auto sombre,
// Clair, Sombre, Nuit) et, en mode Auto, suit le téléphone quand il passe de clair à sombre (et inversement) appli ouverte.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const hex=c=>{const m=c.match(/\d+/g);return m?'#'+m.slice(0,3).map(x=>(+x).toString(16).padStart(2,'0')).join('').toUpperCase():c};
(async()=>{const b=await chromium.launch(),E=[];
for(const [cs,look] of [['light',''],['dark',''],['light','dark'],['dark','light'],['light','night']]){const p=await b.newPage({viewport:{width:390,height:800},colorScheme:cs});p.on('pageerror',e=>E.push('erreur : '+e.message));
 await p.addInitScript(l=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false,look:l||undefined}))},look);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);
 const chk=async lbl=>{const r=await p.evaluate(()=>[document.querySelector('meta[name=theme-color]').content,getComputedStyle(document.body).backgroundColor]);if(r[0].toUpperCase()!==hex(r[1]))E.push(lbl+' : barre '+r[0]+' / fond '+hex(r[1]))};
 await chk(cs+' '+(look||'auto'));
 if(!look){const o=cs==='light'?'dark':'light';await p.emulateMedia({colorScheme:o});await p.waitForTimeout(400);await chk('auto '+cs+' → '+o)}
 await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
