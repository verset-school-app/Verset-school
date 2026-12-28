// Recherche « Jean 3:1 » : la liste montre Jean 3:16 (début de référence), mais le bouton « Lire dans la Bible ·
// Jean 3:1 » permet de lire le vrai Jean 3:1 ; pas de bouton quand le verset cherché est déjà dans la liste
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const C={fr:[['Jean 3:1','Mais il y eut un homme',true],['Jean 3:16',null,false]],en:[['John 3:1','There was a man',true],['John 3:16',null,false]],es:[['Juan 3:1','Y Había un hombre',true],['Juan 3:16',null,false]]};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());learn()});
for(const [q,want,btn] of C[L]){await p.evaluate(q=>{const i=document.getElementById('q');i.value=q;i.oninput()},q);await p.waitForTimeout(80);
 const st=await p.evaluate(()=>({n:document.querySelectorAll('main .stack .item').length,b:!![...document.querySelectorAll('main .stack button')].find(x=>x.querySelector('.ic')&&/Bible|Biblia/.test(x.textContent))}));
 if(st.n<1)E.push(L+' '+q+' liste vide');if(st.b!==btn)E.push(L+' '+q+' bouton '+st.b);
 if(btn&&st.b){await p.evaluate(()=>[...document.querySelectorAll('main .stack button')].find(x=>x.querySelector('.ic')&&/Bible|Biblia/.test(x.textContent)).click());await p.waitForTimeout(600);
  const t=await p.evaluate(()=>{const v=document.querySelector('.vhero .verse');return v&&v.textContent});if(!t||!t.startsWith(want))E.push(L+' '+q+' → '+t);await p.evaluate(()=>learn())}}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
