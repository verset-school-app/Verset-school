// Mots mêlés : la grille tient dans la hauteur de l'écran (on ne peut pas faire défiler en glissant dessus) sur téléphone, tablette
// en portrait et en paysage, et une fois défilée en haut elle est visible en entier ; sur téléphone, les cases gardent leur taille.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [w,hh] of [[390,800],[360,640],[820,1180],[1180,820],[1024,600]]){const p=await b.newPage({viewport:{width:w,height:hh}});p.on('pageerror',e=>E.push(e.message));
 await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))});
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);
 await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());mmGame()});await p.waitForTimeout(300);
 const r=await p.evaluate(()=>{const g=document.querySelector('.mmg');g.scrollIntoView({block:'start'});const a=g.getBoundingClientRect(),c=document.querySelector('.mmc').getBoundingClientRect();return {gh:a.height,gw:a.width,cell:c.width,vh:innerHeight,sq:Math.abs(c.width-c.height)<2,left:a.left,right:innerWidth-a.right}});
 if(r.gh>r.vh-60)E.push(w+'x'+hh+' : grille de '+Math.round(r.gh)+' px pour un écran de '+r.vh);
 if(w<=390&&r.cell<26)E.push(w+'x'+hh+' : cases trop petites ('+Math.round(r.cell)+' px)');
 if(!r.sq)E.push(w+'x'+hh+' : cases pas carrées');if(Math.abs(r.left-r.right)>40)E.push(w+'x'+hh+' : grille décentrée');
 await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
