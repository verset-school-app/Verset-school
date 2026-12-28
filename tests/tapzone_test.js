// Flèches de liste du verset : un toucher jusqu'à 4 px autour du rond (34 px) atteint encore la flèche (zone agrandie
// déjà en place, gardée par ce test) ; libellés vocaux de l'accueil accordés : « 1 jour de suite », « 1 point » ; FR/EN/ES
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:['1 jour de suite.','1 point.','2 jours de suite.','20 points.'],en:['1 day in a row.','1 point.','2 days in a row.','20 points.'],es:['1 día seguido.','1 punto.','2 días seguidos.','20 puntos.']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const c=await b.newContext({...devices['Pixel 5']});const p=await c.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],bonus:1}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
const r=await p.evaluate(()=>{verse(all()[0]);const n=[...document.querySelectorAll('main .lnav')];return n.map(e=>{const q=e.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2,pts=[[q.left-4,cy],[q.right+4,cy],[cx,q.top-4],[cx,q.bottom+4]];
 return {lbl:e.getAttribute('aria-label'),miss:pts.filter(([x,y])=>{const t=document.elementFromPoint(x,y);return !(t&&t.closest('.lnav')===e)}).map(a=>a.map(Math.round).join(','))}})});
if(r.length!==2)E.push(L+' flèches trouvées : '+r.length);for(const x of r)if(x.miss.length)E.push(L+' '+x.lbl+' : toucher manqué en '+x.miss.join(' ; '));
const lab=async(st,bonus)=>p.evaluate(([st,bonus])=>{S.bonus=bonus;const d=new Date();S.log=[];for(let i=0;i<st;i++){const x=new Date(d-i*864e5).toLocaleDateString('fr-CA');S.log.push({d:x,id:'Jean 3:16',ok:false,m:'fill',t:+d})};S.bonus=bonus-st*3;home();return [...document.querySelectorAll('main .chip')].map(e=>e.getAttribute('aria-label')).join(' | ')},[st,bonus]);
let t=await lab(1,1);for(const w of W[L].slice(0,2))if(!t.includes(w))E.push(L+' attendu « '+w+' » · '+t);
t=await lab(2,20);for(const w of W[L].slice(2))if(!t.includes(w))E.push(L+' attendu « '+w+' » · '+t);
await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
