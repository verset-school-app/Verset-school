/* ---------- En ligne : amis, messages, classements de groupe et défis ----------
   Serveur : Firebase (Authentication anonyme + Firestore), appelé par son API web, sans bibliothèque.
   La configuration web Firebase n'est pas secrète : la sécurité vient des règles (firestore.rules).
   Tant que FB est vide, les écrans en ligne affichent « Bientôt disponible ». */
const FB={apiKey:"AIzaSyDKAhQp_wNQyb1ltKjfuPh7Kxaaqh8Ecyw",projectId:"verset-school"};
/* tests sur l'ordinateur seulement : émulateurs Firebase locaux */
const FBX=(()=>{try{return/^(127\.0\.0\.1|localhost)$/.test(location.hostname)?JSON.parse(localStorage.getItem("vs-fb-test")||"null"):null}catch(e){return null}})();
const FBC=FBX||FB,ONLINE=!!(FBC.apiKey&&FBC.projectId);
const FBU={auth:(FBX?FBX.emu+"/":"https://")+"identitytoolkit.googleapis.com",sts:(FBX?FBX.emu+"/":"https://")+"securetoken.googleapis.com",fs:(FBX?FBX.fs:"https://firestore.googleapis.com")+"/v1/projects/"+FBC.projectId+"/databases/(default)/documents"};
const ODAY=864e5,OCODE=[..."ABCDEFGHJKMNPQRSTUVWXYZ23456789"];
const oId=n=>Array.from({length:n},()=>OCODE[Math.floor(Math.random()*OCODE.length)]).join("");
let OT={t:null,exp:0};
async function oSignUp(){const r=await tfetch(FBU.auth+"/v1/accounts:signUp?key="+FBC.apiKey,{method: "POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({returnSecureToken:true})});if(!r.ok)throw new Error("signup "+r.status);const j=await r.json();OT={t:j.idToken,exp:Date.now()+(+j.expiresIn)*1000};return{uid:j.localId,rt:j.refreshToken}}
async function oToken(){if(OT.t&&Date.now()<OT.exp-6e4)return OT.t;if(!S.on||!S.on.rt)throw new Error("noauth");
 const r=await tfetch(FBU.sts+"/v1/token?key="+FBC.apiKey,{method: "POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=refresh_token&refresh_token="+encodeURIComponent(S.on.rt)});
 if(!r.ok)throw new Error("token "+r.status);const j=await r.json();OT={t:j.id_token,exp:Date.now()+(+j.expires_in)*1000};if(j.refresh_token&&j.refresh_token!==S.on.rt){S.on.rt=j.refresh_token;save()}return OT.t}
/* Firestore : conversion des valeurs */
const fEnc=v=>v==null?{nullValue:null}:typeof v==="boolean"?{booleanValue:v}:typeof v==="number"?(Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v}):typeof v==="string"?{stringValue:v}:Array.isArray(v)?{arrayValue:{values:v.map(fEnc)}}:{mapValue:{fields:fFields(v)}};
const fFields=o=>{const f={};for(const k in o)if(o[k]!==undefined)f[k]=fEnc(o[k]);return f};
const fDec=x=>"stringValue" in x?x.stringValue:"integerValue" in x?+x.integerValue:"doubleValue" in x?x.doubleValue:"booleanValue" in x?x.booleanValue:"arrayValue" in x?(x.arrayValue.values||[]).map(fDec):"mapValue" in x?fObj(x.mapValue.fields||{}):"timestampValue" in x?Date.parse(x.timestampValue):null;
const fObj=f=>{const o={};for(const k in f)o[k]=fDec(f[k]);return o};
const fDoc=d=>d&&d.name?Object.assign(fObj(d.fields||{}),{_id:d.name.split("/").pop()}):null;
/* requête réseau avec limite de temps (15 s) : jamais d'attente sans fin sur un réseau bloqué */
async function tfetch(u,o,ms=15000){const ac=new AbortController(),to=setTimeout(()=>ac.abort(),ms);try{return await fetch(u,Object.assign({},o,{signal:ac.signal}))}catch(e){if(e&&e.name==="AbortError"){const x=new Error("timeout");x.status=0;throw x}throw e}finally{clearTimeout(to)}}
async function fReq(method,path,body){if(navigator.onLine===false){const e=new Error("offline");e.status=0;throw e}const t=await oToken(),ac=new AbortController(),to=setTimeout(()=>ac.abort(),15000);let r;try{r=await fetch(FBU.fs+path,{method,signal:ac.signal,headers:{"Authorization": "Bearer "+t,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined})}finally{clearTimeout(to)}
 if(r.status===404&&method==="GET")return null;if(!r.ok){const e=new Error("fs "+r.status);e.status=r.status;throw e}const x=await r.text();return x?JSON.parse(x):null}
const fGet=async p=>fDoc(await fReq("GET",p));
const fList=async p=>{const j=await fReq("GET",p+"?pageSize=300");return(j&&j.documents||[]).map(fDoc)};
const fMask=o=>Object.keys(o).map(k=>"updateMask.fieldPaths="+encodeURIComponent(k)).join("&");
const fSet=(p,o)=>fReq("PATCH",p+"?"+fMask(o),{fields:fFields(o)});
const fCreate=(p,o)=>fReq("PATCH",p+"?currentDocument.exists=false",{fields:fFields(o)});
const fAdd=(p,o)=>fReq("POST",p,{fields:fFields(o)});
const fDel=p=>fReq("DELETE",p);
const fName=p=>"projects/"+FBC.projectId+"/databases/(default)/documents"+p;
const fCommit=(ws,ut)=>fReq("POST",":commit",{writes:ws.map(([p,o],i)=>Object.assign({update:{name:fName(p),fields:fFields(o)},updateMask:{fieldPaths:Object.keys(o)}},i===0&&ut?{currentDocument:{updateTime:ut}}:{}))});

/* ---------- profil ---------- */
const oMe=()=>({name:S.name||"Ami",streak:streak(),xp:xp(),mast:mastered(),upd:Date.now()});
const oLink=()=>location.href.split("#")[0]+"#ami-"+S.on.code;
async function oActivate(){if(S.on&&S.on.code)return;const a=S.on&&S.on.uid&&S.on.rt?{uid:S.on.uid,rt:S.on.rt}:await oSignUp();S.on=Object.assign({},S.on,{uid:a.uid,rt:a.rt,code:null});save();
 for(let k=0;k<8&&!S.on.code;k++){const c=oId(6);try{await fCreate("/codes/"+c,{uid:a.uid});S.on.code=c}catch(e){if(e.status!==400&&e.status!==409&&e.status!==403)throw e}}
 if(!S.on.code)throw new Error("code");await fSet("/users/"+a.uid,Object.assign(oMe(),{code:S.on.code}));save();track("amis-active","Amis : activé");oLiveStart()}
/* mise à jour discrète du profil (série, points), au plus toutes les 10 minutes */
async function oSync(force){if(!ONLINE||!S.on||!S.on.code)return;if(!force&&Date.now()-(S.on.sy||0)<6e5)return;S.on.sy=Date.now();save();if(S.on.em)oBackupSave().catch(()=>{});
 try{await fSet("/users/"+S.on.uid,oMe());if(S.group&&S.on.g===S.group.code)await fSet("/groups/"+S.group.code+"/members/"+S.on.uid,{name:S.group.me||S.name||"Ami",xp:xp(),streak:streak()})}catch(e){}}
const oSend=(to,o)=>fAdd("/users/"+to+"/inbox",Object.assign({from:S.on.uid,fromName:S.name||"Ami",ts:Date.now(),read:false},o));
/* Code collé avec le message de partage ou le lien : on retrouve les 6 caractères du code. */
function pickCode(x,n,tags){x=String(x||"").toUpperCase();const flat=x.replace(/[\s.-]/g,"");if(new RegExp("^[A-Z0-9]{"+n+"}$").test(flat))return flat;
 for(const t of tags){const m=x.match(new RegExp("#"+t+"-([A-Z0-9]{"+n+"})(?![A-Z0-9])"));if(m)return m[1]}
 const m=x.match(new RegExp("(?:CODE|CÓDIGO|CODIGO)[^A-Z0-9]{0,20}([A-Z0-9]{"+n+"})(?![A-Z0-9])"))||x.match(new RegExp("(?:^|[^A-Z0-9])([A-Z0-9]*\\d[A-Z0-9]*)(?![A-Z0-9])"));return m&&m[1].length===n?m[1]:flat}
const oPickCode=x=>pickCode(x,6,["AMI"]);
async function oAddFriend(code){code=oPickCode(code);if(!/^[A-Z0-9]{6}$/.test(code))throw new Error("format");if(code===S.on.code)throw new Error("self");
 const c=await fGet("/codes/"+code);if(!c||!c.uid)throw new Error("nf");const p=await fGet("/users/"+c.uid),nm=p&&p.name||"Ami";
 if(await fGet("/users/"+S.on.uid+"/friends/"+c.uid))return{n:nm,st:"already"};
 const back=await fGet("/users/"+S.on.uid+"/inbox/freq-"+c.uid).catch(()=>null);
 if(back&&back.from===c.uid){await oFriendLink(c.uid,nm);return{n:nm,st:"friends"}}
 try{await fCreate("/users/"+c.uid+"/inbox/freq-"+S.on.uid,{from:S.on.uid,fromName:S.name||"Ami",ts:Date.now(),read:false,type:"freq"})}catch(e){if(e.status!==400&&e.status!==403&&e.status!==409)throw e}
 S.fsent=Object.assign({},S.fsent,{[c.uid]:{n:nm,ts:Date.now()}});save();track("ami-demande","Amis : demande envoyée");return{n:nm,st:"sent"}}
/* demande acceptée : chacun entre dans la liste de l'autre (les règles exigent la demande freq-<uid> dans ma boîte) */
async function oFriendLink(uid,name){const now=Date.now();await fSet("/users/"+S.on.uid+"/friends/"+uid,{name:name||"Ami",since:now});await fSet("/users/"+uid+"/friends/"+S.on.uid,{name:S.name||"Ami",since:now});
 try{await oSend(uid,{type:"friend"})}catch(e){}fDel("/users/"+S.on.uid+"/inbox/freq-"+uid).catch(()=>{});track("ami-ajoute","Amis : ami ajouté")}
/* messages non lus, pour l'accueil (au plus une requête par minute) */
const OIN={n:0,ts:0};
async function oUnread(){if(!ONLINE||!S.on||!S.on.code)return 0;if(Date.now()-OIN.ts<6e4)return OIN.n;OIN.ts=Date.now();try{const l=await fList("/users/"+S.on.uid+"/inbox");OIN.n=l.filter(m=>!m.read).length}catch(e){}return OIN.n}
function homeInbox(){const box=h("div",{});if(!ONLINE||!S.on||!S.on.code)return box;oSync();
 oUnread().then(n=>{if(!n||!document.body.contains(box))return;box.replaceChildren(h("button",{type:"button",class:"item",style:"border-color:"+C.coral,onclick:()=>{sfx.tap();friendsHome()}},h("span",{class:"sq",style:"background:"+C.coral},ic("bell")),h("span",{class:"grow"},h("b",{},n>1?n+" nouveaux messages":"1 nouveau message"),h("small",{},"Tes amis t'ont écrit ou défié")),ic("back","rot")))});return box}
function friendsTeaser(){return h("button",{type:"button",class:"item",onclick:()=>{sfx.tap();friendsHome()}},h("span",{class:"sq",style:"background:"+C.coral},ic("users")),h("span",{class:"grow"},h("b",{},"Mes amis"),h("small",{},S.on&&S.on.code?"Ton code ami : "+S.on.code: "Ajoute tes amis, défie-les, partage des versets")),ic("back","rot"))}

/* ---------- écran Mes amis ---------- */
function oSoon(back,title){render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label": "Retour",onclick:back},ic("back")),h("h1",{},title)),
 h("section",{class:"card"},h("h2",{},"Bientôt disponible"),h("p",{class:"muted"},"Cette partie a besoin du serveur de Verset School. Elle s'ouvrira très bientôt."))])}
function oOffer(back,title,then){const m=h("p",{class:"muted small","aria-live":"polite"}),nm=S.name?null:h("input",{id:"oname",autocapitalize:"words",placeholder:"Ton prénom",maxlength:"30",autocomplete:"given-name","aria-label":"Ton prénom"});
 render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label": "Retour",onclick:back},ic("back")),h("h1",{},title)),
  h("section",{class:"hero",style:"--c:"+C.coral},h("div",{class:"deco",html:dove("flap")}),h("h2",{},"Retrouve tes amis sur Verset School"),h("p",{},"Un code ami pour vous ajouter, des défis, des versets à partager et le classement de ton église.")),
  h("section",{class:"card"},h("h2",{},"Ce que les autres verront"),h("ul",{class:"plain"},h("li",{},"Ton prénom, ta série de jours et tes points."),h("li",{},"Pas d'e-mail, pas de mot de passe, pas de numéro de téléphone.")),h("p",{class:"muted small"},"Tes progrès restent sur ton téléphone. Garde ton code de sauvegarde (Progrès › Réglages) : il contient aussi ton compte d'amis.")),
  nm?h("section",{class:"card"},h("h2",{},"Ton prénom"),h("p",{class:"muted small"},"C'est ainsi que tes amis te verront."),nm):null,
  B([ic("check"),"Activer"],async()=>{if(nm){const p=cleanName(nm.value);if(!p){m.textContent="Indique ton prénom.";oops(nm,false);return}S.name=p;save()}if(!S.name){m.textContent="Indique d'abord ton prénom dans Progrès › Réglages.";return}m.textContent="Un instant…";try{await oActivate();then()}catch(e){m.textContent="Connexion impossible. Vérifie internet et réessaie."}},"block",C.coral),m]);enterFlow(document.querySelector("main"))}
