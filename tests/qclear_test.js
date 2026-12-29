// Recherche : bouton × (44 px, libellé traduit) visible seulement quand le champ n'est pas vide ; il vide le champ,
// remet la liste complète et garde le clavier sur le champ ; le texte tapé ne
// passe pas sous le bouton ; FR/EN/ES, 320 px grand texte
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];const LB={fr:'Effacer la recherche',en:'Clear search',es:'Borrar la búsqueda'};
for(const L of ['fr','en','es'])for(const [w,fs] of [[320,'xl'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:800}});p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(([L,fs])=>{localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',goal:3,log:[],fsz:fs}))},[L,fs]);
await p.route(/goatcounter|gc\.zgo/,r=>r.abort());await p.goto(URL);await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelectorAll('.splash,.bdgpop').forEach(e=>e.remove());learn()});await p.waitForTimeout(600);
const st=()=>p.evaluate(()=>{const c=document.querySelector('.search .qclr'),q=document.getElementById('q');if(!c)return null;const r=c.getBoundingClientRect(),qr=q.getBoundingClientRect(),cs=getComputedStyle(q);return {vis:!c.hidden&&r.width>0,w:r.width,h:r.height,lab:c.getAttribute('aria-label'),inside:r.right<=qr.right+1&&r.left>=qr.left,pr:parseFloat(cs.paddingRight),cw:r.width,n:document.querySelectorAll('main .stack .item').length,q:q.value,foc:document.activeElement===q}});
let s=await st();if(!s){E.push(L+w+' pas de bouton');await p.close();continue}
if(s.vis)E.push(L+w+' visible champ vide');const n0=s.n;
await p.click('#q');await p.keyboard.type('3:16');await p.waitForTimeout(700);s=await st();
if(!s.vis)E.push(L+w+' caché avec du texte');if(s.w<44||s.h<44)E.push(L+w+' trop petit '+s.w+'x'+s.h);if(s.lab!==LB[L])E.push(L+w+' libellé '+s.lab);if(!s.inside)E.push(L+w+' hors du champ');if(s.pr<s.cw)E.push(L+w+' texte sous le bouton');if(s.n>=n0)E.push(L+w+' recherche sans effet');
await p.click('.search .qclr');await p.waitForTimeout(700);s=await st();
if(s.q!=='')E.push(L+w+' champ non vidé');if(s.vis)E.push(L+w+' bouton reste visible');if(s.n!==n0)E.push(L+w+' liste non remise '+s.n+'/'+n0);if(!s.foc)E.push(L+w+' clavier perdu');
await p.keyboard.type('zzqx');await p.waitForTimeout(700);await p.click('main .stack button.ghost');await p.waitForTimeout(500);s=await st();if(s.vis||s.q)E.push(L+w+' « Effacer » du message vide ne cache pas ×');
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
