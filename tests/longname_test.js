// Prénom, nom de groupe et nom d'ami très longs et sans espace, sur un petit téléphone (320 px) : aucun texte ne
// sort de l'écran (il passe à la ligne ; les rangées qui défilent à l'horizontale sont voulues), sur les écrans où ces noms s'affichent, en FR/EN/ES
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';(async()=>{const b=await chromium.launch();const out=[];
const N='Bartholoméeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'.slice(0,40),G='Groupedesjeunesdelégliseévangéliquedulundisoir'.slice(0,60);
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:320,height:700}});p.on('pageerror',e=>out.push(L+' ERR '+e.message));
await p.route(/goatcounter|gc\.zgo|peerjs|identitytoolkit|firestore|googleapis/,r=>r.abort());
await p.addInitScript(([L,N,G])=>{if(L!=='fr')localStorage.setItem('vs-lang',L);const d=new Date().toLocaleDateString('fr-CA');localStorage.setItem('verset-school',JSON.stringify({seen:true,name:N,goal:3,log:[{d,id:'Jean 3:16',ok:true,m:'fill',t:Date.now()}],group:{name:G,code:'ABC123',me:N},mine:[{id:'m1',ref:'Jean 3:18',th:'Mes versets',txt:'Celui qui croit',note:''}]}))},[L,N,G]);
await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
const scr=["home()","me()","me('reglages')","groupHome()","groupQuiz()","inviteScreen()","friendsHome()","journal()","shareVerse(all()[0])","verseImage(all()[0])","challenges()","learn()","duelHome()","me('badges')"];
for(const s of scr){try{await p.evaluate(s);await p.waitForTimeout(350);
 if(s==="friendsHome()"){await p.evaluate(N=>{const m=document.querySelector('main');m.append(oFriendRow({uid:'u',name:N},{name:N,streak:12,xp:1234,mast:44}))},N);await p.waitForTimeout(200)}
 const r=await p.evaluate(()=>{const W=innerWidth,bad=[];document.querySelectorAll('main *, .nav *').forEach(e=>{const q=e.getBoundingClientRect();const scrl=x=>{for(let c=x.parentElement;c&&c.tagName!=='MAIN';c=c.parentElement){const o=getComputedStyle(c).overflowX;if(o==='auto'||o==='scroll')return true}return false};if(q.width&&q.right>W+1&&getComputedStyle(e).position!=='fixed'&&!scrl(e))bad.push(e.tagName+'.'+e.className+' '+Math.round(q.right)+' «'+(e.textContent||'').slice(0,30)+'»')});return {sw:document.documentElement.scrollWidth,W,bad:bad.slice(0,4)}});
 if(r.sw>r.W||r.bad.length)out.push(L+' '+s+' '+JSON.stringify(r))}catch(e){out.push(L+' '+s+' X '+e.message.slice(0,80))}}
await p.close()}console.log('ERRORS',JSON.stringify(out));await b.close()})()
