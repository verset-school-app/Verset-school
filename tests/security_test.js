// Sécurité côté appli : politique CSP présente et active, textes piégés affichés comme du texte, icône inconnue sans injection.
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const P='<img src=x onerror="window.__xss=1">';
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['Pixel 5']});const pg=await c.newPage();pg.on('pageerror',e=>errs.push(e.message.slice(0,120)));
await pg.addInitScript(P=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:P,goal:3,log:[],lv:{},due:{},plusPop:true,group:{code:'AB12',name:P,me:P},journal:[{id:'j1',t:P,d:Date.now(),n:1}],notes:{},mine:[]}))},P);
await pg.goto(URL);await pg.waitForTimeout(1500);
const meta=await pg.evaluate(()=>{const m=document.querySelector('meta[http-equiv="Content-Security-Policy"]');return m&&m.content});
if(!meta||!/object-src 'none'/.test(meta)||/script-src[^;]*'unsafe-inline'/.test(meta))errs.push('CSP absente ou trop large');
const blocked=await pg.evaluate(()=>new Promise(r=>{window.__inj=0;const s=document.createElement('script');s.textContent='window.__inj=1';document.body.append(s);setTimeout(()=>r(window.__inj===0),100)}));
if(!blocked)errs.push('un script injecté a été exécuté');
for(const f of ['home()','journal()','groupHome()','me()',"me('reglages')",'verse(all()[0])']){try{await pg.evaluate(f);await pg.waitForTimeout(250)}catch(e){errs.push(f+' '+e.message.slice(0,60))}}
await pg.evaluate(()=>{S.notes[all()[0].id]='<img src=x onerror="window.__xss=1">';verse(all()[0])});await pg.waitForTimeout(300);
await pg.goto(URL+'#groupe-ZZ99-'+encodeURIComponent(P));await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{const s=ic('<img src=x onerror="window.__xss=1">');document.body.append(s);return [window.__xss||0,document.querySelectorAll('img[src="x"]').length]});
await pg.waitForTimeout(300);const x=await pg.evaluate(()=>window.__xss||0);
if(x||r[1])errs.push('texte piégé interprété comme du code : '+JSON.stringify([x,r]));
console.log('ERRORS',JSON.stringify(errs));await b.close()})()
