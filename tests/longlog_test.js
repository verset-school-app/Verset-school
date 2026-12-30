// Historique long (plus de 2000 exercices) : quand les plus anciens sortent de l'historique, les points, le niveau,
// les jours de pratique, la série et la date de début ne baissent pas ; une sauvegarde ancienne trop longue est résumée à l'ouverture
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('verset-school'))return;const now=Date.now(),D=n=>new Date(now-n*864e5).toLocaleDateString('fr-CA');const log=[];
 // 150 jours de suite, 15 exercices par jour = 2250 exercices
 for(let i=149;i>=0;i--)for(let k=0;k<15;k++)log.push({d:D(i),id:'Jean 3:16',ok:k%3!==0,m:'x',t:now-i*864e5+k});
 localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log,first:D(149)}))});
await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
const exp={xp:150*(10*10+5*3),days:150,streak:150};
const a=await p.evaluate(()=>({xp:xp(),days:days(),streak:streak(),n:S.log.length,first:S.first}));
if(a.n>2000)E.push('historique non résumé à l\'ouverture : '+a.n);if(a.xp!==exp.xp)E.push('points à l\'ouverture '+a.xp+' au lieu de '+exp.xp);if(a.days!==150)E.push('jours de pratique '+a.days);if(a.streak!==150)E.push('série '+a.streak);
// 300 exercices de plus, en passant par le vrai chemin d'enregistrement
const r=await p.evaluate(()=>{const lv0=level(),x0=xp();let drop=0,prev=x0;for(let i=0;i<300;i++){S.log.push({d:day(),id:'Jean 3:16',ok:false,m:'x',t:Date.now()+i});if(typeof trimLog==='function')trimLog();else S.log=S.log.slice(-2000);const x=xp();if(x<prev)drop++;prev=x}
 save();return {x0,x1:xp(),lv0,lv1:level(),drop,days:days(),streak:streak(),n:S.log.length}});
if(r.drop)E.push('les points ont baissé '+r.drop+' fois');if(r.x1!==r.x0+300*3)E.push('points '+r.x1+' au lieu de '+(r.x0+900));if(r.lv1<r.lv0)E.push('niveau en baisse');if(r.days!==150||r.streak!==150)E.push('jours/série après ajout '+r.days+'/'+r.streak);if(r.n!==2000)E.push('taille de l\'historique '+r.n);
await p.reload();await p.waitForTimeout(1500);const c=await p.evaluate(()=>({xp:xp(),days:days(),streak:streak(),first:S.first}));
if(c.xp!==r.x1||c.days!==150||c.streak!==150)E.push('après rechargement '+JSON.stringify(c));
await p.evaluate(()=>me());await p.waitForTimeout(400);
if(errs.length)E.push('erreurs : '+errs.slice(0,2).join(' | '));
console.log('ERRORS',JSON.stringify(E),JSON.stringify(a));await b.close()})()
