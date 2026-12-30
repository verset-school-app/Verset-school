// Versets en anglais (King James) et en espagnol (Reina-Valera 1909) : les 301 textes sont comparés mot à mot à la source
// (tests/fixtures/kjv_rv1909.json), Psaumes compris (numérotation décalée de 1 ou 2) ; un verset cité en partie est marqué « extrait »
// comme en français, et la référence affichée suit la numérotation de la Bible de la langue
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const SRC=JSON.parse(fs.readFileSync(__dirname+'/fixtures/kjv_rv1909.json','utf8')).v;
const N=t=>String(t).normalize('NFC').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[¶\[\]]/g,'').replace(/^[\u0590-\u05ff]+\s*/,'').replace(/^[A-Z]+\.\s+/,'').replace(/\s+([;:!?,.])/g,'$1').replace(/\s+/g,' ').trim().toLowerCase();
(async()=>{const b=await chromium.launch(),E=[];let n=0;
for(const L of ['en','es']){const p=await b.newPage();await p.addInitScript(L=>localStorage.setItem('vs-lang',L),L);await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
 await p.goto(URL);await p.waitForTimeout(2000);
 const V=await p.evaluate(()=>all().filter(v=>v.th!=='Mes versets').map(v=>[v.id,v.txt,!!v.ex]));
 for(const [id,txt,ex] of V){const c=SRC[L][id];if(!c){E.push(L+' pas de source : '+id);continue}n++;const a=N(txt);let k=-1,part=false;
  c.forEach((s,i)=>{if(k>=0)return;const z=N(s);if(a===z)k=i;else if(i>0&&z.endsWith(a))k=i;/* titre du psaume compté dans le verset de la source */else if(z.includes(a.replace(/[.,;:]$/,''))){k=i;part=true}});
  if(k<0){E.push(L+' '+id+' : diffère de la source : '+txt.slice(0,70));continue}
  if(part&&!ex)E.push(L+' '+id+' : extrait non marqué');
  if(k>0){const m=id.match(/(\d+):(\d+)$/);const want=m[1]+':'+(+m[2]-k);
   await p.evaluate(id=>verse(all().find(x=>x.id===id)),id);await p.waitForTimeout(1000);const shown=await p.evaluate(()=>document.querySelector('main').textContent);
   if(!shown.includes(want))E.push(L+' '+id+' : référence affichée sans la numérotation '+want)}}
 await p.close()}
if(n<600)E.push('trop peu de versets : '+n);
console.log('ERRORS',JSON.stringify(E.slice(0,30)),n);await b.close()})()
