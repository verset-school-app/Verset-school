/* ---------- duel en direct (PeerJS, téléphone à téléphone) ---------- */
const LIVE_LIB="https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js",LIVE_PFX="versetschool-live-",LIVE_SEC=15;
let LIVE=null;
function liveLib(){return new Promise((ok,ko)=>{if(window.Peer)return ok();const s=document.createElement("script");s.src=LIVE_LIB;s.onload=()=>window.Peer?ok():ko(new Error("lib"));s.onerror=()=>ko(new Error("lib"));document.head.append(s)})}
function liveStop(){if(!LIVE)return;const L=LIVE;LIVE=null;try{L.conn&&L.conn.close()}catch(e){}try{L.peer&&L.peer.destroy()}catch(e){}}
function liveSend(m){if(!LIVE||!LIVE.conn)return;if(!LIVE.conn.open){(LIVE.q=LIVE.q||[]).push(m);return}try{LIVE.conn.send(m)}catch(e){}}
function liveMyName(){return S.name||"Moi"}
/* écran d'attente commun */
function liveWait(title,lines,extra){render("games",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:()=>{liveSend({t:"bye"});liveStop();duelHome()}},ic("x")),h("p",{class:"kicker grow",style:"color:"+C.grape},"Duel en direct")),
 h("div",{class:"result live"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},title),...lines.map(l=>typeof l==="string"?h("p",{class:"muted"},l):l)),extra||null],true)}
function liveFail(msg){liveStop();render("games",[h("div",{class:"result"},h("div",{class:"dv",html:dove("slow")}),h("h1",{},"Connexion impossible"),h("p",{class:"muted"},msg),h("p",{class:"muted small"},"Le duel par lien marche partout : vous jouez chacun de votre côté avec exactement les mêmes questions.")),
 B("Faire un duel par lien",()=>duel(newCode()),"block",C.grape),B("Réessayer en direct",liveHost,"ghost block"),h("button",{type:"button",class:"link",onclick:duelHome},"Retour")],true)}
function liveErr(e){const t=e&&e.type;if(LIVE&&LIVE.conn&&LIVE.conn.open&&t!=="peer-unavailable")return;
 if(t==="peer-unavailable")return liveFail("Ce code n'existe pas ou ton ami a fermé l'écran du duel. Demande-lui un nouveau code.");
 if(t==="unavailable-id"&&LIVE&&LIVE.host&&!LIVE.conn){liveStop();return liveHost()}
 liveFail(navigator.onLine===false?"Tu n'es pas connecté à Internet.":"Le réseau bloque la connexion directe entre vos deux téléphones. Essayez en Wi-Fi, ou faites un duel par lien.")}
function liveWire(conn){LIVE.conn=conn;
 conn.on("data",m=>liveOn(m));
 conn.on("close",()=>{if(LIVE&&LIVE.conn===conn&&!LIVE.ui){liveStop();toast("Ton ami s'est déconnecté.");return duelHome()}if(LIVE&&LIVE.conn===conn&&!LIVE.over){LIVE.over=true;toast("Ton ami a quitté le duel.");liveFinish(true)}});
 conn.on("open",()=>{const q=(LIVE&&LIVE.q)||[];if(LIVE)LIVE.q=[];q.forEach(m=>{try{conn.send(m)}catch(e){}})});
 conn.on("error",()=>{})}