/* Champ mot de passe avec un bouton pour l'afficher ou le masquer (fautes de frappe fréquentes sur téléphone) */
function pwBox(pw){const eye=h("button",{type:"button",class:"pweye","aria-pressed":"false","aria-label":"Afficher le mot de passe"},ic("eye"));
 eye.onclick=()=>{const show=pw.type==="password";pw.type=show?"text":"password";eye.setAttribute("aria-pressed",String(show));eye.setAttribute("aria-label",T(show?"Masquer le mot de passe":"Afficher le mot de passe"));pw.focus()};
 return h("div",{class:"pwbox"},pw,eye)}
async function friendsHome(pre){if(!ONLINE)return oSoon(home,"Mes amis");if(!S.on||!S.on.code)return oOffer(home,"Mes amis",()=>friendsHome(pre));
 const box=h("div",{class:"stack"},h("p",{class:"muted"},"Chargement…")),m=h("p",{class:"muted small","aria-live":"polite"});
 const inp=h("input",{id:"fcode",autocapitalize:"none",autocorrect:"off",spellcheck:"false",enterkeyhint:"go",placeholder: "Code ou pseudo de ton ami","aria-label":"Code ou pseudo de ton ami",maxlength:"300",autocomplete:"off",value:pre||null}),out=h("div",{});
 const add=async()=>{m.textContent="Un instant…";try{const v=inp.value.trim();let r;if(/^@/.test(v)||!/^[A-Za-z0-9]{6}$/.test(oPickCode(v)||"")&&oPsOk(oPsKey(v)))r=await oAddFriend(await oFindPseudo(v));else try{r=await oAddFriend(v)}catch(x){if(x.message==="nf"&&oPsOk(oPsKey(v)))r=await oAddFriend(await oFindPseudo(v));else throw x}inp.value="";m.textContent=r.st==="sent"?T("Demande d'ami envoyée à ")+r.n+T(". Vous serez amis dès qu'elle sera acceptée."):r.n+T(r.st==="already"?" est déjà ton ami.":" est maintenant ton ami.");good(m);load()}catch(e){m.textContent=e.message==="self"?"C'est ton propre code.":e.message==="format"?"Le code fait 6 caractères.":e.message==="nf"?"Aucun ami avec ce code ou ce pseudo.": "Connexion impossible. Vérifie internet et réessaie."}};
 const share=async()=>{const t="Ajoute-moi comme ami sur Verset School, mon code : "+S.on.code+". "+oLink();try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==="AbortError")return}copy(t,out)};
 render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label": "Retour",onclick:home},ic("back")),h("h1",{},"Mes amis")),
  h("section",{class:"hero center",style:"--c:"+C.coral},h("p",{class:"kicker"},"Ton code ami"),h("p",{class:"ocode"},S.on.code),h("div",{class:"row",style:"justify-content:center"},B([ic("ext"),"Partager mon lien"],share,"white")),out),
  h("section",{class:"card"},h("h2",{},"Ajouter un ami"),inp,B("Ajouter",add,"block",C.coral),m),
  oPseudoCard(),box]);inp.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();add()}};
 if(pre&&/^[A-Z0-9]{6}$/.test(pre)&&pre!==S.on.code)add();
 async function load(){try{const[fr,inb]=await Promise.all([fList("/users/"+S.on.uid+"/friends"),fList("/users/"+S.on.uid+"/inbox")]);
  const prof=await Promise.all(fr.map(f=>fGet("/users/"+f._id).catch(()=>null)));inb.sort((a,b)=>(b.type==="freq")-(a.type==="freq")||b.ts-a.ts);const ids=new Set(fr.map(f=>f._id)),sent=Object.entries(S.fsent||{}).filter(([u,o])=>!ids.has(u)&&o&&Date.now()-o.ts<30*ODAY);if(S.fsent&&sent.length!==Object.keys(S.fsent).length){S.fsent=Object.fromEntries(sent);save()}
  const old=Date.now()-36e5,shown=inb.filter(x=>!((x.type==="live"||x.type==="lcancel"||x.type==="lno")&&x.ts<old));
  const unread=inb.filter(x=>!x.read);OIN.n=0;OIN.ts=Date.now();
  box.replaceChildren(
   h("h2",{},"Messages"),shown.length?h("div",{class:"stack"},shown.slice(0,30).map(x=>oMsg(x))):h("p",{class:"muted small"},"Aucun message pour l'instant."),
   h("h2",{},"Mes amis"),sent.length?h("div",{class:"stack",id:"fsent"},sent.map(([u,o])=>h("div",{class:"item"},h("span",{class:"sq",style:"background:var(--line)"},h("b",{},String(o.n||"?").slice(0,1).toUpperCase())),h("span",{class:"grow"},h("b",{},o.n||"Ami"),h("small",{},"Demande envoyée, en attente de réponse."))))):"",fr.length?h("div",{class:"stack"},fr.map((f,k)=>oFriendRow(f,prof[k]))):h("div",{class:"card center stack"},h("p",{class:"muted"},"Partage ton code ou ton lien pour ajouter tes premiers amis."),B([ic("ext"),"Partager mon lien"],share,"block",C.coral)));
  unread.forEach(x=>fSet("/users/"+S.on.uid+"/inbox/"+x._id,{read:true}).catch(()=>{}));
  inb.slice(40).forEach(x=>fDel("/users/"+S.on.uid+"/inbox/"+x._id).catch(()=>{}))}
 catch(e){box.replaceChildren(h("p",{class:"muted"},"Connexion impossible. Vérifie internet et réessaie."),B("Réessayer",()=>friendsHome(),"ghost sm"))}}
 load()}
