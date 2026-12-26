// Changer d'écran met le focus sur le titre du nouvel écran (lecteurs d'écran), sans voler le focus d'un champ
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),p=await b.newPage(),E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3})));
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>document.querySelectorAll('[class*=splash]').forEach(e=>e.remove()));
for(const lab of ['Apprendre','Jeux','Découvrir','Progrès','Accueil']){await p.click('#nav button:has-text("'+lab+'")');await p.waitForTimeout(400);
 const f=await p.evaluate(()=>{const a=document.activeElement;return a.tagName+':'+a.textContent.trim().slice(0,20)});if(!f.startsWith('H1'))E.push(lab+' : focus sur '+f)}
const y=await p.evaluate(()=>scrollY);if(y>0)E.push('défilement inattendu '+y);
await p.evaluate(()=>learn());await p.waitForTimeout(300);await p.focus('#q');await p.keyboard.type('Jean');await p.waitForTimeout(300);
if(await p.evaluate(()=>document.activeElement.id)!=='q')E.push('la recherche perd le focus');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
