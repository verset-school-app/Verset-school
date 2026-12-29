// Lecture des versets quand le fichier audio pose problème :
// 1) réseau très lent (le fichier ne charge jamais, sans erreur) : la voix du téléphone prend le relais au bout de 7 s,
//    sur l'écran du verset et en mode écoute ;
// 2) pas de voix de secours sur le téléphone : message, et le bouton repasse de « Arrêter » à « Écouter » ;
// 3) mode écoute sans fichier ni voix : la lecture se met en pause au lieu d'enchaîner tous les versets ;
// 4) mode écoute sans fichier : chaque verset lu une seule fois par la voix de secours, puis le suivant ;
// 5) musique de prière qui ne charge jamais : la nappe jouée par l'appli prend le relais au bout de 7 s
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
const mk=async(mode,speech)=>{const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.on('pageerror',e=>E.push(mode+' '+e.message));
 await p.addInitScript(sp=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}));window.__sp=[];
  if(sp==='none'){try{delete Window.prototype.speechSynthesis}catch(e){}try{delete window.speechSynthesis}catch(e){}window.SpeechSynthesisUtterance=undefined;delete window.SpeechSynthesisUtterance}
  else{window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speak(u){window.__sp.push(u.text);setTimeout(()=>{if(sp==='err'){u.onerror&&u.onerror({error:'synthesis-failed'})}else u.onend&&u.onend()},150)},cancel(){},pause(){},resume(){},getVoices(){return[]},speaking:false}})}},speech);
 await p.route(/\/audio\/(?!louange).*\.mp3/,r=>{if(mode==='hang')return;r.fulfill({status:404,body:''})});
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
 await p.goto(URL);await p.waitForTimeout(1100);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));return {c,p}};
// 1a. écran du verset, réseau bloqué
{const {c,p}=await mk('hang','ok');await p.evaluate(()=>verse(all()[3]));await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('button[data-say]').click());await p.waitForTimeout(2500);
 const early=await p.evaluate(()=>window.__sp.length);await p.waitForTimeout(6000);
 const r=await p.evaluate(()=>({n:window.__sp.length,pr:document.querySelector('button[data-say]').getAttribute('aria-pressed')}));
 if(early)E.push('verset : voix de secours trop tôt');if(r.n!==1)E.push('verset réseau lent : voix de secours '+r.n+' fois');if(r.pr!=='false')E.push('verset réseau lent : bouton resté sur Arrêter');await c.close()}
// 1b. mode écoute, réseau bloqué
{const {c,p}=await mk('hang','ok');await p.evaluate(()=>listenPlay('Amour',all().filter(v=>v.th==='Amour').slice(0,3)));await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('.lsplay').click());await p.waitForTimeout(8500);
 const n=await p.evaluate(()=>window.__sp.length);if(n<1)E.push('mode écoute réseau lent : aucune voix de secours');await p.evaluate(()=>{try{document.querySelector('.lsplay').click()}catch(e){}});await c.close()}
// 2. pas de voix de secours
{const {c,p}=await mk('404','none');await p.evaluate(()=>verse(all()[3]));await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('button[data-say]').click());await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>({pr:document.querySelector('button[data-say]').getAttribute('aria-pressed'),t:(document.querySelector('.toast')||{}).textContent||''}));
 if(r.pr!=='false')E.push('sans voix : bouton resté sur Arrêter');if(!/Audio indisponible/.test(r.t))E.push('sans voix : pas de message « '+r.t+' »');await c.close()}
// 3. mode écoute, fichier absent et voix en erreur
{const {c,p}=await mk('404','err');const vs=await p.evaluate(()=>{window.__vs=all().filter(v=>v.th==='Amour').slice(0,6);listenPlay('Amour',window.__vs);return 6});await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('.lsplay').click());await p.waitForTimeout(5000);
 const n=await p.evaluate(()=>window.__sp.length);if(n>1)E.push('mode écoute en erreur : '+n+' versets enchaînés au lieu de la pause');if(n<1)E.push('mode écoute en erreur : voix jamais essayée');await c.close()}
// 4. mode écoute, fichier absent, voix de secours qui marche : les versets s'enchaînent, chacun lu une seule fois
{const {c,p}=await mk('404','ok');await p.evaluate(()=>{listenPlay('Amour',all().filter(v=>v.th==='Amour').slice(0,4))});await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('.lsplay').click());await p.waitForTimeout(9000);
 const sp=await p.evaluate(()=>window.__sp);if(sp.length<2)E.push('mode écoute voix de secours : ne passe pas au verset suivant ('+sp.length+')');if(new Set(sp).size!==sp.length)E.push('mode écoute : un verset lu deux fois de suite');await c.close()}
// 5. musique de prière : fichier qui ne charge jamais → la nappe jouée par l'appli prend le relais au bout de 7 s
{const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.on('pageerror',e=>E.push('musique '+e.message));
 await p.addInitScript(()=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]}))});
 await p.route(/louange\.mp3/,r=>{});await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
 await p.goto(URL);await p.waitForTimeout(1100);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());padStart()});
 const m1=await p.evaluate(()=>PAD.mode);await p.waitForTimeout(8000);const m2=await p.evaluate(()=>({mode:PAD.mode,on:PAD.on}));
 if(m1!=='file')E.push('musique : pas de fichier essayé ('+m1+')');if(m2.mode!=='synth'||!m2.on)E.push('musique réseau lent : pas de relais '+JSON.stringify(m2));
 await p.evaluate(()=>padStop(0));await c.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