async function oUnfriend(uid){await fDel("/users/"+S.on.uid+"/friends/"+uid);try{await fDel("/users/"+uid+"/friends/"+S.on.uid)}catch(e){}if(S.fsent&&S.fsent[uid]){delete S.fsent[uid];save()}}
function oFriendRow(f,p){const name=p&&p.name||f.name||"Ami",ib=(i,lbl,fn)=>h("button",{type:"button",class:"ibtn","aria-label":lbl,title:lbl,onclick:()=>{sfx.tap();fn()}},ic(i));
 return h("div",{class:"item orow"},h("span",{class:"sq",style:"background:"+C.grape},h("b",{},name.slice(0,1).toUpperCase())),h("span",{class:"grow"},h("b",{},name),h("small",{},p?"Série "+(p.streak||0)+" · "+(p.xp||0)+" pts · "+(p.mast||0)+(PLN(p.mast||0)?" versets maîtrisés":" verset maîtrisé"):"")),
  h("span",{class:"oacts"},ib("bolt","Duel en direct avec "+name,()=>oLiveDuel(f._id,name)),ib("game","Défier "+name,()=>oFriendDuel(f._id,name)),ib("book","Envoyer un verset à "+name,()=>oPickVerse(f._id,name)),ib("heart","Encourager "+name,async()=>{try{await oSend(f._id,{type:"cheer"});toast("Encouragement envoyé à "+name+" !",2200)}catch(e){toast("Connexion impossible. Vérifie internet et réessaie.")}}),ib("x",T("Retirer ")+name+T(" de mes amis"),async()=>{const k=f._id;if(oFriendRow.arm!==k){oFriendRow.arm=k;setTimeout(()=>{if(oFriendRow.arm===k)oFriendRow.arm=null},4000);toast(T("Touche encore pour retirer ")+name+T(" de tes amis."),3500);return}oFriendRow.arm=null;try{await oUnfriend(k);friendsHome();toast(name+T(" ne fait plus partie de tes amis."),2400)}catch(e){toast("Connexion impossible. Vérifie internet et réessaie.")}})))}
function oVerseById(id){return all().find(v=>v.id===id)||null}
function oPickVerse(to,name){const mine=all().filter(v=>(S.lv[v.id]||0)>0),list=(mine.length?mine:VERSES.slice(0,30)).slice(0,60);
 render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label": "Retour",onclick:()=>friendsHome()},ic("back")),h("h1",{},"Envoyer un verset")),
  h("p",{class:"muted"},mine.length?"Les versets que tu apprends. Touche celui à envoyer à "+name+".": "Touche le verset à envoyer à "+name+"."),
  h("div",{class:"stack"},list.map(v=>h("button",{type:"button",class:"item",onclick:async()=>{sfx.tap();try{await oSend(to,{type:"verse",vid:v.id,ref:v.ref});friendsHome();toast("Verset envoyé à "+name+" !",2200)}catch(e){toast("Connexion impossible. Vérifie internet et réessaie.")}}},h("span",{class:"sq",style:"background:"+colorOf(v)},ic("book")),h("span",{class:"grow"},h("b",{},v.ref),h("small",{},v.txt)))))])}
