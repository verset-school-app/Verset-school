// Réglages : chaque champ a un nom accessible, rien ne dépasse de l'écran à 320 px (FR, EN, ES)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch();const E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:320,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
 await p.addInitScript(l=>{localStorage.setItem('vs-lang',l);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
 await p.goto(URL);await p.waitForTimeout(700);await p.evaluate(()=>me('reglages'));await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>({nolabel:[...document.querySelectorAll('main input:not([type=checkbox]),main textarea,main select')].filter(i=>i.offsetParent&&!i.getAttribute('aria-label')&&!(i.id&&document.querySelector('label[for="'+i.id+'"]'))).map(i=>i.id||i.outerHTML.slice(0,60)),
  wide:[...document.querySelectorAll('main button,main input,main a')].filter(e=>e.offsetParent&&e.getBoundingClientRect().right>innerWidth+1).map(e=>e.textContent.trim().slice(0,30))}));
 if(r.nolabel.length)E.push(L+' champs sans nom : '+r.nolabel.join(', '));if(r.wide.length)E.push(L+' hors écran : '+r.wide.join(', '));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
