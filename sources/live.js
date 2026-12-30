/* ---------- duels : jeux au choix, en direct (PeerJS) ou par lien, avec bilan ---------- */
const LIVE_LIB="https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js",LIVE_PFX="versetschool-live-";
let LIVE=null;
/* les jeux de duel ; m = identifiant court, utilisé dans les liens */
function dModes(){return[
 ["mix","Grand quiz","Tous niveaux mélangés","bulb",C.grape,15],
 ["q0","Quiz facile","Les grands récits","star",C.mint,15],
 ["q1","Quiz moyen","Personnages et lieux","star",C.sky,15],
 ["q2","Quiz expert","Pour les connaisseurs","star",C.rose,15],
 ["vf","Vrai ou faux","Démêle le vrai du faux","check",C.sky,10],
 ["mot","Le mot manquant","Complète le verset","puzzle",C.mint,20],
 ["ref","Trouve la référence","D'où vient ce verset ?","book",C.rose,20],
 ["who","Qui suis-je ?","Devine le personnage","who",C.grape,15],
 ["at","Ancien ou Nouveau ?","Classe les livres, vite !","bolt",C.coral,8]]}
const DTH=()=>Object.keys(THEMES).filter(t=>VERSES.filter(v=>v.th===t).length>=10);
const dMode=m=>dModes().find(x=>x[0]===m)||dModes()[0];
const dThemed=m=>m==="mot"||m==="ref";
function dName(cfg){const md=dMode(cfg.m),t=dThemed(cfg.m)&&cfg.t>=0?DTH()[cfg.t]:null;return md[1]+(t?" · "+TL(t):"")}
function dCfgStr(cfg){return cfg.m+(dThemed(cfg.m)&&cfg.t>=0?"."+cfg.t:"")}
function dCfgParse(s){const m=/^([a-z0-9]{2,3})(?:\.(\d{1,2}))?$/.exec(s||"");if(!m||!dModes().some(x=>x[0]===m[1]))return{m:"mix",t:-1};return{m:m[1],t:m[2]!=null&&+m[2]<DTH().length?+m[2]:-1}}
function dSurprise(){const ms=dModes().map(x=>x[0]),m=pick(ms);return{m,t:dThemed(m)&&Math.random()<.6?Math.floor(Math.random()*DTH().length):-1}}
/* 10 questions identiques pour les deux joueurs, tirées d'une graine commune */
function dSet(cfg,seed){if(cfg.old)return duelQs(seed).map(({q,opts})=>({p:q[0],opts,good:q[1],expl:q[6],ref:q[5]}));const r=rng(seed+"|"+dCfgStr(cfg)),sh=a=>sshuffle(a,r),pk=a=>a[Math.floor(r()*a.length)],m=cfg.m;
 const qz=q=>({p:q[0],opts:sh([q[1],q[2],q[3],q[4]]),good:q[1],expl:q[6],ref:q[5]});
 if(m==="mix")return[...sh(QUIZ[0]).slice(0,4),...sh(QUIZ[1]).slice(0,4),...sh(QUIZ[2]).slice(0,2)].map(qz);
 if(m[0]==="q")return sh(QUIZ[+m[1]]).slice(0,10).map(qz);
 if(m==="vf")return vfPick(sh,r).map(([t,v,ref,expl])=>({p:t,opts:["Vrai","Faux"],good:v==="1"?"Vrai":"Faux",expl,ref}));
 if(m==="who")return sh(WHO).slice(0,10).map(([name,ref,...cl])=>({p:"Qui suis-je ? "+cl.slice(0,2).join(" "),opts:sh([name,...sh(WHO.filter(w=>w[0]!==name)).slice(0,3).map(w=>w[0])]),good:name,expl:cl.join(" "),ref}));
 if(m==="at")return sh(BOOKS).slice(0,10).map(b=>{const k=BOOKS.indexOf(b),nt=k>=39;return{p:"Dans quelle partie de la Bible se trouve le livre « "+b+" » ?",opts:["Ancien Testament","Nouveau Testament"],good:nt?"Nouveau Testament":"Ancien Testament",expl:b+" est le livre n° "+(k+1)+" sur 66. "+(nt?"Le Nouveau Testament compte 27 livres, de Matthieu à l'Apocalypse.":"L'Ancien Testament compte 39 livres, de la Genèse à Malachie."),ref:null}});
 const th=cfg.t>=0?DTH()[cfg.t]:null,pool=VERSES.filter(v=>!th||v.th===th),vs=sh(pool).slice(0,10);
 if(m==="ref")return vs.map(v=>{const same=pool.filter(x=>x.ref!==v.ref&&x.txt!==v.txt),others=same.length>=3?same:VERSES.filter(x=>x.ref!==v.ref&&x.txt!==v.txt);return{p:"D'où vient ce verset ?",verse:v.txt,opts:sh([v.ref,...sh(others).slice(0,3).map(x=>x.ref)]),good:v.ref,expl:v.note||"Ce verset fait partie du thème « "+v.th+" ».",ref:v.ref}});
 const words=[...new Set(VERSES.flatMap(x=>x.txt.split(" ").map(clean)).filter(x=>x.length>4&&/^[a-zà-ÿ]/.test(x)))];
 return vs.map(v=>{const w=v.txt.split(" "),vw=new Set(w.map(clean));let ks=w.map((_,k)=>k).filter(k=>clean(w[k]).length>4&&/^[a-zà-ÿ]/.test(clean(w[k])));if(!ks.length)ks=w.map((_,k)=>k);const k=pk(ks),g=clean(w[k]);
  return{p:"Quel mot manque ?",verse:w.map((x,i)=>i===k?"______":x).join(" "),opts:sh([g,...sh(words.filter(x=>x!==g&&!vw.has(x))).slice(0,3)]),good:g,expl:"« "+v.txt+" »"+(v.note?" "+v.note:""),ref:v.ref}})}
