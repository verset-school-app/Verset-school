// (en anglais, aucun mot ne laisse 1 verset : le singulier y est vérifié par la traduction)
// Bouton « Afficher plus » de la recherche : singulier quand il reste un seul verset (« 1 autre », « 1 other »),
// pluriel au-delà, dans les 3 langues ; les mots de test sont pris dans les versets affichés (traduits) pour qu'il reste 1 puis 2 versets à afficher
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const WANT={fr:['Afficher plus (1 autre)','Afficher plus (2 autres)'],en:['Show more (1 other)','Show more (2 others)'],es:['Mostrar más (1 más)','Mostrar más (2 más)']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);
const r=await p.evaluate(async()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());learn();const i=document.getElementById('q'),W={},out={};
 i.value='';i.oninput();for(let g=0;g<30;g++){const m=[...document.querySelectorAll('main .stack > button')].pop();if(!m||!/\(\d/.test(m.textContent))break;m.click()}
 document.querySelectorAll('main .stack .item').forEach(d=>d.innerText.toLowerCase().split(/[^a-zà-ÿœ]+/).forEach(w=>{if(w.length>3)W[w]=1}));
 const lbl=()=>{const b=[...document.querySelectorAll('main .stack > button')].pop();return b&&/\(\d/.test(b.textContent)?b.textContent.trim():null};
 for(const w of Object.keys(W)){i.value=w;i.oninput();const t=+(document.querySelector('main p[aria-live]').textContent.match(/\d+/)||[0])[0],k=t%20;if(t<=20||(k!==1&&k!==2)||out[k])continue;
  for(let j=1;j<Math.floor(t/20);j++)[...document.querySelectorAll('main .stack > button')].pop().click();out[k]=lbl();if(out[1]&&out[2])break}return out});
if(r[1]===undefined&&L==='en'){const t=await p.evaluate(()=>T(' autre)'));if(t!==' other)')E.push('en singulier non traduit : '+t)}else if(r[1]!==WANT[L][0])E.push(L+' 1 → '+r[1]);if(r[2]!==WANT[L][1])E.push(L+' 2 → '+r[2]);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
