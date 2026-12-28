// Accords au singulier : « encore 1 point pour le suivant », « avec 1 point. », « 0 point » en français
// (0 et 1 au singulier), « 1 point » / « 1 punto » ailleurs ; pluriel conservé au-delà ; dans les 3 langues
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:{home1:'encore 1 point pour le suivant',home2:'encore 2 points pour le suivant',ex1:'avec 1 point.',ex0:'avec 0 point.',ex5:'avec 5 points.'},
 en:{home1:'1 point to the next one',home2:'2 points to the next one',ex1:'1 point.',ex0:'0 points.',ex5:'5 points.'},
 es:{home1:'1 punto para el siguiente',home2:'2 puntos para el siguiente',ex1:'1 punto.',ex0:'0 puntos.',ex5:'5 puntos.'}};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,bonus:0}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
const txt=async(bonus,fn)=>{await p.evaluate(([n,fn])=>{S.bonus=n;window[fn]()},[bonus,fn]);await p.waitForTimeout(350);return p.evaluate(()=>document.querySelector('main').innerText.replace(/\s+/g,' '))};
for(const [k,n,fn] of [['home1',99,'home'],['home2',98,'home'],['ex1',1,'explain'],['ex0',0,'explain'],['ex5',5,'explain']]){const t=await txt(n,fn);if(!t.includes(W[L][k]))E.push(L+' '+k+' : attendu « '+W[L][k]+' » · '+(t.match(/.{0,40}\bpo?u?i?n?t?o?s?\b.{0,30}/)||[''])[0])}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