/* une partie : 10 questions chronométrées ; hooks pour le direct */
function dPlay({cfg,seed,live,onAnswer,onEnd,quit}){played("duel");const items=dSet(cfg,seed),md=dMode(cfg.m),sec=md[5],ans=[];let i=0,pts=0;
 const step=()=>{const it=items[i];let done=false,left=sec,t;
  const clock=h("span",{class:"chip",style:"color:"+C.coral},ic("timer"),left+" s"),pb=bar(i,10,md[4],"Questions répondues");
  const finish=(b,ok,pk)=>{if(done)return;done=true;clearInterval(t);if(ok){pts++;gok(b)}else{b?gbad(b):sfx.bad()}ans[i]={pick:pk,ok};
   opts.forEach(x=>{x.disabled=true;if(x.dataset.v===it.good)x.classList.add("right")});if(b&&!ok)b.classList.add("wrong");
   pb.firstChild.style.width=(i+1)*10+"%";onAnswer&&onAnswer(i,ok,pts);
   later(()=>{if(++i<10)step();else onEnd(pts,ans,items)},ok?900:1600)};
  const opts=it.opts.map((o,k)=>{const b=h("button",{type:"button",class:"opt"},h("span",{class:"k"},"ABCD"[k]),h("span",{},o));b.dataset.v=o;b.onclick=()=>finish(b,o===it.good,o);return b});
  render("games",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:quit},ic("x")),pb,clock),
   live?live.top():null,h("p",{class:"kicker",style:"color:"+md[4]},dName(cfg)+" · "+(i+1)+"/10"),
   h("h1",{class:"prompt"},it.p),it.verse?h("section",{class:"card"},h("p",{class:"verse"},it.verse)):null,h("div",{class:"opts"},opts)],true);live&&live.refresh();
  /* chrono sur l'heure réelle : le même pour les deux joueurs, même si un téléphone ralentit l'appli */const end=Date.now()+sec*1000;
  t=every(()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));if(n===left)return;left=n;clock.lastChild.textContent=left+" s";if(left<=Math.min(5,Math.ceil(sec/3)))clock.classList.add("hurry");if(left<=0)finish(null,false,null)},250)};
 step()}
