// Recherche de versets tolérante : « coeur » = « cœur », apostrophe iPhone ’ = ', ponctuation ignorée,
// accents facultatifs (FR/EN/ES), bouton « Effacer la recherche » quand rien n'est trouvé
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const pairs={fr:[['coeur','cœur'],['qu’il',"qu'il"],['paix,','paix'],['eternel','Éternel'],['oeuvres','œuvres']],en:[['heart,','heart'],['lord!','LORD']],es:[['corazon','corazón'],['senor','Señor']]};
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());learn()});
const n=async q=>{await p.evaluate(q=>{const i=document.getElementById('q');i.value=q;i.oninput()},q);await p.waitForTimeout(80);return p.evaluate(()=>document.querySelectorAll('main .stack .item').length)};
for(const [a,c] of pairs[L]){const na=await n(a),nc=await n(c);if(!nc)E.push(L+' « '+c+' » ne trouve rien');else if(na!==nc)E.push(L+' « '+a+' » '+na+' ≠ « '+c+' » '+nc)}
if(await n('zzqxw')!==0)E.push(L+' recherche absurde trouve quelque chose');
const clr=await p.evaluate(()=>{const b=[...document.querySelectorAll('main button')].find(x=>x.closest('.stack')&&/recherche|search|búsqueda/i.test(x.textContent));if(!b)return 'absent';b.click();return document.getElementById('q').value});
if(clr!=='')E.push(L+' bouton Effacer : '+clr);if(await p.evaluate(()=>document.querySelectorAll('main .stack .item').length)<5)E.push(L+' liste pas revenue');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
