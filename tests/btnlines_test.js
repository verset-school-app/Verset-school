// Boutons de tous les écrans (Progrès compris) à 320 px, FR/EN/ES : texte sur 2 lignes au plus
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:320,height:740}});
await p.addInitScript(L=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}));if(L!=='fr')localStorage.setItem('vs-lang',L)},L);
await p.goto(URL);await p.waitForTimeout(1000);await p.evaluate(()=>document.querySelectorAll('.splash').forEach(e=>e.remove()));
const fns=await p.evaluate(()=>Object.getOwnPropertyNames(window).filter(f=>{try{return typeof window[f]==='function'&&window[f].length===0&&/^[a-z][A-Za-z]{2,}$/.test(f)&&window[f].toString().includes('render(')&&!/^(oActivate|oAccount|live|duel|oLive|oSync|oBackup|install|share|copy|save|load|boot|start|splash|tick|step|clear|reset|wipe|track)/.test(f)}catch(e){return false}}).concat(["me('bilan')","me('badges')","me('reglages')"]));
for(const f of fns){try{await p.evaluate(/\)$/.test(f)?f:f+'()')}catch(e){continue}await p.waitForTimeout(80);
 E.push(...await p.evaluate(([f,L])=>[...document.querySelectorAll('main .btn, main .seg button')].filter(x=>x.offsetWidth&&!x.closest('.tile')&&!x.closest('.dpick')).map(x=>{const cs=getComputedStyle(x);const lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.25;const lines=Math.round((x.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom))/lh);return lines>=3?L+' '+f+' '+lines+'L « '+x.textContent.slice(0,40)+' » w'+x.offsetWidth:null}).filter(Boolean),[f,L]))}
await p.close()}
console.log('ERRORS',JSON.stringify([...new Set(E)]));await b.close()})()
