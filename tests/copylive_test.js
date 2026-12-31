// Copier (lien d'invitation, résultat du groupe, code…) : « Copié ! » est annoncé au lecteur d'écran même si la zone n'était pas une
// zone d'état ; si la copie échoue, la zone de secours a un nom juste : « Texte à copier », et « Mon code de sauvegarde » pour le code.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const G={fr:'Texte à copier',en:'Text to copy',es:'Texto para copiar'},K={fr:'Mon code de sauvegarde',en:'My backup code',es:'Mi código de copia de seguridad'};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const c=await b.newContext({permissions:['clipboard-read','clipboard-write']});const p=await c.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1300);
 const r=await p.evaluate(async()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());home();const o=document.createElement('div');document.querySelector('main').append(o);
  copy('LIEN',o);await new Promise(r=>setTimeout(r,300));const ok=[o.getAttribute('aria-live'),o.textContent];
  Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('non'))},configurable:true});
  const o2=document.createElement('div');document.querySelector('main').append(o2);copy('LIEN',o2);await new Promise(r=>setTimeout(r,300));const g=document.getElementById('copybox')?.getAttribute('aria-label');o2.remove();
  me('reglages');await new Promise(r=>setTimeout(r,400));const bt=[...document.querySelectorAll('main button')].find(x=>/Copier mon code|Copy my code|Copiar mi código/.test(x.textContent));if(bt)bt.click();await new Promise(r=>setTimeout(r,300));
  return {ok,g,k:document.getElementById('copybox')?.getAttribute('aria-label'),bt:!!bt}});
 if(r.ok[0]!=='polite'||!r.ok[1])E.push(L+' copié non annoncé : '+JSON.stringify(r.ok));if(r.g!==G[L])E.push(L+' zone de secours : '+r.g);if(!r.bt||r.k!==K[L])E.push(L+' code de sauvegarde : '+r.k);
 await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
