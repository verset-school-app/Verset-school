// La date du jour (série, objectif, semaine) donne exactement le même résultat qu'avant (AAAA-MM-JJ, heure locale),
// y compris aux changements de mois, d'année et d'heure d'été, dans plusieurs fuseaux ; et elle est rapide
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const tz of ['Europe/Paris','America/Port-au-Prince','Africa/Kinshasa','Pacific/Auckland']){const c=await b.newContext({timezoneId:tz});const p=await c.newPage();p.on('pageerror',e=>E.push(tz+' '+e.message));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3})));
await p.goto(URL);await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const bad=[];const ref=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('fr-CA')};for(let n=-400;n<=400;n++)if(day(n)!==ref(n))bad.push(n+':'+day(n)+'≠'+ref(n));
 const t=performance.now();for(let i=0;i<2000;i++)day(-(i%40));return {bad:bad.slice(0,3),ms:performance.now()-t}});
if(r.bad.length)E.push(tz+' '+r.bad.join(' '));if(r.ms>60)E.push(tz+' lent '+Math.round(r.ms)+' ms');
await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
