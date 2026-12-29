// Nouvelle version : quand le service worker installé en arrière-plan prend la main, un bandeau « Nouvelle version prête »
// propose « Mettre à jour » (recharge) ou « Plus tard » ; rien à la toute première installation ; traduit ; ne cache pas
// la barre du bas ; tient sur un écran de 320 px. Partie réelle : un vrai service worker (sw.js) remplacé par une version
// plus récente sur ce même serveur local déclenche bien le bandeau.
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const c=await b.newContext({viewport:{width:320,height:640}});const p=await c.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))},L);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
await p.evaluate(()=>navigator.serviceWorker.dispatchEvent(new Event('controllerchange')));await p.waitForTimeout(200);
if(await p.$('.upd'))E.push(L+' : bandeau dès la première installation');
await p.evaluate(()=>navigator.serviceWorker.dispatchEvent(new Event('controllerchange')));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const u=document.querySelector('.upd');if(!u)return null;const n=document.querySelector('nav, .nav, .tabs');const a=u.getBoundingClientRect(),z=n&&n.getBoundingClientRect();
 return {txt:u.innerText,btn:!!u.querySelector('button.btn'),x:u.querySelector('.x')&&u.querySelector('.x').getAttribute('aria-label'),over:a.left<0||a.right>innerWidth,hit:z?(a.bottom>z.top&&a.top<z.bottom):false}});
if(!r){E.push(L+' : pas de bandeau');await c.close();continue}
const want={fr:['Nouvelle version prête','Mettre à jour','Plus tard'],en:['New version ready','Update','Later'],es:['Nueva versión lista','Actualizar','Más tarde']}[L];
if(!r.txt.includes(want[0])||!r.txt.includes(want[1]))E.push(L+' texte : '+r.txt);if(r.x!==want[2])E.push(L+' croix : '+r.x);
if(r.over)E.push(L+' : dépasse de l\'écran');if(r.hit)E.push(L+' : cache la barre du bas');
await p.evaluate(()=>navigator.serviceWorker.dispatchEvent(new Event('controllerchange')));if((await p.$$('.upd')).length!==1)E.push(L+' : bandeau en double');
await p.click('.upd .x');if(await p.$('.upd'))E.push(L+' : « Plus tard » ne ferme pas');
await p.evaluate(()=>navigator.serviceWorker.dispatchEvent(new Event('controllerchange')));await p.waitForTimeout(100);
let reloaded=false;p.on('framenavigated',f=>{if(f===p.mainFrame())reloaded=true});await p.click('.upd button.btn');await p.waitForTimeout(1200);if(!reloaded)E.push(L+' : « Mettre à jour » ne recharge pas');
await c.close()}
// Partie réelle avec un vrai service worker : copie de l'appli servie à part (localhost est un contexte sûr), puis sw.js remplacé
{const os=require('os'),path=require('path'),cp=require('child_process');const root=path.join(__dirname,'..');const dir=fs.mkdtempSync(path.join(os.tmpdir(),'vsupd-'));
for(const f of fs.readdirSync(root)){if(['.git','audio','out','tests','sources','node_modules'].includes(f))continue;fs.cpSync(path.join(root,f),path.join(dir,f),{recursive:true})}
const port=8790+Math.floor(Math.random()*100);const srv=cp.spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{cwd:dir,stdio:'ignore'});await new Promise(r=>setTimeout(r,1200));
const U='http://127.0.0.1:'+port+'/index.html';const c=await b.newContext();const p=await c.newPage();p.on('pageerror',e=>E.push('sw '+e.message));await c.route(/goatcounter|gc\.zgo/,r=>r.abort());
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]})));
try{await p.goto(U);await p.evaluate(async()=>{await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});await navigator.serviceWorker.ready});
for(let i=0;i<40&&!(await p.evaluate(()=>!!navigator.serviceWorker.controller));i++)await p.waitForTimeout(250);
await p.reload();await p.waitForTimeout(900);if(!(await p.evaluate(()=>!!navigator.serviceWorker.controller)))E.push('sw : pas de service worker actif');
await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));if(await p.$('.upd'))E.push('sw : bandeau sans nouvelle version');
const f=path.join(dir,'sw.js');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/verset-school-v\d+/,'verset-school-v99999'));
await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});
for(let i=0;i<60&&!(await p.$('.upd'));i++)await p.waitForTimeout(250);if(!(await p.$('.upd')))E.push('sw : pas de bandeau après la nouvelle version');
}finally{await c.close();srv.kill();fs.rmSync(dir,{recursive:true,force:true})}}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
