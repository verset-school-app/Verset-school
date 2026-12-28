// Touchers au hasard (graine fixe, donc reproductible) : sur chacun des écrans de l'appli, 10 touchers sur les boutons visibles
// (sauf partager et effacer), en FR/EN/ES : aucune erreur JavaScript ; le test vérifie aussi qu'il a bien touché des boutons
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';const fs=require('fs');
const src=fs.readFileSync(__dirname+'/screens_test.js','utf8');
const SCREENS=JSON.parse(src.match(/const SCREENS=(\[[^\]]*\])/)[1]);
(async()=>{const b=await chromium.launch();const errs=new Map();let taps=0;
for(const [L,seed] of [['fr',1],['en',2],['es',3]]){const c=await b.newContext({...devices['Pixel 5']});const p=await c.newPage();let cur='';
p.on('pageerror',e=>{const k=e.message.slice(0,120);if(!errs.has(k))errs.set(k,L+' '+cur)});p.on('dialog',d=>d.dismiss());
await p.route(/goatcounter|gc\.zgo|peerjs|identitytoolkit|firestore|googleapis|firebase/,r=>r.abort());
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);const d=new Date().toLocaleDateString('fr-CA');localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[{d,id:'Jean 3:16',ok:true,m:'fill',t:Date.now()}],lv:{'Jean 3:16':2},mine:[{id:'m1',ref:'Jean 3:18',th:'Mes versets',txt:'Celui qui croit',note:''}],journal:[{id:'j1',t:'x',d:Date.now(),n:1}],group:{name:'G',code:'ABC123',me:'Ben'}}));
 window.open=()=>null;navigator.share=undefined;Math.random=(()=>{let s=1;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}})()},L);
await p.goto(URL);await p.waitForTimeout(1300);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
let r=seed;const rnd=n=>{r=(r*48271)%2147483647;return r%n};
for(const s of SCREENS){cur=s;try{await p.evaluate(s=>{typeof window[s]==='function'&&window[s]()},s)}catch(e){}
 for(let k=0;k<10;k++){const n=await p.evaluate(()=>[...document.querySelectorAll('main button:not([disabled]), .sheet button, main [role=button], main .cell, main input[type=checkbox]')].filter(e=>e.offsetParent&&!/Partager|Share|Compartir|Supprimer|Effacer|Delete|Borrar|Réinitialiser|Reset/i.test(e.textContent)).length);if(!n)break;const i=rnd(n);
  try{await p.evaluate(i=>{const l=[...document.querySelectorAll('main button:not([disabled]), .sheet button, main [role=button], main .cell, main input[type=checkbox]')].filter(e=>e.offsetParent&&!/Partager|Share|Compartir|Supprimer|Effacer|Delete|Borrar|Réinitialiser|Reset/i.test(e.textContent));l[i]&&l[i].click()},i);taps++;cur=s+' #'+k}catch(e){}
  await p.waitForTimeout(120)}
 await p.evaluate(()=>{try{document.querySelectorAll('.sheet').forEach(x=>x.remove())}catch(e){}})}
await c.close()}
const E=[...errs].map(([k,v])=>v+' :: '+k);if(taps<300)E.push('trop peu de touchers : '+taps);console.log('touchers',taps);console.log('ERRORS',JSON.stringify(E));await b.close()})()
