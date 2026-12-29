// Champ « Code ou pseudo de ton ami » (Mes amis) : le texte s'affiche tel qu'on le tape (un pseudo comme marie_92 n'est plus
// mis en majuscules), pas de majuscule automatique du clavier, un nom lisible par les lecteurs d'écran ; un code tapé en
// minuscules reste reconnu. Champs « Ton prénom » des groupes : nom lisible et remplissage automatique du prénom.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();p.on('pageerror',e=>E.push(e.message));
await p.route(/goatcounter|gc\.zgo|googleapis|firebase|identitytoolkit|peerjs/,r=>r.abort());
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],on:{code:'ABC123',uid:'u1'}})));
await p.goto(URL);await p.waitForTimeout(900);
const r=await p.evaluate(async()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());if(typeof ONLINE==='undefined'||!ONLINE)return {skip:'ONLINE'};
 try{friendsHome()}catch(e){}await new Promise(r=>setTimeout(r,500));const i=document.getElementById('fcode');if(!i)return {miss:1};i.value='marie_92';
 return {tt:getComputedStyle(i).textTransform,ac:i.getAttribute('autocapitalize'),al:i.getAttribute('aria-label'),code:oPickCode('k7pm2a')}});
if(r.skip||r.miss)E.push('champ introuvable '+JSON.stringify(r));else{if(r.tt==='uppercase')E.push('pseudo affiché en majuscules');if(['characters','words','sentences','on'].includes(r.ac))E.push('majuscule automatique : '+r.ac);if(!r.al)E.push('pas de nom pour le lecteur d\'écran');if(r.code!=='K7PM2A')E.push('code en minuscules non reconnu : '+r.code)}
const g=await p.evaluate(()=>{const out={};const src=[groupJoin,groupSetup].map(f=>String(f)).join('');for(const id of ['gme2','gme3']){const m=src.includes('id:"'+id+'"');out[id]=m}return out}).catch(()=>null);
const src=require('fs').readFileSync(__dirname+'/../sources/app.js','utf8');for(const id of ['gme2','gme3']){const m=src.match(new RegExp('h\\("input",\\{id:"'+id+'"[^}]*\\}'));if(!m)E.push(id+' introuvable');else{if(!/aria-label/.test(m[0]))E.push(id+' sans nom');if(!/autocomplete:"given-name"/.test(m[0]))E.push(id+' sans remplissage du prénom')}}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
