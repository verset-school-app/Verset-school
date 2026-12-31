// Rébus : après le bon mot, le focus va au verset à compléter ; verset complété, au bouton suivant ; à la fin, sur « Bravo ! » (annoncé).
// Mots mêlés : la grille terminée donne aussi le focus au résultat (vérifié dans le code source, la grille se joue au doigt).
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();p.on('pageerror',e=>E.push('erreur : '+e.message));
await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());S.rb={d:day(),n:4};rebusGame()});await p.waitForTimeout(300);
const ans=await p.evaluate(()=>(0,eval)('sshuffle(REBUS,rng(day()+"-rb")).slice(0,5)[4][1]'));
await p.fill('#rbin',ans);await p.press('#rbin','Enter');await p.waitForTimeout(400);
const f1=await p.evaluate(()=>{const a=document.activeElement;return a.tagName+'.'+a.className});if(!/^(INPUT\.hole|BUTTON)/.test(f1))E.push('après le bon mot : focus sur '+f1);
// remplit chaque trou avec le mot du verset à sa position
await p.evaluate(()=>{const ref=(0,eval)('sshuffle(REBUS,rng(day()+"-rb")).slice(0,5)[4][2]');const words=verseText(ref).split(' ').filter(Boolean);const p=document.querySelector('main .hv');
 let wi=0,pending='';const nodes=[...p.childNodes];for(let k=0;k<nodes.length;k++){const n=nodes[k];if(n.nodeType===3){const parts=n.textContent.split(' ');for(let j=0;j<parts.length-1;j++){wi++}}else if(n.tagName==='INPUT'){n.value=(0,eval)('clean')(words[wi])}}
 const last=[...p.querySelectorAll('input.hole')].pop();last.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))});
await p.waitForTimeout(400);
const f2=await p.evaluate(()=>{const a=document.activeElement;return a.tagName+' '+a.textContent.trim().slice(0,25)});if(!/^BUTTON Voir le résultat/.test(f2))E.push('verset complété : focus sur '+f2);
const bt=await p.evaluate(()=>{const x=[...document.querySelectorAll('main button')].find(x=>/Voir le résultat/.test(x.textContent));if(x){x.click();return true}return false});
if(!bt)E.push('pas de bouton « Voir le résultat »');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const a=document.activeElement;return {tag:a&&a.tagName,txt:(a&&a.textContent||'').slice(0,30),inRes:!!(a&&a.closest&&a.closest('.result'))}});
if(!r.inRes||r.tag!=='H1')E.push('rébus : focus sur '+r.tag+' « '+r.txt+' »');
const src=fs.readFileSync(__dirname+'/../sources/app.js','utf8');if(!/st\.done=true;reward\(20\);showDone\(\);resFocus\(finEl\)/.test(src))E.push('mots mêlés : pas de focus sur le résultat');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
