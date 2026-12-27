// Brouillons : un nouveau sujet de prière ou un nouveau verset en cours de frappe est gardé si on quitte l'écran
// (et après fermeture de l'appli) ; il disparaît une fois ajouté ; un brouillon abîmé ne casse rien
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage({viewport:{width:360,height:780}});p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,drafts:'abîmé'}))}});
const boot=async()=>{await p.waitForTimeout(900);await p.evaluate(()=>document.querySelectorAll('.splash').forEach(e=>e.remove()))};
await p.goto(URL);await boot();
// journal
await p.evaluate(()=>openJournal(()=>me()));await p.locator('#jtxt').fill('Pour mon frère');await p.evaluate(()=>home());
await p.evaluate(()=>openJournal(()=>me()));if(await p.locator('#jtxt').inputValue()!=='Pour mon frère')E.push('brouillon du journal perdu en quittant');
// verset
await p.evaluate(()=>addVerse());await p.locator('#ref').fill('Abdias 1:3');await p.locator('#txt').fill('Si quelqu\'un d\'entre vous manque de sagesse');await p.evaluate(()=>learn());
// fermeture de l'appli
await p.evaluate(()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
await p.reload();await boot();
await p.evaluate(()=>addVerse());if(await p.locator('#ref').inputValue()!=='Abdias 1:3'||!(await p.locator('#txt').inputValue()).startsWith('Si quelqu'))E.push('brouillon de verset perdu après fermeture');
await p.evaluate(()=>openJournal(()=>me()));if(await p.locator('#jtxt').inputValue()!=='Pour mon frère')E.push('brouillon du journal perdu après fermeture');
// ajout : le brouillon disparaît
await p.locator('main button.btn.block').first().click();await p.waitForTimeout(200);await p.evaluate(()=>document.querySelectorAll('.bdgpop').forEach(e=>e.remove()));
if(await p.evaluate(()=>S.journal.length)!==1)E.push('sujet pas ajouté');if(await p.locator('#jtxt').inputValue()!=='')E.push('brouillon du journal resté après ajout');
await p.evaluate(()=>addVerse());await p.locator('main section.card button.btn.block').click();await p.waitForTimeout(300);
if(await p.evaluate(()=>S.mine.length)!==1)E.push('verset pas ajouté');await p.evaluate(()=>addVerse());if(await p.locator('#ref').inputValue()!=='')E.push('brouillon de verset resté après ajout');
// modifier un verset existant ne reprend pas le brouillon
await p.locator('#ref').fill('Brouillon');await p.evaluate(()=>addVerse(S.mine[0]));if(await p.locator('#ref').inputValue()!=='Abdias 1:3')E.push('modifier reprend le brouillon');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
