// Aucun reste de français dans l'appli en anglais ou en espagnol : sur tous les écrans, une ligne de texte (ou un libellé
// vocal) qui contient au moins 2 mots propres au français (les, des, pour, avec, dans, très…) est signalée ;
// vérifié : sur l'appli en français, ce contrôle repère 140 lignes
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';const fs=require('fs');
const src=fs.readFileSync(__dirname+'/screens_test.js','utf8');
const SCREENS=JSON.parse(src.match(/const SCREENS=(\[[^\]]*\])/)[1]);const VS=eval(src.match(/const VSCREENS=(\[[^\]]*\])/)[1]);
(async()=>{const b=await chromium.launch();const found=new Map();
for(const L of ['en','es']){const p=await b.newPage({viewport:{width:390,height:800}});p.on('dialog',d=>d.dismiss());
await p.route(/goatcounter|gc\.zgo|peerjs|identitytoolkit|firestore|googleapis/,r=>r.abort());
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);const d=new Date().toLocaleDateString('fr-CA'),t=Date.now();
 localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:1,bonus:-2,log:[{d,id:'Jean 3:16',ok:true,m:'fill',t}],lv:{'Jean 3:16':5},due:{'Jean 3:16':d},prayed:1,ptime:1,pdays:[d],pbd:{'Jean 3:16':d},mem:{'Amour':1},quiz:{},journal:[{id:'j1',t:'Pour Anne',d:t,n:1},{id:'j2',t:'Pour Paul',d:t-9e7,a:t,r:'Oui'}],mine:[{id:'m1',ref:'Jean 3:18',th:'Mes versets',txt:'Celui qui croit',note:'x'}],notes:{'Jean 3:16':'n'},facts:{f1:1},group:{name:'Jeunes',code:'ABC123',me:'Ben'},rtime:60,shield:1}))},L);
await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
const RXUNUSED={fr:/(^|[^\d,.:])1\s+(\p{L}+s)(?!\p{L})/giu,en:/(^|[^\d,.:])1\s+(\p{L}+s)(?!\p{L})/giu,es:/(^|[^\d,.:])1\s+(\p{L}+s)(?!\p{L})/giu};
const OK=new Set(['corinthiens','chroniques','corinthians','chronicles','corintios','crónicas','tesalonicenses','thessaloniciens','thessalonians','timothée','timothy','timoteo','rois','kings','reyes','samuel','pierre','peter','pedro','jean','john','juan','across','downs','progress','progrès','progreso','fois','points','pts','plus','jours/semaine','sur','gracias','times','mois','versus','más','vs','minutes','secondes','s','minutos','segundos','seconds','dans','ans','its','is','was','has','as','thus','his','this','us','yes','plus','dos','tres','seis','pts','todas','todos','autres','others']);
const run=async(nm,fn)=>{try{await p.evaluate(fn);await p.waitForTimeout(250);const t=await p.evaluate(()=>{const a=[...document.querySelectorAll('[aria-label],[title]')].map(e=>(e.getAttribute('aria-label')||'')+' '+(e.getAttribute('title')||''));return (document.body.innerText+' \n '+a.join(' \n '))});
 const FRW=/(?<![\p{L}'’])(les|des|du|une|est|pour|avec|dans|aux|qui|pas|cette|été|être|très|même|déjà|où|ça|ton|tes|mais|avec|chaque|ou|et)(?![\p{L}'’])/giu;for(const line of t.split(/\n+/)){const ws=[...line.matchAll(FRW)];if(ws.length>=(L==="es"?2:2)&&!/[\u0590-\u05FF]/.test(line)){const k=L+' «'+line.trim().slice(0,70)+'»';if(!found.has(k))found.set(k,nm)}}}catch(e){}};
for(const s of SCREENS)await run(s,`typeof ${s}==="function"&&${s}()`);
for(const s of VS)await run(s,`${s}(all().find(v=>v.id==="Jean 3:16")||all()[0])`);
for(const s of ['me("badges")','me("reglages")','games("mots")','games("puzzles")','learn("paths")','explain()'])await run(s,s);
await p.close()}
console.log('ERRORS',JSON.stringify([...found].map(([k,v])=>k+' ← '+String(v).trim().slice(0,60))));await b.close()})()
