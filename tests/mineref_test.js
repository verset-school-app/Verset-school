// « Mes versets » : un verset ajouté avec une référence tapée librement dans la langue (« John 3:18 », « jn 3.18 »,
// « Juan 3:18-19 ») a les flèches de lecture dans la Bible, qui partent du bon endroit ; une référence inconnue n'en a pas
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const C={fr:[['jn 3.18','Jean 3:19','Jean 3:17'],['Jean 3:18-19','Jean 3:20','Jean 3:17']],en:[['John 3:18','John 3:19','John 3:17'],['jn 3:18','John 3:19','John 3:17']],es:[['Juan 3:18-19','Juan 3:20','Juan 3:17'],['jn 3:18','Juan 3:19','Juan 3:17']]};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){for(const [ref,nx,pv] of C[L]){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(([L,ref])=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,mine:[{id:'m1',ref,th:'Mes versets',txt:'un deux trois quatre',note:''},{id:'m2',ref:'Livre inconnu 3:4',th:'Mes versets',txt:'un deux trois',note:''}]}))},[L,ref]);
await p.goto(URL);await p.waitForTimeout(900);
const go=async(id,d)=>{await p.evaluate(()=>document.querySelectorAll('.splash').forEach(e=>e.remove()));await p.evaluate(id=>verse(S.mine.find(v=>v.id===id)),id);await p.waitForTimeout(150);
 const n=await p.evaluate(d=>{const b=document.querySelector('.vnav.'+d);if(!b)return null;b.click();return 1},d);if(!n)return null;await p.waitForTimeout(700);
 return p.evaluate(()=>{const h=document.querySelector('.vhero p[style]');return h&&h.textContent.split(' · ')[0]})};
const a=await go('m1','next');if(a!==nx)E.push(L+' '+ref+' suivant → '+a);
const c=await go('m1','prev');if(c!==pv)E.push(L+' '+ref+' précédent → '+c);
if(await go('m2','next')!==null)E.push(L+' flèches sur une référence inconnue');
await p.close()}}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
