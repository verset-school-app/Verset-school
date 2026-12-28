// Pages légales : elles suivent l'apparence choisie dans l'appli (Clair, Sombre, Nuit) même si le téléphone est
// réglé autrement, et suivent le téléphone en mode Auto ; aucune erreur
const {chromium}=require('playwright');const BASE=(process.env.VS_URL||'http://127.0.0.1:8766/index.html').replace(/index\.html$/,'');
(async()=>{const b=await chromium.launch(),E=[];const DARK='rgb(16, 17, 42)';
for(const [look,sys,want] of [['light','dark','light'],['dark','light','dark'],['night','light','dark'],['auto','dark','dark'],['auto','light','light'],[null,'dark','dark']])for(const f of ['confidentialite.html','credits.html']){
const c=await b.newContext({colorScheme:sys});const p=await c.newPage();p.on('pageerror',e=>E.push(f+' '+e.message));
await p.addInitScript(look=>{if(look)localStorage.setItem('verset-school',JSON.stringify({seen:true,look,log:[]}))},look);
await p.goto(BASE+f);await p.waitForTimeout(200);const bg=await p.evaluate(()=>getComputedStyle(document.body).backgroundColor);
if((bg===DARK)!==(want==='dark'))E.push(f+' look='+look+' téléphone='+sys+' : fond '+bg);await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
