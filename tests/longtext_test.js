// Textes écrits par l'utilisateur, très longs et sans espace (sujet de prière, réponse, note, verset personnel,
// référence), sur un petit téléphone (320 px) : rien ne sort de l'écran, en FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const X=n=>('Jérusalem'.repeat(60)).slice(0,n);
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:320,height:700}});p.on('pageerror',e=>E.push(L+' '+e.message.slice(0,100)));
await p.route(/goatcounter|gc\.zgo|peerjs|identitytoolkit|firestore|googleapis/,r=>r.abort());
await p.addInitScript(([L,a,b,c])=>{if(L!=='fr')localStorage.setItem('vs-lang',L);const d=new Date().toLocaleDateString('fr-CA'),now=Date.now();
 localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],notes:{'Jean 3:16':a},
  journal:[{id:'j1',t:a,d:now,n:1},{id:'j2',t:a,d:now-9e7,a:now,r:b}],
  mine:[{id:'m1',ref:'Jean 3:18',th:'Mes versets',txt:a,note:a},{id:'m2',ref:c,th:'Mes versets',txt:'Court',note:''}]}))},[L,X(400),X(300),X(60)]);
await p.goto(URL);await p.waitForTimeout(1100);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
for(const s of ['journal()','notesList()','verse(S.mine[0])','verse(S.mine[1])','verse(all().find(v=>v.id==="Jean 3:16"))','learn()','shareVerse(S.mine[0])']){
 try{await p.evaluate(s);await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{const W=innerWidth,bad=[],scrl=x=>{for(let c=x.parentElement;c&&c.tagName!=='MAIN';c=c.parentElement){const o=getComputedStyle(c).overflowX;if(o==='auto'||o==='scroll')return true}return false};
  document.querySelectorAll('main *').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&q.right>W+1&&getComputedStyle(e).position!=='fixed'&&!scrl(e))bad.push(e.tagName+'.'+e.className+' '+Math.round(q.right)+' «'+(e.textContent||'').slice(0,20)+'»')});return {sw:document.documentElement.scrollWidth,W,bad:bad.slice(0,3)}});
 if(r.sw>r.W||r.bad.length)E.push(L+' '+s+' '+JSON.stringify(r))}catch(e){E.push(L+' '+s+' X '+e.message.slice(0,80))}}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
