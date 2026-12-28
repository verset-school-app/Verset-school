// Recherche : abréviations courantes des livres (« jn 3:16 », « ps 23 », « rom 8:28 », « 1jn 4:8 », « Salmos 23 »)
// trouvent le bon verset dans les 3 langues ; les recherches complètes et par mot marchent toujours
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const CASES={fr:[['jn 3:16','Jean 3:16'],['Jn 3.16','Jean 3:16'],['ps 23','Psaume 23:1'],['1jn 4:8','1 Jean 4:8'],['rm 8:28','Romains 8:28'],['rom 8 28','Romains 8:28'],['phil 4:13','Philippiens 4:13'],['héb 11:1','Hébreux 11:1'],['Jean 3:16','Jean 3:16']],
 en:[['jn 3:16','John 3:16'],['ps 23','Psalm 23:1'],['1jn 4:8','1 John 4:8'],['rm 8:28','Romans 8:28'],['heb 11:1','Hebrews 11:1']],
 es:[['jn 3:16','Juan 3:16'],['Salmos 23','Salmo 23:1'],['sal 23','Salmo 23:1'],['1jn 4:8','1 Juan 4:8'],['rm 8:28','Romanos 8:28']]};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());learn()});
const first=async q=>{await p.evaluate(q=>{const i=document.getElementById('q');i.value=q;i.oninput()},q);await p.waitForTimeout(60);return p.evaluate(()=>{const it=[...document.querySelectorAll('main .stack .item')];return [it.length,it[0]?it[0].innerText.split('\n')[0].trim():'']})};
for(const [q,want] of CASES[L]){const [n,t]=await first(q);if(n!==1||t!==want)E.push(L+' « '+q+' » → '+n+' '+t)}
const [nz]=await first('zz 3:16');if(nz)E.push(L+' « zz 3:16 » trouve '+nz);
const [nw]=await first(L==='fr'?'amour':L==='en'?'love':'amor');if(nw<3)E.push(L+' recherche par mot cassée '+nw);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