function oMsg(x){const n=x.fromName||"Ami",st=x.read?"":"border-color:"+C.coral,row=(i,c,t,sub,act)=>h("div",{class:"item",style:st},h("span",{class:"sq",style:"background:"+c},ic(i)),h("span",{class:"grow"},h("b",{},t),sub?h("small",{style:"white-space:normal"},sub):null),act||null);
 if(x.type==="friend")return row("users",C.grape,n+T(" a accepté : vous êtes amis."),"Vous pouvez maintenant vous défier et partager des versets.");
 if(x.type==="freq")return row("users",C.grape,n+T(" veut devenir ton ami."),"Accepte pour vous défier et partager des versets.",h("div",{class:"row",style:"gap:6px;flex-wrap:wrap"},B("Accepter",async()=>{try{await oFriendLink(x.from,x.fromName);friendsHome();toast(n+T(" est maintenant ton ami."),2200)}catch(e){friendsHome();toast("Connexion impossible. Vérifie internet et réessaie.")}},"sm",C.grape),B("Refuser",async()=>{try{await fDel("/users/"+S.on.uid+"/inbox/"+x._id)}catch(e){}toast("Demande refusée.")},"ghost sm")));
 if(x.type==="cheer")return row("heart",C.rose,n+" t'encourage !","Continue, la Parole porte du fruit dans ta vie.");
 if(x.type==="verse"){const v=oVerseById(x.vid);return row("book",v?colorOf(v):C.sky,n+" t'envoie un verset : "+(v?v.ref:x.ref||""),v?v.txt:"",v?B("Ouvrir",()=>verse(v),"sm",C.sky):null)}
 if(x.type==="fchal")return row("game",C.coral,n+" te lance un défi !","Son score reste caché jusqu'à ce que tu joues.",B("Relever",()=>oFriendAccept(x.cid),"sm",C.coral));
 if(x.type==="fres"||x.type==="gres"){const w=x.win===S.on.uid,t=!x.win,n=x.opp||x.fromName||"Ami";if(x.lostff)return row("game","#9AA3B8",(x.gname?x.gname+" · ":"")+"Défi de "+n+" perdu par forfait",x.note||"");return row(w?"star":"game",w?C.sun:t?C.sky:"#9AA3B8",(x.type==="gres"?(x.gname?x.gname+" · ":""):"")+(x.forfeit?"Victoire par forfait contre "+n:w?"Tu as battu "+n+" !":t?"Égalité avec "+n:n+" a gagné le défi"),(x.forfeit?"": "Ton score : "+x.my+"/10 · "+n+" : "+x.their+"/10")+(x.note?" · "+x.note:""))}
 if(x.type==="gchal")return row(x.kind==="crown"?"star":"bolt",x.kind==="crown"?C.sun:C.grape,n+(x.kind==="crown"?" te lance un défi Couronne":" te lance un défi Points")+(x.gname?" · "+x.gname:""),"Tu as 48 h pour jouer.",B("Voir",()=>{if(S.group&&S.group.code===x.gid)groupOnline();else toast("Ce défi concerne un autre groupe.",2200)},"sm",C.grape));
 if(x.type==="live"){const fresh=Date.now()-x.ts<120000;return row("bolt",C.coral,n+" t'a invité à un duel en direct",fresh?(x.mode||""):"Invitation expirée",fresh?B("Rejoindre",()=>liveJoin(x.code),"sm",C.coral):null)}
 if(x.type==="lcancel")return row("bolt","#9AA3B8",n+" a annulé son invitation au duel en direct","");
 if(x.type==="lno")return row("bolt","#9AA3B8",n+" ne pouvait pas jouer en direct","Réessaie plus tard ou lance-lui un défi.");
 return row("bell",C.sky,n,"")}

/* ---------- défi entre amis (hors groupe) ---------- */
function oResultScreen(p,items,ans,title,sub,back){reward(p);sfx.win();flyDove();
 render("games",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("p",{class:"kicker"},title),h("h1",{},p+" sur 10"),h("p",{class:"muted"},sub)),B("Continuer",back,"block",C.grape),dReview(items,ans)],true)}
function oFriendDuel(to,name){dPicker("Défier "+name,cfg=>{const seed=oId(8);dPlay({cfg,seed,quit:()=>friendsHome(),onEnd:async(p,ans,items)=>{const id=oId(12);
  try{await fCreate("/challenges/"+id,{kind:"friend",from:S.on.uid,to,fromName:S.name||"Ami",toName:name,cfg:dCfgStr(cfg),seed,fs:p,ts:-1,st:"open",created:Date.now(),dl:Date.now()+2*ODAY});await oSend(to,{type:"fchal",cid:id});
   track("ami-defi","Amis : défi lancé");oResultScreen(p,items,ans,dName(cfg),"Défi envoyé à "+name+". Tu verras le résultat dans tes messages.",()=>friendsHome())}
  catch(e){oResultScreen(p,items,ans,dName(cfg),"Le défi n'a pas pu être envoyé : vérifie internet.",()=>friendsHome())}}})},()=>friendsHome())}
async function oFriendAccept(cid){let c;try{c=await fGet("/challenges/"+cid)}catch(e){toast("Connexion impossible. Vérifie internet et réessaie.");return}
 if(!c||c.to!==S.on.uid){toast("Ce défi n'existe plus.");return}if(c.st!=="open"){toast("Tu as déjà joué ce défi.",2200);return}if(c.dl&&c.dl<Date.now()){toast("Le délai de 48 h pour ce défi est dépassé.",2400);return}
 const cfg=dCfgParse(c.cfg);dPlay({cfg,seed:c.seed,quit:()=>friendsHome(),onEnd:async(p,ans,items)=>{const win=p>c.fs?S.on.uid:p<c.fs?c.from:"";
  try{await fSet("/challenges/"+cid,{ts:p,st:"done",win,end:Date.now()});await oSend(c.from,{type:"fres",cid,win,my:c.fs,their:p})}catch(e){}
  oResultScreen(p,items,ans,dName(cfg),(win===S.on.uid?"Tu gagnes le défi !":win?c.fromName+" gagne cette fois.": "Égalité !")+" "+c.fromName+" : "+c.fs+"/10.",()=>friendsHome())}})}

/* ---------- classement en ligne du groupe et défis ---------- */
const OG={};
const oScore=m=>(m.pts||0)+Math.max(0,(m.xp||0)-(m.xp0||0));
const oCrownOrder=ms=>ms.slice().sort((a,b)=>(a.rank||999)-(b.rank||999)||(a.joined||0)-(b.joined||0));
const oPtsOrder=ms=>ms.slice().sort((a,b)=>oScore(b)-oScore(a)||(a.joined||0)-(b.joined||0));
const oLeft=t=>{const hh=Math.max(1,Math.ceil((t-Date.now())/36e5));return hh+" h"};
async function oGroupJoin(){const g=S.group,gp="/groups/"+g.code;let gd=await fGet(gp);
 if(!gd){try{await fCreate(gp,{name:g.name,owner:S.on.uid,crown:true,created:Date.now()})}catch(e){}gd=await fGet(gp)}
 let me=await fGet(gp+"/members/"+S.on.uid);if(!me){const ms=await fList(gp+"/members"),r=ms.reduce((x,m)=>Math.max(x,m.rank||0),0)+1;
  await fSet(gp+"/members/"+S.on.uid,{name:g.me||S.name||"Ami",rank:r,pts:0,xp:xp(),xp0:xp(),streak:streak(),joined:Date.now(),prot:0,cool:{}});track("groupe-en-ligne","Groupe : classement en ligne rejoint")}
 S.on.g=g.code;save();return gd}
