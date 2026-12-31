// Temps de prière : à la fin du temps d'une étape, le lecteur d'écran l'annonce (zone d'état), sans lire le compte à rebours
// chaque seconde ; dernière étape : invite à finir par « Amen » ; FR/EN/ES.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:[/Passe à l'étape suivante/,/Amen/],en:[/next step/,/Amen/],es:[/siguiente/,/Amén/]};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.clock.install();await p.goto(URL);await p.clock.runFor(1500);
 for(const [k,st] of [[0,0],[1,7]]){await p.evaluate(st=>{document.querySelectorAll('.splash').forEach(x=>x.remove());prayStep(st,5)},st);await p.clock.runFor(1500);
  const before=await p.evaluate(()=>[...document.querySelectorAll('main [aria-live]')].map(x=>x.textContent).join('|'));
  if(/\d:\d\d/.test(before))E.push(L+' compte à rebours lu chaque seconde');
  await p.clock.runFor(60000);await p.waitForTimeout(100);
  const after=await p.evaluate(()=>[...document.querySelectorAll('main [aria-live]')].map(x=>x.textContent).join('|'));
  if(!W[L][k].test(after))E.push(L+' étape '+(st+1)+' : '+JSON.stringify(after.slice(0,160)))}
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
