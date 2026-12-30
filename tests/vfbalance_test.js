// Vrai ou faux équilibré : chaque partie (solo ou duel) a 10 affirmations différentes dont 4 à 6 vraies ;
// répondre toujours « Vrai » ne rapporte pas plus de 6 sur 10 ; en duel, la même graine donne les mêmes questions aux deux joueurs
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());
await p.addInitScript(()=>localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[]})));await p.goto(URL);await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const o={bad:[],max:0,sum:0,n:0};
 for(let i=0;i<300;i++){const s=vfPick(shuffle),t=s.filter(x=>x[1]==="1").length;if(s.length!==10||new Set(s.map(x=>x[0])).size!==10)o.bad.push('solo : '+s.length+' affirmations');if(t<4||t>6)o.bad.push('solo : '+t+' vraies');o.max=Math.max(o.max,t);o.sum+=t;o.n++}
 for(let i=0;i<60;i++){const a=dSet({m:'vf',t:-1},'graine'+i),c=dSet({m:'vf',t:-1},'graine'+i),t=a.filter(x=>x.good==='Vrai').length;
  if(JSON.stringify(a)!==JSON.stringify(c))o.bad.push('duel : questions différentes pour la même graine');if(a.length!==10||t<4||t>6)o.bad.push('duel : '+a.length+' questions, '+t+' vraies')}
 return o});
if(r.bad.length)E.push(...[...new Set(r.bad)].slice(0,5));if(r.sum/r.n>5.5)E.push('moyenne de vraies trop haute : '+(r.sum/r.n).toFixed(2));
await p.evaluate(()=>trueFalse());await p.waitForTimeout(500);
const opts=await p.evaluate(()=>[...document.querySelectorAll('main button')].map(b=>b.textContent.trim()).filter(t=>/^[AB]?(Vrai|Faux)$/.test(t)));if(opts.length!==2)E.push('écran Vrai ou faux : boutons '+JSON.stringify(opts));
if(errs.length)E.push('erreurs : '+errs.slice(0,2).join(' | '));
console.log('ERRORS',JSON.stringify(E),(r.sum/r.n).toFixed(2));await b.close()})()
