// Fluidité : les noms des jours du graphique de la semaine (Progrès) sont prêts avant le premier appui :
// formatés une seule fois par jour, au premier moment libre après l'ouverture, et toujours justes dans les 3 langues
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,loc] of [['fr','fr-FR'],['en','en-GB'],['es','es-ES']]){const c=await b.newContext({...devices['Pixel 5']});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(6000);
 const r=await p.evaluate(()=>({n:typeof WKF==='object'?Object.keys(WKF).length:-1}));if(r.n!==7)E.push(L+' : jours non préparés après l\'ouverture ('+r.n+')');
 const t=await p.evaluate(async()=>{const t0=performance.now();me();return performance.now()-t0});
 const names=await p.evaluate(()=>[...document.querySelectorAll('.week > div')].map(d=>d.lastChild&&d.lastChild.textContent));
 const want=await p.evaluate(loc=>{const o=[];for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);o.push(x.toLocaleDateString(loc,{weekday:'short'}).replace('.',''))}return o},loc);
 if(names.length!==7)E.push(L+' : graphique de la semaine absent ('+names.length+')');
 else if(JSON.stringify([...names].sort())!==JSON.stringify([...want].sort()))E.push(L+' : noms des jours faux '+names.join(',')+' / '+want.join(','));
 if(errs.length)E.push(L+' erreurs '+errs.slice(0,2).join(' | '));
 await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
