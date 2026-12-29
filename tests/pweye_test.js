/* Compte : bouton pour afficher ou masquer le mot de passe (aria-pressed, nom lisible, traduit), le champ reste celui du
   mot de passe, le bouton fait au moins 44 px et ne déborde pas du champ. Contre les émulateurs Firebase, comme account_test.js */
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const CFG={apiKey:'fake',projectId:'demo-vs',emu:'http://127.0.0.1:9099',fs:'http://127.0.0.1:8085'};
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,show,hide] of [['fr','Afficher le mot de passe','Masquer le mot de passe'],['en','Show password','Hide password'],['es','Mostrar contraseña','Ocultar contraseña']]){
 const c=await b.newContext({viewport:{width:320,height:700}}),p=await c.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
 await p.addInitScript(([cfg,L])=>{localStorage.setItem('vs-fb-test',JSON.stringify(cfg));localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Anne',goal:3,log:[]}))},[CFG,L]);
 await p.goto(URL);await p.waitForTimeout(700);await p.evaluate(()=>document.querySelectorAll('[class*=splash]').forEach(e=>e.remove()));
 await p.evaluate(async()=>{await oActivate();me('reglages')});
 const ok=await p.waitForSelector('#compte .pweye',{timeout:9000}).then(()=>true,()=>false);if(!ok){E.push(L+' : pas de bouton œil');await c.close();continue}
 await p.fill('#compte input[type=password]','Psaume23-1');await p.waitForTimeout(450);
 const g=()=>p.evaluate(()=>{const i=document.querySelector('#compte .pwbox input'),e=document.querySelector('#compte .pweye'),a=i.getBoundingClientRect(),r=e.getBoundingClientRect();return {type:i.type,val:i.value,pr:e.getAttribute('aria-pressed'),al:e.getAttribute('aria-label'),w:r.width,h:r.height,inside:r.left>=a.left-1&&r.right<=a.right+1}});
 let s=await g();if(s.type!=='password'||s.pr!=='false'||s.al!==show)E.push(L+' départ '+JSON.stringify(s));if(s.w<44||s.h<44)E.push(L+' bouton trop petit');if(!s.inside)E.push(L+' bouton hors du champ');
 await p.click('#compte .pweye');await p.waitForTimeout(450);s=await g();if(s.type!=='text'||s.pr!=='true'||s.al!==hide||s.val!=='Psaume23-1')E.push(L+' affiché '+JSON.stringify(s));
 await p.click('#compte .pweye');await p.waitForTimeout(450);s=await g();if(s.type!=='password'||s.pr!=='false'||s.al!==show)E.push(L+' masqué '+JSON.stringify(s));
 await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
