// Écrans qui prennent un paramètre (verset, série, plan, chapitre, Prier avec la Bible…) à 320 px, FR/EN/ES :
// pas d'erreur, rien ne déborde, en-tête sans chevauchement, boutons sur 2 lignes au plus, champs nommés
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const CALLS=["verse(all()[0])","(()=>{const r=parseRef(all()[0].ref);bibleView(all()[0],{bi:r.bi,c:r.c,n:r.a})})()","fill(all()[0])","order(all()[0])","prayer(all()[0])","shareVerse(all()[0])","family(Object.keys(THEMES)[0])","series(Object.keys(THEMES)[0],0)","memPlay(Object.keys(THEMES)[0],0)","pathScreen(Object.keys(PATHS)[0])","chapter(0)","chapter(1)","prayStep(0,5)","pbTheme(0)","puzzleGame(PZL[0][1])","groupSetup()","result('Bravo','Une ligne',5,()=>home())"];
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:320,height:700}});p.on('pageerror',e=>E.push(L+' '+e.message.slice(0,120)));
await p.addInitScript(L=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));if(L!=='fr')localStorage.setItem('vs-lang',L)},L);
await p.goto(URL);await p.waitForTimeout(1000);await p.evaluate(()=>document.querySelectorAll('.splash').forEach(e=>e.remove()));
for(const c of CALLS){try{await p.evaluate(c)}catch(e){E.push(L+' '+c+' : '+e.message.slice(0,90));continue}await p.waitForTimeout(250);
 E.push(...await p.evaluate(([c,L])=>{const o=[];const tag=L+' '+(c.startsWith('(')?'bibleView':c.split('(')[0]);
  if(document.documentElement.scrollWidth>innerWidth+1)o.push(tag+' déborde de '+(document.documentElement.scrollWidth-innerWidth)+' px');
  document.querySelectorAll('main header.top').forEach(hd=>{const t=hd.querySelector('h1');if(t&&t.scrollWidth>t.clientWidth+1)o.push(tag+' titre coupé');const k=[...hd.children].filter(x=>x.offsetWidth);for(let i=0;i<k.length;i++)for(let j=i+1;j<k.length;j++){const a=k[i].getBoundingClientRect(),d=k[j].getBoundingClientRect();if(Math.min(a.right,d.right)-Math.max(a.left,d.left)>1&&Math.min(a.bottom,d.bottom)-Math.max(a.top,d.top)>1)o.push(tag+' en-tête chevauché')}});
  document.querySelectorAll('main .btn').forEach(x=>{if(!x.offsetWidth||x.closest('.tile'))return;const cs=getComputedStyle(x);const lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.25;const n=Math.round((x.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom))/lh);if(n>=3)o.push(tag+' bouton sur '+n+' lignes : '+x.textContent.slice(0,30))});
  document.querySelectorAll('main input:not([type=hidden]),main textarea').forEach(e=>{if(!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby'))o.push(tag+' champ sans nom #'+e.id)});
  if(/\bnull\b|\bundefined\b|NaN/.test(document.querySelector('main')?.innerText||''))o.push(tag+' texte null/undefined/NaN');
  return o},[c,L]))}
await p.close()}
console.log('ERRORS',JSON.stringify([...new Set(E)]));await b.close()})()
