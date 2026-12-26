// Qualité des questions (toutes les questions de tous les quiz, FR/EN/ES) : pas d'options en double, bonne réponse présente,
// pas d'option vide, réponse pas écrite dans la question ; et réponse au clavier (A-D / 1-4)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message.slice(0,100)));
await p.addInitScript(L=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));if(L!=='fr')localStorage.setItem('vs-lang',L)},L);
await p.goto(URL);await p.waitForTimeout(1000);await p.evaluate(()=>document.querySelectorAll('.splash').forEach(e=>e.remove()));
E.push(...(await p.evaluate(()=>{const out=[];const orig=window.runQuiz;let n=0;
 window.runQuiz=function(o){n++;for(let rep=0;rep<3;rep++)for(const x of o.items){let it;try{it=o.make(x)}catch(e){out.push(o.name+' : '+e.message);continue}
  const opts=it.options||[];if(new Set(opts.map(s=>String(s).trim().toLowerCase())).size!==opts.length)out.push(o.name+' options en double : '+opts.join(' / ').slice(0,100));
  if(!opts.includes(it.good))out.push(o.name+' bonne réponse absente');if(opts.some(s=>!String(s).trim()))out.push(o.name+' option vide');if(opts.length<2)out.push(o.name+' moins de 2 options');
  const q=String(it.body&&it.body.textContent||'').toLowerCase(),g=String(it.good).toLowerCase().trim();if(g.length>3&&q.includes(g))out.push(o.name+' réponse dans la question : '+g)}
  return orig.apply(this,arguments)};
 for(let l=0;l<LV.length;l++)play(l);for(const g of GAMES)try{g[5]()}catch(e){out.push(g[0]+' '+e.message)}
 window.runQuiz=orig;if(n<5)out.push('seulement '+n+' quiz vus');return [...new Set(out)]})).map(x=>L+' '+x));
// clavier
await p.evaluate(()=>play(0));await p.waitForTimeout(300);await p.keyboard.press('2');await p.waitForTimeout(300);
const k=await p.evaluate(()=>({ans:document.querySelectorAll('main .opt:disabled').length,sheet:!!document.querySelector('.sheet')}));
if(k.ans!==4||!k.sheet)E.push(L+' réponse au clavier sans effet');
await p.keyboard.press('3');await p.waitForTimeout(200);if(await p.evaluate(()=>document.querySelectorAll('main .opt.wrong').length>1))E.push(L+' deuxième réponse acceptée');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
