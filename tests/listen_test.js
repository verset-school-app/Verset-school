// Bouton Écouter : passe en « Arrêter » pendant la lecture, l'arrête d'un toucher, revient seul à la fin ;
// un seul bouton en lecture à la fois (Écouter puis Lentement) ; FR (fichier audio) et EN/ES (voix du téléphone)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));
 // lecture simulée : se termine quand on appelle window.__end()
 window.__plays=0;window.__end=()=>{};const P=HTMLMediaElement.prototype;P.play=function(){window.__plays++;window.__end=()=>{this.onended&&this.onended()};return Promise.resolve()};P.pause=function(){};
 if(window.speechSynthesis){speechSynthesis.speak=u=>{window.__plays++;window.__end=()=>{u.onend&&u.onend()}};speechSynthesis.cancel=()=>{}}},L);
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelectorAll('.splash').forEach(e=>e.remove());verse(all()[0])});await p.waitForTimeout(200);
const st=()=>p.evaluate(()=>[...document.querySelectorAll('button[data-say]')].map(x=>x.getAttribute('aria-pressed')+':'+[...x.querySelectorAll('span:not(.ic)')].filter(s=>!s.hidden).map(s=>s.textContent).join('')));
const btn=i=>p.locator('button[data-say]').nth(i);
if((await st()).length!==2)E.push(L+' boutons : '+JSON.stringify(await st()));
await btn(0).click();let s=await st();if(!s[0].startsWith('true:')||!/Arrêter|Stop|Detener/.test(s[0]))E.push(L+' pas en lecture : '+s);
await btn(0).click();s=await st();if(!s[0].startsWith('false:'))E.push(L+' ne s\'arrête pas : '+s);
await btn(0).click();await btn(1).click();s=await st();if(s[0].startsWith('true')||!s[1].startsWith('true'))E.push(L+' deux en lecture : '+s);
await p.evaluate(()=>window.__end());s=await st();if(s.some(x=>x.startsWith('true')))E.push(L+' ne revient pas à la fin : '+s);
if(await p.evaluate(()=>window.__plays)<3)E.push(L+' lecture non lancée');
// lecteur de la Bible (versets d'avant / d'après) : même bouton
await p.evaluate(()=>{const v=all().find(x=>x.ref==='Jean 3:16');bibleRead(v,1)});await p.waitForTimeout(300);
const rb=p.locator('main button[data-say]');if(await rb.count()!==1)E.push(L+' lecteur Bible : '+await rb.count()+' bouton(s) Écouter');else{await rb.click();if(await rb.getAttribute('aria-pressed')!=='true')E.push(L+' lecteur Bible : pas en lecture');await rb.click();if(await rb.getAttribute('aria-pressed')!=='false')E.push(L+' lecteur Bible : ne s\'arrête pas')}
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
