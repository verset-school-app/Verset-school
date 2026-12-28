// Cases de statistiques de Progrès (flamme, versets maîtrisés, points) et de « Ta croissance » (exercices, versets
// travaillés, jours de prière, prières exaucées) : libellé au singulier quand le chiffre vaut 1 (et 0 en français), FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:['1 jour de suite','1 point','1 exercice','1 verset travaillé','1 jour de prière','1 prière exaucée'],en:['1 day in a row','1 point','1 exercise','1 verse practised','1 day of prayer','1 answered prayer'],es:['1 día seguido','1 punto','1 ejercicio','1 versículo practicado','1 día de oración','1 oración respondida']};
const BAD=/(^|[^\d])1 (jours|points|exercices|versets|prières|days|exercises|verses|answered prayers|días|puntos|ejercicios|versículos|oraciones)\b/;
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:390,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.route(/goatcounter|gc\.zgo|peerjs|identitytoolkit|firestore|googleapis/,r=>r.abort());
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);const d=new Date().toLocaleDateString('fr-CA'),t=Date.now();
 localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,bonus:-9,log:[{d,id:'Jean 3:16',ok:true,m:'fill',t}],pdays:[d],journal:[{id:'j2',t:'Pour Paul',d:t-9e7,a:t,r:'Oui'}]}))},L);
await p.goto(URL);await p.waitForTimeout(1100);
await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());me('bilan')});await p.waitForTimeout(500);
const t=await p.evaluate(()=>{return [...document.querySelectorAll('main .tile, main .gst')].map(e=>e.innerText.replace(/\s+/g,' ').trim()).join(' | ')});
for(const w of W[L])if(!t.includes(w))E.push(L+' attendu « '+w+' » · '+t);
const m=t.match(BAD);if(m)E.push(L+' pluriel avec 1 : « '+m[0].trim()+' »');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
