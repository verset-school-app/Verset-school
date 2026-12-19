/* Contenus traduits (anglais, espagnol) : lang/en.js et lang/es.js, construits par build_lang.py,
   sont chargés avant ce script quand la langue n'est pas le français. Le texte français reste la source. */
const GDv=(k,d)=>LANG!=="fr"&&typeof GD!=="undefined"&&GD[k]?GD[k]:d;
if(LANG!=="fr"&&typeof CTD!=="undefined"){
  const tc=s=>{if(typeof s!=="string")return s;const k=s.trim();const v=CTD[k];return v===undefined?s:s.replace(k,v)};
  const at=(a,ix)=>{if(Array.isArray(a))ix.forEach(i=>{if(i<a.length)a[i]=tc(a[i])})};
  const SKIP=["id","c","i","r","ref","l"];
  const walk=x=>{if(Array.isArray(x)){for(let i=0;i<x.length;i++){if(typeof x[i]==="string")x[i]=tc(x[i]);else walk(x[i])}}
    else if(x&&typeof x==="object"){for(const k of Object.keys(x)){if(SKIP.includes(k))continue;if(typeof x[k]==="string")x[k]=tc(x[k]);else walk(x[k])}}};
  QUIZ.forEach(l=>l.forEach(q=>at(q,[0,1,2,3,4,6])));
  if(typeof NEWQ!=="undefined")NEWQ.forEach(l=>(Array.isArray(l[0])?l:[l]).forEach(q=>at(q,[0,1,2,3,4,6])));
  VF.forEach(v=>at(v,[0,3]));
  WHO.forEach(w=>{for(let i=0;i<w.length;i++)if(i!==1)w[i]=tc(w[i])});
  FACTS.forEach(f=>{f.word=tc(f.word);f.text=tc(f.text)});
  Object.keys(PRAY).forEach(k=>{PRAY[k]=PRAY[k].map(tc)});
  Object.values(KIDS).forEach(k=>{k.t=tc(k.t);k.q=tc(k.q)});
  walk(GUIDE);walk(PB_METHOD);walk(PB_RULE);walk(PB);
  VERSES.forEach(v=>{v.note=tc(v.note)});
  Object.values(CTX).forEach(x=>["c","s","q","j","g"].forEach(k=>{if(typeof x[k]==="string")x[k]=tc(x[k])}));
}
if(LANG!=="fr"&&typeof QTD!=="undefined"){
  for(const o of [REFTXT,REFTXT2,PTXT,PBV])for(const k of Object.keys(o))if(QTD[k])o[k]=QTD[k];
}