function groupOnlineCard(){if(!ONLINE||!S.group)return null;return h("section",{class:"card",style:"display:flex;gap:14px;align-items:center;border-color:"+C.sun},h("span",{class:"sq",style:"background:"+C.sun},ic("star")),h("div",{class:"grow"},h("h2",{},"Classement en ligne et défis"),h("p",{class:"muted small"},"Défie les membres du groupe : prends la Couronne ou gagne des points.")),B("Ouvrir",()=>groupOnline(),"sm",C.sun))}
async function groupOnline(view){if(!ONLINE)return oSoon(groupHome,"Classement en ligne");if(!S.on||!S.on.code)return oOffer(groupHome,"Classement en ligne",()=>groupOnline());
 const g=S.group,gp="/groups/"+g.code,box=h("div",{class:"stack"},h("p",{class:"muted"},"Chargement…"));
 render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label": "Retour",onclick:groupHome},ic("back")),h("div",{class:"grow"},h("p",{class:"kicker"},"Classement en ligne"),h("h1",{},g.name))),box]);
 let gd,ms,cs;try{gd=await oGroupJoin();[ms,cs]=await Promise.all([fList(gp+"/members"),fList(gp+"/challenges")]);
  const exp=cs.filter(c=>c.st==="open"&&c.dl<Date.now());for(const c of exp){try{await oResolve(gd,ms,c,null)}catch(e){}}if(exp.length)[ms,cs]=await Promise.all([fList(gp+"/members"),fList(gp+"/challenges")])}
 catch(e){box.replaceChildren(h("p",{class:"muted"},"Connexion impossible. Vérifie internet et réessaie."),B("Réessayer",()=>groupOnline(view),"ghost sm"));return}
 if(!box.isConnected)return;
 const crownOn=gd&&gd.crown!==false,v=crownOn&&view!=="pts"?"crown":"pts",me=ms.find(m=>m._id===S.on.uid)||{},now=Date.now(),open=cs.filter(c=>c.st==="open");
 OG.gd=gd;OG.ms=ms;OG.cs=cs;
 const order=v==="crown"?oCrownOrder(ms):oPtsOrder(ms),pos=id=>order.findIndex(m=>m._id===id);
 const today=day(),myPtsToday=cs.filter(c=>c.kind==="points"&&c.from===S.on.uid&&new Date(c.created).toLocaleDateString("fr-CA")===today).length;
 const why=t=>{if(t._id===S.on.uid)return "";if(v==="crown"){if(pos(t._id)>pos(S.on.uid))return "Défie seulement ceux placés au-dessus de toi";
   if(open.some(c=>c.kind==="crown"&&(c.from===S.on.uid||c.to===S.on.uid)))return "Tu as déjà un défi Couronne en cours";
   if(open.some(c=>c.kind==="crown"&&(c.from===t._id||c.to===t._id)))return "Déjà en plein défi";
   if((t.prot||0)>now)return "Protégé encore "+oLeft(t.prot);
   if(((me.cool||{})[t._id]||0)>now)return "Tu pourras le redéfier dans "+oLeft(me.cool[t._id]);return null}
  if(myPtsToday>=3)return "3 défis Points par jour, reviens demain";
  if(open.some(c=>c.kind==="points"&&((c.from===S.on.uid&&c.to===t._id)||(c.to===S.on.uid&&c.from===t._id))))return "Un défi Points est déjà en cours entre vous";return null};
 const mine=open.filter(c=>c.to===S.on.uid),wait=open.filter(c=>c.from===S.on.uid),done=cs.filter(c=>c.st==="done").sort((a,b)=>(b.end||0)-(a.end||0)).slice(0,6);
 const nm=id=>(ms.find(m=>m._id===id)||{}).name||"Ancien membre";
 const tabs=crownOn?h("div",{class:"seg",role:"group"},[["crown","Couronne"],["pts","Points"]].map(([k,l])=>h("button",{type:"button","aria-pressed":String(k===v),onclick:()=>groupOnline(k)},l))):h("p",{class:"muted small"},"Le défi Couronne est désactivé dans ce groupe.");
 box.replaceChildren(...[
  mine.length?h("section",{class:"card",style:"border-color:"+C.coral},h("h2",{},"À toi de jouer"),h("div",{class:"stack"},mine.map(c=>h("div",{class:"item"},h("span",{class:"sq",style:"background:"+(c.kind==="crown"?C.sun:C.grape)},ic(c.kind==="crown"?"star":"bolt")),h("span",{class:"grow"},h("b",{},nm(c.from)+(c.kind==="crown"?" veut ta place":" te défie aux points")),h("small",{},"Encore "+oLeft(c.dl)+" pour jouer")),B("Relever",()=>oGroupAccept(c),"sm",C.coral))))):null,
  wait.length?h("section",{class:"card"},h("h2",{},"En attente"),h("div",{class:"stack",style:"gap:6px"},wait.map(c=>h("p",{class:"muted small",style:"margin:0"},(c.kind==="crown"?"Couronne": "Points")+" contre "+nm(c.to)+" · ton score "+c.fs+"/10 · il reste "+oLeft(c.dl))))):null,
  tabs,
  h("p",{class:"muted small"},v==="crown"?"Gagne contre quelqu'un placé au-dessus de toi et prends sa place.": "Classement par points : défis gagnés et points gagnés dans l'appli depuis ton arrivée."),
  h("div",{class:"stack"},order.map((t,i)=>{const r=why(t),isMe=t._id===S.on.uid;
   return h("div",{class:"item",style:isMe?"border-color:"+C.grape:null},h("span",{class:"sq",style:"background:"+(i===0?C.sun:i===1?"#9AA3B8":i===2?"#C98A4B":"var(--line)")+";width:38px;height:38px"},i===0&&v==="crown"?ic("star"):h("b",{},String(i+1))),
    h("span",{class:"grow"},h("b",{},(t.name||"Ami")+(isMe?" (toi)":"")),h("small",{style:"white-space:normal"},isMe?(v==="crown"?"Ta place : "+(i+1):oScore(t)+" pts"):r||(v==="crown"?"Série "+(t.streak||0)+((t.prot||0)>now?" · protégé":""):oScore(t)+" pts"))),
    isMe?(v==="pts"?null:h("b",{style:"color:"+C.grape},oScore(t)+" pts")):B("Défier",()=>{if(r){toast(r,2400);return}oGroupDuel(v==="crown"?"crown":"points",t,v==="pts"?Math.max(0,pos(S.on.uid)-pos(t._id)):0)},"sm"+(r?" ghost":""),r?null:(v==="crown"?C.sun:C.grape)))})),
  done.length?h("section",{class:"card"},h("h2",{},"Derniers défis"),h("div",{class:"stack",style:"gap:6px"},done.map(c=>h("p",{class:"small",style:"margin:0"},(c.kind==="crown"?"Couronne · ": "Points · ")+nm(c.from)+" "+c.fs+" – "+(c.ts<0?"forfait":c.ts)+" "+nm(c.to)+" · "+(c.win?"victoire de "+nm(c.win): "égalité"))))):null,
  h("details",{class:"card more"},h("summary",{},h("b",{},"Les règles des défis")),
   h("p",{style:"margin-top:10px"},h("b",{},"Couronne"),". Défie quelqu'un placé au-dessus de toi, même le premier. Si tu gagnes, vous échangez vos places. Si tu perds ou en cas d'égalité, rien ne bouge, mais tu attends 24 h avant de le redéfier. Après un défi, les deux joueurs sont protégés 24 h. Un seul défi Couronne à la fois."),
   h("p",{},h("b",{},"Points"),". Défie qui tu veux, 3 défis par jour. Le gagnant marque 20 points, plus 5 points par place qui le séparait de l'autre s'il était derrière (60 au maximum). Le perdant marque 5 points pour avoir joué ; l'égalité donne 10 points chacun. Tu remontes selon ton total."),
   h("p",{class:"muted small"},"Les deux joueurs ont les mêmes 10 questions. Celui qui est défié a 48 h pour jouer, sinon il perd par forfait.")),
  gd&&gd.owner===S.on.uid?h("section",{class:"card"},h("h2",{},"Réglages du responsable"),h("p",{class:"muted small"},"Tu as créé ce classement : tu choisis si le défi Couronne (échange de places) est actif."),
   B(crownOn?"Désactiver le défi Couronne": "Activer le défi Couronne",async()=>{try{await fSet(gp,{crown:!crownOn});groupOnline()}catch(e){toast("Connexion impossible. Vérifie internet et réessaie.")}},"ghost sm")):null].filter(Boolean))}
function oGroupDuel(kind,t,gap){const g=S.group,gp="/groups/"+g.code;
 dPicker((kind==="crown"?"Couronne : ": "Points : ")+t.name,cfg=>{const seed=oId(8);dPlay({cfg,seed,quit:()=>groupOnline(),onEnd:async(p,ans,items)=>{const id=oId(12);
  try{await fCreate(gp+"/challenges/"+id,{kind,from:S.on.uid,to:t._id,cfg:dCfgStr(cfg),seed,fs:p,ts:-1,st:"open",gap,created:Date.now(),dl:Date.now()+2*ODAY});
   await oSend(t._id,{type:"gchal",kind,gid:g.code,gname:g.name,cid:id});track(kind==="crown"?"defi-couronne":"defi-points",kind==="crown"?"Groupe : défi Couronne": "Groupe : défi Points");
   oResultScreen(p,items,ans,dName(cfg),"Défi envoyé à "+t.name+". 48 h pour jouer les mêmes questions.",()=>groupOnline(kind==="crown"?"crown":"pts"))}
  catch(e){oResultScreen(p,items,ans,dName(cfg),"Le défi n'a pas pu être envoyé : vérifie internet.",()=>groupOnline())}}})},()=>groupOnline())}
function oGroupAccept(c){const cfg=dCfgParse(c.cfg);dPlay({cfg,seed:c.seed,quit:()=>groupOnline(),onEnd:async(p,ans,items)=>{let msg="";
  try{const gp="/groups/"+S.group.code,fresh=await fGet(gp+"/challenges/"+c._id);if(!fresh||fresh.st!=="open")msg="Ce défi était déjà terminé.";
   else{const ms=await fList(gp+"/members"),r=await oResolve(OG.gd,ms,fresh,p);msg=r}}catch(e){msg="Le résultat n'a pas pu être enregistré : vérifie internet."}
  oResultScreen(p,items,ans,dName(cfg),msg,()=>groupOnline(c.kind==="crown"?"crown":"pts"))}})}
