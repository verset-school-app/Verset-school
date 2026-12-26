// Tous les champs de saisie de tous les écrans ont un nom lisible par TalkBack / VoiceOver
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:740}}),E=[];p.on('pageerror',e=>E.push(e.message.slice(0,100)));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3})));
await p.goto(URL);await p.waitForTimeout(1000);await p.evaluate(()=>document.querySelectorAll('.splash').forEach(e=>e.remove()));
const fns=await p.evaluate(()=>Object.getOwnPropertyNames(window).filter(f=>{try{return typeof window[f]==='function'&&window[f].length===0&&/^[a-z][A-Za-z]{2,}$/.test(f)&&window[f].toString().includes('render(')&&!/^(oActivate|oAccount|live|duel|oLive|oSync|oBackup|install|share|copy|save|load|boot|start|splash|tick|step|clear|reset|wipe|track)/.test(f)}catch(e){return false}}).concat(["me('bilan')","me('badges')","me('reglages')"]));
for(const f of fns){try{await p.evaluate(/\)$/.test(f)?f:f+'()')}catch(e){continue}await p.waitForTimeout(120);
 E.push(...await p.evaluate(f=>[...document.querySelectorAll('main input:not([type=hidden]),main textarea,main select')].filter(e=>!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')).map(e=>f+' : #'+(e.id||e.outerHTML.slice(0,40))),f))}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
