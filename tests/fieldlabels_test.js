// Champs de texte : chacun a un nom lu par le lecteur d'écran, traduit dans la langue choisie
// (groupe WhatsApp « colle les messages », boîte du code quand la copie automatique échoue)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const WANT={fr:['Messages du groupe à coller','Mon code de sauvegarde'],en:['Group messages to paste','My backup code'],es:['Mensajes del grupo para pegar','Mi código de copia de seguridad']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,group:{name:'Jeunes',code:'ABC123'}}))},L);
await p.goto(URL);await p.waitForTimeout(1200);
const names=await p.evaluate(async()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());const out={};
 groupHome();await new Promise(r=>setTimeout(r,300));const pa=document.getElementById('paste');out.paste=pa&&pa.getAttribute('aria-label');
 Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('non'))},configurable:true});document.execCommand=()=>false;
 const o=document.createElement('div');document.querySelector('main').append(o);copy('CODE-TEST',o);await new Promise(r=>setTimeout(r,300));const c=document.getElementById('copybox');out.copy=c&&c.getAttribute('aria-label');
 out.bare=[...document.querySelectorAll('main textarea,main input:not([type=checkbox]):not([type=hidden])')].filter(x=>!x.getAttribute('aria-label')&&!(x.id&&document.querySelector('label[for="'+x.id+'"]'))).map(x=>x.id||x.className);
 return out});
if(names.paste!==WANT[L][0])E.push(L+' paste '+names.paste);if(names.copy!==WANT[L][1])E.push(L+' copybox '+names.copy);if(names.bare.length)E.push(L+' sans nom '+names.bare);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
