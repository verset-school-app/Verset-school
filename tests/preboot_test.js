// Fond d'ouverture visible avant le chargement du code, puis retiré par l'écran d'ouverture (aucun doublon)
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const E=[];const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const i=html.indexOf('id="preboot"'),j=html.indexOf('<script',html.indexOf('<body'));if(i<0||i>j)E.push('fond d\'ouverture absent ou après le code');
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3})));
await p.goto(URL);await p.waitForTimeout(600);
const r=await p.evaluate(()=>({pre:!!document.getElementById('preboot'),sp:document.querySelectorAll('.splash').length}));
if(r.pre)E.push('fond d\'ouverture pas retiré');if(r.sp!==1)E.push('écrans d\'ouverture : '+r.sp);
console.log('ERRORS',JSON.stringify(E));await b.close()})()
