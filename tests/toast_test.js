// Un message (toast) affiché juste avant un changement d'écran reste visible
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),p=await b.newPage(),E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3})));
await p.goto(URL);await p.waitForTimeout(700);
await p.evaluate(()=>{toast("Prénom enregistré.");me('reglages')});await p.waitForTimeout(300);
if(!await p.evaluate(()=>[...document.querySelectorAll('.toast')].some(x=>x.innerText.includes('Prénom'))))E.push('toast effacé par le changement d\'écran');
await p.evaluate(()=>{const d=document.querySelector('.toast');if(d)d.dataset.t='0';home()});await p.waitForTimeout(200);
if(await p.evaluate(()=>document.querySelectorAll('.toast').length))E.push('ancien toast pas effacé');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
