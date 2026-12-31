// Mots mêlés au clavier : les cases sont atteignables (une seule dans l'ordre de tabulation), les flèches déplacent le focus,
// Entrée sur la première puis la dernière lettre trouve le mot ; chaque étape est annoncée (zone d'état) ; grille entière au clavier
// jusqu'à « Bravo ! » ; libellés des cases traduits. FR/EN/ES.
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:[/Première lettre/,/Mot trouvé/,/Pas de mot/,/ligne 1, colonne 1/],en:[/First letter/,/Word found/,/No word/,/row 1, column 1/],es:[/Primera letra/,/Palabra encontrada/,/No hay palabra/,/fila 1, columna 1/]};
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' erreur : '+e.message));
 await p.addInitScript(L=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))},L);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());mmGame()});await p.waitForTimeout(300);
 const info=await p.evaluate(()=>({tab:[...document.querySelectorAll('main .mmc')].filter(x=>x.tabIndex===0).length,lab:document.querySelector('main .mmc').getAttribute('aria-label'),pl:(0,eval)('mmBuild(day()+"-mm")').pl.map(x=>({r:x.r,c:x.c,d:x.d,n:x.word.length}))}));
 if(info.tab!==1)E.push(L+' : '+info.tab+' cases dans l\'ordre de tabulation');if(!W[L][3].test(info.lab||''))E.push(L+' : libellé '+info.lab);
 const live=()=>p.evaluate(()=>[...document.querySelectorAll('main [aria-live]')].map(x=>x.textContent).join('|'));
 await p.focus('main .mmc');let pos=[0,0];
 const go=async(r,c)=>{while(pos[0]<r){await p.keyboard.press('ArrowDown');pos[0]++}while(pos[0]>r){await p.keyboard.press('ArrowUp');pos[0]--}while(pos[1]<c){await p.keyboard.press('ArrowRight');pos[1]++}while(pos[1]>c){await p.keyboard.press('ArrowLeft');pos[1]--}};
 const w0=info.pl[0];
 await go(w0.r,w0.c);await p.keyboard.press('Enter');if(!W[L][0].test(await live()))E.push(L+' : première lettre non annoncée');
 const fe=await p.evaluate(()=>document.activeElement.className);if(!/mmc/.test(fe))E.push(L+' : focus perdu après Entrée');
 await p.keyboard.press('Enter');// annule
 let k=0;for(const w of info.pl){await go(w.r,w.c);await p.keyboard.press('Enter');await go(w.r+w.d[0]*(w.n-1),w.c+w.d[1]*(w.n-1));await p.keyboard.press('Enter');await p.waitForTimeout(80);
  if(k===0&&!W[L][1].test(await live()))E.push(L+' : mot trouvé non annoncé : '+JSON.stringify((await live()).slice(0,100)));k++}
 await p.waitForTimeout(300);
 const fin=await p.evaluate(()=>{const a=document.activeElement;return {res:!!document.querySelector('main .result'),h1:a&&a.tagName==='H1'&&!!a.closest('.result')}});
 if(!fin.res)E.push(L+' : grille non terminée au clavier');else if(!fin.h1)E.push(L+' : focus pas sur le résultat');
 await p.close()}
for(const L of ['fr']){const p=await b.newPage();await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],sound:false}))});await p.route(/gc\.zgo|firebase|peerjs/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(x=>x.remove());mmGame()});await p.waitForTimeout(300);
 const bad=await p.evaluate(()=>{const P=(0,eval)('mmBuild(day()+"-mm")');const on=new Set();P.pl.forEach(x=>{for(let k=0;k<x.word.length;k++)on.add((x.r+x.d[0]*k)+','+(x.c+x.d[1]*k))});for(let r=0;r<P.N;r++)for(let c=0;c<P.N-1;c++)if(!on.has(r+','+c)&&!on.has(r+','+(c+1)))return [r,c];return null});
 if(bad){const cs=await p.$$('main .mmc');const N=Math.round(Math.sqrt(cs.length));await cs[bad[0]*N+bad[1]].focus();await p.keyboard.press('Enter');await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');await p.waitForTimeout(100);
  const l=await p.evaluate(()=>[...document.querySelectorAll('main [aria-live]')].map(x=>x.textContent).join('|'));if(!W.fr[2].test(l))E.push('fr : mauvais mot non annoncé : '+l.slice(0,100))}
 await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
