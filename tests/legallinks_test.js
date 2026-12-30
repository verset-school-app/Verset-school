// Pages légales : chaque lien interne et le retour à l'appli gardent la langue affichée (aussi après le choix de langue sur la page),
// et le retour à l'appli s'ouvre dans cette langue même quand le navigateur bloque l'enregistrement
const {chromium}=require('playwright');const BASE=(process.env.VS_URL||'http://127.0.0.1:8766/index.html').replace(/index\.html$/,'');
(async()=>{const b=await chromium.launch(),E=[];
for(const pg of ['confidentialite','conditions','mentions','credits']){const p=await b.newPage();await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(BASE+pg+'.html?lang=fr');await p.waitForTimeout(300);
 for(const L of ['en','es','fr']){await p.click('.langs button[value='+L+']');
  const bad=await p.evaluate(L=>[...document.querySelectorAll('section[lang='+L+'] a')].map(a=>a.getAttribute('href')).filter(h=>!/^mailto:|^https?:/.test(h)&&!new RegExp('[?&]lang='+L+'$').test(h)),L);
  if(bad.length)E.push(pg+' '+L+' : liens sans la langue '+JSON.stringify([...new Set(bad)].slice(0,3)))}
 await p.close()}
{const c=await b.newContext();await c.addInitScript(()=>{const d=()=>{throw new DOMException('denied','SecurityError')};Object.defineProperty(window,'localStorage',{get:d,configurable:true})});
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
 await p.goto(BASE+'credits.html?lang=es');await p.waitForTimeout(300);await Promise.all([p.waitForNavigation(),p.click('section[lang=es] p a >> nth=0')]);await p.waitForTimeout(1800);
 const r=await p.evaluate(()=>typeof LANG!=='undefined'?LANG:'?');if(r!=='es')E.push('retour à l\'appli sans stockage : langue '+r);if(errs.length)E.push('erreurs : '+errs.slice(0,2).join(' | '));await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
