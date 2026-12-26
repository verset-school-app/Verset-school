// Contraste WCAG AA du texte sur les écrans principaux, en modes clair, sombre et nuit
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';const E=[];(async()=>{const b=await chromium.launch();
for(const mode of ['light','dark','night']){const p=await b.newPage({viewport:{width:390,height:800}});
await p.addInitScript(m=>{localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3,mode:m,theme:m}))},mode);
await p.goto(URL);await p.evaluate(()=>document.querySelectorAll('[class*=splash]').forEach(e=>e.remove()));await p.waitForTimeout(800);
const out=[];for(const f of ['home()','learn()','games()','discover()','me()',"me('reglages')"]){await p.evaluate(f);await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{const lum=c=>{const m=c.match(/[\d.]+/g).map(Number);const [r,g,b]=m.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
  const bgOf=e=>{while(e){const c=getComputedStyle(e).backgroundColor;const a=(c.match(/[\d.]+/g)||[]).map(Number);if(a.length>=3&&(a.length<4||a[3]>.9)&&!getComputedStyle(e).backgroundImage.includes('gradient'))return c;if(getComputedStyle(e).backgroundImage.includes('gradient'))return null;e=e.parentElement}return getComputedStyle(document.body).backgroundColor};
  const res=[];document.querySelectorAll('main *').forEach(e=>{if(!e.offsetParent)return;const t=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim().length>2).map(n=>n.textContent.trim()).join(' ');if(!t)return;const cs=getComputedStyle(e);if(+cs.opacity<1)return;const bg=bgOf(e);if(!bg)return;const fa=(cs.color.match(/[\d.]+/g)||[]).map(Number);if(fa.length>3&&fa[3]<1)return;
   const L1=lum(cs.color),L2=lum(bg),cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);const big=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.6&&+cs.fontWeight>=700);if(cr<(big?3:4.5))res.push(cr.toFixed(2)+' '+cs.color+' on '+bg+' «'+t.slice(0,30)+'»')});return [...new Set(res)].slice(0,8)});
 if(r.length)out.push(f+' '+JSON.stringify(r))}
E.push(...out.map(x=>mode+' '+x));await p.close()}console.log('ERRORS',JSON.stringify(E));await b.close()})()
