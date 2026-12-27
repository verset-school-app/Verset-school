// Memory : compteur « paires · essais » visible et traduit, bord rouge sur deux cartes différentes,
// toucher une 3e carte retourne tout de suite la paire ratée, partie complète jusqu'au résultat (FR/EN/ES)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const W={fr:/^\d+\/\d+ paires? · \d+ essais?$/,en:/^\d+\/\d+ pairs? · \d+ (try|tries)$/,es:/^\d+\/\d+ parejas? · \d+ intentos?$/};
for(const L of ['fr','en','es']){const p=await b.newPage({viewport:{width:360,height:740}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL);await p.waitForTimeout(900);
await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());memPlay('Paix',0)});
await p.waitForTimeout(300);
const cnt=()=>p.evaluate(()=>document.querySelector('main .mcount').textContent);
if(!W[L].test(await cnt()))E.push(L+' compteur '+await cnt());
// les cartes, groupées par verset grâce au texte affiché (référence ↔ début du verset)
const pairs=await p.evaluate(()=>{const bs=[...document.querySelectorAll('main .mc')];const g={};bs.forEach((x,k)=>{const t=x.querySelector('.fa').textContent;const v=all().find(v=>TB(v.ref)===t||t===v.ref)||all().find(v=>{const w=(typeof VT!=='undefined'&&VT[LANG]&&VT[LANG][v.id])||v.txt;return t.replace('…','').trim()&&(w.startsWith(t.replace('…','').trim())||v.txt.startsWith(t.replace('…','').trim()))});const id=v?v.ref:'?'+k;(g[id]=g[id]||[]).push(k)});return Object.values(g)});
if(pairs.some(x=>x.length!==2)){E.push(L+' paires introuvables '+JSON.stringify(pairs));await p.close();continue}
const mc=p.locator('main .mc');
// erreur : deux cartes de paires différentes
await mc.nth(pairs[0][0]).click();await mc.nth(pairs[1][0]).click();await p.waitForTimeout(100);
const miss=await p.evaluate(()=>document.querySelectorAll('main .mc.miss').length);if(miss!==2)E.push(L+' bord rouge '+miss);
// une 3e carte retourne tout de suite la paire ratée
await mc.nth(pairs[2][0]).click();await p.waitForTimeout(80);
const st=await p.evaluate(()=>({open:document.querySelectorAll('main .mc.open').length,miss:document.querySelectorAll('main .mc.miss').length}));if(st.open!==1||st.miss)E.push(L+' 3e carte '+JSON.stringify(st));
await mc.nth(pairs[2][1]).click();await p.waitForTimeout(500);
for(const [a,c] of pairs.slice(0,2).concat(pairs.slice(3))){await mc.nth(a).click();await mc.nth(c).click();await p.waitForTimeout(450)}
const done=await p.evaluate(()=>document.querySelectorAll('main .mc.done').length);if(done!==pairs.length*2)E.push(L+' trouvées '+done);
if(!/^(\d+)\/\1 /.test(await cnt()))E.push(L+' compteur final '+await cnt());
await p.waitForTimeout(900);if(!await p.evaluate(()=>!!document.querySelector('main .result')))E.push(L+' pas de résultat');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
