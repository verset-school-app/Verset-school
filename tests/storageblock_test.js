// Stockage bloqué : le choix de langue survit au rechargement (passé dans l'adresse) ;
// Stockage bloqué (navigation privée, données de site refusées) : l'appli s'ouvre, et le message dit que le navigateur
// bloque l'enregistrement, pas que la mémoire est pleine ; mémoire vraiment pleine : le message « mémoire pleine » reste ; 3 langues
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
const W={fr:[/bloque l'enregistrement/,/pleine/],en:[/blocking storage/,/full/i],es:[/bloquea el guardado/,/llena/i]};
(async()=>{const b=await chromium.launch(),E=[],skip=[];let n=0;
for(const L of ['fr','en','es'])for(const mode of ['throw','null','quota']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([L,mode])=>{window.__L=L;if(mode==='quota'){const st={'vs-lang':L,'verset-school':JSON.stringify({seen:true,name:'Ben',goal:3,log:[]})};
   Storage.prototype.getItem=function(k){return k in st?st[k]:null};Storage.prototype.setItem=function(k,v){if(k==='verset-school')throw new DOMException('full','QuotaExceededError');st[k]=String(v)}}
  else{const d=()=>{throw new DOMException('denied','SecurityError')};Object.defineProperty(window,'localStorage',mode==='throw'?{get:d,configurable:true}:{value:null,configurable:true})}},[L,mode]);
 await p.route(/goatcounter|gc\.zgo|peerjs|firebase|googleapis/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1500);
 // langue choisie dans l'appli : elle doit survivre au rechargement même sans stockage
 if(L!=='fr'&&mode!=='quota'){await Promise.all([p.waitForNavigation(),p.evaluate(L=>setLang(L),L)]);await p.waitForTimeout(1500)}
 const t=await p.evaluate(()=>new Promise(res=>{try{if(typeof LANG!=='undefined'&&LANG!==window.__L){}}catch(e){}save();setTimeout(()=>res([document.body.innerText,typeof LANG!=='undefined'?LANG:'?']),400)}));
 if(mode!=='quota'&&t[1]!==L){skip.push(L+' '+mode);await p.close();continue}n++;
 const [blk,full]=W[L];const ok=mode==='quota'?full.test(t[0])&&!blk.test(t[0]):blk.test(t[0])&&!full.test(t[0]);
 if(!ok)E.push(L+' '+mode+' : message attendu absent');if(errs.length)E.push(L+' '+mode+' erreurs : '+errs.slice(0,2).join(' | '));await p.close()}
if(n<9)E.push('trop peu de cas vérifiés : '+n);console.log('ERRORS',JSON.stringify(E),n,'cas',skip.join(','));await b.close()})()
