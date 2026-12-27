// La barre du bas est annoncée dans la langue choisie par les lecteurs d'écran, et la page a une description
// (aperçu des liens partagés) ; FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const W={fr:'Navigation principale',en:'Main navigation',es:'Navegación principal'};
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);
const r=await p.evaluate(()=>[document.getElementById('nav').getAttribute('aria-label'),document.querySelector('meta[name=description]')?.content||'',document.querySelector('meta[property="og:title"]')?.content||'']);
if(r[0]!==W[L])E.push(L+' barre : '+r[0]);if(r[1].length<40)E.push(L+' description absente');if(!r[2])E.push(L+' og:title absent');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
