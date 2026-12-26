// Règles Firestore (firestore.rules) : les tricheries et écritures abusives sont refusées, les écritures normales acceptées.
// Prérequis : émulateurs auth (9099) et firestore (8085) du projet demo-vs, chargés avec firestore.rules.
const AU='http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo';
const FS='http://127.0.0.1:8085/v1/projects/demo-vs/databases/(default)/documents';
const enc=v=>typeof v==='string'?{stringValue:v}:typeof v==='boolean'?{booleanValue:v}:Number.isInteger(v)?{integerValue:String(v)}:typeof v==='number'?{doubleValue:v}:v&&typeof v==='object'?{mapValue:{fields:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,enc(x)]))}}:{nullValue:null};
const F=o=>({fields:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,enc(v)]))});
async function user(){const r=await fetch(AU,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({returnSecureToken:true})});const j=await r.json();return{uid:j.localId,t:j.idToken}}
async function put(tok,path,o,create){const q=create?'?currentDocument.exists=false':'?'+Object.keys(o).map(k=>'updateMask.fieldPaths='+k).join('&');
 const r=await fetch(FS+path+q,{method:'PATCH',headers:{'Authorization':'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify(F(o))});return r.status}
async function commit(tok,writes){const r=await fetch(FS+':commit',{method:'POST',headers:{'Authorization':'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify({writes:writes.map(([p,o])=>({update:Object.assign({name:'projects/demo-vs/databases/(default)/documents'+p},F(o)),updateMask:{fieldPaths:Object.keys(o)}}))})});return r.status}
(async()=>{const errs=[];const R=Math.random().toString(36).slice(2,8).toUpperCase();
 const A=await user(),B=await user(),C=await user();const now=Date.now();
 const expect=(name,st,ok)=>{const pass=ok?st===200:st===403||st===400;if(!pass)errs.push(name+' : '+st+(ok?' (devait passer)':' (devait être refusé)'))};
 // profils
 expect('profil normal',await put(A.t,'/users/'+A.uid,{name:'Anne',streak:2,xp:30,mast:1,upd:now}),true);
 expect('profil : champ en trop',await put(A.t,'/users/'+A.uid,{admin:true}),false);
 expect('profil : prénom trop long',await put(A.t,'/users/'+A.uid,{name:'x'.repeat(500)}),false);
 expect('profil : écrire celui d\'un autre',await put(B.t,'/users/'+A.uid,{name:'Pirate'}),false);
 // codes amis
 expect('code ami normal',await put(A.t,'/codes/C'+R,{uid:A.uid},true),true);
 expect('code ami : au nom d\'un autre',await put(B.t,'/codes/D'+R,{uid:A.uid},true),false);
 expect('code ami : champ en trop',await put(B.t,'/codes/E'+R,{uid:B.uid,x:1},true),false);
 expect('code ami : modifié',await put(B.t,'/codes/C'+R,{uid:B.uid}),false);
 // sauvegarde privée et suppressions
 const del=async(tok,path)=>(await fetch(FS+path,{method:'DELETE',headers:{'Authorization':'Bearer '+tok}})).status;
 expect('sauvegarde normale',await put(A.t,'/users/'+A.uid+'/private/backup',{data:'{"log":[]}',upd:now}),true);
 expect('sauvegarde : écrite par un autre',await put(B.t,'/users/'+A.uid+'/private/backup',{data:'{}',upd:now}),false);
 expect('sauvegarde : autre document privé',await put(A.t,'/users/'+A.uid+'/private/secret',{data:'x',upd:now}),false);
 expect('sauvegarde : champ en trop',await put(A.t,'/users/'+A.uid+'/private/backup',{data:'{}',upd:now,admin:true}),false);
 expect('code ami : supprimé par un autre',await del(B.t,'/codes/C'+R),false);
 expect('lien d\'ami : sans demande',await put(B.t,'/users/'+A.uid+'/friends/'+B.uid,{name:'Ben',since:now}),false);
 expect('demande d\'ami : fausse adresse',await put(A.t,'/users/'+B.uid+'/inbox/freq-'+C.uid,{from:A.uid,fromName:'Anne',ts:now,read:false,type:'freq'},true),false);
 expect('demande d\'ami : normale',await put(A.t,'/users/'+B.uid+'/inbox/freq-'+A.uid,{from:A.uid,fromName:'Anne',ts:now,read:false,type:'freq'},true),true);
 expect('lien d\'ami : par un tiers sans demande',await put(C.t,'/users/'+A.uid+'/friends/'+C.uid,{name:'Carl',since:now}),false);
 expect('lien d\'ami : créé après la demande',await put(B.t,'/users/'+A.uid+'/friends/'+B.uid,{name:'Ben',since:now}),true);
 expect('lien d\'ami : retiré par l\'ami',await del(B.t,'/users/'+A.uid+'/friends/'+B.uid),true);
 expect('lien d\'ami : retiré par un tiers',await del(C.t,'/users/'+A.uid+'/friends/'+B.uid),false);
 // messages
 expect('message normal',await put(B.t,'/users/'+A.uid+'/inbox/m'+R,{from:B.uid,fromName:'Ben',ts:now,read:false,type:'cheer'},true),true);
 expect('message : faux expéditeur',await put(B.t,'/users/'+A.uid+'/inbox/n'+R,{from:C.uid,fromName:'Carl',ts:now,read:false,type:'cheer'},true),false);
 expect('message : type inconnu',await put(B.t,'/users/'+A.uid+'/inbox/o'+R,{from:B.uid,fromName:'Ben',ts:now,read:false,type:'pub'},true),false);
 expect('message : marqué lu par le destinataire',await put(A.t,'/users/'+A.uid+'/inbox/m'+R,{read:true}),true);
 expect('message : modifié par le destinataire',await put(A.t,'/users/'+A.uid+'/inbox/m'+R,{fromName:'Autre'}),false);
 // défi entre amis
 const fc={kind:'friend',from:A.uid,to:B.uid,fromName:'Anne',toName:'Ben',cfg:'mix',seed:'ABCDEFGH',fs:6,ts:-1,st:'open',created:now,dl:now+1e8};
 expect('défi ami normal',await put(A.t,'/challenges/f'+R,fc,true),true);
 expect('défi ami : le lanceur écrit le résultat',await put(A.t,'/challenges/f'+R,{ts:0,st:'done',win:A.uid,end:now}),false);
 expect('défi ami : faux gagnant',await put(B.t,'/challenges/f'+R,{ts:3,st:'done',win:B.uid,end:now}),false);
 expect('défi ami : score de l\'adversaire changé',await put(B.t,'/challenges/f'+R,{fs:0}),false);
 expect('défi ami : résultat normal',await put(B.t,'/challenges/f'+R,{ts:8,st:'done',win:B.uid,end:now}),true);
 expect('défi ami : rejoué',await put(B.t,'/challenges/f'+R,{ts:10,st:'done',win:B.uid,end:now}),false);
 // groupe
 const g='/groups/G'+R;
 expect('groupe normal',await put(A.t,g,{name:'Église',owner:A.uid,crown:true,created:now},true),true);
 expect('groupe : changer de responsable',await put(B.t,g,{owner:B.uid}),false);
 const mem=n=>({name:n,rank:n==='Carl'?3:1,pts:0,xp:0,xp0:0,streak:0,joined:now,prot:0,cool:{}});
 for(const [u,n] of [[A,'Anne'],[B,'Ben'],[C,'Carl']])expect('membre '+n,await put(u.t,g+'/members/'+u.uid,mem(n),true),true);
 expect('membre : entrer avec des points',await put(C.t,g+'/members/X'+R,Object.assign(mem('X'),{pts:500}),true),false);
 expect('membre : mise à jour de son profil',await put(B.t,g+'/members/'+B.uid,{name:'Benjamin',xp:12,streak:1}),true);
 expect('membre : se donner des points',await put(B.t,g+'/members/'+B.uid,{pts:1000}),false);
 expect('membre : se mettre premier',await put(C.t,g+'/members/'+C.uid,{rank:1}),false);
 expect('membre : renommer un autre',await put(C.t,g+'/members/'+A.uid,{name:'Nul'}),false);
 // défi de groupe et résultat dans la même écriture
 const gc={kind:'points',from:B.uid,to:A.uid,cfg:'mix',seed:'ABCDEFGH',fs:4,ts:-1,st:'open',gap:1,created:now,dl:now+1e8};
 expect('défi de groupe normal',await put(B.t,g+'/challenges/p'+R,gc,true),true);
 expect('défi de groupe : type inconnu',await put(B.t,g+'/challenges/q'+R,Object.assign({},gc,{kind:'or'}),true),false);
 expect('résultat : points sans défi',await commit(A.t,[[g+'/members/'+A.uid,{pts:20,lc:'zz'+R}]]),false);
 expect('résultat : trop de points',await commit(A.t,[[g+'/challenges/p'+R,{st:'done',ts:9,win:A.uid,end:now}],[g+'/members/'+A.uid,{pts:500,lc:'p'+R}]]),false);
 expect('résultat : faux gagnant',await commit(A.t,[[g+'/challenges/p'+R,{st:'done',ts:1,win:A.uid,end:now}],[g+'/members/'+A.uid,{pts:20,lc:'p'+R}]]),false);
 expect('résultat normal',await commit(A.t,[[g+'/challenges/p'+R,{st:'done',ts:9,win:A.uid,end:now}],[g+'/members/'+A.uid,{pts:20,lc:'p'+R}],[g+'/members/'+B.uid,{pts:5,lc:'p'+R}]]),true);
 expect('résultat : rejoué',await commit(A.t,[[g+'/challenges/p'+R,{st:'done',ts:10,win:A.uid,end:now}],[g+'/members/'+A.uid,{pts:40,lc:'p'+R}]]),false);
 expect('forfait avant le délai',await put(C.t,g+'/challenges/r'+R,Object.assign({},gc,{from:C.uid,to:B.uid}),true),true);
 expect('forfait réclamé trop tôt',await commit(C.t,[[g+'/challenges/r'+R,{st:'done',ts:-1,win:C.uid,end:now}],[g+'/members/'+C.uid,{pts:20,lc:'r'+R}]]),false);
 console.log('ERRORS',JSON.stringify(errs))})().catch(e=>console.log('ERRORS',JSON.stringify([String(e)])))
