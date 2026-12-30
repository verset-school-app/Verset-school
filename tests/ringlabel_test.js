// Anneau de l'accueil : annoncé « Objectif du jour : 1 sur 3 » (et non « 1 sur 3 » seul), ponctuation de chaque langue ;
// indice du rébus : groupe nommé « Indice en images » dont les emojis restent lisibles (pas un role=img qui les cacherait)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:'Objectif du jour : 1 sur 3',en:'Daily goal: 1 of 3',es:'Objetivo del día: 1 de 3'};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);const d=new Date().toLocaleDateString('fr-CA');if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[{d,id:'Jean 3:16',ok:true,m:'fill',t:Date.now()}]}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{home();const x=document.querySelector('main svg.ring');return x&&x.getAttribute('aria-label')});if(r!==W[L])E.push(L+' anneau : '+r);
 const g=await p.evaluate(()=>{rebusGame();const x=document.querySelector('main .rb-em');return x&&[x.getAttribute('role'),x.getAttribute('aria-label'),x.textContent.length>0]});
 if(!g||g[0]!=='group'||!g[1]||!g[2])E.push(L+' rébus : '+JSON.stringify(g));
 if(errs.length)E.push(L+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
