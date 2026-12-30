// Longue série protégée par des boucliers : 400 jours dont 1 jour sur 5 sauvé par un bouclier (80 jours) ;
// quand un nouveau bouclier sert, la série continue (avant : seuls les 60 derniers jours protégés étaient gardés, la flamme retombait)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{const now=Date.now(),D=n=>new Date(now-n*864e5).toLocaleDateString('fr-CA');const log=[],used=[];
 // aujourd'hui rien ; hier oublié (le bouclier va servir) ; de -2 à -401 : pratique, sauf un jour sur 5 protégé
 for(let i=2;i<=401;i++){if(i%5===0)used.push(D(i));else log.push({d:D(i),id:'Jean 3:16',ok:true,m:'x',t:now-i*864e5})}
 log.reverse();localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log,shield:{n:1,used:used.sort(),ed:''},first:D(401)}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(2000);
const r=await p.evaluate(()=>{if(S.shield.n)shieldCheck();return {streak:streak(),n:S.shield.n,used:S.shield.used.length}});
if(r.n!==0)E.push('le bouclier n\'a pas servi');if(r.streak!==401)E.push('série '+r.streak+' au lieu de 401');if(r.used!==81)E.push('jours protégés gardés : '+r.used);
if(errs.length)E.push('erreurs : '+errs.slice(0,2).join(' | '));console.log('ERRORS',JSON.stringify(E),JSON.stringify(r));await b.close()})()
