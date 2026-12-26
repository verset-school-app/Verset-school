/* Polices hébergées sur le site (fonts/) : Nunito et Literata chargées sans aucune requête vers Google, et gardées hors connexion.
   Lancer : node tests/fonts_test.js (serveur local sur VS_URL) */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html',ROOT=path.join(__dirname,'..'),errs=[];
(async()=>{const b=await chromium.launch(),c=await b.newContext(),pg=await c.newPage();const ext=[];
 pg.on('request',r=>{if(/fonts\.(googleapis|gstatic)\.com/.test(r.url()))ext.push(r.url())});pg.on('pageerror',e=>errs.push('page: '+e.message));
 const bad=[];pg.on('response',r=>{if(/\/fonts\//.test(r.url())&&!r.ok())bad.push(r.url()+' '+r.status())});
 await pg.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Test',log:[],goal:3})));
 await pg.goto(URL);await pg.waitForTimeout(1500);
 const st=await pg.evaluate(async()=>{await document.fonts.ready;const used=[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/['"]/g,''));
  return {used:[...new Set(used)],nun:document.fonts.check('800 16px Nunito'),lit:document.fonts.check('500 16px Literata')}});
 if(!st.used.includes('Nunito'))errs.push('Nunito non chargée : '+JSON.stringify(st));
 await pg.evaluate(()=>{const v=all()[0];verse(v)});await pg.waitForTimeout(800);
 const lit=await pg.evaluate(async()=>{await document.fonts.ready;return [...document.fonts].some(f=>/Literata/.test(f.family)&&f.status==='loaded')});if(!lit)errs.push('Literata non chargée sur un verset');
 if(ext.length)errs.push('requête vers Google Fonts : '+ext[0]);if(bad.length)errs.push('police introuvable : '+bad[0]);
 const sw=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8');for(const f of fs.readdirSync(path.join(ROOT,'fonts')).filter(f=>f.endsWith('.woff2'))){if(!sw.includes('"./fonts/'+f+'"'))errs.push('sw.js : '+f+' pas en cache')}
 if(/googleapis\.com\/css|gstatic/.test(fs.readFileSync(path.join(ROOT,'index.html'),'utf8')))errs.push('index.html cite encore Google Fonts');
 for(const f of ['OFL-nunito.txt','OFL-literata.txt'])if(!fs.existsSync(path.join(ROOT,'fonts',f)))errs.push('licence manquante '+f);
 console.log('ERRORS',JSON.stringify(errs));await b.close()})().catch(e=>{console.log('ERRORS',JSON.stringify([String(e).slice(0,300)]));process.exit(1)})