/* bilan : chaque question, ta réponse, la bonne, celle de l'ami, la correction */
function dReview(items,ans,op,opName){return h("section",{class:"stack review"},h("h2",{},"Bilan et corrections"),op?h("p",{class:"muted small"},"À droite de chaque question : ton résultat, puis celui de "+opName+". Touche une question pour voir la correction."):h("p",{class:"muted small"},"Touche une question pour voir la correction."),items.map((it,k)=>{const a=ans[k]||{},o=op&&op[k];
 return h("details",{class:"rv "+(a.ok?"ok":"bad"),open:a.ok?null:""},h("summary",{},h("span",{class:"rvn"},String(k+1)),h("span",{class:"grow"},it.verse||it.p),h("span",{class:"rvm"},a.ok?"✓":"✗"),o==null?null:h("span",{class:"rvm op",title:opName},(opName||"?")[0].toUpperCase()+" "+(o?"✓":"✗"))),
  h("div",{class:"rvb"},a.ok?null:h("p",{},h("span",{class:"muted"},"Ta réponse : "),h("b",{class:"no"},a.pick||"pas de réponse (temps écoulé)")),h("p",{},h("span",{class:"muted"},"Bonne réponse : "),h("b",{class:"yes"},it.good)),
   o==null?null:h("p",{class:"small"},opName+" : "+(o?"juste":"faux")),it.expl?h("p",{class:"small"},it.expl):null,it.ref?h("p",{class:"kicker"},it.ref):null))}))}
/* choix du jeu */
function dPicker(title,onGo,back){let cfg={m:"mix",t:-1};const tiles=h("div",{class:"dpicks"}),thBox=h("div",{class:"stack"});
 const draw=()=>{tiles.replaceChildren(...dModes().map(([m,l,d,i,c])=>h("button",{type:"button",class:"dpick","aria-pressed":String(cfg.m===m),style:"--c:"+c,onclick:()=>{cfg={m,t:dThemed(m)?cfg.t:-1};draw()}},h("span",{class:"sq",style:"background:"+c},ic(i)),h("b",{},l),h("small",{},d))),
   h("button",{type:"button",class:"dpick",style:"--c:"+C.sun,onclick:()=>onGo(dSurprise())},h("span",{class:"sq",style:"background:"+C.sun},ic("bolt")),h("b",{},"Surprise"),h("small",{},"Un jeu tiré au hasard")));
  thBox.replaceChildren(...(dThemed(cfg.m)?[h("p",{style:"font-weight:800"},"Thème des versets"),h("div",{class:"chips"},[["Tous",-1],...DTH().map((t,k)=>[t,k])].map(([t,k])=>h("button",{type:"button","aria-pressed":String(cfg.t===k),style:"--c:"+(THEMES[t]||C.grape),onclick:()=>{cfg.t=k;draw()}},THEMES[t]?h("i"):null,t)))]:[]))};
 draw();render("games",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:back},ic("back")),h("h1",{},title)),h("p",{class:"muted"},"Choisis le jeu. Vous aurez exactement les mêmes 10 questions."),tiles,thBox,B([ic("play"),"Choisir ce jeu"],()=>onGo(cfg),"block",C.grape)])}
