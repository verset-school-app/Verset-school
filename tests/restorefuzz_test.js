// Sécurité et robustesse de « Restaurer » : un code de sauvegarde abîmé ou piégé (clés __proto__ / on, prénom de 500 caractères
// avec du HTML, compteurs en texte, réponses et versets perso invalides) est accepté sans casser l'appli : rien n'est injecté
// dans la page, le prototype des objets reste intact, la connexion en ligne n'est pas remplacée et tous les écrans s'ouvrent
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const SC=JSON.parse(fs.readFileSync(__dirname+'/screens_test.js','utf8').match(/const SCREENS=(\[[^\]]*\])/)[1]);
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,120)));p.on('dialog',d=>{E.push('boîte de dialogue ouverte : '+d.message());d.dismiss()});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],on:{uid:'moi',em:''}})));
await p.goto(URL);await p.waitForTimeout(1000);
const evil='{"__proto__":{"pwned":1},"constructor":{"prototype":{"pwned":2}},"on":{"uid":"pirate"},"name":"'+'<img src=x onerror=alert(1)>'.repeat(20)+'","log":[null,1,"x",{"d":"2026-12-29","r":"Jean 3:16","ok":true,"t":1}],"mine":[{"ref":5},{"ref":"Moi 1:1","txt":"<b>gras</b>"}],"ptime":"x","goal":"7","journal":"abc","notes":[1],"mysth":{},"rec":[],"skin":{"a":1},"bad key!":1}';
await p.evaluate(()=>me('settings'));await p.waitForTimeout(400);
if(!await p.$('#restore')){await p.evaluate(()=>{for(const v of ['settings','reglages','prefs','more'])try{me(v);if(document.querySelector('#restore'))return}catch(e){}})}
if(!await p.$('#restore'))E.push('champ de restauration introuvable');
else{await p.fill('#restore',evil);for(let i=0;i<2;i++){await p.evaluate(()=>{const b=[...document.querySelectorAll('main button')].find(x=>/Restaurer|Toucher encore/.test(x.textContent));b&&b.click()});await p.waitForTimeout(400)}}
const r=await p.evaluate(()=>({pol:({}).pwned,uid:S.on&&S.on.uid,name:S.name,ptime:S.ptime,goal:S.goal,log:S.log.length,mine:S.mine.map(v=>v.ref),journal:Array.isArray(S.journal),notes:typeof S.notes,img:document.querySelectorAll('main img[src="x"]').length,bad:'bad key!' in S}));
if(r.pol!==undefined)E.push('prototype pollué');if(r.uid!=='moi')E.push('connexion remplacée : '+r.uid);if(typeof r.name!=='string'||r.name.length>40)E.push('prénom non coupé : '+String(r.name).length);
if(r.log!==1)E.push('réponses invalides gardées : '+r.log);if(JSON.stringify(r.mine)!=='["Moi 1:1"]')E.push('versets perso : '+JSON.stringify(r.mine));if(r.ptime!==0)E.push('minutes de prière : '+r.ptime);
if(r.goal!==3)E.push('objectif : '+r.goal);if(!r.journal||r.notes!=='object')E.push('journal ou notes du mauvais type');if(r.bad)E.push('clé invalide gardée');
for(const s of SC){await p.evaluate(c=>{try{eval(/\(/.test(c)?c:c+'()')}catch(e){setTimeout(()=>{throw e})}},s);await p.waitForTimeout(60);
 const inj=await p.evaluate(()=>document.querySelectorAll('img[src="x"],main b').length&&[...document.querySelectorAll('img[src="x"]')].length);if(inj)E.push(s+' : HTML du prénom injecté')}
if(errs.length)E.push('erreurs : '+[...new Set(errs)].slice(0,3).join(' | '));
console.log('ERRORS',JSON.stringify(E));await b.close()})()