/* résultat d'un défi de groupe : places échangées (Couronne) ou points (Points) ; toScore null = forfait */
async function oResolve(gd,ms,c,toScore){const gp="/groups/"+S.group.code,raw=await fReq("GET",gp+"/challenges/"+c._id),cur=fDoc(raw);if(!cur||cur.st!=="open")return "Ce défi était déjà terminé.";c=cur;ms=await fList(gp+"/members");const A=ms.find(m=>m._id===c.from),Bm=ms.find(m=>m._id===c.to),now=Date.now(),ff=toScore==null,ts=ff?-1:toScore;
 const win=ff?c.from:c.fs>ts?c.from:ts>c.fs?c.to:"",w=[[gp+"/challenges/"+c._id,{st:"done",ts,win,end:now}]];let note="",mine="";
 if(c.kind==="crown"){if(win===c.from&&A&&Bm){const o=oCrownOrder(ms),ia=o.indexOf(A),ib=o.indexOf(Bm);o[ia]=Bm;o[ib]=A;
   o.forEach((m,i)=>{if(m===A||m===Bm)w.push([gp+"/members/"+m._id,{rank:i+1,prot:now+ODAY}]);else if(m.rank!==i+1)w.push([gp+"/members/"+m._id,{rank:i+1}])});note="Places échangées";mine=c.to===S.on.uid?"Tu perds ta place, mais tu pourras la reprendre !":""}
  else{if(Bm)w.push([gp+"/members/"+c.to,{prot:now+ODAY}]);if(A){const cool=Object.assign({},A.cool||{});cool[c.to]=now+ODAY;w.push([gp+"/members/"+c.from,{cool,prot:now+ODAY}])}note="Places inchangées";mine=c.to===S.on.uid?"Tu gardes ta place !":""}}
 else{const add=(m,n)=>{if(m)w.push([gp+"/members/"+m._id,{pts:(m.pts||0)+n}])};
  if(ff){add(A,20);note="+20 points"}else if(!win){add(A,10);add(Bm,10);note="+10 points chacun"}
  else{const g=win===c.from?Math.min(60,20+5*(c.gap||0)):20;add(win===c.from?A:Bm,g);add(win===c.from?Bm:A,5);note="+"+g+" points pour le gagnant";mine=win===S.on.uid?"+"+g+" points !":"+5 points pour avoir joué"}}
 w.forEach(x=>{if(x[0].includes("/members/"))x[1].lc=c._id});
 try{await fCommit(w,raw.updateTime)}catch(e){if(e.status===400||e.status===409)return "Ce défi était déjà terminé.";throw e}
 const on=(m,id)=>m&&m.name||(id===c.from?c.fromName:c.toName)||"Ami";
 try{await oSend(c.from,{type:"gres",gid:S.group.code,gname:S.group.name,cid:c._id,win,my:c.fs,their:ts,forfeit:ff,note,opp:on(Bm,c.to)})}catch(e){}
 if(ff)try{await oSend(c.to,{type:"gres",gid:S.group.code,gname:S.group.name,cid:c._id,win,my:-1,their:c.fs,forfeit:false,lostff:true,note: "Délai de 48 h dépassé",opp:on(A,c.from)})}catch(e){}
 const res=win===S.on.uid?"Tu gagnes le défi !":win?"Ton adversaire gagne cette fois.": "Égalité !";return res+" "+(mine||note)}

/* ---------- duel en direct entre amis, sans lien : l'invitation arrive dans l'appli de l'ami ---------- */
const OLIVE={busy:false,seen:{},iv:0};
/* messages non lus d'un type donné (une seule lecture quand il n'y en a pas) */
async function oQuery(type){const j=await fReq("POST","/users/"+S.on.uid+":runQuery",{structuredQuery:{from:[{collectionId:"inbox"}],where:{compositeFilter:{op:"AND",filters:[
 {fieldFilter:{field:{fieldPath:"type"},op:"EQUAL",value:{stringValue:type}}},{fieldFilter:{field:{fieldPath:"read"},op:"EQUAL",value:{booleanValue:false}}}]}},limit:5}});
 return(j||[]).filter(x=>x.document).map(x=>fDoc(x.document))}
const oMark=id=>fSet("/users/"+S.on.uid+"/inbox/"+id,{read:true}).catch(()=>{});
function oLiveDuel(to,name){dPicker("Duel en direct avec "+name,cfg=>liveHost(cfg,{to,name}),()=>friendsHome())}
async function oLiveInvite(inv,code,cfg){const L=LIVE,t0=Date.now(),info=h("p",{class:"muted small","aria-live":"polite"}),cancel=()=>oSend(inv.to,{type:"lcancel",code}).catch(()=>{});
 liveWait("Invitation envoyée",[h("p",{class:"kicker"},dName(cfg)),"Nous attendons "+inv.name+". Le duel commence dès que ton ami touche « Rejoindre ».","Garde cet écran ouvert.",info],
  h("div",{class:"stack"},B("Annuler",()=>{cancel();liveQuit()},"ghost block")));
 try{await oSend(inv.to,{type:"live",code,mode:dName(cfg)});track("live-ami","Duel en direct : ami invité")}
 catch(e){info.textContent="L'invitation n'a pas pu être envoyée : vérifie internet.";return}
 const tick=async()=>{if(!LIVE||LIVE!==L||L.conn)return;
  if(Date.now()-t0>120000){cancel();liveStop();liveWait(inv.name+" n'a pas répondu",["L'appli n'est peut-être pas ouverte de son côté. Tu peux lancer un défi : ton ami jouera dès que possible."],
   h("div",{class:"stack"},B("Lancer un défi",()=>oFriendDuel(inv.to,inv.name),"block",C.grape),B("Réessayer",()=>liveHost(cfg,inv),"ghost block"),h("button",{type:"button",class:"link",onclick:()=>friendsHome()},"Retour")));return}
  try{const no=(await oQuery("lno")).filter(m=>m.code===code);if(no.length){no.forEach(m=>oMark(m._id));liveStop();
   liveWait(inv.name+" ne peut pas jouer maintenant",["Réessaie un peu plus tard, ou lance-lui un défi."],h("div",{class:"stack"},B("Lancer un défi",()=>oFriendDuel(inv.to,inv.name),"block",C.grape),h("button",{type:"button",class:"link",onclick:()=>friendsHome()},"Retour")));return}}catch(e){}
  setTimeout(tick,4000)};
 setTimeout(tick,4000)}
function oLiveAsk(m){if(document.querySelector(".livepop"))return;const n=m.fromName||"Ton ami";
 const gone=async()=>{try{const c=(await oQuery("lcancel")).filter(x=>x.code===m.code);c.forEach(x=>oMark(x._id));return c.length>0}catch(e){return false}};
 const close=()=>{d.remove();clearInterval(w)},no=()=>{close();oMark(m._id);oSend(m.from,{type:"lno",code:m.code}).catch(()=>{})};
 const d=h("div",{class:"livepop",role:"dialog","aria-modal":"true","aria-labelledby":"livet","aria-describedby":"lived",_close:()=>no(),style:"position:fixed;inset:0;z-index:65;background:rgba(10,12,35,.55);display:flex;align-items:center;justify-content:center;padding:18px"},
  h("div",{class:"card",style:"max-width:360px;width:100%;text-align:center"},h("span",{class:"sq",style:"background:"+C.coral+";margin:4px auto 0"},ic("game")),
   h("h2",{id:"livet"},n+" t'invite à un duel en direct"),m.mode?h("p",{class:"kicker"},m.mode):null,h("p",{class:"muted small",id:"lived"},"Vous jouez en même temps, avec les mêmes questions."),
   B("Rejoindre",async()=>{if(await gone()){close();oMark(m._id);toast(n+" a annulé l'invitation.",2600);return}close();oMark(m._id);sfx.tap();liveJoin(m.code)},"block",C.coral),h("button",{type:"button",class:"link",onclick:no},"Pas maintenant")));
 document.body.append(d);sfx.ok&&sfx.ok();buzz();
 const w=setInterval(async()=>{if(!d.isConnected){clearInterval(w);return}if(await gone()){close();oMark(m._id);toast(n+" a annulé l'invitation.",2600)}},5000)}
