// Écran de fin de jeu : à 0 point, pas de son de victoire ni de colombe qui s'envole (un son doux à la place) ;
// avec des points, la fête reste
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]})));
await p.goto(URL);await p.waitForTimeout(900);
const r=await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());const n={win:0,flip:0};const w=sfx.win,f=sfx.flip;sfx.win=()=>n.win++;sfx.flip=()=>n.flip++;
 const doves=()=>document.querySelectorAll('.fly').length;const out=[];
 for(const pts of [0,7]){n.win=n.flip=0;document.querySelectorAll('.fly').forEach(e=>e.remove());result('Fin','Ligne',pts,games,C.grape);out.push({pts,win:n.win,flip:n.flip,fly:doves()})}
 sfx.win=w;sfx.flip=f;return {out,reduce:typeof reduce!=='undefined'&&reduce}});
const [z,s]=r.out;if(z.win||z.fly)E.push('à 0 point : '+JSON.stringify(z));if(!z.flip)E.push('à 0 point, aucun son doux');
if(!s.win)E.push('avec des points, pas de son de victoire');if(!r.reduce&&!s.fly)E.push('avec des points, pas de colombe');
console.log('ERRORS',JSON.stringify(E));await b.close()})()
