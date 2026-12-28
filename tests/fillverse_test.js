// « Mon verset » : « Prendre le texte dans la Bible » remplit le texte à partir de la référence tapée
// (complète, abrégée, avec plusieurs versets), dans la Bible de la langue ; sans référence ou verset inexistant :
// message traduit ; le verset s'ajoute ensuite normalement ; le bouton tient sur un petit écran
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const C={fr:[['Jean 3:18','Celui qui croit en lui'],['jn 3 18-19','Celui qui croit en lui','Et ce jugement c’est'],['Ps 91:3','Car c’est lui qui te délivre']],
 en:[['John 3:18','He that believeth on him'],['jn 3:18-19','He that believeth on him','And this is the condemnation']],
 es:[['Juan 3:18','El que en él cree'],['Salmos 91:3','Y él te librará']]};
const MSG={fr:["Écris d'abord la référence","Ce verset n'existe pas"],en:['First write the reference',"This verse doesn't exist"],es:['Primero escribe la referencia','Este versículo no existe']};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:320,height:640}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());addVerse()});
const fill=async r=>{await p.evaluate(r=>{const i=document.getElementById('ref');i.value=r;document.getElementById('txt').value=''},r);
 const ok=await p.evaluate(()=>{const b=[...document.querySelectorAll('main .card button')].find(x=>x.querySelector('.ic')&&/Bible|Biblia/.test(x.textContent));if(!b)return null;const R=b.getBoundingClientRect();b.click();return R.right<=innerWidth+1});
 await p.waitForTimeout(500);return [ok,await p.evaluate(()=>document.getElementById('txt').value),await p.evaluate(()=>document.querySelector('main .card p[aria-live]').textContent)]};
for(const [r,a,z] of C[L]){const [ok,t]=await fill(r);if(ok===null){E.push(L+' bouton absent');break}if(!ok)E.push(L+' bouton dépasse');if(!t.startsWith(a))E.push(L+' '+r+' → '+t.slice(0,40));if(z&&!t.includes(z))E.push(L+' '+r+' second verset absent')}
let [,t,m]=await fill('');if(t||!m.includes(MSG[L][0]))E.push(L+' vide : '+m);
[,t,m]=await fill(L==='fr'?'Jean 3:99':L==='en'?'John 3:99':'Juan 3:99');if(t||!m.includes(MSG[L][1]))E.push(L+' 3:99 : '+m);
await fill(C[L][0][0]);await p.evaluate(()=>[...document.querySelectorAll('main .card button.btn.block')].pop().click());await p.waitForTimeout(300);
const mine=await p.evaluate(()=>S.mine.map(v=>v.ref+'|'+v.txt.slice(0,10)));if(mine.length!==1)E.push(L+' ajout : '+mine);
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
