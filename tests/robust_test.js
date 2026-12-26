// Données de sauvegarde abîmées ou de mauvais type : l'appli démarre et tous les écrans s'ouvrent sans erreur
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch();const E=[];
const cases={json_casse:'{oops',nul:'null',tableau:'[]',nombre:'42',
 types_faux:JSON.stringify({seen:true,name:'x'.repeat(300),log:"x",lv:[],due:5,quiz:null,mine:{},journal:"a",pdays:7,mem:[],notes:3,ch:"z",facts:1,played:null,goal:"abc",look:{},skin:5,fsz:[],fsent:"x",group:5,pbd:[],ptime:"x",mystz:4,seenQ:3,prayed:"q",rtime:5}),
 dates_folles:JSON.stringify({seen:true,name:'Ben',log:[{d:'2099-01-01',n:5},{d:null}],goal:3,due:{'Jean 3:16':'nope'},lv:{'Inexistant 9:9':3}})};
for(const [k,v] of Object.entries(cases)){const p=await b.newPage({viewport:{width:390,height:800}});p.on('pageerror',e=>E.push(k+' : '+e.message.slice(0,100)));
 await p.addInitScript(v=>{if(!sessionStorage.getItem('x')){sessionStorage.setItem('x',1);localStorage.setItem('verset-school',v)}},v);
 await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('[class*=splash]').forEach(e=>e.remove()));
 const fns=k==='types_faux'?await p.evaluate(()=>Object.getOwnPropertyNames(window).filter(f=>{try{return typeof window[f]==='function'&&window[f].length===0&&/^[a-z][A-Za-z]{2,}$/.test(f)&&window[f].toString().includes('render(')&&!/^(oActivate|oAccount|live|duel|oLive|oSync|oBackup|install|share|copy|save|load|boot|start|splash|tick|step|clear|reset|wipe|track)/.test(f)}catch(e){return false}}).concat(["me('bilan')","me('badges')","me('reglages')"])):['home','learn','games','discover','me'];
 for(const f of fns){try{await p.evaluate(/\)$/.test(f)?f:f+'()')}catch(e){E.push(k+' '+f+' : '+e.message.slice(0,90))}await p.waitForTimeout(200)}
 if(k==='types_faux'){const n=await p.evaluate(()=>S.name.length);if(n>40)E.push('prénom non limité : '+n)}
 if(!await p.evaluate(()=>!!document.querySelector('main h1')))E.push(k+' : écran vide');await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
