// Robustesse : chaque donnée enregistrée sur le téléphone (63 clés de l'état S, lues dans le code) est remplacée par une
// valeur du mauvais type (texte, nombre, liste, objet), puis l'appli ouvre la moitié des écrans : aucune erreur JavaScript admise
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const SRC=['app','online','live','pbible','prayer','i18n'].map(f=>{try{return fs.readFileSync(__dirname+'/../sources/'+f+'.js','utf8')}catch(e){return ''}}).join('\n');
const KEYS=[...new Set([...SRC.matchAll(/\bS\.([a-zA-Z_][a-zA-Z0-9_]*)/g)].map(m=>m[1]))].sort();
const SC=JSON.parse(fs.readFileSync(__dirname+'/screens_test.js','utf8').match(/const SCREENS=(\[[^\]]*\])/)[1]).filter((s,i)=>i%2===0);
const BADS=["x",42,[1,"a",null],{a:{b:1}}];
(async()=>{const b=await chromium.launch(),E=[];let n=0;
for(let i=0;i<KEYS.length;i++){const k=KEYS[i],v=BADS[i%BADS.length];const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,100)));
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
 await p.addInitScript(([k,v])=>{const s={seen:true,name:'Ben',goal:3,log:[{d:'2026-12-29',r:'Jean 3:16',ok:true,t:Date.now()-1e5}]};s[k]=v;localStorage.setItem('verset-school',JSON.stringify(s))},[k,v]);
 await p.goto(URL);await p.waitForTimeout(400);
 for(const s of SC){await p.evaluate(c=>{try{eval(/\(/.test(c)?c:c+'()')}catch(e){setTimeout(()=>{throw e})}},s);await p.waitForTimeout(40)}
 await p.waitForTimeout(150);n++;if(errs.length)E.push(k+'='+JSON.stringify(v)+' → '+errs[0]);await p.close()}
/* compteurs : du texte enregistré à leur place redevient 0 */
{const p=await b.newPage();await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
 await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],ptime:'x',recite:'2',anBest:[1],colBest:{a:1},etBest:'y',manBest:'z',prayed:'3'})));
 await p.goto(URL);await p.waitForTimeout(500);
 const r=await p.evaluate(()=>['ptime','recite','anBest','colBest','etBest','manBest','prayed'].filter(k=>typeof S[k]!=='number'));if(r.length)E.push('compteurs restés du mauvais type : '+r.join(','));
 const t=await p.evaluate(()=>{S.ptime=(S.ptime||0)+5;return S.ptime+' minutes'});if(t!=='5 minutes')E.push('minutes de prière : '+t);await p.close()}
if(KEYS.length<50)E.push('trop peu de clés : '+KEYS.length);
console.log('ERRORS',JSON.stringify(E.slice(0,20)),n,SC.length);await b.close()})()
