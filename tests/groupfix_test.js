// Groupe WhatsApp enregistré abîmé (sans « me », sans nom, ou sans code) : jamais « undefined » à l'écran ni dans
// le message copié pour le groupe ; un groupe sans code est retiré (écran de création) ; un groupe sain ne change pas
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const CASES={sans_me:{name:'Jeunes',code:'ABC123'},sans_nom:{code:'ABC123',me:'Ben'},me_vide:{name:'Jeunes',code:'ABC123',me:'  '},sans_code:{name:'Jeunes',me:'Ben'},sain:{name:'Jeunes',code:'ABC123',me:'Anne'}};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en']){for(const [k,g] of Object.entries(CASES)){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+k+' '+e.message));
await p.addInitScript(([L,g])=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,group:g}))},[L,g]);
await p.goto(URL);await p.waitForTimeout(900);
const r=await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());groupHome();const t=document.querySelector('main').innerText;return {t,g:S.group}});
if(/\b(undefined|null|NaN)\b/.test(r.t))E.push(L+' '+k+' écran : '+r.t.match(/.{0,25}\b(undefined|null|NaN)\b.{0,10}/)[0]);
if(k==='sans_code'){if(r.g)E.push(L+' groupe sans code gardé')}else{if(!r.g||!r.g.me||!r.g.name)E.push(L+' '+k+' groupe '+JSON.stringify(r.g));
 if(k==='sain'&&(r.g.me!=='Anne'||r.g.name!=='Jeunes'))E.push(L+' groupe sain modifié');if(k==='sans_me'&&r.g.me!=='Ben')E.push(L+' me = '+r.g.me);
 const msg=await p.evaluate(()=>shareText());if(msg&&/undefined/.test(msg))E.push(L+' '+k+' message : '+msg.slice(0,80))}
await p.close()}}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
