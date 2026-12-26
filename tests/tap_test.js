// Zones à toucher : tous les boutons et liens visibles font au moins 40 px (en comptant la zone élargie ::before)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:800}}),E=[];p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3})));
await p.goto(URL);await p.waitForTimeout(800);
const fns=await p.evaluate(()=>Object.getOwnPropertyNames(window).filter(k=>{try{return typeof window[k]==='function'&&window[k].length===0&&/^[a-z][A-Za-z]{2,}$/.test(k)&&window[k].toString().includes('render(')&&!/^(oActivate|oAccount|live|duel|oLive|oSync|oBackup|install|share|copy|save|load|boot|start|splash|tick|step|clear|reset|wipe|track)/.test(k)}catch(e){return false}}));
for(const f of [...fns.map(k=>k+'()'),"me('reglages')"]){try{await p.evaluate(f)}catch(e){continue}await p.waitForTimeout(250);
 const r=await p.evaluate(()=>[...document.querySelectorAll('main button,main a,main [role=button],main summary,main select')].filter(e=>e.offsetParent&&!e.closest('p,li,small,label')).map(e=>{const r=e.getBoundingClientRect(),b=getComputedStyle(e,'::before');let w=r.width,h=r.height;if(b.content!=='none'&&b.position==='absolute'){w-=(parseFloat(b.left)||0)+(parseFloat(b.right)||0);h-=(parseFloat(b.top)||0)+(parseFloat(b.bottom)||0)}return{w,h,k:(e.getAttribute('aria-label')||e.textContent).trim().slice(0,25)}}).filter(x=>x.w<39.5||x.h<39.5).map(x=>x.k+' '+Math.round(x.w)+'x'+Math.round(x.h)));
 if(r.length)E.push(f+' '+r.slice(0,3).join(' | '));await p.evaluate(()=>document.querySelectorAll('.sheet').forEach(x=>x.remove()))}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
