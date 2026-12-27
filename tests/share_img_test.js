// Image de partage d'un verset : pour les 301 versets (FR/EN/ES) et des « Mes versets » extrêmes (1500 caractères,
// mot sans espace, référence longue), le texte reste dans l'image et ne touche pas le pied « VERSET SCHOOL »
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,mine:[
 {id:'m1',ref:'Psaume 119:1-24 (passage long)',th:'Mes versets',txt:('Heureux ceux qui sont intègres dans leur voie, Qui marchent selon la loi de l\'Éternel ! ').repeat(17).trim(),note:''},
 {id:'m2',ref:'Un très très long titre de référence pour tester la mise en page',th:'Mes versets',txt:'Mot https://exemple.org/un/lien/vraiment/tres/long/sans/aucun/espace/pour/voir/si/ca/deborde fin',note:''}]}))},L);
await p.goto(URL);await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const bad=[];for(const v of all()){await verseImage(v);const m=verseImage.last,bottom=m.top+m.lines*m.lh+50+46+62+34;
 if(m.top<60||bottom>1350-110||m.maxW>1080-180+2||m.refW>1080-180+2)bad.push(v.ref+' '+JSON.stringify(m));if(m.vname!==(v.th!=='Mes versets'))bad.push(v.ref+' : nom de traduction mal affiché')}return {n:all().length,bad:bad.slice(0,5)}});
if(r.n<303)E.push(L+' versets testés : '+r.n);r.bad.forEach(x=>E.push(L+' '+x));await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
