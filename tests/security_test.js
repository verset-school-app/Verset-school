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
// Code de restauration : la clé de connexion en ligne n'est jamais copiée, et un code collé ne remplace ni l'identité ni le prototype.
const bk=await pg.evaluate(async()=>{S.on={uid:'U1',rt:'SECRET-TOKEN',code:'K7PM2Q'};save();let got='';window.copy=t=>{got=t};me('reglages');await new Promise(r=>setTimeout(r,300));const btn=[...document.querySelectorAll('main button')].find(x=>/Copier mon code/.test(x.textContent));btn&&btn.click();
 const inp=[...document.querySelectorAll('main textarea, main input')].find(x=>x.closest('section')&&x.closest('section').contains(btn));
 const evil='{"log":[],"mine":[],"name":"Pirate","on":{"uid":"ATTACKER","rt":"EVIL"},"__proto__":{"polluted":1}}';
 if(inp){inp.value=evil;const rb=[...document.querySelectorAll('main button')].find(x=>/^Restaurer$/.test(x.textContent.trim()));rb&&rb.click()}
 await new Promise(r=>setTimeout(r,300));return [got.includes('SECRET-TOKEN'),!!btn,!!inp,S.on&&S.on.uid,S.name,({}).polluted,S.polluted]});
if(bk[0])errs.push('la clé de connexion est copiée dans le code de restauration');
if(!bk[1]||!bk[2])errs.push('écran de restauration introuvable : '+JSON.stringify(bk));
else{if(bk[3]!=='U1')errs.push('un code collé a remplacé l identité en ligne : '+bk[3]);if(bk[4]!=='Pirate')errs.push('la restauration ne marche plus : '+bk[4]);if(bk[5]||bk[6])errs.push('pollution du prototype')}
const sw=require('fs').readFileSync(require('path').join(__dirname,'..','sw.js'),'utf8');if(/includes\("fonts\.g"\)/.test(sw))errs.push('sw.js : filtre des polices trop large');
console.log('ERRORS',JSON.stringify(errs));await b.close()})()