/* l'hôte crée un code et attend */
async function liveHost(){liveStop();const code=newCode();liveWait("Connexion…",["Préparation du duel."]);
 try{await liveLib()}catch(e){return liveFail("Impossible de charger le module de duel. Vérifie ta connexion.")}
 const peer=new Peer(LIVE_PFX+code,{debug:0});LIVE={peer,code,host:true,me:0,op:0,opDone:null,i:0,over:false,opName:"Ton ami"};
 const to=later(()=>{if(LIVE&&LIVE.peer===peer&&!peer.open)liveErr({type:"network"})},15000);
 peer.on("error",liveErr);
 peer.on("open",()=>{clearTimeout(to);track("live-cree","Duel en direct créé");
  const url=location.href.split("#")[0]+"#live-"+code,msg="Viens m'affronter en direct sur Verset School ! Ouvre ce lien : "+url+" (code : "+code+")",out=h("div",{});
  liveWait("Ton code : "+code,["Envoie le lien à ton ami. Le duel commence dès qu'il l'ouvre.","Garde cet écran ouvert."],h("div",{class:"stack"},
   B([ic("users"),"Partager le lien"],async()=>{try{if(navigator.share){await navigator.share({text:msg});return}}catch(e){if(e&&e.name==="AbortError")return}copy(msg,out)},"block",C.grape),out))});
 peer.on("connection",conn=>{if(LIVE.conn){conn.on("open",()=>{conn.send({t:"full"});later(()=>conn.close(),300)});return}
  liveWire(conn);conn.on("open",()=>{conn.send({t:"hi",name:liveMyName(),code})})})}
/* l'invité rejoint avec le code */
async function liveJoin(code){liveStop();liveWait("Connexion…",["Connexion au duel "+code+"."]);
 try{await liveLib()}catch(e){return liveFail("Impossible de charger le module de duel. Vérifie ta connexion.")}
 const peer=new Peer({debug:0});LIVE={peer,code,host:false,me:0,op:0,opDone:null,i:0,over:false,opName:"Ton ami"};
 peer.on("error",liveErr);
 const to=later(()=>{if(LIVE&&LIVE.peer===peer&&!(LIVE.conn&&LIVE.conn.open))liveErr({type:"network"})},20000);
 peer.on("open",()=>{const conn=peer.connect(LIVE_PFX+code,{reliable:true});liveWire(conn);conn.on("open",()=>{clearTimeout(to);conn.send({t:"hi",name:liveMyName()})})})}
function liveOn(m){if(!LIVE||!m||typeof m!=="object")return;
 if(m.t==="full"){return liveFail("Ce duel a déjà commencé avec quelqu'un d'autre.")}
 if(m.t==="hi"){LIVE.opName=String(m.name||"Ton ami").slice(0,20);if(LIVE.host){track("live-joue","Duel en direct joué");liveSend({t:"go"});liveCount()}return}
 if(m.t==="go"){liveCount();return}
 if(m.t==="a"){LIVE.op=+m.p||0;LIVE.opAt=+m.i||0;liveScore();return}
 if(m.t==="done"){LIVE.op=+m.p||0;LIVE.opDone=LIVE.op;LIVE.opAt=10;liveScore();if(LIVE.meDone!=null)liveFinish();return}
 if(m.t==="again"){LIVE.wantAgain=true;if(LIVE.again)liveRestart();else toast(LIVE.opName+" veut une revanche !");return}
 if(m.t==="bye"){if(!LIVE.ui){const n=LIVE.opName;liveStop();toast(n+" a quitté.");return duelHome()}LIVE.over=true;toast(LIVE.opName+" a quitté le duel.");liveFinish(true)}}
function liveCount(){let n=3;const big=h("p",{class:"score",style:"color:"+C.grape},"3");
 liveWait("Contre "+LIVE.opName,["Mêmes 10 questions. 15 secondes chacune. Que le meilleur gagne !"],big);sfx.tap&&sfx.tap();
 const t=setInterval(()=>{n--;if(n>0){big.textContent=String(n);sfx.tap&&sfx.tap()}else{clearInterval(t);liveGame()}},900);timers.push(t)}