/* ----- duel par lien (chacun de son côté) ----- */
function duel(code,target,cfg){cfg=cfg||{m:"mix",t:-1};track(target==null?"duel-lance":"duel-accepte",target==null?"Duel lancé":"Duel relevé");
 dPlay({cfg,seed:code,quit:games,onEnd:(p,ans,items)=>{const url=location.href.split("#")[0]+"#duel-"+code+"-"+p+"-"+dCfgStr(cfg),
  msg=target==null?"Je te défie sur Verset School ("+dName(cfg)+") ! J'ai fait "+p+"/10. Tu auras exactement les mêmes questions : "+url:"Défi relevé ("+dName(cfg)+") : j'ai fait "+p+"/10 (toi : "+target+"/10). "+url,out=h("div",{});
  reward(p);sfx.win();flyDove();
  render("games",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("p",{class:"kicker"},dName(cfg)),h("h1",{},p+" sur 10"),target==null?null:h("h2",{style:"color:"+(p>target?"var(--ok)":p<target?"var(--bad)":C.sun)},p>target?"Tu gagnes le duel !":p<target?"Ton ami gagne cette fois.":"Égalité !"),h("p",{class:"muted"},target==null?"Envoie le défi : ton ami aura exactement les mêmes questions.":"Renvoie ton score à ton ami.")),
   B([ic("users"),target==null?"Envoyer le défi":"Envoyer ma réponse"],async()=>{try{if(navigator.share){await navigator.share({text:msg});return}}catch(e){if(e&&e.name==="AbortError")return}copy(msg,out)},"block",C.grape),out,dReview(items,ans),B("Autre duel",duelHome,"ghost block")],true)}})}
function duelInvite(code,score,cfg){render("games",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},"Un ami te défie !"),h("p",{class:"kicker"},dName(cfg)),h("p",{class:"muted"},"Son score : "+score+"/10. Tu auras exactement les mêmes 10 questions."),h("p",{class:"score"},score+"/10")),B("Relever le défi",()=>duel(code,score,cfg),"block",C.grape),h("button",{type:"button",class:"link",onclick:()=>S.seen?home():welcome(0)},"Plus tard")],true)}
function duelHome(){liveStop();const inp=h("input",{id:"dcode",autocapitalize:"characters",autocorrect:"off",spellcheck:"false",enterkeyhint:"go",placeholder:"Code reçu, ex. K7PM",maxlength:"300",autocomplete:"off",style:"text-transform:uppercase"}),m=h("p",{class:"muted small","aria-live":"polite"});
 inp.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();const c=code();if(c)liveJoin(c)}};
 const code=()=>{const dl=inp.value.match(/#duel-([A-Za-z0-9]{4})(-[0-9]{1,2}(?:-[a-z0-9.]{2,6})?)?/);if(dl){location.hash="#duel-"+dl[1].toUpperCase()+(dl[2]||"");return null}const c=pickCode(inp.value,4,["LIVE","DUEL"]);if(!/^[A-Z0-9]{4}$/.test(c)){m.textContent="Le code fait 4 caractères.";gbad(inp,false);return null}return c};
 render("games",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:games},ic("back")),h("h1",{},"Duel entre amis")),
  ONLINE?h("button",{type:"button",class:"item",style:"border-color:"+C.coral,onclick:()=>{sfx.tap();friendsHome()}},h("span",{class:"sq",style:"background:"+C.coral},ic("bolt")),h("span",{class:"grow"},h("b",{},"Défier un de tes amis directement"),h("small",{},"L'invitation arrive dans son appli : pas de lien à envoyer.")),ic("back","rot")):null,
  h("section",{class:"hero",style:"--c:"+C.coral},h("div",{class:"deco",html:dove("flap")}),h("p",{class:"kicker"},"En direct"),h("h2",{},"Affronte un ami en même temps"),h("p",{},"9 jeux au choix. Vous répondez aux mêmes questions au même moment et voyez le score de l'autre bouger."),h("div",{},B("Créer un duel en direct",()=>dPicker("Duel en direct",cfg=>liveHost(cfg),duelHome),"white"))),
  h("section",{class:"hero",style:"--c:"+C.grape},h("div",{class:"deco",html:dove("slow")}),h("p",{class:"kicker"},"Par lien"),h("h2",{},"Chacun joue quand il veut"),h("p",{},"Joue, puis envoie ton score et le lien. Ton ami aura exactement les mêmes questions."),h("div",{},B("Lancer un duel par lien",()=>dPicker("Duel par lien",cfg=>duel(newCode(),null,cfg),duelHome),"white"))),
  h("section",{class:"card"},h("h2",{},"J'ai reçu un code"),inp,B("Rejoindre le duel en direct",()=>{const c=code();if(c)liveJoin(c)},"block",C.coral),m,h("p",{class:"muted small"},"Pour un duel par lien, ouvre simplement le lien reçu."))])}
