// Textes copiés ou partagés (invitation de groupe, défi, témoignage, journal) : traduits en anglais et en espagnol, sans plantage.
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const FR=/\b(Rejoins|Chaque semaine|Je te lance|Semaine fidèle|pratiquer|Dieu a répondu|Mon journal|Je prie)\b|«\s/;
(async()=>{const b=await chromium.launch();const errs=[];for(const L of ['en','es']){const c=await b.newContext({...devices['Pixel 5']});const pg=await c.newPage();pg.on('pageerror',e=>errs.push(L+' '+e.message));
await pg.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Marie',goal:3,log:[],lv:{},due:{},plusPop:true,group:{code:'AB12',name:'Jeunes',me:'Marie'},journal:[{id:'j1',t:'Paix',d:Date.now(),n:1},{id:'j2',t:'Travail',d:Date.now(),n:2,a:Date.now(),r:'Oui'}]}));navigator.share=undefined},L);
await pg.goto(URL);await pg.waitForTimeout(1500);await pg.evaluate(()=>{document.querySelectorAll('[class*=splash]').forEach(e=>e.remove());window.__c=[];window.copy=t=>window.__c.push(t)});
const t=[];try{t.push(await pg.evaluate(()=>inviteText(S.group)))}catch(e){errs.push(L+' inviteText: '+e.message.split('\n')[0])}
await pg.evaluate(()=>{const x=challenges();const box=document.createElement('div');document.body.append(box);(Array.isArray(x)?x.flat(9):[x]).forEach(e=>e&&e.nodeType&&box.append(e));const f=[...box.querySelectorAll('button')].find(b=>/friend|amigo/i.test(b.textContent));f&&f.click();box.remove()});
await pg.evaluate(()=>journal());await pg.waitForTimeout(200);
await pg.evaluate(()=>{const b=[...document.querySelectorAll('main button.link')].find(x=>/journal|diario/i.test(x.textContent));b&&b.click()});
await pg.evaluate(()=>{const b=[...document.querySelectorAll('main .jcard button')].find(x=>/Share|Compartir|Tell|Contar|Testim/i.test(x.textContent));b&&b.click()});
t.push(...await pg.evaluate(()=>window.__c));
const dn=await pg.evaluate(()=>{try{return dName({m:'ref',t:5})}catch(e){return 'ERR '+e.message}});if(/Prière|ERR/.test(dn))errs.push(L+' nom du duel : '+dn);
const q=await pg.evaluate(L=>{const bad=[];for(const[k,v]of Object.entries(I18N.ui[L]||{}))if(L==='en'&&/[«»]/.test(v)||L==='es'&&/« | »/.test(v))bad.push(v.slice(0,40));return bad},L);if(q.length)errs.push(L+' guillemets : '+q.slice(0,3).join(' | '));
if(t.length<4)errs.push(L+' textes capturés : '+t.length);
t.forEach(x=>{if(FR.test(x))errs.push(L+' français restant : '+x.slice(0,90))});
await c.close()}
console.log('ERRORS',JSON.stringify(errs));await b.close()})()
