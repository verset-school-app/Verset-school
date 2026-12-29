// Recherche : une référence tapée avec le nom du livre dans une autre langue que celle de l'appli (« john 3:16 » ou
// « juan 3:16 » dans l'appli en français, « jean 3:16 » en anglais, « 1 kings 19:12 »…) trouve le verset ou propose la
// lecture dans la Bible ; les recherches de mots ne sont pas changées
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const C={fr:[['john 3:16','Jean 3:16'],['juan 3:16','Jean 3:16'],['philippians 4:13','Philippiens 4:13'],['salmo 23:1','Psaume 23:1'],['psalm 23','Psaume 23:1'],['romanos 8:28','Romains 8:28'],['revelation 3:20','Apocalypse 3:20']],
 en:[['jean 3:16','John 3:16'],['juan 3:16','John 3:16'],['romains 8:28','Romans 8:28'],['apocalypse 3:20','Revelation 3:20']],
 es:[['john 3:16','Juan 3:16'],['jean 3:16','Juan 3:16'],['philippians 4:13','Filipenses 4:13'],['psaume 23:1','Salmo 23:1']]};
const RD={fr:[['genesis 1:1',0,1,1],['1 kings 19:12',10,19,12],['éxodo 3:14',1,3,14]],en:[['genese 1:1',0,1,1]],es:[['genesis 1:1',0,1,1],['exodus 3:14',1,3,14]]};
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());learn()});await p.waitForTimeout(400);
const run=q=>p.evaluate(async q=>{const i=document.getElementById('q');i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,600));return [...document.querySelectorAll('main .stack .item')].map(x=>x.innerText.split('\n')[0].trim())},q);
for(const [q,want] of C[L]){const r=await run(q);if(!r.some(x=>x.startsWith(want)))E.push(L+' «'+q+'» → '+JSON.stringify(r.slice(0,2)))}
for(const [q,bi,c,n] of RD[L]){const r=await p.evaluate(q=>refPos(q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')),q);if(!r||r.bi!==bi||r.c!==c||r.n!==n)E.push(L+' lecture «'+q+'» → '+JSON.stringify(r))}
const w=await run(L==='fr'?'amour':L==='en'?'love':'amor');if(w.length<5)E.push(L+' recherche de mot changée : '+w.length);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
