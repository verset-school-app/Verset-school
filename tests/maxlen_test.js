// Champs de saisie : chacun a une longueur maximale (coller un très long texte ne fige plus l'appli) :
// recherche 100, réponses du rébus et des mots brouillés 40, « Écrire de mémoire » 1 500, journal 400, verset perso 1 500… ;
// les limites restent au-dessus des besoins réels (plus long verset, plus longue réponse)
const {chromium}=require('playwright');const fs=require('fs');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const SC=JSON.parse(fs.readFileSync(__dirname+'/screens_test.js','utf8').match(/const SCREENS=(\[[^\]]*\])/)[1]).concat(['addVerse()','rebusGame()','anagramGame()','write(all()[3])','openJournal(home)','duelHome()','groupHome()']);
const b=await chromium.launch(),E=new Set();let n=0;const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>E.add(e.message));
await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],journal:[{id:'j1',t:'Sujet',d:Date.now(),n:1}]}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
for(const s of SC){const code=/\(/.test(s)?s:s+'()';await p.evaluate(c=>{try{eval(c)}catch(e){}},code);await p.waitForTimeout(350);
 if(/anagramGame/.test(code))await p.evaluate(()=>{const bt=[...document.querySelectorAll('main button')].find(b=>/Commencer/.test(b.textContent));bt&&bt.click()});await p.waitForTimeout(100);
 const r=await p.evaluate(()=>[...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]),textarea')].map(e=>({id:e.id||e.getAttribute('aria-label'),m:e.maxLength})));
 r.forEach(x=>{n++;if(!(x.m>0))E.add(s+' : champ '+x.id+' sans longueur maximale')})}
// les limites laissent passer les vrais contenus
const need=await p.evaluate(()=>({verse:Math.max(...all().map(v=>v.txt.length)),anag:Math.max(...ANAG.map(a=>a[0].length)),rebus:Math.max(...REBUS.map(r=>r[1].length))}));
if(need.verse>1500)E.add('verset plus long que la limite');if(need.anag>40||need.rebus>40)E.add('réponse plus longue que la limite');
// coller un très long texte dans la recherche : tronqué et rapide
const t=await p.evaluate(async()=>{learn();await new Promise(x=>setTimeout(x,300));const i=document.querySelector('#q');i.focus();return 0});
await p.keyboard.insertText('Dieu a tant aimé le monde '.repeat(2000));await p.waitForTimeout(300);
const q=await p.evaluate(()=>document.querySelector('#q').value.length);if(q>100)E.add('recherche : '+q+' caractères acceptés');
if(n<10)E.add('trop peu de champs : '+n);
console.log('ERRORS',JSON.stringify([...E]),n);await b.close()})()
