// Quiz à réponse chiffrée : la bonne réponse n'est pas presque toujours la valeur « du milieu » (sinon il suffit d'écarter
// le plus petit et le plus grand nombre) : elle est la plus petite ou la plus grande dans 35 à 65 % des questions ;
// et les choix chiffrés (« Environ 3000 ») sont traduits en anglais et en espagnol
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];let info='';
for(const L of ['fr','en','es']){const p=await b.newPage();await p.addInitScript(L=>localStorage.setItem('vs-lang',L),L);await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
 await p.goto(URL);await p.waitForTimeout(1800);
 const r=await p.evaluate(()=>{let num=0,ext=0;const fr=[];QUIZ.flat().forEach(q=>{const o=q.slice(1,5);if(o.some(x=>/^Environ\b/.test(x)))fr.push(q[0]);
  const v=o.map(x=>parseFloat(String(x).replace(/[^0-9.]/g,'')));if(v.every(x=>!isNaN(x))){num++;const s=[...v].sort((a,b)=>a-b);if(v[0]===s[0]||v[0]===s[3])ext++}});return {num,ext,fr}});
 if(L==='fr'){info=r.ext+'/'+r.num;if(r.num<15)E.push('trop peu de questions chiffrées : '+r.num);else if(r.ext/r.num<.35||r.ext/r.num>.65)E.push('bonne réponse aux extrêmes : '+r.ext+' sur '+r.num)}
 else if(r.fr.length)E.push(L+' : choix restés en français : '+r.fr.slice(0,3).join(' | '));
 await p.close()}
console.log('ERRORS',JSON.stringify(E),info);await b.close()})()
