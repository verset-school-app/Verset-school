// Notes sous un verset : gardées même si on quitte l'écran tout de suite, si l'appli passe en arrière-plan,
// ou si on recharge juste après la frappe ; une note vidée est retirée ; longueur bornée
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage({viewport:{width:360,height:780}});p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))}});
const open=async()=>{await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());verse(all()[0])});await p.waitForTimeout(200)};
const stored=()=>p.evaluate(()=>{const v=all()[0];return (JSON.parse(localStorage.getItem('verset-school')).notes||{})[v.id]||''});
await p.goto(URL);await open();
// 1. on tape puis on quitte aussitôt l'écran
await p.locator('main textarea').first().pressSequentially('Question A',{delay:5});await p.evaluate(()=>home());
if(await p.evaluate(()=>S.notes[all()[0].id])!=='Question A')E.push('note perdue en quittant l\'écran');
// 2. l'appli passe en arrière-plan : écrit sur le téléphone sans attendre
await p.evaluate(()=>{verse(all()[0])});await p.waitForTimeout(100);await p.locator('main textarea').first().fill('Question B');
await p.evaluate(()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'));delete document.visibilityState});
if(await stored()!=='Question B')E.push('note pas écrite en arrière-plan : '+await stored());
// 3. on recharge juste après la frappe
await p.locator('main textarea').first().fill('Question C');await p.reload();await open();
const v=await p.evaluate(()=>document.querySelector('main textarea').value);if(v!=='Question C')E.push('note perdue au rechargement : '+v);
// 4. vidée puis quitter le champ : retirée
await p.locator('main textarea').first().fill('');await p.locator('main textarea').first().blur();if(await stored()!=='')E.push('note vide non retirée');
if(await p.evaluate(()=>document.querySelector('main textarea').maxLength)!==2000)E.push('pas de longueur maximale');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
