// Textes bibliques français : chaque texte de l'appli (301 versets, contextes et preuves des quiz, Prier avec la Bible,
// guide de prière) est comparé mot à mot, accents compris, à la Segond 1910 de la source UBS (tests/fixtures/lsg1910_ubs.json).
// Un verset cité en partie doit être marqué « (extrait) » ; un texte ne doit jamais déborder sur le verset voisin.
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const SRC=JSON.parse(fs.readFileSync(__dirname+'/fixtures/lsg1910_ubs.json','utf8')).v;
const N=t=>String(t).normalize('NFC').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[\u00a0\u202f]/g,' ').replace(/~/g,'').replace(/\s+([;:!?»,.])/g,'$1').replace(/\s+/g,' ').trim();
const cap=t=>t.charAt(0).toLowerCase()+t.slice(1),inn=(z,a)=>z.toLowerCase().includes(a.replace(/[.,;:]$/,'').toLowerCase());
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
await p.goto(URL);await p.waitForTimeout(1200);
const D=await p.evaluate(()=>({V:VERSES.map(v=>[v.ref,v.txt,!!v.ex]),R:REFTXT,P:PBV,G:PTXT}));let n=0,ex=0;
for(const [ref,txt,isEx] of D.V){const s=SRC[ref];if(!s){E.push('pas de source : '+ref);continue}n++;
 const a=cap(N(txt)),z=cap(N(s));if(a===z){if(isEx&&!/[,;:]$/.test(z))E.push(ref+' : marqué extrait mais complet');continue}
 if(inn(z,a)){ex++;if(!isEx)E.push(ref+' : extrait non marqué « (extrait) »');continue}
 E.push(ref+' : diffère de la source : '+N(txt).slice(0,80))}
for(const [nm,st] of [['contexte',D.R],['Prier avec la Bible',D.P],['guide de prière',D.G]])for(const [ref,txt] of Object.entries(st)){const s=SRC[ref];if(!s)continue;n++;
 const a=cap(N(txt)),z=cap(N(s));if(a===z||inn(z,a))continue;E.push(nm+' '+ref+' : diffère de la source : '+N(txt).slice(0,90))}
if(n<650)E.push('trop peu de textes vérifiés : '+n);
if(!('Jude 20-21' in D.P))E.push('Jude 20-21 absent de Prier avec la Bible');
console.log('ERRORS',JSON.stringify(E.slice(0,30)),E.length?E.length:'',n,ex);await b.close()})()
