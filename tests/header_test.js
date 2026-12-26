// En-têtes d'écran (titre + boutons) : rien ne se chevauche et le titre n'est pas coupé, FR/EN/ES, de 320 à 768 px, texte normal et agrandi
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const [L,w,z] of [['fr',320,1],['en',320,1],['es',320,1],['es',360,1],['fr',320,1.3],['es',320,1.3],['es',768,1]]){const p=await b.newPage({viewport:{width:w,height:740}});p.on('pageerror',e=>E.push(e.message.slice(0,100)));
await p.addInitScript(L=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));if(L!=='fr')localStorage.setItem('vs-lang',L)},L);
await p.goto(URL);await p.waitForTimeout(1000);await p.evaluate(z=>{document.querySelectorAll('.splash').forEach(e=>e.remove());document.documentElement.style.fontSize=(16*z)+'px'},z);
const fns=await p.evaluate(()=>Object.getOwnPropertyNames(window).filter(f=>{try{return typeof window[f]==='function'&&window[f].length===0&&/^[a-z][A-Za-z]{2,}$/.test(f)&&window[f].toString().includes('render(')&&!/^(oActivate|oAccount|live|duel|oLive|oSync|oBackup|install|share|copy|save|load|boot|start|splash|tick|step|clear|reset|wipe|track)/.test(f)}catch(e){return false}}).concat(["me('bilan')","me('badges')","me('reglages')"]));
for(const f of fns){try{await p.evaluate(/\)$/.test(f)?f:f+'()')}catch(e){continue}await p.waitForTimeout(80);
 E.push(...await p.evaluate(([f,L,w,z])=>{const o=[];document.querySelectorAll('main header.top').forEach(hd=>{const kids=[...hd.children].filter(k=>k.offsetWidth);
  for(let i=0;i<kids.length;i++)for(let j=i+1;j<kids.length;j++){const a=kids[i].getBoundingClientRect(),c=kids[j].getBoundingClientRect();const ox=Math.min(a.right,c.right)-Math.max(a.left,c.left),oy=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(ox>1&&oy>1)o.push(L+' '+w+' x'+z+' '+f+' : « '+kids[i].textContent.slice(0,20)+' » / « '+kids[j].textContent.slice(0,20)+' »')}
  const t=hd.querySelector('h1');if(t&&t.scrollWidth>t.clientWidth+1)o.push(L+' '+w+' x'+z+' '+f+' : titre coupé « '+t.textContent+' »')});return o},[f,L,w,z]))}
await p.close()}
console.log('ERRORS',JSON.stringify([...new Set(E)]));await b.close()})()
