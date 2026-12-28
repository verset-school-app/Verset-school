// Recherche d'une référence absente des 301 versets (« Jean 3:18 », « jn 3 18 », « Salmos 91:3 ») : bouton
// « Lire dans la Bible » qui ouvre le verset dans la Bible de la langue, flèches pour la suite, retour à la recherche
// (recherche gardée) ; verset inexistant (« Jean 3:99 ») : message clair ; le bouton n'apparaît pas pour un mot
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const C={fr:[['Jean 3:18','Celui qui croit en lui'],['jn 3 18','Celui qui croit en lui'],['Ps 91:3','Car c’est lui qui te délivre'],['1 Cor 13:9','Car nous connaissons en partie']],
 en:[['John 3:18','He that believeth on him'],['ps 91:3','Surely he shall deliver thee']],es:[['Juan 3:18','El que en él cree'],['Salmos 91:3','Y él te librará']]};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());learn()});
const type=q=>p.evaluate(q=>{const i=document.getElementById('q');i.value=q;i.oninput()},q);
const btn=()=>p.evaluate(()=>{const b=[...document.querySelectorAll('main .stack button')].find(b=>b.querySelector('.ic')&&/Bible|Biblia/.test(b.textContent));if(!b)return false;b.click();return true});
for(const [q,want] of C[L]){await type(q);await p.waitForTimeout(60);if(!await btn()){E.push(L+' pas de bouton pour '+q);continue}await p.waitForTimeout(600);
 const t=await p.evaluate(()=>{const h=document.querySelector('.vhero .verse');return h&&h.textContent});if(!t||!t.startsWith(want))E.push(L+' '+q+' → '+t);
 await p.evaluate(()=>[...document.querySelectorAll('main button.btn.block')].pop().click());await p.waitForTimeout(200);
 if(await p.evaluate(()=>document.getElementById('q')&&document.getElementById('q').value)!==q)E.push(L+' retour : recherche perdue')}
await type(L==='fr'?'Jean 3:18':L==='en'?'John 3:18':'Juan 3:18');await btn();await p.waitForTimeout(600);const t0=await p.evaluate(()=>document.querySelector('.vhero .verse').textContent);
await p.evaluate(()=>document.querySelector('.vnav.next').click());await p.waitForTimeout(500);if(await p.evaluate(()=>document.querySelector('.vhero .verse').textContent)===t0)E.push(L+' flèche suivante sans effet');
await p.evaluate(()=>learn());
if(L==='fr'){await type('Jean 3:99');await btn();await p.waitForTimeout(500);const ts=await p.evaluate(()=>[...document.querySelectorAll('.toast')].map(x=>x.textContent).join('|'));if(!/n'existe pas/.test(ts))E.push('3:99 : '+ts)}
await type('zzqxw');await p.waitForTimeout(60);if(await p.evaluate(()=>[...document.querySelectorAll('main .stack button')].some(b=>/Bible|Biblia/.test(b.textContent))))E.push(L+' bouton pour un mot');
await type(L==='fr'?'Jean 3:16':L==='en'?'John 3:16':'Juan 3:16');await p.waitForTimeout(60);if(await p.evaluate(()=>document.querySelectorAll('main .stack .item').length)!==1)E.push(L+' verset de la liste plus trouvé');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