/* ----- duel en direct ----- */
function liveLib(){return new Promise((ok,ko)=>{if(window.Peer)return ok();const s=document.createElement("script");s.src=LIVE_LIB;s.onload=()=>window.Peer?ok():ko(new Error("lib"));s.onerror=()=>ko(new Error("lib"));document.head.append(s)})}
function liveStop(){if(!LIVE)return;const L=LIVE;LIVE=null;try{L.conn&&L.conn.close()}catch(e){}try{L.peer&&L.peer.destroy()}catch(e){}}
function liveSend(m){if(!LIVE||!LIVE.conn)return;if(!LIVE.conn.open){(LIVE.q=LIVE.q||[]).push(m);return}try{LIVE.conn.send(m)}catch(e){}}
function liveMyName(){return S.name||"Moi"}
function liveQuit(){liveSend({t:"bye"});liveStop();duelHome()}
function liveWait(title,lines,extra){render("games",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:liveQuit},ic("x")),h("p",{class:"kicker grow",style:"color:"+C.grape},"Duel en direct")),
 h("div",{class:"result live"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},title),...lines.map(l=>typeof l==="string"?h("p",{class:"muted"},l):l)),extra||null],true)}
function liveFail(msg){const cfg=LIVE&&LIVE.cfg||{m:"mix",t:-1},inv=LIVE&&LIVE.inv;liveStop();render("games",[h("div",{class:"result"},h("div",{class:"dv",html:dove("slow")}),h("h1",{},"Connexion impossible"),h("p",{class:"muted"},msg),h("p",{class:"muted small"},"Le duel par lien marche partout : vous jouez chacun de votre côté avec exactement les mêmes questions.")),
 B("Faire ce duel par lien",()=>duel(newCode(),null,cfg),"block",C.grape),B("Réessayer en direct",()=>liveHost(cfg,inv),"ghost block"),h("button",{type:"button",class:"link",onclick:duelHome},"Retour")],true)}
function liveErr(e){const t=e&&e.type;if(LIVE&&LIVE.conn&&LIVE.conn.open&&t!=="peer-unavailable")return;
 if(t==="peer-unavailable")return liveFail("Ce code n'existe pas ou ton ami a fermé l'écran du duel. Demande-lui un nouveau code.");
 if(t==="unavailable-id"&&LIVE&&LIVE.host&&!LIVE.conn){const c=LIVE.cfg;liveStop();return liveHost(c)}
 liveFail(navigator.onLine===false?"Pas de connexion Internet pour l'instant.":"Le réseau bloque la connexion directe entre vos deux téléphones. Essayez en Wi-Fi, ou faites un duel par lien.")}
function liveWire(conn){LIVE.conn=conn;
 conn.on("data",m=>liveOn(m));
 conn.on("open",()=>{const q=(LIVE&&LIVE.q)||[];if(LIVE)LIVE.q=[];q.forEach(m=>{try{conn.send(m)}catch(e){}})});
 conn.on("close",()=>{if(!LIVE||LIVE.conn!==conn)return;if(!LIVE.started){liveStop();toast("Ton ami s'est déconnecté.");return duelHome()}if(!LIVE.over){LIVE.over=true;toast(LIVE.opName+" a quitté le duel.");liveFinish(true)}});
 conn.on("error",()=>{})}
