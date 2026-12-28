// Aucun « null », « undefined » ou « NaN » visible, et aucun élément vide inséré dans la page (append/replaceChildren
// avec null : le navigateur l'écrit en toutes lettres), sur tous les écrans, en FR/EN/ES, mode enfant, appli vide, recherches
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';const fs=require('fs');
const src=fs.readFileSync(__dirname+'/screens_test.js','utf8');
const SCREENS=JSON.parse(src.match(/const SCREENS=(\[[^\]]*\])/)[1]);const VS=eval(src.match(/const VSCREENS=(\[[^\]]*\])/)[1]);
(async()=>{const b=await chromium.launch();const found=new Map();
for(const [L,mode] of [['fr',{}],['en',{}],['es',{}],['fr',{kids:true}],['en',{kids:true}],['fr',{empty:true}],['es',{empty:true}]]){const p=await b.newPage({viewport:{width:360,height:740}});p.on('dialog',d=>d.dismiss());
await p.route(/goatcounter|gc\.zgo|peerjs|identitytoolkit|firestore|googleapis/,r=>r.abort());
await p.addInitScript(([L,mode])=>{if(L!=='fr')localStorage.setItem('vs-lang',L);const d=new Date().toLocaleDateString('fr-CA');
 const st=mode.empty?{seen:true}:{seen:true,name:'Ben',goal:3,kids:!!mode.kids,log:[{d,id:'Jean 3:16',ok:true,m:'fill',t:Date.now()}],lv:{'Jean 3:16':2},mine:[{id:'m1',ref:'Jean 3:18',th:'Mes versets',txt:'Celui qui croit en lui',note:''}],journal:[{id:1,t:'Ma prière',d,ok:false}],group:{name:'Jeunes',code:'ABC123'}};
 localStorage.setItem('verset-school',JSON.stringify(st));
 window.__bad=[];for(const m of ['append','prepend','replaceChildren','before','after']){const o=Element.prototype[m];Element.prototype[m]=function(...a){if(a.some(x=>x===null||x===undefined||x===false||x===true))__bad.push(m+' '+new Error().stack.split('\n').slice(2,4).join(' | ').replace(/\s+/g,' '));return o.apply(this,a)}}},[L,mode]);
await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove()));
const run=async(nm,fn)=>{try{await p.evaluate(fn);await p.waitForTimeout(250);const r=await p.evaluate(()=>{const t=document.querySelector('main')?document.querySelector('main').innerText:'';const m=t.match(/.{0,30}\b(null|undefined|NaN)\b.{0,15}/);const b=__bad.splice(0);return {m:m&&m[0],b}});
 if(r.m)found.set(L+JSON.stringify(mode)+' '+nm+' TEXT '+r.m,1);for(const x of r.b)found.set('APPEND '+x.slice(0,220),(found.get('APPEND '+x.slice(0,220))||'')+' '+nm)}catch(e){}};
for(const s of SCREENS)await run(s,`typeof ${s}==="function"&&${s}()`);
for(const s of VS){await run(s+'(app)',`${s}(all().find(v=>v.id==="Jean 3:16")||all()[0])`);if(!mode.empty)await run(s+'(mine)',`${s}(S.mine[0])`)}
for(const q of ['zzqxw','Jean 3:18','Jean 3:1','amour','jn 3 16'])await run('search '+q,`learn();const i=document.getElementById("q");i.value=${JSON.stringify(q)};i.oninput()`);
await run('me badges',`me("badges")`);await run('me reglages',`me("reglages")`);await run('games mots',`games("mots")`);
await p.close()}
console.log('ERRORS',JSON.stringify([...found].map(([k,v])=>k+(v===1?'':' ← '+String(v).slice(0,80)))));await b.close()})()
