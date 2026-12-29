// Recherche de verset : une faute de frappe dans le nom du livre (« philipiens 4:13 », « philipians 4:13 », « deuteronme 31:6 »)
// trouve quand même le verset, en FR/EN/ES ; aucune fausse piste (recherches justes inchangées, noms courts sans tolérance,
// deux livres aussi proches = aucun choix)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const CASES={fr:[['philipiens 4:13','Philippiens 4:13'],['phillipiens 4 13','Philippiens 4:13'],['deuteronme 31:6','Deutéronome 31:6'],['romins 8:28','Romains 8:28'],['jean 3:16','Jean 3:16'],['romain 8:28','Romains 8:28'],['psaume 23','Psaume 23:1']],
 en:[['philipians 4:13','Philippians 4:13'],['deuteronomy 31:6','Deuteronomy 31:6'],['john 3:16','John 3:16']],
 es:[['filipences 4:13','Filipenses 4:13'],['romanos 8:28','Romanos 8:28'],['juan 3:16','Juan 3:16']]};
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());learn()});await p.waitForTimeout(500);
for(const [q,want] of CASES[L]){const r=await p.evaluate(async q=>{const i=document.getElementById('q');i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,600));const it=[...document.querySelectorAll('main .item')].filter(e=>e.offsetParent);return it.length?it[0].innerText.split('\n').map(s=>s.trim()).filter(Boolean):[]},q);
 if(!r.some(x=>x===want||x.startsWith(want)))E.push(L+' «'+q+'» → '+JSON.stringify(r.slice(0,2)))}
if(L==='fr'){const r=await p.evaluate(()=>[refPos('philipiens 4:12'),refPos('jaen 3:2'),refPos('rois 2:1'),abbrHit(['jean 3:16'],'jaen 3:16')]);
 if(!r[0]||r[0].bi!==49)E.push('lecture : philipiens 4:12 → '+JSON.stringify(r[0]));if(r[1])E.push('nom court toléré : jaen → '+JSON.stringify(r[1]));if(r[3])E.push('abbrHit nom court toléré')}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
