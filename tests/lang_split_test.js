// Textes de l'interface anglais/espagnol : seulement dans lang/en.js et lang/es.js (page plus légère pour le français),
// et l'interface reste bien traduite en anglais et en espagnol
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const E=[],R=path.join(__dirname,'..');const idx=fs.readFileSync(path.join(R,'index.html'),'utf8');
for(const s of ['"Remember that God loves me"','"Recordar que Dios me ama"'])if(idx.includes(s))E.push('index.html contient encore '+s);
for(const [l,s] of [['en','Remember that God loves me'],['es','Recordar que Dios me ama']])if(!fs.readFileSync(path.join(R,'lang',l+'.js'),'utf8').includes(s))E.push('lang/'+l+'.js sans les textes de l\'interface');
const b=await chromium.launch();
for(const [L,want] of [['fr','Accueil'],['en','Home'],['es','Inicio']]){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
 await p.addInitScript(L=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));if(L!=='fr')localStorage.setItem('vs-lang',L)},L);
 await p.goto(URL);await p.waitForTimeout(900);const nav=await p.evaluate(()=>document.querySelector('#nav button')?.innerText.trim());if(nav!==want)E.push(L+' menu : '+nav);
 await p.close()}
// fichier de langue introuvable : l'appli démarre quand même (en français)
const p=await b.newPage();p.on('pageerror',e=>E.push('sans fichier : '+e.message));await p.route(/lang\/en\.js/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));localStorage.setItem('vs-lang','en')});
await p.goto(URL);await p.waitForTimeout(900);if(!await p.evaluate(()=>!!document.querySelector('main h1, main .hero')))E.push('sans fichier de langue : écran vide');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
