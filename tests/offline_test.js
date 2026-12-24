// Hors connexion (service worker) et sauvegarde/restauration du code de progression, journal de prière compris.
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['Pixel 5']});const pg=await c.newPage();pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>{if(!localStorage.getItem('verset-school'))localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Marie',goal:3,log:[],lv:{},due:{},journal:[{id:'j1',t:'Ma mère',d:1,n:2}],rec:{'Jean 3:16':90}}))});
await pg.goto(URL);await pg.evaluate(async()=>{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready});await pg.waitForTimeout(6000);await pg.reload();await pg.waitForTimeout(1500);
if(!await pg.evaluate(()=>!!navigator.serviceWorker.controller))errs.push('service worker inactif');
await c.setOffline(true);try{await pg.reload();await pg.waitForTimeout(2500)}catch(e){errs.push('hors ligne : '+e.message.slice(0,80))}
await pg.evaluate(()=>document.querySelectorAll('[class*=splash]').forEach(e=>e.remove()));
for(const f of ['home()','mystery()','openJournal()','me("bilan")','verse(VERSES[3])','games()']){const r=await pg.evaluate(f=>{try{(0,eval)(f);return document.querySelector('main h1')?'':'pas de titre'}catch(e){return 'ERR '+e.message}},f);if(r)errs.push('hors ligne '+f+': '+r)}
await c.setOffline(false);const code=await pg.evaluate(()=>JSON.stringify(S));
const c2=await b.newContext({...devices['Pixel 5']});const p2=await c2.newPage();p2.on('pageerror',e=>errs.push('restauration: '+e.message));
await p2.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Autre',goal:1,log:[],lv:{},due:{}})));await p2.goto(URL);await p2.waitForTimeout(1500);await p2.evaluate(()=>{document.querySelectorAll('[class*=splash]').forEach(e=>e.remove());me('reglages')});
await (await p2.$('main textarea')).fill(code);await p2.evaluate(()=>[...document.querySelectorAll('main button')].find(b=>/Restaurer/.test(b.textContent)).click());await p2.waitForTimeout(800);
const r=await p2.evaluate(()=>[S.name,(S.journal||[]).length,(S.rec||{})['Jean 3:16']].join('|'));if(r!=='Marie|1|90')errs.push('restauration incomplète : '+r);
console.log('ERRORS',JSON.stringify(errs));await b.close()})()