/* vérifie les invitations toutes les 6 secondes, seulement quand l'appli est à l'écran et hors partie */
async function oLivePoll(){if(!ONLINE||!S.on||!S.on.code||document.hidden||OLIVE.busy||LIVE||document.querySelector(".livepop,.fbar,canvas"))return;OLIVE.busy=true;
 try{const l=(await oQuery("live")).sort((a,b)=>b.ts-a.ts),now=Date.now();for(const m of l){if(now-m.ts>120000||OLIVE.seen[m._id]){oMark(m._id);continue}OLIVE.seen[m._id]=1;oLiveAsk(m);break}}catch(e){}
 OLIVE.busy=false}
function oLiveStart(){if(OLIVE.iv||!ONLINE)return;OLIVE.iv=setInterval(oLivePoll,6000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(oLivePoll,800)});setTimeout(oLivePoll,2500)}

/* ---------- Compte e-mail : relie le compte anonyme (amis, groupes gardés), sauvegarde des progrès, suppression ----------
   Écran caché tant que le fournisseur « E-mail / Mot de passe » n'est pas activé dans Firebase ou que les règles v2 ne sont pas publiées. */
let OEM=null;
async function oAuth(path,body){const r=await tfetch(FBU.auth+"/v1/accounts:"+path+"?key="+FBC.apiKey,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));
 if(!r.ok){const e=new Error((j.error&&j.error.message)||"auth "+r.status);e.status=r.status;throw e}return j}
const oAuthOff=m=>/PASSWORD_LOGIN_DISABLED|OPERATION_NOT_ALLOWED|ADMIN_ONLY_OPERATION/.test(m||"");
async function oEmailOn(){if(OEM!==null)return OEM;if(navigator.onLine===false)return false;
 try{await oAuth("signInWithPassword",{email:"verif-"+oId(8).toLowerCase()+"@example.invalid",password:"x"+oId(10),returnSecureToken:true});OEM=true}
 catch(e){if(!e.status)return false;OEM=!oAuthOff(e.message)}return OEM}
const oAuthMsg=m=>/EMAIL_EXISTS/.test(m)?"Cette adresse a déjà un compte : connecte-toi.":/INVALID_EMAIL|MISSING_EMAIL/.test(m)?"Adresse e-mail invalide.":/WEAK_PASSWORD/.test(m)?"Mot de passe trop court : 8 caractères au moins.":/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(m)?"Adresse ou mot de passe incorrect.":/TOO_MANY_ATTEMPTS/.test(m)?"Trop d'essais. Réessaie dans quelques minutes.":/CREDENTIAL_TOO_OLD|TOKEN_EXPIRED|USER_NOT_FOUND|noauth/.test(m)?"Reconnecte-toi, puis recommence.":/closed/.test(m)||oAuthOff(m)?"Les comptes ne sont pas encore ouverts.":"Connexion impossible. Vérifie internet et réessaie.";
const oSetTok=j=>{OT={t:j.idToken,exp:Date.now()+(+j.expiresIn||3600)*1000}};
const oBkPath=()=>"/users/"+S.on.uid+"/private/backup";
async function oBackupSave(){if(!S.on||!S.on.em)return;const data=JSON.stringify(S,(k,v)=>k==="on"&&v&&typeof v==="object"?undefined:v);if(data.length>900000)throw new Error("big");
 await fSet(oBkPath(),{data,upd:Date.now()});S.on.bk=Date.now();save()}
async function oAccountCreate(email,pw){if(!S.on||!S.on.code)await oActivate();
 try{await fGet(oBkPath())}catch(e){if(e.status===403)throw new Error("closed");throw e}
 const j=await oAuth("update",{idToken:await oToken(),email,password:pw,returnSecureToken:true});oSetTok(j);S.on.rt=j.refreshToken;S.on.em=email;save();
 await oBackupSave();track("compte-cree","Compte : créé")}
async function oAccountLogin(email,pw){const j=await oAuth("signInWithPassword",{email,password:pw,returnSecureToken:true}),prev=S.on;
 oSetTok(j);S.on={uid:j.localId,rt:j.refreshToken,code:null,em:email};let b,u;
 try{[b,u]=await Promise.all([fGet(oBkPath()),fGet("/users/"+j.localId)])}catch(e){S.on=prev;OT={t:null,exp:0};save();throw e}
 let d=null;try{d=b&&b.data?JSON.parse(b.data):null}catch(e){}
 if(d&&typeof d==="object"&&!Array.isArray(d)&&Array.isArray(d.log)&&Array.isArray(d.mine)){S=Object.assign(S,cleanBackup(d));fixS()}
 S.on={uid:j.localId,rt:j.refreshToken,code:u&&u.code||null,em:email,bk:b&&b.upd||0};save();applyLook();track("compte-connexion","Compte : connexion");return!!d}
function oAccountOut(){S.on=null;OT={t:null,exp:0};save()}
/* RGPD : efface le profil, les amis (des deux côtés), les messages, la place dans le groupe, la sauvegarde, le code, puis le compte */
async function oAccountDelete(){const u=S.on.uid,del=p=>fDel(p).catch(()=>{}),ls=p=>fList(p).catch(()=>[]);
 for(const f of await ls("/users/"+u+"/friends")){await del("/users/"+f._id+"/friends/"+u);await del("/users/"+u+"/friends/"+f._id)}
 for(const m of await ls("/users/"+u+"/inbox"))await del("/users/"+u+"/inbox/"+m._id);
 if(S.group&&S.group.code)await del("/groups/"+S.group.code+"/members/"+u);
 await del("/users/"+u+"/private/backup");if(S.on.ps)await del("/pseudos/"+S.on.ps);if(S.on.code)await del("/codes/"+S.on.code);await del("/users/"+u);
 await oAuth("delete",{idToken:await oToken()});track("compte-supprime","Compte : supprimé");oAccountOut()}
