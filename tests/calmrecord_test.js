// Records à part avec « Plus de temps » : une partie de Sprint jouée avec plus de temps ne remplace pas le record en temps normal
// (et inversement) ; le record affiché en fin de partie est celui du mode joué
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__off=0;const r=Date.now.bind(Date);Date.now=()=>r()+window.__off;if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],best:50,tm:'calm'}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
const play=async n=>{await p.evaluate(()=>sprint());await p.waitForTimeout(300);
 for(let i=0;i<n;i++){await p.evaluate(()=>{const cur=document.querySelector('main .sprint h1').textContent.trim();const nt=BOOKS.indexOf(BOOKS.find(x=>TB(x)===cur||x===cur))>=39;const bs=[...document.querySelectorAll('main .opts button, main button.btn')].filter(x=>/Ancien|Nouveau|Old|New|Antiguo|Nuevo/.test(x.textContent));(nt?bs.find(x=>/Nouveau|New|Nuevo/.test(x.textContent)):bs.find(x=>/Ancien|Old|Antiguo/.test(x.textContent))).click()});await p.waitForTimeout(450)}
 await p.evaluate(()=>{window.__off+=100000});await p.waitForTimeout(1500);return p.evaluate(()=>({best:S.best,bestC:S.bestC,txt:document.querySelector('main').innerText}))};
const a=await play(3);
if(a.best!==50)E.push('record normal remplacé en mode plus de temps : '+a.best);if(!(a.bestC>=1))E.push('record « plus de temps » non gardé : '+a.bestC);if(!new RegExp('record avec plus de temps : '+a.bestC+'\\b').test(a.txt))E.push('record affiché ≠ record du mode');
await p.evaluate(()=>{S.tm='';save()});const c=await play(2);
if(c.best!==50)E.push('record normal changé par une partie plus courte : '+c.best);if(c.bestC!==a.bestC)E.push('record plus de temps changé en temps normal');if(!/record : 50\b/.test(c.txt))E.push('record normal non affiché');
if(errs.length)E.push('erreurs : '+errs.slice(0,2).join(' | '));console.log('ERRORS',JSON.stringify(E),JSON.stringify([a.bestC,c.best]));await b.close()})()
