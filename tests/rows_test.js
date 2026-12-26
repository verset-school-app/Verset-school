// Accueil à 320 px (FR/EN/ES) : sous-titres des lignes lisibles sur 2 lignes (pas coupés en « … » sur une seule),
// pas de coupure automatique des mots dans les tuiles, « Verset School » sur une seule ligne
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:320,height:700}});p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(L=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));if(L!=='fr')localStorage.setItem('vs-lang',L)},L);
await p.goto(URL);await p.waitForTimeout(1000);await p.evaluate(()=>document.querySelectorAll('.splash').forEach(e=>e.remove()));
for(const f of ['home','discover','me']){await p.evaluate(f+'()');await p.waitForTimeout(200);
 E.push(...await p.evaluate(([L,f])=>{const o=[];
  document.querySelectorAll('.item small').forEach(s=>{const lh=parseFloat(getComputedStyle(s).lineHeight)||16;if(s.scrollHeight>s.clientHeight+1&&s.clientHeight<lh*1.6)o.push(L+' '+f+' coupé sur 1 ligne : '+s.textContent.slice(0,40))});
  document.querySelectorAll('.tile b,.tile small').forEach(s=>{if(getComputedStyle(s).hyphens==='auto')o.push(L+' '+f+' coupure auto : '+s.textContent.slice(0,30))});
  const k=document.querySelector('.kicker.brand');if(f==='home'&&k&&k.getClientRects().length>1)o.push(L+' Verset School sur 2 lignes');
  if(f==='home'&&k&&k.offsetHeight>parseFloat(getComputedStyle(k).lineHeight)*1.5)o.push(L+' Verset School sur 2 lignes');
  return o},[L,f]))}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
