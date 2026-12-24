// Retour Android (historique) et touche Échap : depuis un exercice, un jeu ou le temps de prière, on revient à l'écran d'avant.
const {chromium,devices}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['Pixel 5']});const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'M',goal:3,log:[],lv:{},due:{},plusPop:true}))});await pg.goto(URL);await pg.waitForTimeout(1500);await pg.evaluate(()=>{document.querySelectorAll('[class*=splash]').forEach(e=>e.remove());window.checkBadges=()=>{}});
const CASES=[['verse(VERSES[3]);setTimeout(()=>fill(VERSES[3]),50)','v=>/1 Jean 4:19/.test(v)'],['games("mots");setTimeout(()=>rebusGame(),50)','v=>v==="Jeux"'],['prayerGuide();setTimeout(()=>prayTime(),50)','v=>v==="Découvrir"']];
for(const how of ['retour','echap'])for(const [open,ok] of CASES){await pg.evaluate(o=>(0,eval)(o),open);await pg.waitForTimeout(300);
 if(how==='retour'){await pg.mouse.click(5,300);await pg.waitForTimeout(100);await pg.goBack().catch(()=>{})}else{await pg.evaluate(()=>document.activeElement&&document.activeElement.blur());await pg.keyboard.press('Escape')}
 await pg.waitForTimeout(400);const h1=await pg.evaluate(()=>(document.querySelector('main h1')||{}).textContent||'');if(!(0,eval)(ok)(h1))errs.push(how+' '+open.split(';')[1]+' → '+h1)}
console.log('ERRORS',JSON.stringify(errs));await b.close()})()
