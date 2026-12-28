// Aucun texte « null » ou « undefined » visible : recherche courte, sans résultat et hors liste dans Apprendre, Mes amis à 320 px (sans serveur), Réglages
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:320,height:800}}),E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,fsent:{x1:{n:'Anne',ts:Date.now()}}})));
await p.goto(URL);await p.waitForTimeout(700);
const bad=async nm=>{const t=await p.evaluate(()=>document.querySelector('main').innerText);if(/\b(null|undefined|NaN)\b/.test(t))E.push(nm+' : '+t.match(/.{0,30}\b(null|undefined|NaN)\b.{0,10}/)[0])};
await p.evaluate(()=>learn());await p.waitForTimeout(600);await p.fill('#q','Jean 3:16').catch(()=>E.push('champ de recherche introuvable'));await p.waitForTimeout(500);await bad('recherche');await p.fill('#q','zzqxw');await p.waitForTimeout(300);await bad('recherche sans résultat');await p.fill('#q','Jean 3:18');await p.waitForTimeout(300);await bad('recherche hors liste');
for(const f of ["me('reglages')","me()","games()","discover()","home()"]){await p.evaluate(f);await p.waitForTimeout(600);await bad(f)}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
