// Aucun titre écrasé (lignes de liste, tuiles et onglets) : sur tous les écrans, en FR/EN/ES, texte normal et très grand, écran de 320 px, la zone de texte
// d'une ligne de liste (.item .grow) ou d'une tuile garde au moins 40 px de large et aucun mot court (2 à 12 lettres) ne s'y coupe au milieu (bug trouvé : « Mode écoute » en espagnol, l'étiquette « Plus · gratis por ahora » écrasait le titre,
// affiché une lettre par ligne)
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const SCREENS=JSON.parse(fs.readFileSync(__dirname+'/screens_test.js','utf8').match(/const SCREENS=(\[[^\]]*\])/)[1]);
(async()=>{const b=await chromium.launch();const found=new Map();let seen=0;
for(const L of ['fr','en','es'])for(const f of ['m','xl']){const p=await b.newPage({viewport:{width:320,height:640}});p.on('dialog',d=>d.dismiss());
await p.route(/goatcounter|gc\.zgo|peerjs|identitytoolkit|firestore|googleapis/,r=>r.abort());
await p.addInitScript(([L,f])=>{localStorage.setItem('vs-lang',L);const d=new Date().toLocaleDateString('fr-CA');localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',fsz:f,goal:3,log:[{d,id:'Jean 3:16',ok:true,m:'fill',t:Date.now()}],lv:{'Jean 3:16':2},group:{name:'Jeunes',code:'ABC123',me:'Ben'}}))},[L,f]);
await p.goto(URL);await p.waitForTimeout(1100);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
for(const s of [...SCREENS,'listenHome']){try{await p.evaluate(s=>{typeof window[s]==='function'&&window[s]()},s)}catch(e){}await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{const out=[];let n=0;for(const g of document.querySelectorAll('main .item .grow, main .tile > span:not(.badge), main .seg button')){if(!g.offsetParent)continue;n++;const w=g.getBoundingClientRect().width;
  const t=g;let broke=false;const rg=document.createRange();
  for(const node of [...g.querySelectorAll('*')].concat([g]).flatMap(e=>[...e.childNodes]).filter(x=>x.nodeType===3&&x.textContent.trim())){const tx=node.textContent;
   for(const m of tx.matchAll(/[\p{L}\d,€]{2,12}/gu)){if(tx[m.index-1]==='\u00ad'||tx[m.index+m[0].length]==='\u00ad')continue;rg.setStart(node,m.index);rg.setEnd(node,m.index+m[0].length);const tops=new Set([...rg.getClientRects()].filter(r=>r.width>0).map(r=>Math.round(r.top/4)));if(tops.size>1){broke=m[0];break}}if(broke)break}
  if(((g.innerText||'').trim()&&w<40)||broke)out.push(Math.round(w)+'px'+(broke?' coupe «'+broke+'»':'')+' «'+(g.innerText||'').replace(/\s+/g,' ').slice(0,40)+'»')}return {out,n}});
 seen+=r.n;for(const x of r.out){const k=L+'/'+f+' '+x;if(!found.has(k))found.set(k,s)}}
await p.close()}
const E=[...found].map(([k,v])=>k+' ← '+v);if(seen<500)E.push('trop peu de lignes vues : '+seen);console.log('lignes',seen);console.log('ERRORS',JSON.stringify(E));await b.close()})()