function liveRestart(){Object.assign(LIVE,{me:0,op:0,opDone:null,meDone:null,i:0,opAt:0,again:false,wantAgain:false,round:(LIVE.round||0)+1});liveCount()}
function liveScore(){const L=LIVE;if(!L||!L.ui)return;L.ui.me.textContent=liveMyName()+" "+L.me;L.ui.op.textContent=L.op+" "+L.opName;
 L.ui.opq.textContent=L.opDone!=null?L.opName+" a terminé":L.opName+" : question "+Math.min(10,(L.opAt||0)+1)+"/10"}
function liveGame(){played("duel");const L=LIVE;if(!L)return;const items=duelQs(L.code+(L.round?String(L.round):""));L.i=0;L.me=0;
 const me=h("b",{}),op=h("b",{}),opq=h("p",{class:"muted small","aria-live":"polite"});L.ui={me,op,opq};
 const step=()=>{if(!LIVE)return;const it=items[L.i],q=it.q;let done=false,left=LIVE_SEC;
  const clock=h("span",{class:"chip",style:"color:"+C.coral},ic("timer"),left+" s"),pb=bar(L.i,10,C.grape);
  const finish=(b,ok)=>{if(done)return;done=true;clearInterval(t);if(ok){L.me++;gok(b)}else{b?gbad(b):sfx.bad()}
   opts.forEach(x=>{x.disabled=true;if(x.dataset.v===q[1])x.classList.add("right")});if(b&&!ok)b.classList.add("wrong");
   pb.firstChild.style.width=(L.i+1)*10+"%";liveSend({t:"a",i:L.i+1,p:L.me});liveScore();
   later(()=>{if(++L.i<10)step();else{L.meDone=L.me;liveSend({t:"done",p:L.me});L.opDone!=null||L.over?liveFinish(L.over):liveWait("Tu as fini : "+L.me+"/10",[L.opName+" répond encore…"],h("div",{class:"vs"},h("span",{},me),h("i",{},"–"),h("span",{},op)))}},ok?900:1600)};
  const opts=it.opts.map((o,k)=>{const b=h("button",{type:"button",class:"opt"},h("span",{class:"k"},"ABCD"[k]),h("span",{},o));b.dataset.v=o;b.onclick=()=>finish(b,o===q[1]);return b});
  let t;
  render("games",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:()=>{liveSend({t:"bye"});liveStop();games()}},ic("x")),pb,clock),
   h("div",{class:"vs"},h("span",{},me),h("i",{},"–"),h("span",{},op)),opq,
   h("p",{class:"kicker",style:"color:"+C.grape},"Duel en direct · "+(L.i+1)+"/10"),h("h1",{class:"prompt"},q[0]),h("div",{class:"opts"},opts)],true);liveScore();
  t=every(()=>{left--;clock.lastChild.textContent=left+" s";if(left<=5)clock.classList.add("hurry");if(left<=0)finish(null,false)},1000)};
 step()}
function liveFinish(left){const L=LIVE;if(!L)return;if(L.meDone==null&&!left)return;const a=L.meDone!=null?L.meDone:L.me,b=L.op;
 if(L.shown===L.round+"")return;L.shown=L.round+"";if(L.meDone!=null)reward(a);sfx.win();flyDove();
 const verdict=left&&L.opDone==null?"Ton ami est parti. Victoire par forfait !":a>b?"Tu gagnes le duel !":a<b?L.opName+" gagne cette fois.":"Égalité !";
 const again=B([ic("users"),"Revanche"],()=>{if(!LIVE||LIVE.over){toast("Ton ami n'est plus connecté.");return}LIVE.again=true;liveSend({t:"again"});if(LIVE.wantAgain)liveRestart();else{again.disabled=true;again.lastChild.textContent="En attente de "+LIVE.opName+"…"}},"block",C.grape);
 render("games",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},verdict),h("div",{class:"vs big"},h("span",{},h("b",{},liveMyName()+" "+a)),h("i",{},"–"),h("span",{},h("b",{},b+" "+L.opName)))),
  left?null:again,B("Tous les jeux",()=>{liveSend({t:"bye"});liveStop();games()},"ghost block")],true)}
