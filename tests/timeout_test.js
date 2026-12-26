// Réseau bloqué (Firebase ne répond jamais) : l'activation des amis s'arrête avec un message au lieu de tourner sans fin
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),p=await b.newPage(),E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3})));
await p.route(/googleapis\.com/,()=>{});// jamais de réponse
await p.goto(URL);await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{const t0=Date.now();try{await tfetch("https://identitytoolkit.googleapis.com/x",{method:"POST"},1500);return 'pas d\'erreur'}catch(e){return e.message+' '+(Date.now()-t0)}});
if(!/^timeout \d+$/.test(r)||+r.split(' ')[1]>4000)E.push('tfetch : '+r);
console.log('ERRORS',JSON.stringify(E));await b.close()})()