function liveNew(o){LIVE=Object.assign({me:0,op:0,opDone:null,meDone:null,opAt:0,opRes:[],round:0,over:false,started:false,opName:"Ton ami"},o)}
async function liveHost(cfg,inv){liveStop();const code=newCode();liveWait("Connexion…",["Préparation du duel."]);
 try{await liveLib()}catch(e){return liveFail("Impossible de charger le module de duel. Vérifie ta connexion.")}
 const peer=new Peer(LIVE_PFX+code,{debug:0});liveNew({peer,code,host:true,cfg,inv});
 const to=later(()=>{if(LIVE&&LIVE.peer===peer&&!peer.open)liveErr({type:"network"})},15000);
 peer.on("error",liveErr);
 peer.on("open",()=>{clearTimeout(to);track("live-cree","Duel en direct créé");
  if(inv&&inv.to)return oLiveInvite(inv,code,cfg);
  const url=location.href.split("#")[0]+"#live-"+code,msg="Viens m'affronter en direct sur Verset School ("+dName(cfg)+") ! Ouvre ce lien : "+url+" (code : "+code+")",out=h("div",{});
  liveWait("Ton code : "+code,[h("p",{class:"kicker"},dName(cfg)),"Envoie le lien à ton ami. Le duel commence dès qu'il l'ouvre.","Garde cet écran ouvert."],h("div",{class:"stack"},
   B([ic("users"),"Partager le lien"],async()=>{try{if(navigator.share){await navigator.share({text:msg});return}}catch(e){if(e&&e.name==="AbortError")return}copy(msg,out)},"block",C.grape),out))});
 peer.on("connection",conn=>{if(LIVE.conn){conn.on("open",()=>{conn.send({t:"full"});later(()=>conn.close(),300)});return}
  liveWire(conn);conn.on("open",()=>{conn.send({t:"hi",name:liveMyName()})})})}
async function liveJoin(code){liveStop();liveWait("Connexion…",["Connexion au duel "+code+"."]);
 try{await liveLib()}catch(e){return liveFail("Impossible de charger le module de duel. Vérifie ta connexion.")}
 const peer=new Peer({debug:0});liveNew({peer,code,host:false,cfg:{m:"mix",t:-1}});
 peer.on("error",liveErr);
 const to=later(()=>{if(LIVE&&LIVE.peer===peer&&!(LIVE.conn&&LIVE.conn.open))liveErr({type:"network"})},20000);
 peer.on("open",()=>{const conn=peer.connect(LIVE_PFX+code,{reliable:true});liveWire(conn);conn.on("open",()=>{clearTimeout(to);conn.send({t:"hi",name:liveMyName()})})})}
function liveGo(){const L=LIVE;liveSend({t:"go",cfg:dCfgStr(L.cfg),round:L.round});liveCount()}
function liveOn(m){const L=LIVE;if(!L||!m||typeof m!=="object")return;
 if(m.t==="full")return liveFail("Ce duel a déjà commencé avec quelqu'un d'autre.");
 if(m.t==="hi"){L.opName=String(m.name||"Ton ami").slice(0,20);if(L.host&&!L.started){track("live-joue","Duel en direct joué");liveGo()}return}
 if(m.t==="go"){L.cfg=dCfgParse(String(m.cfg||""));L.round=+m.round||0;liveCount();return}
 if(m.t==="pick"){toast(L.opName+" choisit le prochain jeu…");return}
 if(m.t==="a"){L.op=+m.p||0;L.opAt=+m.i||0;L.opRes[L.opAt-1]=!!m.ok;liveScore();return}
 if(m.t==="done"){L.op=+m.p||0;L.opDone=L.op;L.opAt=10;liveScore();if(L.meDone!=null)liveFinish();return}
 if(m.t==="again"){L.wantAgain=true;if(L.again)liveRestart();else toast(L.opName+" veut une revanche !");return}
 if(m.t==="bye"){if(!L.started){const n=L.opName;liveStop();toast(n+" a quitté.");return duelHome()}L.over=true;toast(L.opName+" a quitté le duel.");liveFinish(true)}}