const oMail=s=>/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(s);
function accountCard(){if(!ONLINE)return null;const box=h("div",{class:"stack"},h("p",{class:"muted small"},"Vérification…")),sec=h("section",{class:"card",id:"compte"},h("h2",{},"Mon compte"),box);
 const out=h("p",{class:"muted small","aria-live":"polite"}),show=nodes=>{box.replaceChildren(...nodes.filter(Boolean),out)};
 const sure=(e,label,msg)=>{const b=e&&e.currentTarget;if(b&&!b.dataset.sure){b.dataset.sure="1";b.textContent=T(label);out.textContent=T(msg);return false}return true};
 const delBtn=()=>S.on?h("button",{type:"button",class:"link",style:"justify-self:start;padding-left:0;color:var(--muted);margin-top:6px",onclick:async e=>{if(!sure(e,"Toucher encore pour tout supprimer","Ton profil, tes amis, tes messages, ta place dans le groupe et la sauvegarde en ligne seront effacés. Ta progression reste sur ce téléphone."))return;
   out.textContent=T("Suppression…");try{await oAccountDelete();toast("Données en ligne supprimées.",2400);me("reglages")}catch(x){out.textContent=T(oAuthMsg(x.message))}}},T(S.on.em?"Supprimer mon compte":"Supprimer mes données en ligne")):null;
 (async()=>{let on=false;try{on=await oEmailOn()}catch(e){}
  if(S.on&&S.on.em){show([h("p",{},T("Connecté : "),h("b",{},S.on.em)),h("p",{class:"muted small"},S.on.bk?T("Progrès sauvegardés le ")+new Date(S.on.bk).toLocaleString(LANG==="fr"?"fr-FR":LANG==="es"?"es-ES":"en-GB",{dateStyle:"short",timeStyle:"short"}):"Pas encore de sauvegarde."),
   B("Sauvegarder maintenant",async()=>{out.textContent=T("Sauvegarde…");try{await oBackupSave();accountCard.refresh()}catch(x){out.textContent=T(oAuthMsg(x.message))}},"ghost sm"),
   B("Se déconnecter",e=>{if(!sure(e,"Toucher encore pour me déconnecter","Ta progression reste sur ce téléphone. Tu la retrouveras en te reconnectant."))return;oAccountOut();toast("Déconnecté.");me("reglages")},"ghost sm"),delBtn()]);return}
  if(!on){show([h("p",{class:"muted small"},"Bientôt : un compte pour retrouver tes progrès, tes amis et tes groupes sur un autre téléphone. Tout marche déjà sans compte."),delBtn()]);return}
  const em=h("input",{type:"email",inputmode:"email",autocomplete:"email",autocapitalize:"off",spellcheck:"false",maxlength:"200",placeholder:"Adresse e-mail","aria-label":"Adresse e-mail"}),
   pw=h("input",{type:"password",autocomplete:"current-password",minlength:"8",maxlength:"100",placeholder:"Mot de passe","aria-label":"Mot de passe (8 caractères au moins)"}),
   ok=h("input",{type:"checkbox",id:"cgu"}),
   chk=()=>{const e=em.value.trim().toLowerCase(),p=pw.value;if(!oMail(e)){out.textContent=T("Adresse e-mail invalide.");oops(em,false);return null}if(p.length<8){out.textContent=T("Mot de passe trop court : 8 caractères au moins.");oops(pw,false);return null}return[e,p]};
  show([h("p",{class:"muted small"},"Crée un compte pour retrouver tes progrès, tes amis et tes groupes sur un autre téléphone. Sans compte, tout marche aussi."),em,pwBox(pw),h("p",{class:"muted small",style:"margin-top:-4px"},"Mot de passe : 8 caractères au moins."),
   h("label",{class:"small",style:"display:flex;gap:8px;align-items:flex-start"},ok,h("span",{},T("J'accepte les "),h("a",{href:"conditions.html?lang="+LANG,target:"_blank",rel:"noopener"},T("conditions d'utilisation")),T(" et la "),h("a",{href:"confidentialite.html?lang="+LANG,target:"_blank",rel:"noopener"},T("politique de confidentialité")),T(". Moins de 15 ans : avec l'accord d'un parent."))),
   B("Créer mon compte",async()=>{const v=chk();if(!v)return;if(!ok.checked){out.textContent=T("Coche la case pour accepter les conditions et la politique de confidentialité.");oops(ok,false);return}
    out.textContent=T("Création…");try{pw.setAttribute("autocomplete","new-password");await oAccountCreate(v[0],v[1]);toast("Compte créé. Tes progrès sont sauvegardés.",2600);me("reglages")}catch(x){out.textContent=T(oAuthMsg(x.message))}}),
   B("J'ai déjà un compte",async e=>{const v=chk();if(!v)return;if(S.log.length&&!sure(e,"Toucher encore pour me connecter","La progression du compte remplacera celle de ce téléphone."))return;
    out.textContent=T("Connexion…");try{const got=await oAccountLogin(v[0],v[1]);toast(got?"Progrès retrouvés.":"Connecté.",2400);me("reglages")}catch(x){out.textContent=T(oAuthMsg(x.message))}},"ghost sm"),
   h("button",{type:"button",class:"link",style:"justify-self:start;padding-left:0",onclick:async()=>{const e=em.value.trim().toLowerCase();if(!oMail(e)){out.textContent=T("Écris ton adresse e-mail, puis touche encore « Mot de passe oublié ».");oops(em,false);return}
    try{await oAuth("sendOobCode",{requestType:"PASSWORD_RESET",email:e})}catch(x){if(!/EMAIL_NOT_FOUND/.test(x.message)){out.textContent=T(oAuthMsg(x.message));return}}out.textContent=T("Si un compte existe pour cette adresse, un e-mail pour changer le mot de passe vient d'être envoyé.")}},"Mot de passe oublié"),delBtn()])})();
 accountCard.refresh=()=>{const n=accountCard();if(n&&sec.isConnected)sec.replaceWith(n)};return sec}

/* ---------- Pseudo : unique, cherché seulement en entier (pas de liste), aucun e-mail visible ----------
   /pseudos/{pseudo} = {uid}. Caché (« Bientôt ») tant que les règles v2 ne sont pas publiées (lecture refusée). */
const OPS_NO=["admin","administrateur","moderateur","support","verset","versetschool","verset-school","witness","witnessfactory","officiel","jesus","dieu","christ"];
const oPsKey=x=>String(x||"").trim().replace(/^@/,"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g,"_");
const oPsOk=k=>/^[a-z][a-z0-9._-]{2,19}$/.test(k)&&!OPS_NO.includes(k.replace(/[._-]/g,""));
let OPSON=null;
async function oPseudoOn(){if(OPSON!==null)return OPSON;try{await fGet("/pseudos/zz-verif");OPSON=true}catch(e){if(e.status===403)OPSON=false;else return false}return OPSON}
async function oSetPseudo(raw){const k=oPsKey(raw);if(!oPsOk(k))throw new Error("psformat");if(S.on.ps===k)return k;
 let cur;try{cur=await fGet("/pseudos/"+k)}catch(e){if(e.status===403)throw new Error("closed");throw e}
 if(cur&&cur.uid!==S.on.uid)throw new Error("taken");
 if(!cur)try{await fCreate("/pseudos/"+k,{uid:S.on.uid})}catch(e){if(e.status===400||e.status===403||e.status===409)throw new Error("taken");throw e}
 await fSet("/users/"+S.on.uid,{ps:k});const old=S.on.ps;S.on.ps=k;save();if(old&&old!==k)fDel("/pseudos/"+old).catch(()=>{});track("pseudo","Amis : pseudo choisi");return k}
async function oFindPseudo(raw){const k=oPsKey(raw);if(!oPsOk(k))throw new Error("nf");let p;try{p=await fGet("/pseudos/"+k)}catch(e){if(e.status===403||e.status===404)throw new Error("nf");throw e}
 if(!p||!p.uid)throw new Error("nf");if(p.uid===S.on.uid)throw new Error("self");const u=await fGet("/users/"+p.uid);if(!u||!u.code)throw new Error("nf");return u.code}
const oPsMsg=m=>m==="psformat"?"Pseudo : 3 à 20 lettres ou chiffres, sans espace, en commençant par une lettre.":m==="taken"?"Ce pseudo est déjà pris. Essaie une variante.":m==="closed"?"Les pseudos ne sont pas encore ouverts.":"Connexion impossible. Vérifie internet et réessaie.";
function oPseudoCard(){const box=h("div",{class:"stack"},h("p",{class:"muted small"},"Vérification…")),sec=h("section",{class:"card",id:"pseudo"},h("h2",{},"Mon pseudo"),box);
 (async()=>{if(!await oPseudoOn()){box.replaceChildren(h("p",{class:"muted small"},"Bientôt : choisis un pseudo pour que tes amis te trouvent sans code."));return}
  const m=h("p",{class:"muted small","aria-live":"polite"}),inp=h("input",{id:"psin",autocapitalize:"off",autocorrect:"off",spellcheck:"false",autocomplete:"off",enterkeyhint:"done",maxlength:"21",placeholder:"ex. marie_92","aria-label":"Mon pseudo",value:S.on.ps||null});
  const go=async()=>{m.textContent=T("Un instant…");try{const k=await oSetPseudo(inp.value);inp.value=k;m.textContent=T("Ton pseudo : @")+k+T(". Tes amis peuvent te trouver avec.");good(m)}catch(e){m.textContent=T(oPsMsg(e.message));oops(inp,false)}};
  inp.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();go()}};
  box.replaceChildren(h("p",{class:"muted small"},S.on.ps?T("Tes amis te trouvent avec @")+S.on.ps+T(". Ton e-mail n'est jamais montré."):T("Choisis un pseudo : tes amis pourront te trouver sans ton code. Ton e-mail n'est jamais montré.")),inp,B(S.on.ps?"Changer de pseudo":"Choisir ce pseudo",go,"ghost sm"),m)})();return sec}
