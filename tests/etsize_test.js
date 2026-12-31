// Étoiles de Bethléem : les 9 trous prennent la taille prévue (jusqu'à 440 px de grille) au lieu de rester tassés (~50 px par trou) ;
// la grille tient dans l'écran et sous la barre du bas, sur téléphone, petit téléphone, tablette portrait et paysage.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [w,hh,min] of [[390,800,80],[360,640,70],[820,1180,120],[1180,820,120],[1024,600,70]]){const p=await b.newPage({viewport:{width:w,height:hh}});p.on('pageerror',e=>E.push(e.message));
 await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))});
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);
 await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());etoilesGame()});await p.waitForTimeout(300);
 const r=await p.evaluate(()=>{const g=document.querySelector('.etgrid');g.scrollIntoView({block:'center'});const a=g.getBoundingClientRect(),c=g.firstElementChild.getBoundingClientRect(),nav=document.querySelector('nav');const nb=nav?nav.getBoundingClientRect().top:innerHeight;return {cell:c.width,sq:Math.abs(c.width-c.height)<2,gh:a.height,vh:innerHeight,over:a.bottom>nb+1&&a.height>nb,right:a.right<=innerWidth}});
 const k=w+'x'+hh;if(r.cell<min)E.push(k+' : trous de '+Math.round(r.cell)+' px');if(!r.sq)E.push(k+' : trous pas ronds');if(r.gh>r.vh-100)E.push(k+' : grille trop haute ('+Math.round(r.gh)+')');if(!r.right)E.push(k+' : déborde à droite');
 // en cours de partie, sans défiler : la dernière rangée n'est pas sous la barre du bas
 await p.evaluate(()=>{scrollTo(0,0);etoilesGame();const bt=[...document.querySelectorAll('main button')].find(x=>/^(Commencer|Jouer|C.est parti)/.test(x.textContent.trim()));bt&&bt.click()});await p.waitForTimeout(600);
 const q=await p.evaluate(()=>{const g=document.querySelector('.etgrid').getBoundingClientRect(),n=document.querySelector('nav');return {b:g.bottom,n:n?n.getBoundingClientRect().top:innerHeight}});
 if(q.b>q.n+1)E.push(k+' : dernière rangée sous la barre du bas ('+Math.round(q.b)+' > '+Math.round(q.n)+')');
 await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
