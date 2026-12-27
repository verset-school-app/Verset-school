// Progrès › Ta semaine : jours sans exercice en « · » discret (plus de rangée de « 0 »), message si la semaine est vide,
// résumé lu par les lecteurs d'écran (le graphique est masqué pour eux) ; tuile points « points / niveau N » ; FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const W={fr:[/^Aucun exercice cette semaine/,/^Cette semaine : 2 exercices, dont 2 aujourd'hui\.$/,'niveau 1'],en:[/^No exercises yet this week/,/^This week: 2 exercises, including 2 today\.$/,'level 1'],es:[/^Todavía no hay ejercicios/,/^Esta semana: 2 ejercicios, de los cuales 2 hoy\.$/,'nivel 1']};
for(const L of ['fr','en','es'])for(const full of [false,true]){const p=await b.newPage({viewport:{width:360,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(([L,full])=>{if(L!=='fr')localStorage.setItem('vs-lang',L);const d=new Date();const t=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:full?[{d:t,id:'Jean 3:16',k:'fill'},{d:t,id:'Jean 3:16',k:'order'}]:[],goal:3}))},[L,full]);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());me()});await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const c=document.querySelector('main section.card:has(.week)');return {sr:c.querySelector('.sr-only').textContent,hid:c.querySelector('.week').getAttribute('aria-hidden'),vis:[...c.querySelectorAll('p.muted')].length,labels:[...c.querySelectorAll('.week b')].map(x=>x.textContent),tile:document.querySelector('main .stats .tile:nth-child(3) small').textContent}});
if(!W[L][full?1:0].test(r.sr))E.push(L+full+' résumé : '+r.sr);if(r.hid!=='true')E.push(L+' graphique non masqué');
if(r.labels.includes('0'))E.push(L+full+' des « 0 » : '+r.labels);if(full!==!r.vis)E.push(L+full+' message vide '+r.vis);
if(!full&&r.labels.some(x=>x!=='·'))E.push(L+' étiquettes '+r.labels);if(!r.tile.includes(W[L][2]))E.push(L+' tuile '+r.tile);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