function liveCount(){const L=LIVE;Object.assign(L,{me:0,op:0,opDone:null,meDone:null,opAt:0,opRes:[],ans:null,items:null,again:false,wantAgain:false,shown:false,started:true});
 let n=3;const big=h("p",{class:"score",style:"color:"+C.grape},"3");
 liveWait("Contre "+L.opName,[h("p",{class:"kicker"},dName(L.cfg)),"Mêmes 10 questions, "+dMode(L.cfg.m)[5]+" secondes chacune. Que le meilleur gagne !"],big);
 const t=every(()=>{n--;if(n>0)big.textContent=String(n);else{clearInterval(t);liveGame()}},900)}
function liveRestart(){LIVE.round++;liveCount()}
function liveScore(){const L=LIVE;if(!L||!L.ui)return;L.ui.me.textContent=liveMyName()+" "+L.me;L.ui.op.textContent=L.op+" "+L.opName;
 L.ui.opq.textContent=L.opDone!=null?L.opName+" a terminé":L.opName+" : question "+Math.min(10,(L.opAt||0)+1)+"/10"}
function liveGame(){const L=LIVE;if(!L)return;const me=h("b",{}),op=h("b",{}),opq=h("p",{class:"muted small","aria-live":"polite"});L.ui={me,op,opq};
 dPlay({cfg:L.cfg,seed:L.code+"#"+L.round,quit:liveQuit,
  live:{top:()=>h("div",{class:"stack",style:"gap:4px;justify-items:center"},h("div",{class:"vs"},h("span",{},me),h("i",{},"–"),h("span",{},op)),opq),refresh:liveScore},
  onAnswer:(i,ok,p)=>{if(!LIVE)return;LIVE.me=p;liveSend({t:"a",i:i+1,p,ok});liveScore()},
  onEnd:(p,ans,items)=>{if(!LIVE)return;Object.assign(LIVE,{meDone:p,ans,items});liveSend({t:"done",p});
   LIVE.opDone!=null||LIVE.over?liveFinish(LIVE.over):liveWait("Tu as fini : "+p+"/10",[LIVE.opName+" répond encore…"],h("div",{class:"vs"},h("span",{},me),h("i",{},"–"),h("span",{},op)))}})}
function liveFinish(left){const L=LIVE;if(!L||L.shown)return;if(L.meDone==null&&!left)return;L.shown=true;const a=L.meDone!=null?L.meDone:L.me,b=L.op;
 if(L.meDone!=null)reward(a);sfx.win();flyDove();
 const verdict=left&&L.opDone==null?L.opName+" est parti. Victoire par forfait !":a>b?"Tu gagnes le duel !":a<b?L.opName+" gagne cette fois.":"Égalité !";
 L.finishView=()=>{const again=B([ic("users"),"Revanche, même jeu"],()=>{if(!LIVE||LIVE.over){toast("Ton ami n'est plus connecté.");return}LIVE.again=true;liveSend({t:"again"});if(LIVE.wantAgain)liveRestart();else{again.disabled=true;again.lastChild.textContent="En attente de "+LIVE.opName+"…"}},"block",C.grape);
  const other=L.host&&!left?B("Changer de jeu",()=>{if(!LIVE||LIVE.over){toast("Ton ami n'est plus connecté.");return}liveSend({t:"pick"});dPicker("Prochain jeu",cfg=>{if(!LIVE||LIVE.over){toast("Ton ami n'est plus connecté.");return duelHome()}LIVE.cfg=cfg;LIVE.round++;liveGo()},()=>L.finishView())},"ghost block"):null;
  render("games",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("p",{class:"kicker"},dName(L.cfg)),h("h1",{},verdict),h("div",{class:"vs big"},h("span",{},h("b",{},liveMyName()+" "+a)),h("i",{},"–"),h("span",{},h("b",{},b+" "+L.opName)))),
   left?null:again,other,!left&&!L.host?h("p",{class:"muted small",style:"text-align:center"},L.opName+" peut aussi choisir un autre jeu."):null,
   L.items?dReview(L.items,L.ans,L.opRes,L.opName):null,B("Quitter le duel",liveQuit,"ghost block")],true)};
 L.finishView()}
