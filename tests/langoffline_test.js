// Langue hors connexion : si lang/xx.js ne peut pas être téléchargé, choisir la langue n'abîme rien (message, on reste en français,
// choix non enregistré) ; et une appli enregistrée en espagnol dont le fichier manque s'ouvre en français complet (pas à moitié)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
{const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let nav=0;p.on('framenavigated',f=>{if(f===p.mainFrame())nav++});
 await p.addInitScript(()=>{if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))});
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis|lang\/(en|es)\.js/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);const n0=nav;
 await p.evaluate(()=>setLang('es'));await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>({lang:LANG,st:localStorage.getItem('vs-lang'),t:document.body.innerText}));
 if(nav!==n0)E.push('rechargement alors que la langue manque');if(r.st==='es')E.push('choix « es » enregistré sans fichier');if(!/Pas de connexion/.test(r.t))E.push('pas de message hors connexion');
 if(errs.length)E.push('erreurs 1 : '+errs.slice(0,2).join(' | '));await p.close()}
{const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{localStorage.setItem('vs-lang','es');localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))});
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis|lang\/(en|es)\.js/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1800);
 const r=await p.evaluate(()=>({lang:LANG,v:VNAME,loc:LOCALE}));if(r.lang!=='fr'||r.v!=='Louis Segond 1910'||r.loc!=='fr-FR')E.push('fichier absent : appli à moitié en espagnol '+JSON.stringify(r));
 if(errs.length)E.push('erreurs 2 : '+errs.slice(0,2).join(' | '));await p.close()}
{const p=await b.newPage();await p.addInitScript(()=>localStorage.setItem('vs-lang','es'));await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1800);
 const r=await p.evaluate(()=>({lang:LANG,v:VNAME}));if(r.lang!=='es'||r.v!=='Reina-Valera 1909')E.push('en ligne : espagnol perdu '+JSON.stringify(r));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
