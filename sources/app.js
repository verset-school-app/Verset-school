"use strict";
Object.assign(REFTXT,REFTXT2);
const $app=document.getElementById("app"),$nav=document.getElementById("nav");
/* animations dessinées en JavaScript : elles suivent le réglage du téléphone (lu à chaque fois, il peut changer appli ouverte)
   et le réglage de l'appli (Réglages › Animations : « Aucune » les coupe toutes, « Douces » coupe les grands mouvements :
   confettis, colombe qui traverse l'écran, mot qui saute) */
const RMQ=matchMedia("(prefers-reduced-motion: reduce)");const noMo=()=>RMQ.matches||(typeof S!=="undefined"&&S&&S.motion==="off");const bigMo=()=>noMo()||(typeof S!=="undefined"&&S&&S.motion==="soft");
const C={grape:"var(--grape)",sky:"var(--sky)",coral:"var(--coral)",mint:"var(--mint)",sun:"var(--sun)",rose:"var(--rose)",ok:"var(--ok)",bad:"var(--bad)"};
const ICON={mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M9 21h6"/>',shield:'<path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',pause:'<path d="M9 5v14M15 5v14"/>',home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',book:'<path d="M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1zM12 6v14"/>',game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5M15.5 11h.01M18 14h.01"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0012 3z"/>',chart:'<path d="M5 21V11M12 21V4M19 21v-7"/>',play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',back:'<path d="M15 5l-7 7 7 7"/>',sound:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>',flame:'<path d="M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-3 2-4 3-6 1 2 2 2 3 2 0-3-1-5 0-7z"/>',star:'<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.8 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',drop:'<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',bolt:'<path d="M13 2L4 14h7l-1 8 10-13h-7z"/>',check:'<path d="M5 12l5 5 9-10"/>',heart:'<path d="M12 20C5 15 3 12 3 8.5A4.5 4.5 0 0112 7a4.5 4.5 0 019 1.5c0 3.5-2 6.5-9 11.5z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',type:'<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',puzzle:'<path d="M10 3h4v3a2 2 0 104 0V3h3v7h-3a2 2 0 100 4h3v7h-7v-3a2 2 0 10-4 0v3H3v-7h3a2 2 0 100-4H3V3z"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',who:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',scale:'<path d="M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',books:'<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 2.5 15.5-3.5 1z"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',cards:'<rect x="3" y="5" width="12" height="15" rx="2"/><path d="M9 3h10a2 2 0 012 2v13"/>',bell:'<path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4"/>',church:'<path d="M12 2v5M9.5 4.5h5M5 22V12l7-5 7 5v10M9 22v-5a3 3 0 016 0v5M3 22h18"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5M16 4.5a3.5 3.5 0 010 7M22 20c-.5-2.5-2-4-4-4.6"/>'};
const TI={Foi:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',"Espérance":'<path d="M3 18h18M6 18a6 6 0 0112 0M12 4v4M4.9 9.9l2.1 2.1M19.1 9.9L17 12"/>',Joie:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',"Identité":'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',Paix:'<path d="M3 9c3-3 6 3 9 0s6-3 9 0M3 15c3-3 6 3 9 0s6-3 9 0"/>',Force:'<path d="M2 20L9 7l4 7 3-4 6 10z"/>',Amour:ICON.heart,Confiance:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13c0 5 4 8 7 8s7-3 7-8M8 11h8"/>',Pardon:'<path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5"/>',"Prière":ICON.drop,Salut:'<path d="M12 3v18M6 9h12"/>',"Jésus":'<path d="M4 19h16M5 19l-1-11 5 4 3-7 3 7 5-4-1 11"/>',Sagesse:ICON.bulb,Louange:'<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',"Mes versets":ICON.star};

/* ---------- colombe ---------- */
const BODY="M3 31 L14 29 C20 26 27 25 34 26 C40 27 45 26 49 22 C52 19 55 18 58 19 C61 20 62 23 62 25 L67 26.5 L62 28 C61 34 53 39 43 40 C33 41 24 39 17 35 L5 38 L9 33 Z";
const WING="M25 28 C21 18 23 7 31 1 C36 9 41 17 47 27 C40 30 32 30 25 28 Z";
const dove=(cls="")=>`<svg class="dove ${cls}" viewBox="0 0 72 44" aria-hidden="true"><path class="wb" d="${WING}" fill="currentColor"/><path d="${BODY}" fill="currentColor"/><path class="wf" d="${WING}" fill="currentColor"/><circle class="eye" cx="56.5" cy="22.5" r="1.7"/><path d="M63 27.5c3 1 5 3 6 6" fill="none" stroke="#7BC043" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="67" cy="30" rx="2.6" ry="1.2" fill="#7BC043" transform="rotate(30 67 30)"/><ellipse cx="68.5" cy="34" rx="2.6" ry="1.2" fill="#7BC043" transform="rotate(75 68.5 34)"/></svg>`;

/* ---------- état ---------- */
let S={seen:false,goal:3,focus:null,sound:true,quiz:{},path:null,prayed:0,mine:[],lv:{},due:{},log:[],ch:{},seenQ:{},bonus:0,facts:{},played:{},best:0,notes:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem("verset-school")||"{}"))}catch(e){}
/* Données d'une ancienne version, abîmées ou restaurées : on remet d'aplomb ce qui manque, sans rien perdre de bon. */
/* Code de restauration collé : seules les données de progression sont reprises ; l'identité en ligne (clé de connexion) et les clés spéciales sont ignorées. */
function cleanBackup(d){const o={};for(const k of Object.keys(d)){if(k==="on"||k==="__proto__"||k==="constructor"||k==="prototype"||!/^[A-Za-z][\w]{0,30}$/.test(k))continue;const v=d[k];if(typeof v==="function")continue;o[k]=v}if(typeof o.name==="string")o.name=o.name.slice(0,40);return o}
function fixS(){const D={quiz:{},mine:[],lv:{},due:{},log:[],ch:{},seenQ:{},facts:{},played:{},notes:{},journal:[],pdays:[],mem:{}};
 for(const k in D){const v=S[k],arr=Array.isArray(D[k]);if(arr?!Array.isArray(v):(!v||typeof v!=="object"||Array.isArray(v)))S[k]=D[k]}
 S.log=S.log.filter(x=>x&&typeof x==="object");S.mine=S.mine.filter(v=>v&&typeof v.ref==="string"&&typeof v.txt==="string");
 S.goal=[1,3,5].includes(+S.goal)?+S.goal:3;if(S.tm!=null&&S.tm!=="calm")S.tm="";if(S.path&&(typeof S.path!=="object"||!PATHS[S.path.k]))S.path=null;
 for(const k of ["prayed","bonus","best"])if(typeof S[k]!=="number"||!isFinite(S[k]))S[k]=0;
 for(const k of ["bestC","anBestC","etBestC","manBestC"])if(S[k]!=null&&(typeof S[k]!=="number"||!isFinite(S[k])))S[k]=0;
 /* compteurs facultatifs (minutes de prière, récitations, records des jeux) : un nombre ou rien, jamais du texte (« x5 minutes ») */
 for(const k of ["ptime","recite","anBest","colBest","etBest","manBest"])if(S[k]!=null&&(typeof S[k]!=="number"||!isFinite(S[k])))S[k]=0;
 S.journal=S.journal.filter(x=>x&&typeof x==="object"&&typeof x.t==="string"&&x.t.trim()).map((x,i)=>Object.assign(x,{id:typeof x.id==="string"?x.id:"j"+i+"_"+Date.now(),n:+x.n>0?Math.floor(+x.n):0,d:+x.d||Date.now()}));
 S.pdays=S.pdays.filter(x=>typeof x==="string");if(S.oldDays!=null)S.oldDays=oldDays();trimLog();if(S.mysth!=null&&!Array.isArray(S.mysth))S.mysth=[];if(S.rec!=null&&(typeof S.rec!=="object"||Array.isArray(S.rec)))S.rec={};
 if(S.myst!=null&&(typeof S.myst!=="object"||!Array.isArray(S.myst.tries)))S.myst=null;if(S.mystz!=null&&typeof S.mystz!=="object")S.mystz=null;if(S.declp!=null&&(typeof S.declp!=="object"||!Array.isArray(S.declp.r)))S.declp=null;
 if(S.name!=null)S.name=typeof S.name==="string"?S.name.slice(0,40):"";if(S.fsent!=null&&(typeof S.fsent!=="object"||Array.isArray(S.fsent)))S.fsent={};
 /* groupe WhatsApp abîmé : sans code, on le retire ; sans « moi » (prénom dans le groupe), on reprend le prénom, sinon « undefined » s'affichait et partait dans le message du groupe */
 if(S.group!=null){const g=S.group;if(!g||typeof g!=="object"||Array.isArray(g)||typeof g.code!=="string"||!g.code)S.group=null;else{if(typeof g.name!=="string"||!g.name.trim())g.name="Groupe "+g.code;if(typeof g.me!=="string"||!g.me.trim())g.me=(S.name||"").trim()||"Moi";g.me=g.me.slice(0,40);g.name=g.name.slice(0,60)}}}
try{fixS()}catch(e){}
const save=()=>{try{localStorage.setItem("verset-school",JSON.stringify(S));save.warned=false}catch(e){if(!save.warned){save.warned=true;setTimeout(()=>{try{toast(/quota/i.test((e&&e.name||"")+" "+(e&&e.message||""))||(e&&(e.code===22||e.code===1014))?"Mémoire du téléphone pleine : tes derniers progrès ne sont pas enregistrés. Libère un peu de place.":"Ton navigateur bloque l'enregistrement (navigation privée ou données de site bloquées) : tes progrès ne seront pas gardés.",6000)}catch(x){}},0)}}clearTimeout(window.__bt);window.__bt=setTimeout(()=>{try{checkBadges()}catch(e){}},500)};
/* l'appli passe en arrière-plan ou se ferme : on enregistre une dernière fois (notes en cours de frappe) */
/* brouillons (nouveau sujet de prière, nouveau verset) : gardés si on quitte l'écran par erreur */
const DR=()=>S.drafts&&typeof S.drafts==="object"&&!Array.isArray(S.drafts)?S.drafts:(S.drafts={});
const keepDraft=(k,x,n)=>{x=String(x||"");if(x.trim())DR()[k]=x.slice(0,n);else delete DR()[k]};
const flushSave=()=>{try{localStorage.setItem("verset-school",JSON.stringify(S))}catch(e){}};addEventListener("pagehide",flushSave);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flushSave()});
/* date du jour AAAA-MM-JJ (heure locale), sans Intl : appelée des centaines de fois au démarrage */
/* nom court du jour (« lun », « Mon ») : calculé une fois par jour de la semaine (LOCALE ne change qu'au rechargement), au lieu de 7 formatages à chaque affichage */
const WKF={};const wkday=d=>{const g=new Date(d+"T12:00").getDay();return WKF[g]||(WKF[g]=new Date(d+"T12:00").toLocaleDateString(LOCALE,{weekday:"short"}).replace(".",""))};
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);const m=d.getMonth()+1,j=d.getDate();return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(j<10?"0":"")+j};
const dayIndex=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const all=()=>[...VERSES,...S.mine];
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pick=a=>a[Math.floor(Math.random()*a.length)];
/* l'historique garde les 2000 derniers exercices ; ce qui sort est résumé (points dans S.bonus, jours dans S.oldDays)
   pour que les points, le niveau, la série et les jours de pratique ne baissent jamais */
function oldDays(){return Array.isArray(S.oldDays)?S.oldDays.filter(x=>typeof x==="string"):[]}
function trimLog(){const MAX=2000;if(!Array.isArray(S.log)||S.log.length<=MAX)return;const old=S.log.slice(0,S.log.length-MAX);S.log=S.log.slice(-MAX);
 S.bonus=(+S.bonus||0)+old.reduce((t,x)=>t+(x.ok?10:3),0);const set=new Set(oldDays());old.forEach(x=>{if(typeof x.d==="string")set.add(x.d)});S.oldDays=[...set].sort()}
const days=()=>new Set([...oldDays(),...S.log.map(x=>x.d)]).size;
/* bouclier de série : un jour oublié ne casse pas la flamme */
const SHMAX=2;
const shield=()=>{if(!S.shield||typeof S.shield!=="object")S.shield={n:0,used:[],ed:""};return S.shield};
const actDays=()=>{const s=new Set([...oldDays(),...S.log.map(x=>x.d)]);(S.shield&&S.shield.used||[]).forEach(d=>s.add(d));return s};
function shieldEarn(){const sh=shield(),n=streak();if(sh.ed===day()||sh.n>=SHMAX)return false;if(n===3||(n>0&&n%7===0)){sh.n++;sh.ed=day();S.shieldNote="earn";save();track("bouclier-gagne","Bouclier gagné");return true}return false}
function shieldCheck(){const sh=shield();if(!sh.n||!S.log.length)return;const s=actDays();if(s.has(day(-1)))return;let k=-2;while(k>-40&&!s.has(day(k)))k--;if(!s.has(day(k)))return;const miss=-k-1;if(miss>sh.n)return;let run=0,j=k;while(s.has(day(j))){run++;j--}if(run<2)return;
 for(let m=1;m<=miss;m++)sh.used.push(day(-m));/* jours protégés : tous gardés (une longue série en compte beaucoup ; les oublier casserait la flamme) */sh.used=[...new Set(sh.used.filter(x=>typeof x==="string"))].sort().slice(-3000);sh.n-=miss;S.shieldNote="used:"+miss;save();track("bouclier-utilise","Bouclier utilisé")}
function streak(){const s=actDays();let n=0,k=s.has(day())?0:-1;while(s.has(day(k))){n++;k--}return n}
const xp=()=>S.log.reduce((t,x)=>t+(x.ok?10:3),0)+(S.bonus||0);
const level=()=>Math.floor(xp()/100)+1;
const todayCount=()=>S.log.filter(x=>x.d===day()).length;
const mastered=()=>all().filter(v=>(S.lv[v.id]||0)>=3).length;
const dueList=()=>all().filter(v=>S.due[v.id]&&S.due[v.id]<=day());
const colorOf=v=>THEMES[v.th]||"#6A45F5";
const reward=n=>{S.bonus=(S.bonus||0)+n;save()};
const played=g=>{S.played[g]=1;save()};
/* Statistiques anonymes (GoatCounter, sans cookie) : seuls des noms d'événements sont envoyés, jamais ta progression. */
const track=(p,t)=>{try{window.goatcounter&&window.goatcounter.count({path:p,title:t||p,event:true})}catch(e){}};
function trackReturn(){try{
 if(!S.first){const isNew=!S.log.length;S.first=isNew?day():[...oldDays(),...S.log.map(x=>x.d)].reduce((m,d)=>d<m?d:m,S.log[0].d);S.ret=S.ret||{};save();if(isNew)track("premiere-visite","Première visite")}
 S.ret=S.ret||{};const n=Math.round((new Date(day())-new Date(S.first))/864e5);
 [1,3,7].forEach(t=>{if(n>=t&&!S.ret[t]){S.ret[t]=1;track("retour-apres-"+t+(PLN(t)?"-jours":"-jour"),"Retour après "+t+(PLN(t)?" jours":" jour"))}});save();
}catch(e){}}
function gotPath(id){return S.path&&S.log.some(x=>x.id===id&&x.t>=S.path.t)}
function nextVerse(){const a=all().filter(v=>typeof kidsOK!=="function"||kidsOK(v));const p=S.path&&PATHS[S.path.k].ids.find(id=>!gotPath(id));return dueList()[0]||(p&&a.find(v=>v.id===p))||a.find(v=>v.th===S.focus&&!S.lv[v.id])||a.find(v=>!S.lv[v.id])||pick(a)}

/* ---------- utilitaires DOM ---------- */
/* lisibilité : une couleur vive utilisée pour du TEXTE est rapprochée de la couleur du texte (plus foncée en clair, plus claire en sombre) */
const TCOL_KEEP=/^(#fff|#ffffff|white|inherit|transparent|currentcolor|var\(--(fg|muted|bg|card)\)|#241600)$/i;
function tcol(st){return st.indexOf("color:")<0?st:st.replace(/(^|;)(\s*)color:([^;]+)/g,(m,a,sp,c)=>{c=c.trim();if(c==="var(--sun)")c="var(--sun-t)";return TCOL_KEEP.test(c)||/color-mix/.test(c)?m:a+sp+"color:color-mix(in srgb,"+c+" var(--tk,70%),var(--fg))"})}
function h(tag,at,...kids){const e=document.createElement(tag);if(at)for(const k in at){const v=at[k];if(v==null||v===false)continue;if(k.startsWith("on")||k[0]==="_")e[k]=v;else if(k==="html")e.innerHTML=v;else e.setAttribute(k,k==="style"&&typeof v==="string"?tcol(v):v===true?"":v)}for(const c of kids.flat(9))if(c!=null&&c!==false)e.append(c.nodeType?c:String(c));return e}
Object.assign(ICON,{lsun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',lamp:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/><path d="M17 3l.6 1.4L19 5l-1.4.6L17 7l-.6-1.4L15 5l1.4-.6z" fill="currentColor"/>'});
const SKINS=[["colombe","Colombe",["#6A45F5","#1677C7","#F2552C"]],["ocean","Océan",["#1769C4","#0E9BB0","#EE6A3A"]],["foret","Forêt",["#2E7D4F","#2A878A","#D2652C"]],["aurore","Aurore",["#D93F78","#7457F0","#F2783C"]],["ardoise","Ardoise",["#4B5D82","#3F7FA6","#C8684A"]]];
function isNight(){const hr=new Date().getHours();return hr>=21||hr<7}
function applyLook(){document.documentElement.style.fontSize={big:"112.5%",xl:"125%"}[S.fsz]||"";const r=document.documentElement,m=S.look||"auto",night=m==="night"||(S.nightAuto&&isNight());
 if(night||m==="dark")r.setAttribute("data-theme","dark");else if(m==="light")r.setAttribute("data-theme","light");else r.removeAttribute("data-theme");
 night?r.setAttribute("data-night",""):r.removeAttribute("data-night");
 S.skin&&S.skin!=="colombe"?r.setAttribute("data-skin",S.skin):r.removeAttribute("data-skin");
 S.motion&&S.motion!=="full"?r.setAttribute("data-motion",S.motion):r.removeAttribute("data-motion");
 if(!document.querySelector(".amb"))document.body.prepend(h("div",{class:"amb","aria-hidden":"true"},h("i"),h("i")));
 requestAnimationFrame(()=>{const mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.content=getComputedStyle(r).getPropertyValue("--bg").trim()||"#6A45F5"})}
setInterval(()=>{if(S.nightAuto)applyLook()},60000);
/* mode Auto : le téléphone passe en sombre ou en clair, appli ouverte : la barre d'état suit la page */
try{const mq=matchMedia("(prefers-color-scheme: dark)"),cb=()=>applyLook();mq.addEventListener?mq.addEventListener("change",cb):mq.addListener(cb)}catch(e){}
/* passage à minuit, appli restée ouverte : l'accueil passe au nouveau jour (séance, objectif, verset mystère) ; jamais pendant un exercice */
let shownDay=day();const dayCheck=()=>{if(document.hidden)return;const d=day();if(d===shownDay)return;shownDay=d;if(tab==="home"&&!document.body.classList.contains("focus")&&!document.querySelector("[aria-modal=true],.sheet,.splash"))home()};setInterval(dayCheck,60000);document.addEventListener("visibilitychange",dayCheck);document.addEventListener("visibilitychange",()=>{if(!document.hidden&&S.nightAuto)applyLook()});
function langPick(){return h("div",{class:"chips",role:"group","aria-label":"Langue · Language · Idioma"},LANGS.map(([c,n])=>{const b=h("button",{type:"button","aria-pressed":String(c===LANG),lang:c},n);b.onclick=()=>{if(c!==LANG){sfx.tap();setLang(c)}};return b}))}
function lookCard(){const re=()=>{save();applyLook();me()};
 const modes=[["auto","phone","Auto"],["light","lsun","Clair"],["dark","moon","Sombre"],["night","lamp","Nuit"]];
 const tg=h("button",{type:"button",class:"tg",role:"switch","aria-checked":String(!!S.nightAuto),"aria-label":"Nuit automatique"});tg.onclick=()=>{S.nightAuto=!S.nightAuto;re()};
 return h("section",{class:"card"},/* le titre « Apparence » est déjà au-dessus de la carte */
  h("p",{style:"font-weight:800"},"Mode d'affichage"),
  h("div",{class:"modes",role:"group","aria-label":"Mode d'affichage"},modes.map(([k,i,l])=>h("button",{type:"button","aria-pressed":String((S.look||"auto")===k),onclick:()=>{S.look=k;re()}},ic(i),l))),
  h("p",{class:"muted small"},"Nuit : fond sombre aux tons chauds et couleurs adoucies, pour reposer les yeux le soir. Auto suit le réglage de ton téléphone."),
  h("div",{class:"switch"},h("span",{},"Passer en mode nuit de 21 h à 7 h"),tg),
  h("p",{style:"font-weight:800"},"Thème de couleurs"),
  h("div",{class:"looks"},SKINS.map(([k,l,cs])=>h("button",{type:"button",class:"look","aria-pressed":String((S.skin||"colombe")===k),onclick:()=>{S.skin=k;re()}},h("span",{class:"sw"},cs.map(c=>h("i",{style:"background:"+c}))),l))),
  h("p",{style:"font-weight:800"},"Animations"),
  h("div",{class:"chips"},[["full","Toutes"],["soft","Douces"],["off","Aucune"]].map(([k,l])=>h("button",{type:"button","aria-pressed":String((S.motion||"full")===k),style:"--c:var(--grape)",onclick:()=>{S.motion=k;re()}},l))),
  h("p",{class:"muted small"},"Douces : sans mouvements décoratifs en continu. Aucune : rien ne bouge."),
  h("p",{style:"font-weight:800"},"Taille du texte"),
  h("div",{class:"chips",role:"group","aria-label":"Taille du texte"},[["","Normale"],["big","Grande"],["xl","Très grande"]].map(([k,l])=>h("button",{type:"button","aria-pressed":String((S.fsz||"")===k),style:"--c:var(--grape)",onclick:()=>{S.fsz=k;re()}},l))),
  h("p",{class:"muted small"},"Pour lire les versets plus confortablement."),
  h("p",{style:"font-weight:800"},"Jeux chronométrés"),
  h("div",{class:"chips",role:"group","aria-label":"Jeux chronométrés"},[["","Temps normal"],["calm","Plus de temps"]].map(([k,l])=>h("button",{type:"button","aria-pressed":String((S.tm||"")===k),style:"--c:var(--grape)",onclick:()=>{S.tm=k;re()}},l))),
  h("p",{class:"muted small"},"Plus de temps : 50 % de temps en plus au Sprint, aux Mots brouillés, aux Étoiles de Bethléem et à Attrape la manne, avec des records à part. Pour les enfants, ou pour jouer à son rythme."))}
/* temps des jeux chronométrés (réglage « Plus de temps » : +50 %, arrondi à 5 s) */
const TM=n=>S.tm==="calm"?Math.round(n*1.5/5)*5:n;
/* avec plus de temps, les records sont gardés à part : ils restent comparables */
const RK=k=>S.tm==="calm"?k+"C":k;
/* libellé du record, qui précise le mode « Plus de temps » */
const RL=(n,c)=>S.tm==="calm"?c:n;
const ic=(n,cls)=>h("span",{class:"ic "+(cls||""),"aria-hidden":"true",html:'<svg viewBox="0 0 24 24">'+((Object.hasOwn(ICON,n)&&ICON[n])||(Object.hasOwn(TI,n)&&TI[n])||ICON.book||"")+"</svg>"});
function B(label,f,cls="",c){const b=h("button",{type:"button",class:"btn "+cls,style:c?"--c:"+c:null},label);b.onclick=e=>{ripple(b,e);sfx.tap();f&&f(e)};return b}
const bar=(a,b,c,lbl)=>{const w=h("div",{class:"bar",role:"progressbar","aria-label":lbl||"Progression","aria-valuemin":"0","aria-valuemax":String(b),"aria-valuenow":String(a),style:c?"--c:"+c:null},h("i"));requestAnimationFrame(()=>requestAnimationFrame(()=>{w.firstChild.style.width=Math.min(100,b?a/b*100:0)+"%"}));return w};
/* met à jour une barre : largeur et valeur annoncée au lecteur d'écran */
const barSet=(w,a,b)=>{w.firstChild.style.width=Math.min(100,b?a/b*100:0)+"%";w.setAttribute("aria-valuenow",String(a))};
const lvDots=n=>h("span",{class:"dots",role:"img","aria-label":"Niveau de ce verset : "+n+" sur 5"},[0,1,2,3,4].map(k=>h("i",{class:k<n?"on":""})));
const bgUrl=r=>"https://www.biblegateway.com/passage/?search="+encodeURIComponent(TB(r))+"&version="+BGVER;
const refLink=(r,c)=>r?h("a",{class:"reflink",href:bgUrl(r),target:"_blank",rel:"noopener",style:c?"--c:"+c:null},r,ic("ext")):null;
let timers=[];const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};const every=(f,ms)=>{const t=setInterval(f,ms);timers.push(t);return t};
function clearTimers(){timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]}
let VA=null;
function stopSpeech(){try{speechSynthesis.cancel()}catch(e){}try{if(VA){VA.pause();VA=null}}catch(e){}}

/* ---------- sons et effets ---------- */
let AC;
function tone(f,d,type="sine",when=0,vol=.12){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
const sfx={tap:()=>tone(620,.05,"sine",0,.03),ok:()=>{tone(660,.14);tone(990,.28,"sine",.09)},bad:()=>{tone(220,.22,"triangle");tone(180,.25,"triangle",.1)},win:()=>[523,659,784,1046].forEach((f,k)=>tone(f,.3,"sine",k*.11)),flip:()=>tone(880,.06,"triangle",0,.05)};
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}};
function ripple(el,e){if(noMo()||!el.animate)return;const r=el.getBoundingClientRect(),s=Math.max(r.width,r.height)*1.4,x=(e&&e.clientX?e.clientX-r.left:r.width/2)-s/2,y=(e&&e.clientY?e.clientY-r.top:r.height/2)-s/2;const d=h("span",{class:"ripple",style:`width:${s}px;height:${s}px;left:${x}px;top:${y}px`});el.append(d);d.animate([{transform:"scale(0)",opacity:.35},{transform:"scale(1)",opacity:0}],{duration:450,easing:"ease-out"}).onfinish=()=>d.remove()}
const PRAISE=["Bravo !","Waouh !","Excellent !","Bien vu !","Yes !","Magnifique !","Gloire à Dieu !","Top !","Super !"],OOPS=["Oups !","Presque !","Aïe !","Pas grave !"];
function popWord(t,c){if(bigMo())return;const p=h("div",{class:"pop",style:"--c:"+c,"aria-hidden":"true"},t);document.body.append(p);p.animate([{transform:"translate(-50%,0) scale(.3) rotate(-10deg)",opacity:0},{transform:"translate(-50%,0) scale(1.18) rotate(-4deg)",opacity:1,offset:.3},{transform:"translate(-50%,0) scale(1) rotate(-4deg)",opacity:1,offset:.7},{transform:"translate(-50%,-50px) scale(1) rotate(-4deg)",opacity:0}],{duration:1100,easing:"cubic-bezier(.2,.8,.2,1)"}).onfinish=()=>p.remove()}
function burst(el,n=16){if(bigMo())return;const r=el?el.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0},x=r.left+r.width/2,y=r.top+r.height/2,cols=[C.grape,C.sky,C.coral,C.mint,"#FFC83D",C.rose];
for(let i=0;i<n;i++){const s=h("span",{class:"spark",style:`left:${x}px;top:${y}px;background:${pick(cols)}`});document.body.append(s);const a=Math.random()*Math.PI*2,d=60+Math.random()*90;s.animate([{transform:"translate(-50%,-50%) scale(1) rotate(0)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(.3) rotate(${Math.random()*540}deg)`,opacity:0}],{duration:700+Math.random()*300,easing:"cubic-bezier(.1,.7,.3,1)"}).onfinish=()=>s.remove()}}
function flyDove(){if(bigMo())return;const d=h("div",{class:"fly",html:dove("flap")});document.body.append(d);d.animate([{transform:`translate(-120px,${innerHeight*.7}px) scale(.6) rotate(-8deg)`,opacity:0},{opacity:1,offset:.12},{transform:`translate(${innerWidth*.42}px,${innerHeight*.32}px) scale(1.1) rotate(-6deg)`,offset:.55},{transform:`translate(${innerWidth+40}px,-120px) scale(.8) rotate(-16deg)`,opacity:.9}],{duration:2000,easing:"ease-in-out"}).onfinish=()=>d.remove()}
/* Nouvelle version installée en arrière-plan : on propose de la charger d'un geste (jamais de rechargement forcé en pleine activité) */
function updReady(){if(document.querySelector(".upd"))return;const d=h("div",{class:"upd",role:"status"},h("b",{},"Nouvelle version prête"),B("Mettre à jour",()=>{try{save()}catch(e){}location.reload()},"sm"),h("button",{type:"button",class:"x","aria-label":"Plus tard",onclick:()=>d.remove()},ic("x")));document.body.append(d)}
if("serviceWorker"in navigator){let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!had){had=true;return}updReady()})}
function toast(t,ms=1600){document.querySelectorAll(".toast").forEach(x=>x.remove());const d=h("div",{class:"toast",role:"status","data-t":String(Date.now())},t);document.body.append(d);setTimeout(()=>d.remove(),ms)}
function good(el){sfx.ok();burst(el);popWord(pick(PRAISE),"var(--ok)")}
function oops(el,word=true){sfx.bad();buzz();if(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}if(word)popWord(pick(OOPS),"var(--bad)")}

/* ---------- rendu ---------- */
const TABS=[["home","Accueil","home",C.grape,()=>home()],["learn","Apprendre","book",C.sky,()=>learn()],["games","Jeux","game",C.coral,()=>games()],["discover","Découvrir","bulb",C.mint,()=>discover()],["me","Progrès","chart",C.sun,()=>me()]];
let tab="home";
let REC=null;
/* pluriels : en français 0 et 1 au singulier, en anglais et espagnol seul 1 */
const PLN=n=>LANG==="fr"?n>1:n!==1,PIRR={en:{" life":" lives"," read":" read"," found":" found"," blank":" blank"," prayed":" prayed"," won":" won"}};
function PW(t,n){if(!PLN(n))return t;const x=PIRR[LANG]&&PIRR[LANG][t];return x!==undefined?x:t+"s"}
/* « Afficher plus » : le focus va au premier élément ajouté (sinon le bouton disparaît et le focus repart en haut de page :
   au clavier ou avec un lecteur d'écran, on perdait sa place) */
function focusNth(sel,n){requestAnimationFrame(()=>requestAnimationFrame(()=>{const el=document.querySelectorAll(sel)[n];if(!el)return;if(!el.matches("button,a,input,textarea,select,[tabindex]"))el.tabIndex=-1;try{el.focus({preventScroll:true})}catch(e){}}))}
/* clé d'un bouton pour le retrouver après un nouvel affichage du même écran (onglet, filtre, choix) */
const fkey=e=>e&&e.matches&&e.matches("button,a,[role=tab]")?e.tagName+"|"+(e.getAttribute("aria-label")||e.textContent||"").trim().replace(/\s+/g," ").slice(0,80):null;
/* bouton qui disparaît de sa liste quand on le touche (livres à ranger, mots du verset mystère…) : le focus passe au bouton
   voisin de la même liste au lieu de repartir en haut de page */
/* filtre à moitié caché dans une bande qui défile : il glisse entièrement en vue quand il prend le focus */
document.addEventListener("focusin",e=>{const el=e.target,c=el&&el.closest&&el.closest(".chips");if(!c)return;const r=el.getBoundingClientRect(),q=c.getBoundingClientRect(),m=10;if(r.left<q.left+m)c.scrollLeft-=q.left+m-r.left;else if(r.right>q.right-m)c.scrollLeft+=r.right-(q.right-m)});
(()=>{let last=null;document.addEventListener("focusin",e=>{const el=e.target;if(el&&el.matches&&el.matches("button")&&el.parentElement){const sib=[...el.parentElement.children].filter(x=>x.matches("button"));last={el,par:el.parentElement,i:sib.indexOf(el)}}});
 document.addEventListener("click",()=>{const L=last;if(!L)return;/* plusieurs contrôles : certains jeux changent la liste un peu après l'appui */const fix=()=>{const a=document.activeElement;const gone=!L.el.isConnected||L.el.disabled||!L.el.offsetParent;if(!gone||(a&&a!==document.body)||document.querySelector(".sheet,dialog[open]"))return;
  /* liste remplacée (nouvelle manche) : même liste si elle existe, sinon le titre de l'écran */
  let par=L.par;if(!par.isConnected){par=L.par.className?$app.querySelector("."+L.par.className.trim().split(/\s+/).map(CSS.escape).join(".")):null;if(!par){const t=$app.querySelector("h1");if(t){t.tabIndex=-1;try{t.focus({preventScroll:true})}catch(e){}}return}}
  const bs=[...par.children].filter(x=>x.matches("button")&&!x.disabled&&x.offsetParent&&x!==L.el);const n=bs[Math.min(L.i,bs.length-1)]||(()=>{const t=$app.querySelector("h1");if(t)t.tabIndex=-1;return t})();if(n)try{n.focus({preventScroll:true})}catch(e){}};[60,450,1100].forEach(t=>setTimeout(fix,t))},true)})();
/* Écran allumé pendant le temps de prière minuté : demandé à chaque étape, rendu dès qu'on change d'écran ; redemandé au retour dans l'appli */
const WK={want:false,s:null};
function wakeOn(){WK.want=true;if(WK.s||document.hidden)return;try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>{if(!WK.want){l.release().catch(()=>{});return}WK.s=l;l.addEventListener("release",()=>{if(WK.s===l)WK.s=null})},()=>{})}catch(e){}}
function wakeOff(){WK.want=false;const l=WK.s;WK.s=null;if(l)try{l.release().catch(()=>{})}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&WK.want)wakeOn()});
/* rangées de choix qui défilent à l'horizontale : un fondu au bord montre qu'il en reste à voir de ce côté */
function chipsFade(root){(root||document).querySelectorAll(".chips").forEach(el=>{const up=()=>{const m=el.scrollWidth-el.clientWidth;el.classList.toggle("fl",m>2&&el.scrollLeft>2);el.classList.toggle("fr",m>2&&el.scrollLeft<m-2)};if(!el.dataset.fade){el.dataset.fade="1";el.addEventListener("scroll",up,{passive:true});el.addEventListener("focusin",e=>{const t=e.target;if(t===el)return;requestAnimationFrame(()=>{const r=t.getBoundingClientRect(),c=el.getBoundingClientRect(),g=48;if(r.right>c.right-g)el.scrollLeft+=r.right-(c.right-g);else if(r.left<c.left+g)el.scrollLeft-=(c.left+g)-r.left})})}up();requestAnimationFrame(up)})}
addEventListener("resize",()=>chipsFade());try{document.fonts&&document.fonts.ready.then(()=>chipsFade())}catch(e){}
function render(t,nodes,focus=false){wakeOff();const fk=$app.contains(document.activeElement)?fkey(document.activeElement):null;if(REC){const r=REC;REC=null;try{r.onresult=r.onend=r.onerror=null;r.abort?r.abort():r.stop()}catch(e){}}if(LP){const p=LP;LP=null;p.stop()}stopSpeech();if(PAD.keep)PAD.keep=false;else padStop();clearTimers();document.querySelectorAll(".sheet").forEach(x=>x.remove());document.querySelectorAll(".toast").forEach(x=>{if(Date.now()-(+x.dataset.t||0)>500)x.remove()});tab=t||tab;document.body.classList.toggle("focus",focus);$app.replaceChildren(...nodes.flat(9).filter(Boolean));chipsFade();
if(!$app.querySelector("h1")){const src=$app.querySelector(".vhero p:not(.verse)")||$app.querySelector(".hero .kicker")||$app.querySelector(".top .kicker")||$app.querySelector(".kicker")||$app.querySelector("h2");const tl=(src&&src.textContent.trim())||((TABS.find(x=>x[0]===tab)||[])[1])||"Verset School";$app.prepend(h("h1",{class:"sr-only"},tl))}
$nav.replaceChildren(...TABS.map(([id,label,icn,c,f])=>{const b=h("button",{type:"button",style:"--c:"+c,"aria-current":id===tab?"page":null,onclick:()=>{sfx.tap();f()}},ic(icn),label);return b}));
if(!noMo()&&$app.animate)$app.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.2,.8,.2,1)"});window.scrollTo(0,0);
requestAnimationFrame(()=>{const t1=$app.querySelector("h1");const x=tab!=="home"&&t1&&t1.textContent.trim();document.title=x&&x!=="Verset School"?x.slice(0,40)+" · Verset School":"Verset School";
 /* lecteurs d'écran : nouvel écran (titre différent) → le focus va sur son titre, sauf si un champ l'a déjà pris */
 const ti=t1&&t1.textContent.trim();if(t1&&ti!==render.last&&render.last!==undefined&&!$app.contains(document.activeElement)&&!document.querySelector(".sheet,.livepop,dialog[open]")){t1.tabIndex=-1;try{t1.focus({preventScroll:true})}catch(e){}}
 /* même écran redessiné (onglet, filtre, choix) : le focus revient sur le même bouton, sinon sur le titre, au lieu de repartir en haut de page */
 else if(fk&&ti===render.last&&(document.activeElement===document.body||!document.activeElement)&&!document.querySelector(".sheet,.livepop,dialog[open]")){const m=[...$app.querySelectorAll("button,a,[role=tab]")].find(e=>fkey(e)===fk&&e.offsetParent);const el=m||t1;if(el){if(!m)el.tabIndex=-1;try{el.focus({preventScroll:true})}catch(e){}}}
 render.last=ti})}
function headB(title,c,back,...right){return h("header",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>{sfx.tap();back()}},ic("back")),h("h1",{class:"grow"},title),...right)}
function head(title,c,...right){const l=h("button",{type:"button",class:"logo","aria-label":"Accueil",style:"color:"+c,html:dove("slow")});l.onclick=()=>{flyDove();home()};return h("header",{class:"top"},l,h("h1",{class:"grow"},title),...right)}
const fbar=(close,a,b,c)=>h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:close},ic("x")),bar(a,b,c,"Étapes du jour"));

/* feuille de réponse : bonne/mauvaise réponse, explication, référence */
let SHN=0;function sheet(ok,{answer,expl,ref,next,title}){const rep=h("div",{class:"small"});const btn=B("Continuer",()=>{w.remove();sp.remove();next()},"block",ok?"var(--ok)":"var(--bad)");
/* la bonne réponse et l'explication sont lues avec la fenêtre (le focus va sur « Continuer ») */const did="shd"+(++SHN),dsc=(!ok&&answer)||expl?h("div",{id:did},
 !ok&&answer?h("p",{},"Bonne réponse : ",h("b",{},answer)):null,
 expl?h("p",{},expl):null):null;
const w=h("div",{class:"sheet "+(ok?"ok":"bad"),role:"dialog","aria-label":ok?"Bonne réponse":"Mauvaise réponse","aria-describedby":dsc?did:null},h("div",{},
 h("div",{class:"hd"},ic(ok?"check":"x"),h("h3",{},title||(ok?pick(PRAISE):"Pas tout à fait…"))),
 dsc,
 ref?quote(ref):null,
 btn,h("button",{type:"button",class:"link",style:"padding:2px",onclick:()=>copy("Erreur possible dans Verset School\nQuestion ou écran : "+((((document.querySelector("main .prompt")||document.querySelector("main h1")||{}).textContent)||"quiz").trim().slice(0,200))+"\nRéférence : "+(ref?TB(ref)+(LANG!=="fr"&&TB(ref)!==ref?" ("+ref+")":""):"")+"\nRéponse donnée par l'appli : "+(answer||"")+"\nCe qui me semble faux : ",rep)},"Signaler une erreur"),rep));
document.body.append(w);const sp=h("div",{style:"height:"+(w.offsetHeight+12)+"px"});$app.append(sp);later(()=>{btn.focus({preventScroll:true});sp.scrollIntoView({block:"end",behavior:noMo()?"auto":"smooth"})},60)}

function quote(ref){const t=REFTXT[ref]||((all().find(v=>v.ref===ref)||{}).txt);return h("div",{class:"quote"},t?h("p",{class:"verse",style:"font-size:1rem"},"« "+(t.length>340?t.slice(0,337)+"…":t)+" »"):null,h("p",{class:"refl"},t?null:"À vérifier dans ta Bible : ",h("a",{href:bgUrl(ref),target:"_blank",rel:"noopener"},ref+" · Segond 1910",ic("ext"))))}
/* ---------- présentation ---------- */
function welcome(step=0){const end=g=>{if(!S.name)return welcome(1);S.goal=g;S.seen=true;save();flyDove();home()};
const dots=h("div",{class:"steps",role:"img","aria-label":"Étape "+(step+1)+" sur 5"},[0,1,2,3,4].map(k=>h("i",{class:k===step?"on":""})));
const choice=(c,icn,t,sub,f)=>{const b=h("button",{type:"button",class:"item"},h("span",{class:"sq",style:"background:"+c},ic(icn)),h("span",{class:"grow"},h("b",{},t),h("small",{},sub)));b.onclick=()=>{sfx.tap();f()};return b};
let n;
if(step===0)n=[h("section",{class:"hero center",style:"--c:"+C.grape},h("div",{class:"big-dove float",html:dove("flap")}),h("h1",{},"Garde la Parole dans ton cœur"),h("p",{},"Apprends la Bible par cœur, un verset court à la fois, en jouant."),h("p",{class:"verse"},"« Je serre ta parole dans mon coeur, Afin de ne pas pécher contre toi. »"),h("p",{class:"kicker"},"Psaume 119:11")),langPick(welcome),B("C'est parti",()=>welcome(1),"block")];
else if(step===1){const m=h("p",{class:"muted small","aria-live":"polite"});const inp=h("input",{id:"pname",autocapitalize:"words",maxlength:"20",placeholder:"Ton prénom","aria-label":"Mon prénom",autocomplete:"given-name",value:S.name||null});const go=()=>{const v=capName(inp.value);if(!v){m.textContent="Indique ton prénom pour continuer.";oops(inp,false);return}S.name=v;save();welcome(2)};inp.onkeydown=e=>{if(e.key==="Enter")go()};
 n=[h("h1",{},"Comment t'appelles-tu ?"),h("p",{class:"muted"},"Verset School te dira bonjour par ton prénom."),h("label",{},"Ton prénom",inp),m,B("Continuer",go,"block")]}
else if(step===2)n=[h("h1",{},"Trois gestes chaque jour"),h("div",{class:"stack"},[[C.sky,"book","Apprends","Cinq méthodes, des jeux, et tu récites à voix haute : l'appli te corrige."],[C.mint,"chart","Retiens","Chaque verset revient juste avant que tu l'oublies."],[C.rose,"drop","Prie","La Parole nourrit ta prière, et ton journal garde ce que Dieu fait."]].map(([c,i,t,d])=>h("div",{class:"card",style:"display:flex;gap:14px;align-items:center"},h("span",{class:"sq",style:"background:"+c},ic(i)),h("span",{class:"grow"},h("h2",{},t),h("p",{class:"muted"},d))))),h("div",{class:"card",style:"display:flex;gap:14px;align-items:center"},h("span",{class:"sq",style:"background:"+C.coral},ic("bulb")),h("span",{class:"grow"},h("h2",{},"Et découvre"),h("p",{class:"muted"},"Mots hébreux et grecs, histoire de la Bible, quiz, et un verset mystère chaque jour."))),B("Suivant",()=>welcome(3),"block")];
else if(step===3)n=[h("h1",{},"De quoi as-tu besoin en ce moment ?"),h("p",{class:"muted"},"Tes premiers versets seront choisis selon ta réponse."),h("div",{class:"stack"},[["Paix","Quand l'inquiétude est là"],["Force","Pour avancer avec courage"],["Amour","Me rappeler que Dieu m'aime"],["Confiance","Face à l'avenir"],["Pardon","Le recevoir et le donner"],["Jésus","Mieux le connaître"],["Sagesse","Pour bien choisir"],["Louange","Remercier et célébrer"]].map(([k,d])=>choice(THEMES[k],k,k,d,()=>{S.focus=k;save();welcome(4)})))];
else n=[h("h1",{},"Quel rythme te convient ?"),h("p",{class:"muted"},"Quelques minutes suffisent. La régularité compte plus que la quantité."),h("div",{class:"stack"},[[1,"Tranquille","1 exercice par jour",C.mint],[3,"Régulier","3 exercices par jour",C.sky],[5,"Intense","5 exercices par jour",C.coral]].map(([g,t,d,c])=>choice(c,"bolt",t,d,()=>end(g))))];
render("home",[dots,n,step?h("button",{type:"button",class:"link",onclick:()=>welcome(step-1)},"Retour"):h("button",{type:"button",class:"link",onclick:()=>end(S.goal)},"Passer la présentation")],true)}

/* ---------- accueil ---------- */
function ring(a,b,lbl){const r=26,L=2*Math.PI*r,p=Math.min(1,b?a/b:0);return h("span",{html:`<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="${lbl?T(lbl)+(LANG==="fr"?" : ":": "):""}${a}${T(" sur ")}${b}"><circle class="bg" cx="32" cy="32" r="${r}"/><circle class="fg" cx="32" cy="32" r="${r}" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-p)}"/><text x="32" y="37" text-anchor="middle">${Math.min(a,b)}/${b}</text></svg>`})}
let SESSION=false;
let REVIEW=false;const REVIEWED=new Set();
const reviewLeft=()=>dueList().filter(v=>!REVIEWED.has(v.id)).filter(kidsOK);
function review(){const r=reviewLeft();if(!r.length){REVIEW=false;REVIEWED.clear();toast("Toutes tes révisions du jour sont faites.");home();return}
 if(!REVIEW){REVIEW=true;REVIEWED.clear();track("revision","Révision")}const v=r[0];METHODS[Math.min(4,S.lv[v.id]||0)][4](v)}
function reviewCard(){const n=dueList().filter(kidsOK).length;if(!n)return null;
 return h("button",{type:"button",class:"item",onclick:()=>{REVIEW=false;review()}},h("span",{class:"sq",style:"background:"+C.mint},ic("cards")),h("span",{class:"grow"},h("b",{},n+PW(" verset",n)+" à réviser"),h("small",{},"Revois-les juste avant de les oublier")),ic("back","rot"))}
function home(){SESSION=false;REVIEW=false;shieldCheck();const nx=nextVerse(),due=dueList().length,doneToday=S.sess&&S.sess[day()],hr=new Date().getHours(),n=todayCount();
const hero=h("section",{class:"hero",style:"--c:"+(doneToday?C.mint:colorOf(nx))},h("div",{class:"deco",html:dove("slow")}),
 h("p",{class:"kicker"},doneToday?"Séance du jour terminée":"Ta séance du jour · 3 minutes"),
 h("h2",{style:"font-size:1.55rem"},doneToday?"Bravo, à demain !":nx.ref),
 h("div",{class:"row",style:"gap:6px"},[["book",due?"1 révision":"1 verset"],["star","1 question"],["bulb","1 découverte"]].map(([i,t])=>h("span",{class:"chip",style:"background:rgba(255,255,255,.22);color:#fff"},ic(i),t))),
 doneToday?h("p",{style:"opacity:.92;font-weight:800"},"Demain : "+nx.ref+" t'attend."):null,
 h("div",{},doneToday?B("Continuer à apprendre",()=>verse(nx),"white"):B([ic("play"),"Commencer"],()=>session(0),"white")));
render("home",[
 h("header",{class:"top"},h("button",{type:"button",class:"logo","aria-label":"Faire voler la colombe",html:dove("slow"),onclick:flyDove}),h("div",{class:"grow"},h("p",{class:"kicker brand"},"Verset School"),/* salutation par le premier prénom seulement, sur 2 lignes au plus */h("h1",{class:"hello",style:"font-size:1.3rem",title:S.name||null},(hr<18?"Bonjour":"Bonsoir")+(S.name?" "+String(S.name).trim().split(/\s+/)[0]:""))),h("button",{type:"button",class:"chip",style:"color:"+C.coral,"aria-label":streak()+(PLN(streak())?" jours de suite. Comment ça marche ?":" jour de suite. Comment ça marche ?"),onclick:explain},ic("flame"),streak()),shield().n?h("button",{type:"button",class:"chip",style:"color:"+C.sky,"aria-label":shield().n+" boucliers de série. Comment ça marche ?",onclick:explain},ic("shield"),shield().n):null,h("button",{type:"button",class:"chip",style:"color:"+C.sun,"aria-label":xp()+(PLN(xp())?" points. Comment ça marche ?":" point. Comment ça marche ?"),onclick:explain},ic("bolt"),xp())),
 h("p",{class:"motto"},"Apprends la Parole, garde-la, prie avec elle."),
 shieldNote(),
 homeInbox(),
 hero,
 reviewCard(),
 pbLine(),
 seasonCard(),
 mystLine(),
 journalLine(),
 growthLine(),
 listenLine(),
 h("section",{class:"card",style:"display:flex;align-items:center;gap:14px"},ring(n,S.goal,"Objectif du jour"),h("div",{class:"grow stack",style:"gap:6px"},h("h2",{},n>=S.goal?"Objectif atteint !":"Objectif du jour"),h("p",{class:"muted small"},"Niveau "+level()+" · encore "+(100-xp()%100)+(PLN(100-xp()%100)?" points pour le suivant":" point pour le suivant")),bar(xp()%100,100,C.sun,"Avancée vers le niveau suivant"))),
 pathTeaser(),
 togetherCard()])}
function session(step=0){SESSION=true;
 if(step===0){track("seance-commencee","Séance commencée");const v=nextVerse();METHODS[Math.min(4,S.lv[v.id]||0)][4](v);return}
 if(step===1){const all1=QUIZ.flat(),pool=all1.filter(q=>!S.seenQ[q[0]]),q=pick(pool.length?pool:all1);S.seenQ[q[0]]=(S.seenQ[q[0]]||0)+1;save();
  runQuiz({name:"Séance · question",c:C.coral,items:[q],close:home,make:([qq,g,a,b,c2,ref,expl])=>({body:h("h1",{class:"prompt"},qq),options:shuffle([g,a,b,c2]),good:g,expl,ref}),end:p=>{reward(p*5);session(2)}});return}
 if(step===2){const f=FACTS.find(x=>!S.facts[x.id])||pick(FACTS);render("home",[fbar(home,2,3,C.mint),h("p",{class:"kicker",style:"color:"+C.mint},"Séance · le savais-tu ?"),factCard(f),B("Terminer la séance",()=>session(3),"block",C.mint)],true);return}
 SESSION=false;S.sess=S.sess||{};S.sess[day()]=1;save();track("seance-terminee","Séance terminée");sfx.win();flyDove();
 render("home",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},"Séance terminée !"),h("p",{class:"muted"},"Un verset, une question, une découverte. À demain !"),h("span",{class:"chip",style:"color:"+C.coral},ic("flame"),streak()+PW(" jour",streak())+" de suite")),
  mystDone()?null:h("button",{type:"button",class:"item",onclick:()=>{sfx.tap();mystery()}},h("span",{class:"sq",style:"background:"+C.sky},ic("search")),h("span",{class:"grow"},h("b",{},"Encore 1 minute ?"),h("small",{},"Le verset mystère du jour t'attend")),ic("back","rot")),S.remind?null:remindCard(),B("Retour à l'accueil",home,"block",C.grape),h("button",{type:"button",class:"link",onclick:()=>verse(nextVerse())},"Continuer à apprendre")],true);plusPop()}
function icsText(hm){const[hh,mm]=hm.split(":"),d=new Date(),p=n=>String(n).padStart(2,"0"),url=location.href.split("#")[0];
return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Verset School//FR","BEGIN:VEVENT","UID:verset-school-"+Date.now(),"DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART:"+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"T"+p(hh)+p(mm)+"00","DURATION:PT5M","RRULE:FREQ=DAILY","SUMMARY:"+icsEsc("Verset School · ta séance du jour"),"DESCRIPTION:"+icsEsc("3 minutes pour garder la Parole dans ton cœur. "+url),"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Verset School","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].map(icsFold).join("\r\n")+"\r\n"}
/* format agenda (RFC 5545) : virgules, points-virgules et barres échappés ; lignes repliées à 75 octets (accents compris) */
function icsEsc(t){return String(t).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}
function icsFold(l){const enc=new TextEncoder();if(enc.encode(l).length<=75)return l;const out=[];let cur="",n=0,lim=75;for(const ch of l){const b=enc.encode(ch).length;if(n+b>lim){out.push(cur);cur="";n=0;lim=74}cur+=ch;n+=b}out.push(cur);return out.join("\r\n ")}
function gcal(hm){const[hh,mm]=hm.split(":"),d=new Date(),p=n=>String(n).padStart(2,"0"),D=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate()),e=new Date(d);e.setHours(+hh,+mm+5);
let tz="Europe/Paris";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||tz}catch(x){}
return"https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("Verset School · ta séance du jour")+"&details="+encodeURIComponent("3 minutes pour garder la Parole dans ton cœur. "+location.href.split("#")[0])+"&dates="+D+"T"+p(hh)+p(mm)+"00/"+e.getFullYear()+p(e.getMonth()+1)+p(e.getDate())+"T"+p(e.getHours())+p(e.getMinutes())+"00&ctz="+encodeURIComponent(tz)+"&recur="+encodeURIComponent("RRULE:FREQ=DAILY")}
function remindCard(){const t=h("input",{id:"rtime",type:"time","aria-label":"Heure du rappel",value:S.rtime||"08:00"}),g=h("a",{class:"btn block",style:"--c:"+C.sky,target:"_blank",rel:"noopener"},ic("bell"),"Google Agenda"),f=h("a",{class:"btn ghost block",download:"verset-school-rappel.ics"},"iPhone, Outlook ou autre agenda");
const upd=()=>{S.rtime=t.value||"08:00";save();g.href=gcal(S.rtime);f.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(icsText(S.rtime))};t.oninput=upd;upd();[g,f].forEach(a=>a.addEventListener("click",()=>{S.remind=1;save();sfx.ok()}));
return h("section",{class:"card"},h("h2",{},"Un rappel chaque jour"),h("p",{class:"muted small"},"Ton agenda te prévient à l'heure choisie, même quand l'appli est fermée."),h("label",{},"Heure du rappel",t),g,f,
 h("details",{class:"more"},h("summary",{},"Installer l'appli sur mon téléphone"),h("p",{class:"small"},"Android : menu ⋮ de Chrome, puis « Ajouter à l'écran d'accueil »."),h("p",{class:"small"},"iPhone : bouton Partager de Safari, puis « Sur l'écran d'accueil ».")))}
function groupTeaser(){if(!S.group)return h("button",{type:"button",class:"item",onclick:groupHome},h("span",{class:"sq",style:"background:"+C.grape},ic("church")),h("span",{class:"grow"},h("b",{},"Mon église"),h("small",{},"Apprendre ensemble, chaque semaine")),ic("back","rot"));
const x=gw(),v=weekVerse(S.group);return h("button",{type:"button",class:"item",onclick:groupHome},h("span",{class:"sq",style:"background:"+C.grape},ic("church")),h("span",{class:"grow"},h("b",{},S.group.name),h("small",{},"Verset "+v.ref+(x.v?" ✓":"")+" · quiz "+(x.q==null?"à jouer":x.q+"/10"))),ic("back","rot"))}
function pathTeaser(){if(!S.path)return h("button",{type:"button",class:"item",onclick:()=>learn("paths")},h("span",{class:"sq",style:"background:"+C.sky},ic("target")),h("span",{class:"grow"},h("b",{},"Plans d'entraînement"),h("small",{},PATHS.length+" parcours de 7 jours")),ic("back","rot"));
const p=PATHS[S.path.k],n=p.ids.filter(gotPath).length;return h("section",{class:"card"},h("div",{class:"row",style:"justify-content:space-between"},h("h2",{},p.n),h("span",{class:"chip"},n+"/7")),bar(n,7,p.c,"Versets du parcours appris"),n<7?B("Jour "+(n+1)+" du parcours",()=>pathScreen(S.path.k),"block",p.c):h("p",{class:"muted"},"Parcours terminé. Bravo !"))}

/* ---------- apprendre ---------- */
function row(v){const c=colorOf(v),b=h("button",{type:"button",class:"item"},h("span",{class:"sq",style:"background:"+c},ic(v.th)),h("span",{class:"grow"},h("b",{},v.ref),h("small",{class:"ex"},v.txt)),lvDots(S.lv[v.id]||0));b.onclick=()=>{sfx.tap();verse(v)};return b}
let LQ="";
/* Retour d'un verset vers la liste : on retrouve le thème, la longueur de la liste et l'endroit où on était. */
const LST={th:"Tous",lim:20,y:0,t:0};
function learn(mode="verses",th=LST.th){SESSION=false;if(!THEMES[th]&&th!=="Tous")th="Tous";LST.th=th;
const seg=h("div",{class:"seg",role:"group"},[["verses","Versets"],["paths","Plans"]].map(([m,l])=>h("button",{type:"button","aria-pressed":String(m===mode),onclick:()=>learn(m)},l)));
if(mode==="paths"){render("learn",[head("Apprendre",C.sky),seg,h("p",{class:"muted"},"Un verset par jour pendant 7 jours : l'apprendre, puis prier avec lui."),h("div",{class:"stack"},PATHS.map((p,k)=>[p,k]).sort((a,b)=>S.kids?(b[0].kids?1:0)-(a[0].kids?1:0):0).map(([p,k])=>{const on=S.path&&S.path.k===k,n=on?p.ids.filter(gotPath).length:0;return h("button",{type:"button",class:"tile",style:"--c:"+p.c+";min-height:96px",onclick:()=>pathScreen(k)},on?h("span",{class:"badge"},"En cours · "+n+"/7"):null,ic("target"),h("b",{},p.n),h("small",{class:"ex"},p.ids.slice(0,3).join(" · ")+"…"))}))]);return}
const q=h("input",{id:"q",type:"search",maxlength:"100",enterkeyhint:"search",autocorrect:"off",placeholder:"Un mot, une référence…","aria-label":"Chercher un verset"}),list=h("div",{class:"stack"});
const themes=["Tous",...Object.keys(THEMES).filter(t=>all().some(v=>v.th===t))];
const chips=h("div",{class:"chips"},themes.map(t=>{const b=h("button",{type:"button","aria-pressed":String(t===th),style:THEMES[t]?"--c:"+THEMES[t]:null},THEMES[t]?h("i"):null,t);b.onclick=()=>{th=t;LST.th=t;[...chips.children].forEach(x=>x.setAttribute("aria-pressed",String(x===b)));draw()};return b}));
const fold=x=>x.toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[’‘ʼ`´]/g,"'").normalize("NFD").replace(/[̀-ͯ]/g,"");
const back=LST.y&&Date.now()-LST.t<6e5;let lim=back?LST.lim:20;
const cnt=h("p",{class:"muted small","aria-live":"polite"});
/* recherche souple : plusieurs mots (dans n'importe quel ordre), et références tapées librement : « jean 3 16 », « Jean3:16 » */
const hit=(v,f)=>{if(!f)return true;const rt=TB(v.ref),qk=f.replace(/[^a-z0-9]/g,"");
 if(/\d/.test(qk))return [rt,v.ref].some(x=>fold(x).replace(/[^a-z0-9]/g,"").startsWith(qk))||abbrHit([rt,v.ref].map(fold),f);
 const hay=fold(rt+" "+v.ref+" "+v.txt);return f.split(/\s+/).map(w=>w.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,"")).filter(Boolean).every(w=>hay.includes(w))};
/* mot mal écrit sans résultat (« esperence ») : proposer le mot le plus proche des versets (« espérance ») */
const didYouMean=f=>{if(!f||/\d/.test(f))return null;const ws=f.split(/\s+/).map(w=>w.replace(/^[^a-z']+|[^a-z']+$/g,"")).filter(Boolean);if(!ws.length||ws.length>3)return null;
 if(!VOC||VOC.l!==LANG){const m=new Map();for(const v of all())for(const w of (v.txt||"").split(/[^\p{L}'’-]+/u)){const k=fold(w).replace(/^[^a-z]+|[^a-z]+$/g,"");if(k.length<4)continue;const e=m.get(k)||{w:w.toLowerCase(),n:0};e.n++;m.set(k,e)}VOC={l:LANG,m}}
 let changed=false;const out=[];for(const w of ws){if(w.length<5||[...VOC.m.keys()].some(k=>k.includes(w))){out.push(w);continue}let best=null,bd=9,bn=0;
  for(const [k,e] of VOC.m){if(Math.abs(k.length-w.length)>2)continue;const d=lev(w,k);if(d>(w.length>=8?2:1))continue;if(d<bd||d===bd&&e.n>bn){best=e.w;bd=d;bn=e.n}}
  if(!best)return null;out.push(best);changed=true}
 return changed?out.join(" "):null};
/* mots cherchés surlignés dans le verset ; si le premier est loin, le texte commence juste avant (« … ») pour qu'il reste visible dans les 2 lignes */
const FITQ=[];
const rowQ=(v,f)=>{const b=row(v);if(!f||/\d/.test(f))return b;const ws=f.split(/\s+/).map(w=>w.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,"")).filter(w=>w.length>=2);if(!ws.length)return b;
 const t=v.txt||"",map=[];let fl="";for(let i=0;i<t.length;i++){const c=fold(t[i]);for(const _ of c)map.push(i);fl+=c}map.push(t.length);
 const rg=[];for(const w of ws){let k=fl.indexOf(w);while(k>=0){rg.push([map[k],map[k+w.length-1]+1]);k=fl.indexOf(w,k+w.length)}}if(!rg.length)return b;
 rg.sort((x,y)=>x[0]-y[0]);const m=[];for(const r of rg){const l=m[m.length-1];if(l&&r[0]<=l[1])l[1]=Math.max(l[1],r[1]);else m.push([...r])}
 const paint=st=>{const out=st?["…"]:[];let p=st;for(const [a,z] of m){if(z<=st)continue;const a2=Math.max(a,st);if(a2>p)out.push(t.slice(p,a2));out.push(h("mark",{},t.slice(a2,z)));p=z}if(p<t.length)out.push(t.slice(p));sm.replaceChildren(...out)};
 const sm=b.querySelector("small");if(!sm)return b;paint(0);
 /* une fois affiché : si le mot est caché sous les 2 lignes, le texte commence un peu plus loin (recherche par moitiés) ;
    toutes les lignes sont réglées ensemble, tour par tour : une seule mise en page par tour au lieu d'une par essai */
 const starts=[0];for(let k=1;k<m[0][0];k++)if(t[k-1]===" "&&t[k]!==" ")starts.push(k);
 if(starts.length>1){FITQ.push({sm,paint,starts});if(FITQ.length===1)requestAnimationFrame(()=>requestAnimationFrame(fitAll))}return b};
const vis=sm=>{const mk=sm.querySelector("mark");return !mk||mk.getBoundingClientRect().bottom<=sm.getBoundingClientRect().bottom+1};
function fitAll(){let jobs=FITQ.splice(0).filter(j=>j.sm.isConnected&&!vis(j.sm));jobs.forEach(j=>{j.lo=1;j.hi=j.starts.length-1});
 while(jobs.length){jobs.forEach(j=>{j.md=(j.lo+j.hi)>>1;j.paint(j.starts[j.md])});jobs.forEach(j=>{if(vis(j.sm))j.hi=j.md;else j.lo=j.md+1});
  jobs=jobs.filter(j=>{if(j.lo<j.hi)return true;if(j.md!==j.lo)j.paint(j.starts[j.lo]);return false})}}
const draw=(more,keep)=>{lim=more?lim+20:keep?lim:20;const f=fold(q.value.trim()),r=all().filter(v=>(th==="Tous"||v.th===th)&&kidsOK(v)&&hit(v,f));
 cnt.textContent=f||th!=="Tous"?r.length+(r.length!==1?" versets trouvés":" verset trouvé"):all().length+" versets · Louis Segond 1910";/* référence exacte tapée (« Jean 3:1 ») : bouton de lecture, sauf si ce verset est déjà dans la liste (« Jean 3:1 » trouve aussi Jean 3:16) */
 let rp=refPos(f);if(rp&&r.some(v=>{const q=posOf(v);return q&&q.bi===rp.bi&&q.c===rp.c&&q.a<=rp.n&&rp.n<=q.b}))rp=null;
 const rb=rp?B([ic("book"),h("span",{},"Lire dans la Bible"),h("span",{}," · "+bRef(rp.bi,rp.c,rp.n))],()=>openRef(rp),r.length?"ghost block":"block",C.sky):null;
 let sug=!r.length&&!rp?didYouMean(f):null;if(sug&&!all().some(v=>(th==="Tous"||v.th===th)&&kidsOK(v)&&hit(v,fold(sug))))sug=null;
 list.replaceChildren(...(r.length?[...(rb?[rb]:[]),...r.slice(0,lim).map(v=>rowQ(v,f))]:[h("p",{class:"muted"},"Aucun verset trouvé. Ajoute-le avec le bouton +."),rb,sug?B([ic("search"),h("span",{},T("Essaie : ")+sug)],()=>{q.value=sug;LQ=sug;syncClr();draw();q.focus()},"block",C.sky):null,q.value.trim()?B("Effacer la recherche",()=>{q.value="";LQ="";syncClr();draw();q.focus()},"ghost sm"):null].filter(Boolean)),r.length>lim?B("Afficher plus ("+(r.length-lim)+(r.length-lim>1?" autres)":" autre)"),()=>{const n=lim;draw(true);focusNth("main .stack .item",n)},"ghost block"):"")};
/* bouton × pour vider la recherche (le même sur Android et iPhone ; la croix du navigateur est masquée) */
const clr=h("button",{type:"button",class:"qclr","aria-label":"Effacer la recherche",hidden:""},ic("x"));const syncClr=()=>{clr.hidden=!q.value};
clr.onclick=()=>{q.value="";LQ="";syncClr();draw();q.focus()};
q.value=LQ;syncClr();q.oninput=()=>{LQ=q.value;syncClr();draw()};q.onkeydown=e=>{if(e.key==="Enter")q.blur()};draw(false,true);
list.addEventListener("click",()=>{LST.lim=lim;LST.y=scrollY;LST.t=Date.now()},true);
render("learn",[head("Apprendre",C.sky,h("button",{type:"button",class:"btn sm","aria-label":"Ajouter mon verset",style:"--c:"+C.sky,onclick:addVerse},ic("plus"),h("span",{class:"lbl"},"Mon verset"))),seg,howTo(),h("div",{class:"search"},ic("search"),q,clr),chips,cnt,list]);
if(back){const y=LST.y;LST.y=0;requestAnimationFrame(()=>scrollTo(0,y))}else LST.y=0}
function addVerse(ed){if(ed&&!ed.ref)ed=null;let btnAdd;const ref=h("input",{id:"ref",placeholder:TB("Romains 12:2"),autocomplete:"off",autocapitalize:"words",autocorrect:"off",spellcheck:"false",enterkeyhint:"next",maxlength:"60",value:ed?ed.ref:null}),txt=h("textarea",{id:"txt",rows:"5",autocapitalize:"sentences",maxlength:"1500",placeholder:"Tape ou colle le texte, dans ta traduction"});if(ed)txt.value=ed.txt;else{ref.value=typeof DR().vr==="string"?DR().vr:"";txt.value=typeof DR().vt==="string"?DR().vt:"";ref.oninput=()=>keepDraft("vr",ref.value,60);txt.oninput=()=>keepDraft("vt",txt.value,1500)}const msg=h("p",{class:"muted","aria-live":"polite"});
/* « Prendre le texte dans la Bible » : la référence tapée (« Jean 3:18 », « jn 3 18-19 », « John 3:18 ») remplit le texte, dans la Bible de la langue */
const fill=B([ic("book"),"Prendre le texte dans la Bible"],async()=>{const rp=posOf({ref:ref.value.trim(),th:"Mes versets"});if(!rp){msg.textContent="Écris d'abord la référence : livre, chapitre et verset.";oops(msg.parentNode,false);ref.focus();return}
 let bk;try{bk=await bibleBook(rp.bi)}catch(e){msg.textContent="Connexion nécessaire pour lire la suite de la Bible.";return}const ch=bk[rp.c-1]||[],t=[];for(let n=rp.a;n<=Math.min(rp.b,rp.a+9);n++)if((ch[n-1]||"").trim())t.push(ch[n-1].trim());
 if(!t.length){msg.textContent="Ce verset n'existe pas dans la Bible.";oops(msg.parentNode,false);return}txt.value=t.join(" ");txt.dispatchEvent(new Event("input"));msg.textContent="";sfx.tap()},"ghost sm");
render("learn",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>ed?verse(ed):learn()},ic("back")),h("h1",{},ed?"Modifier mon verset":"Mon verset")),h("p",{class:"muted"},"Apprends n'importe quel verset avec les mêmes méthodes."),h("section",{class:"card"},h("label",{},"Référence",ref),fill,h("label",{},"Texte",txt),btnAdd=B(ed?"Enregistrer":"Ajouter et apprendre",()=>{const r=ref.value.trim(),t=txt.value.trim().replace(/\s+/g," ");if(!r||t.split(" ").length<3){msg.textContent="Indique la référence et au moins trois mots.";oops(msg.parentNode,false);return}
 /* déjà dans l'appli (« jean 3 16 », « Jean 3:16 », « John 3:16 ») ou déjà dans Mes versets : on l'ouvre plutôt que de le dupliquer */
 const key=x=>x.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g,""),rk=key(r),same=v=>key(v.ref)===rk||key(TB(v.ref))===rk,twin=S.mine.find(v=>same(v)&&(!ed||v.id!==ed.id))||(ed?null:VERSES.find(same));
 if(twin&&!addVerse.force){msg.replaceChildren(twin.th==="Mes versets"?"Ce verset est déjà dans Mes versets. ":"Ce verset est déjà dans l'appli, en Louis Segond 1910. ",h("button",{type:"button",class:"link",onclick:()=>verse(twin)},"L'ouvrir"),...(twin.th==="Mes versets"?[]:[" · ",h("button",{type:"button",class:"link",onclick:()=>{addVerse.force=true;btnAdd.click();addVerse.force=false}},"Ajouter quand même ma traduction")]));return}
 if(ed){ed.ref=r;ed.txt=t;save();good(msg);verse(ed);return}const v={id:"m"+Date.now(),ref:r,th:"Mes versets",txt:t,note:""};S.mine.push(v);delete DR().vr;delete DR().vt;save();good(msg);verse(v)},"block",C.sky),msg)]);ref.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();txt.focus()}}}
function pathScreen(k){const p=PATHS[k],on=S.path&&S.path.k===k,cur=on?p.ids.findIndex(id=>!gotPath(id)):-1;
render("learn",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>learn("paths")},ic("back")),h("h1",{},p.n)),
 on?bar(p.ids.filter(gotPath).length,7,p.c,"Versets du parcours appris"):h("section",{class:"hero",style:"--c:"+p.c},h("div",{class:"deco",html:dove("slow")}),h("h2",{},"7 jours, 7 versets"),h("p",{},"Chaque jour : apprendre un verset, puis prier avec lui."),h("div",{},B("Commencer le parcours",()=>{S.path={k,t:Date.now()};save();good(null);pathScreen(k)},"white"))),
 h("div",{class:"stack"},p.ids.map((id,i)=>{const v=all().find(x=>x.id===id),done=on&&gotPath(id);const b=h("button",{type:"button",class:"item"},h("span",{class:"sq",style:"background:"+(done?"var(--ok)":on&&i===cur?p.c:"var(--line)")},done?ic("check"):h("b",{},String(i+1))),h("span",{class:"grow"},h("b",{},"Jour "+(i+1)+" · "+id),h("small",{class:"ex"},v.txt)),on&&i===cur?h("span",{class:"chip",style:"color:"+p.c},"Aujourd'hui"):null);b.onclick=()=>verse(v);return b}))])}

/* ---------- un verset ---------- */
/* Voix : la voix enregistrée (Étienne) pour les 301 versets, la voix du téléphone en secours et pour « Mes versets ». */
const vslug=r=>r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
let TTSU=null;
/* fail : appelé si aucune voix ne peut lire (pas de voix de secours, ou erreur) ; par défaut end, pour que le bouton
   repasse de « Arrêter » à « Écouter » au lieu de rester bloqué */
function ttsSay(v,rate,end,fail=end){if(!("speechSynthesis" in window)){toast("Audio indisponible : ouvre l'appli dans Chrome ou Safari.");if(fail)fail();return}const u=new SpeechSynthesisUtterance(v.txt+". "+TB(v.ref).replace(":",{fr:", verset ",en:", verse ",es:", versículo "}[LANG]));u.lang={fr:"fr-FR",en:"en-US",es:"es-ES"}[LANG];u.rate=rate;TTSU=u;if(end)u.onend=()=>end();u.onerror=e=>{if(e.error!=="canceled"&&e.error!=="interrupted"){toast("Audio indisponible : ouvre l'appli dans Chrome ou Safari.");if(fail)fail()}};speechSynthesis.speak(u)}
function voiced(v){return LANG==="fr"&&VERSES.some(x=>x.ref===v.ref&&x.txt===v.txt)}
/* fichier audio qui ne démarre pas (réseau très lent, sans erreur) : au bout de 7 s, la voix du téléphone prend le relais
   au lieu de laisser un bouton « Arrêter » muet */
const AUD_WAIT=7000;function audGuard(a,cur,fall){let ok=false;const on=()=>{ok=true;a.removeEventListener("playing",on)};a.addEventListener("playing",on);setTimeout(()=>{a.removeEventListener("playing",on);if(ok||!cur())return;try{a.onended=a.onerror=null;a.pause()}catch(e){}fall()},AUD_WAIT)}
function sayVerse(v,rate=1,end){stopSpeech();if(!voiced(v)){ttsSay(v,rate,end);return}const a=new Audio("audio/"+vslug(v.ref)+".mp3");VA=a;a.playbackRate=rate;try{a.preservesPitch=true}catch(e){}const back=()=>{if(VA===a){VA=null;ttsSay(v,rate,end)}};a.onerror=back;a.onended=()=>{if(VA===a){VA=null;if(end)end()}};audGuard(a,()=>VA===a,back);const p=a.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name!=="AbortError")back()})}
/* Écouter / Lentement : le même bouton arrête la lecture ; un seul bouton « en lecture » à la fois */
function listen(v,rate=1){const l1=h("span",{},rate<1?"Lentement":"Écouter"),l2=h("span",{hidden:""},"Arrêter");let b;
 const off=()=>{if(!b)return;b.setAttribute("aria-pressed","false");l1.hidden=false;l2.hidden=true;b.firstChild&&b.firstChild.replaceWith(ic("sound"))};
 b=B([ic("sound"),l1,l2],()=>{if(b.getAttribute("aria-pressed")==="true"){stopSpeech();off();return}document.querySelectorAll("button[data-say][aria-pressed=\"true\"]").forEach(x=>x._off&&x._off());b.setAttribute("aria-pressed","true");l1.hidden=true;l2.hidden=false;b.firstChild&&b.firstChild.replaceWith(ic("pause"));sayVerse(v,rate,off)},"ghost sm");
 b.dataset.say="1";b._off=off;b.setAttribute("aria-pressed","false");return b}
const METHODS=[["Lire et cacher","Les mots s'effacent peu à peu","eye",C.grape,v=>hide(v,0)],["Premières lettres","Récite avec les initiales","type",C.sky,v=>initials(v)],["Compléter","Replace les mots manquants","puzzle",C.mint,v=>fill(v)],["Remettre en ordre","Reconstruis la phrase","list",C.coral,v=>order(v)],["Écrire de mémoire","Le défi ultime","pen",C.rose,v=>write(v)]];
/* ---------- badges, niveaux et explications ---------- */
function badges(){const m=mastered();return [["Premier pas","1 exercice","check",S.log.length>0],["En feu","3 jours de suite","flame",streak()>=3],["Fidèle","7 jours de pratique","heart",days()>=7],["Gravé","1 verset maîtrisé","pen",m>=1],["Trésor","10 versets maîtrisés","star",m>=10],["Érudit","8/10 à un quiz","bulb",Object.values(S.quiz).some(x=>x>=8)],["Cœur à cœur","Prier un verset","drop",S.prayed>0],["Curieux","10 découvertes","search",Object.keys(S.facts).length>=10],["Explorateur","Essayer 5 jeux","game",Object.keys(S.played).length>=5],["Ensemble","Rejoindre un groupe","church",!!S.group],["Priant","Lire le guide de la prière","drop",pgRead()>=GUIDE.length],["Fidèle en prière","60 min de prière guidée","timer",(S.ptime||0)>=60],["Témoin","Noter une prière exaucée","heart",(Array.isArray(S.journal)?S.journal:[]).some(x=>x.a)],["Détective","Verset mystère trouvé 3 jours de suite","search",!!(S.mystz&&S.mystz.n>=3)],["Par cœur","Réciter un verset à voix haute à 95 %","sound",(S.recite||0)>=95],["Mémoire d'or","Finir une famille au Memory","cards",Object.keys(THEMES).some(t=>famSeries(t).length&&(S.mem||{})[t]>=famSeries(t).length)]]}
let bTimer=null;const bQueue=[];
function checkBadges(){if(typeof S==="undefined")return;let got;try{got=badges().filter(b=>b[3])}catch(e){return}
 const lv=level();
 if(!Array.isArray(S.bseen)){S.bseen=got.map(b=>b[0]);S.lvseen=lv;try{localStorage.setItem("verset-school",JSON.stringify(S))}catch(e){}return}
 const fresh=got.filter(b=>!S.bseen.includes(b[0]));
 fresh.forEach(b=>{S.bseen.push(b[0]);bQueue.push({t:"Badge débloqué !",n:b[0],d:b[1],i:b[2]})});
 if(lv>(S.lvseen||1)){bQueue.push({t:"Niveau supérieur !",n:"Niveau "+lv,d:"Encore 100 points pour le niveau "+(lv+1)+".",i:"bolt"});S.lvseen=lv}
 if(fresh.length||bQueue.length){try{localStorage.setItem("verset-school",JSON.stringify(S))}catch(e){}}
 showNextBadge()}
const busy=()=>document.querySelector(".bdgpop")||document.querySelector(".splash")||(document.body.classList.contains("focus")&&!document.querySelector("main .result"));
function showNextBadge(){if(!bQueue.length||busy()){if(bQueue.length)setTimeout(showNextBadge,800);return}
 const b=bQueue.shift();let el;const close=()=>{el.remove();setTimeout(showNextBadge,250)};
 el=h("div",{class:"bdgpop",role:"alertdialog","aria-modal":"true","aria-labelledby":"bdgk bdgn","aria-describedby":"bdgd",_close:()=>close()},
  h("div",{class:"bdgbox"},h("span",{class:"md big"},ic(b.i)),h("p",{class:"kicker",id:"bdgk"},b.t),h("h2",{id:"bdgn"},b.n),h("p",{class:"muted",id:"bdgd"},b.d),
   B("Super !",close,"block",C.grape),h("button",{type:"button",class:"link",onclick:()=>{close();me()}},"Voir tous mes badges")));
 document.body.append(el);try{sfx.win();burst(el.querySelector(".md"),18)}catch(e){}el.querySelector("button").focus()}
function explain(){render(tab||"me",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>history.length&&tab==="home"?home():me()},ic("back")),h("h1",{},"Comment ça marche")),
 h("section",{class:"card",style:"--c:"+C.coral},h("div",{class:"row",style:"gap:10px"},h("span",{class:"sq",style:"background:"+C.coral},ic("flame")),h("h2",{},"La flamme : tes jours de suite")),
  h("p",{},"Elle compte les jours d'affilée où tu as fait au moins un exercice sur un verset. Une séance du jour suffit."),h("p",{class:"muted small"},"Si tu sautes un jour, la série repart de zéro, sauf si tu as un bouclier. Aujourd'hui : "+streak()+PW(" jour",streak())+" de suite."),
  h("div",{class:"row",style:"gap:8px;align-items:flex-start"},h("span",{style:"color:"+C.sky},ic("shield")),h("p",{class:"small",style:"margin:0"},"Le bouclier : tu en gagnes un après 3 jours de suite, puis tous les 7 jours (2 au maximum). Si tu oublies un jour, il protège ta flamme tout seul.")),
  h("p",{class:"muted small"},"Boucliers en réserve : "+shield().n)),
 h("section",{class:"card"},h("div",{class:"row",style:"gap:10px"},h("span",{class:"sq",style:"background:"+C.sun},ic("bolt")),h("h2",{},"Les points et les niveaux")),
  h("ul",{class:"plain"},h("li",{},"+10 points pour un verset réussi, +3 pour un essai."),h("li",{},"+5 points par bonne réponse aux questions de la séance."),h("li",{},"Des points bonus dans les quiz et les jeux.")),
  h("p",{},"Tous les 100 points, tu passes un niveau. Tu es au niveau "+level()+", avec "+xp()+(PLN(xp())?" points.":" point.")),bar(xp()%100,100,C.sun,"Avancée vers le niveau suivant")),
 h("section",{class:"card"},h("div",{class:"row",style:"gap:10px"},h("span",{class:"sq",style:"background:"+C.grape},ic("star")),h("h2",{},"Les versets maîtrisés")),
  h("p",{},"Chaque verset a 5 niveaux, visibles avec les petits points. Un verset est maîtrisé à partir du niveau 3 : il revient alors de moins en moins souvent en révision."),h("p",{class:"muted small"},"Tu en maîtrises "+mastered()+".")),
 h("section",{class:"card"},h("div",{class:"row",style:"gap:10px"},h("span",{class:"sq",style:"background:"+C.mint},ic("check")),h("h2",{},"Les badges")),
  h("p",{},"Ils récompensent tes étapes : premier exercice, série de jours, versets maîtrisés, prière, jeux… Une annonce s'affiche dès que tu en débloques un."),
  B("Voir mes badges",me,"ghost sm"))])}
/* ---------- mode enfants ---------- */
const kidsOK=v=>!S.kids||v.th==="Mes versets"||v.txt.split(" ").length<=18;
function kidsCard(){const t=h("button",{type:"button",class:"tg",role:"switch","aria-checked":String(!!S.kids),"aria-label":"Mode enfants"});
 t.onclick=()=>{S.kids=!S.kids;save();t.setAttribute("aria-checked",String(S.kids));sfx.ok();toast(S.kids?"Mode enfants activé : versets courts et explications simples.":"Mode enfants désactivé.")};
 return h("section",{class:"card"},h("div",{class:"row orow",style:"justify-content:space-between;gap:12px"},h("div",{class:"grow"},h("p",{style:"font-weight:800"},"Mode enfants"),h("p",{class:"muted small"},"Versets courts, explications simples et le plan « Mes premiers versets ».")),t))}
/* ---------- image du verset à partager ---------- */
function wrapLines(ctx,text,maxW){const out=[];let line="";
 /* un mot plus large que la ligne (lien, mot très long) est coupé en morceaux */
 const parts=[];for(const w of text.split(" ")){if(ctx.measureText(w).width<=maxW){parts.push(w);continue}let cur="";for(const ch of w){if(ctx.measureText(cur+ch).width>maxW&&cur){parts.push(cur);cur=ch}else cur+=ch}if(cur)parts.push(cur)}
 for(const w of parts){const t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){out.push(line);line=w}else line=t}if(line)out.push(line);return out}
async function verseImage(v){const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d"),c=colorOf(v);
 try{await document.fonts.ready}catch(e){}
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,c);g.addColorStop(1,"#10112A");x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle="rgba(255,255,255,.08)";x.beginPath();x.arc(W*.86,H*.12,260,0,7);x.fill();x.beginPath();x.arc(W*.08,H*.92,200,0,7);x.fill();
 const ws=v.txt.split(" "),QO={fr:"«\u00a0",en:"“",es:"«"}[LANG]||"«\u00a0",QC={fr:"\u00a0»",en:"”",es:"»"}[LANG]||"\u00a0»",txt=ws.length>1?QO+ws[0]+" "+ws.slice(1,-1).join(" ")+(ws.length>2?" ":"")+ws[ws.length-1]+QC:QO+v.txt+QC;let size=74,lines;const serif='"Literata", Georgia, "Times New Roman", serif';
 do{x.font="500 "+size+"px "+serif;lines=wrapLines(x,txt,W-180);size-=4}while(lines.length*size*1.42>H-520&&size>34);size+=4;
 x.fillStyle="#fff";x.textBaseline="top";const lh=size*1.42,maxL=Math.max(1,Math.floor((H-520)/lh));
 /* texte très long (Mes versets) : on garde ce qui tient et on termine par « … » */
 if(lines.length>maxL){lines=lines.slice(0,maxL);let l=lines[maxL-1].replace(/[\s\u00a0»”]+$/,"");while(l&&x.measureText(l+"…"+QC).width>W-180)l=l.slice(0,-1);lines[maxL-1]=l+"…"+QC}
 const top=Math.max(80,(H-lines.length*lh)/2-60),lw=Math.max(...lines.map(l=>x.measureText(l).width));lines.forEach((l,i)=>x.fillText(l,90,top+i*lh));
 let rs=46;do{x.font='900 '+rs+'px "Nunito", Arial, sans-serif';rs-=2}while(x.measureText(TB(v.ref)).width>W-180&&rs>26);x.fillText(TB(v.ref),90,top+lines.length*lh+50);verseImage.last={vname:v.th!=="Mes versets",top,lines:lines.length,lh,size,refW:x.measureText(TB(v.ref)).width,maxW:lw};x.font='900 46px "Nunito", Arial, sans-serif';
 x.font='800 30px "Nunito", Arial, sans-serif';x.globalAlpha=.85;if(v.th!=="Mes versets")x.fillText(VNAME,90,top+lines.length*lh+112);/* « Mes versets » : la traduction de l'utilisateur, pas la Segond */
 x.globalAlpha=.9;x.font='900 34px "Nunito", Arial, sans-serif';x.fillText("VERSET SCHOOL",90,H-110);x.globalAlpha=1;
 return new Promise(r=>cv.toBlob(r,"image/png"))}
async function shareVerse(v){try{const b=await verseImage(v),name=(({fr:"verset-",en:"verse-",es:"versiculo-"}[LANG]||"verset-")+TB(v.ref)).replace(/[^\wÀ-ÿ-]+/g,"-")+".png",f=new File([b],name,{type:"image/png"});
 track("partage-image","Partage image");
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:TB(v.ref),text:TB(v.ref)+" · Verset School"});return}catch(e){if(e&&e.name==="AbortError")return}}
 const u=URL.createObjectURL(b);render("learn",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>verse(v)},ic("back")),h("h1",{},"Ton image")),h("img",{src:u,alt:T("Image du verset ")+TB(v.ref),style:"width:100%;border-radius:22px"}),h("a",{class:"btn block",href:u,download:name,style:"--c:"+colorOf(v)},"Enregistrer l'image"),h("p",{class:"muted small"},"Sur téléphone, tu peux aussi appuyer longuement sur l'image pour l'enregistrer."),B("Retour au verset",()=>verse(v),"ghost block")])}
 catch(e){toast("L'image n'a pas pu être créée.")}}
/* ---------- comprendre le verset dans son contexte ---------- */
function ctxSec(t,body,cls){return h("div",{class:"cx "+(cls||"")},h("p",{class:"cxh"},t),h("p",{},body))}
function noteBox(v){S.notes=S.notes||{};const st=h("small",{class:"muted","aria-live":"polite"});let tm=null;
const t=h("textarea",{id:"note-"+String(v.id).replace(/[^\w]/g,"_"),rows:"3",maxlength:"2000",placeholder:S.kids?"Une question pour tes parents ou ton moniteur…":"Une question à poser à ton pasteur, une découverte, une prière…"});t.value=S.notes[v.id]||"";
/* la note passe tout de suite dans S (gardée même si on quitte l'écran) ; l'écriture sur le téléphone est groupée, et forcée en quittant le champ ou l'appli */
const put=()=>{const x=t.value.trim().slice(0,2000);if(x)S.notes[v.id]=x;else delete S.notes[v.id]};
t.oninput=()=>{put();clearTimeout(tm);st.textContent="";tm=setTimeout(()=>{save();st.textContent="Enregistré"},500)};t.onblur=()=>{if(tm){clearTimeout(tm);tm=null;put();save();st.textContent="Enregistré"}};
return h("label",{class:"cxnote"},h("span",{class:"cxh"},"Mes notes et questions"),t,st)}
function ctxCard(v,c,lv){const x=v.cx;
if(S.kids&&x){const k=KIDS[v.ref];return h("section",{class:"card ctx",style:"--c:"+c},h("p",{class:"kicker"},"Pour bien comprendre"),h("p",{},k?k.t:x.c),k?null:h("p",{},x.s),ctxSec("À quoi réfléchir",k?k.q:x.q,"med"),h("p",{class:"muted small"},"Lis l'histoire autour de ce verset avec tes parents ou ton moniteur, et pose-leur tes questions."),noteBox(v))}
if(!x)return h("section",{class:"card"},h("p",{class:"kicker"},"Pour mieux le comprendre"),v.note?h("p",{},v.note):h("p",{class:"muted"},"Lis le passage autour de ce verset avant de l'apprendre : qui parle, à qui, et dans quelle situation ?"),v.th==="Mes versets"?null:refLink(v.ref,c),noteBox(v));
return h("section",{class:"card ctx",style:"--c:"+c},
 h("p",{class:"kicker"},"Avant d'apprendre : le contexte"),
 h("p",{},x.c),
 h("a",{class:"reflink",href:bgUrl(x.l),target:"_blank",rel:"noopener",style:"--c:"+c},"Lire "+x.l,ic("ext")),
 h("details",{class:"cxmore",open:lv===0?"":null},h("summary",{},"Comprendre en profondeur"),
  ctxSec("Ce que dit ce verset",x.s),
  x.j?ctxSec(isOT(v.ref)?"Lecture juive":"Arrière-plan juif",x.j,"jw"):null,
  x.g?ctxSec("À ne pas lui faire dire",x.g,"warn"):null,
  ctxSec("Pour méditer",x.q,"med"),
  noteBox(v),
  h("p",{class:"muted small"},"Ces notes résument ce qui est largement reconnu dans la lecture évangélique, avec des repères juifs. Elles ne remplacent ni ta Bible ni l'enseignement de ton église : lis tout le passage, prie, et pose tes questions à ton pasteur ou à un responsable.")))}
function howTo(){return h("details",{class:"card howto"},h("summary",{},ic("bulb"),h("b",{},"Comprendre avant d'apprendre"),h("small",{class:"muted"},"5 étapes")),
 h("ol",{},["Lis le passage autour du verset, au moins le paragraphe entier.","Demande-toi qui parle, à qui, et dans quelle situation.","Cherche ce que le verset voulait dire pour ses premiers lecteurs.","Puis demande-toi ce qu'il te dit aujourd'hui, sans lui faire dire plus qu'il ne dit.","Note tes questions et parles-en à ton pasteur ou à un responsable."].map(t=>h("li",{},t))))}
function notesList(){const e=Object.entries(S.notes||{}).filter(([id,t])=>t&&all().some(v=>v.id===id));if(!e.length)return null;
return h("section",{class:"card"},h("p",{class:"kicker"},"Mes notes et questions"),h("p",{class:"muted small"},"Pense à les partager avec ton pasteur ou un responsable."),h("div",{class:"stack"},e.map(([id,t])=>{const v=all().find(x=>x.id===id);return h("button",{type:"button",class:"item",onclick:()=>verse(v)},h("span",{class:"grow"},h("b",{},v.ref),h("small",{class:"ex"},t.length>120?t.slice(0,117)+"…":t)))})))}
function verse(v){SESSION=false;REVIEW=false;const c=colorOf(v),lv=S.lv[v.id]||0,rec=Math.min(4,lv);let del=null;
if(v.th==="Mes versets"){let sure=false;del=h("button",{type:"button",class:"link"},"Supprimer ce verset");del.onclick=()=>{if(!sure){sure=true;del.textContent="Toucher encore pour confirmer";return}S.mine=S.mine.filter(x=>x.id!==v.id);delete S.lv[v.id];delete S.due[v.id];delete S.notes[v.id];save();learn()}}del=h("p",{class:"row",style:"justify-content:center;gap:18px"},h("button",{type:"button",class:"link",onclick:()=>addVerse(v)},"Modifier ce verset"),del);
/* flèches sur les côtés ou glisser le doigt : verset d'avant / d'après dans la Bible ; petites flèches en haut : verset précédent / suivant de la liste */
const sib=all().filter(x=>x.th===v.th&&kidsOK(x)),at=sib.findIndex(x=>x.id===v.id),go=d=>{const n=sib[(at+d+sib.length)%sib.length];if(n&&n.id!==v.id){sfx.tap();verse(n)}};
const canB=!!posOf(v),nav=(d,lbl)=>canB?h("button",{type:"button",class:"vnav "+(d<0?"prev":"next"),"aria-label":lbl,onclick:e=>{e.stopPropagation();sfx.tap();bibleRead(v,d)}},ic("back",d>0?"rot":null)):null;
const hero=h("section",{class:"hero vhero",style:"--c:"+c},h("div",{class:"deco",html:dove("slow")}),nav(-1,"Verset d'avant dans la Bible"),h("p",{class:"verse"},v.txt),h("p",{style:"font-weight:900"},v.ref+(v.ex?" (extrait)":"")+(v.th==="Mes versets"?"":" · Louis Segond 1910")),nav(1,"Verset d'après dans la Bible"));
let sx=0,sy=0;hero.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
hero.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){const d=dx<0?1:-1;if(canB){sfx.tap();bibleRead(v,d)}else go(d)}},{passive:true});
const lnav=(d,lbl)=>sib.length>1?h("button",{type:"button",class:"lnav","aria-label":lbl,onclick:()=>go(d)},ic("back",d>0?"rot":null)):null;
render("learn",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>learn()},ic("back")),lnav(-1,"Verset précédent de ta liste"),h("p",{class:"kicker grow"},v.th+(sib.length>1&&at>=0?" · "+(at+1)+"/"+sib.length:"")),lnav(1,"Verset suivant de ta liste"),lvDots(lv)),
 hero,
 canB||sib.length>1?h("p",{class:"muted small vhint"},canB?"‹ › ou glisser le doigt : le verset d'avant ou d'après dans la Bible.":"",sib.length>1?(canB?" Petites flèches en haut : ta liste.":" Glisse le doigt pour passer au verset suivant de ta liste."):""):null,
 h("div",{class:"row"},listen(v),listen(v,.7),B([ic("drop"),"Prier ce verset"],()=>prayer(v),"sm",c)),
 h("button",{type:"button",class:"btn ghost sm",style:"justify-self:start",onclick:()=>shareVerse(v)},ic("ext"),"Partager en image"),
 ctxCard(v,c,lv),
 B([ic("play"),"Apprendre · "+METHODS[rec][0]],()=>METHODS[rec][4](v),"block",c),
 srClass()?h("details",{class:"more"},h("summary",{},"Réciter à voix haute",S.rec&&S.rec[v.id]?[" · ",T("meilleur")," ",String(S.rec[v.id])," %"]:null),h("p",{class:"muted small"},"Ferme les yeux ou retourne le téléphone, puis récite : l'appli te dit ce que tu as oublié."),reciteMic(v.txt,c,v.id)):null,
 h("details",{class:"more"},h("summary",{},"Choisir une autre méthode"),h("div",{class:"grid2 methods"},METHODS.map(([n,d,i,mc,f],k)=>{const t=h("button",{type:"button",class:"tile",style:"--c:"+mc},k===rec?h("span",{class:"badge"},"Conseillé"):null,h("span",{class:"num"},String(k+1)),h("span",{},h("b",{},n),h("br"),h("small",{},d)));t.onclick=()=>{sfx.tap();f(v)};return t}))),
 del])}


/* ---------- lire dans l'ordre de la Bible : verset d'avant, verset d'après ---------- */
const BIBLEF={};
function bibleBook(bi){const k=LANG+bi;if(!BIBLEF[k])BIBLEF[k]=fetch("bible/"+LANG+"/"+String(bi+1).padStart(2,"0")+".json").then(r=>{if(!r.ok)throw new Error("http");return r.json()}).catch(e=>{delete BIBLEF[k];throw e});return BIBLEF[k]}
/* parseRef rend la position dans la Bible de la langue choisie ; bRef rend la référence Segond (affichée ensuite dans la numérotation de la langue par TB). */
function parseRef(ref){const m=/^(.+) (\d+):(\d+)(?:-(\d+))?$/.exec(ref||"");if(!m)return null;const bi=BOOKS.indexOf(m[1]==="Psaume"?"Psaumes":m[1]);if(bi<0)return null;const x=xcv(m[1],+m[2],+m[3]),y=xcv(m[1],+m[2],m[4]?+m[4]:+m[3]);return{bi,c:x[0],a:x[1],b:y[0]===x[0]?y[1]:x[1]}}
const bRef=(bi,c,n)=>{const x=xcvInv(BOOKS[bi],c,n);return(bi===18?"Psaume":BOOKS[bi])+" "+x[0]+":"+x[1]};
/* avance de d versets (+1 ou -1) en sautant les versets vides, d'un chapitre ou d'un livre à l'autre */
async function bStep(p,d){let{bi,c,n}=p;for(let guard=0;guard<400;guard++){let bk=await bibleBook(bi);n+=d;if(n<1){c--;if(c<1){bi--;if(bi<0)return null;bk=await bibleBook(bi);c=bk.length}n=bk[c-1].length+1;continue}if(n>bk[c-1].length){c++;n=0;if(c>bk.length){bi++;if(bi>65)return null;c=1}continue}if((bk[c-1][n-1]||"").trim())return{bi,c,n,txt:bk[c-1][n-1]}}return null}
async function bibleRead(v,d){const r=posOf(v);if(!r)return;const start={bi:r.bi,c:r.c,n:d<0?r.a:r.b};let p=null;try{p=await bStep(start,d)}catch(e){toast("Connexion nécessaire pour lire la suite de la Bible.");return}if(!p){toast(d<0?"C'est le début de la Bible.":"C'est la fin de la Bible.");return}bibleView(v,p)}
/* from : ouvert depuis la recherche (verset hors de la liste) : retour à la recherche au lieu du verset */
function bibleView(v,p,from){stopSpeech();const r=v?posOf(v):null,mine=r&&p.bi===r.bi&&p.c===r.c&&p.n>=r.a&&p.n<=r.b,c=v?colorOf(v):C.sky,back=from||{go:()=>verse(v),lbl:"Retour à "+v.ref},ref=bRef(p.bi,p.c,p.n),busy={on:false};
const move=async d=>{if(busy.on)return;busy.on=true;let q=null;try{q=await bStep(p,d)}catch(e){busy.on=false;toast("Connexion nécessaire pour lire la suite de la Bible.");return}busy.on=false;if(!q){toast(d<0?"C'est le début de la Bible.":"C'est la fin de la Bible.");return}sfx.tap();bibleView(v,q,from)};
const nav=(d,lbl)=>h("button",{type:"button",class:"vnav "+(d<0?"prev":"next"),"aria-label":lbl,onclick:e=>{e.stopPropagation();move(d)}},ic("back",d>0?"rot":null));
const hero=h("section",{class:"hero vhero",style:"--c:"+c},h("div",{class:"deco",html:dove("slow")}),nav(-1,"Verset d'avant dans la Bible"),h("p",{class:"verse"},p.txt),h("p",{style:"font-weight:900"},ref+" · "+VNAME),nav(1,"Verset d'après dans la Bible"));
let sx=0,sy=0;hero.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
hero.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1)},{passive:true});
const pv={ref,txt:p.txt};
render("learn",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:back.go},ic("back")),h("p",{class:"kicker grow"},"Lire dans la Bible")),
 mine?h("span",{class:"chip",style:"color:"+c},ic("star"),"C'est le verset que tu apprends"):h("p",{class:"muted small"},v?"Autour de "+v.ref+" : continue avec les flèches pour lire le passage.":"Continue avec les flèches pour lire le passage."),
 hero,
 h("div",{class:"row"},listen(mine&&r.a===r.b?v:pv),B([ic("ext"),"Lire le chapitre"],()=>window.open(bgUrl((p.bi===18?"Psaume":BOOKS[p.bi])+" "+p.c),"_blank","noopener"),"ghost sm")),
 /* un verset lu ici peut devenir un de « Mes versets » : formulaire prérempli (les doublons y sont déjà gérés) */
 mine?null:B([ic("plus"),"Apprendre ce verset"],()=>{const d=DR();d.vr=TB(ref);d.vt=p.txt;save();addVerse()},"ghost block"),
 B([ic("back"),back.lbl],back.go,"block",c)])}
/* ---------- exercices ---------- */
function done(v,ok,m){if(ok&&S.group&&weekVerse(S.group).id===v.id)gw().v=1;S.lv[v.id]=Math.max(0,Math.min(5,(S.lv[v.id]||0)+(ok?1:-1)));S.due[v.id]=day(ok?[1,1,3,7,14,30][S.lv[v.id]]:0);if(REVIEW)REVIEWED.add(v.id);const before=todayCount();S.log.push({d:day(),id:v.id,ok,m,t:Date.now()});trimLog();save();if(shieldEarn())setTimeout(()=>toast("Bouclier gagné ! Il protégera ta flamme si tu oublies un jour.",3200),900);
const pts=ok?10:3,goalNow=before<S.goal&&todayCount()>=S.goal;if(ok){sfx.win();flyDove()}else sfx.ok();
const sc=h("p",{class:"score"},"+0");
render("learn",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},ok?pick(PRAISE):"Il reviendra bientôt !"),h("p",{class:"muted"},ok?"Ce verset s'ancre dans ton cœur.":"Chaque révision compte. Tu le reverras aujourd'hui."),sc,h("p",{class:"kicker"},"points"),goalNow?h("span",{class:"chip",style:"color:"+C.sun},ic("star"),"Objectif du jour atteint !"):null),
 h("section",{class:"card"},h("p",{class:"verse"},v.txt),h("div",{class:"row",style:"justify-content:space-between"},h("b",{},v.ref),lvDots(S.lv[v.id]))),
 v.cx?h("section",{class:"card med",style:"--c:"+colorOf(v)},h("p",{class:"kicker"},"Pour méditer aujourd'hui"),h("p",{},v.cx.q)):null,
 REVIEW?(reviewLeft().length?B("Verset suivant à réviser ("+reviewLeft().length+")",review,"block",C.mint):[h("p",{class:"muted",style:"text-align:center"},"Révisions du jour terminées. Chaque verset revient après 1, 3, 7, 14 puis 30 jours."),B("Retour à l'accueil",home,"block",C.grape)]):
 SESSION?B("Continuer la séance",()=>session(1),"block",C.grape):[B([ic("drop"),"Prier ce verset"],()=>prayer(v),"block",colorOf(v)),B("Partager en image",()=>shareVerse(v),"ghost block"),B("Verset suivant",()=>verse(nextVerse()),"ghost block"),h("button",{type:"button",class:"link",onclick:home},"Terminer pour aujourd'hui")]],true);
let k=0;every(()=>{k=Math.min(pts,k+1);sc.textContent="+"+k},50);if(goalNow)later(()=>popWord("Objectif !",C.sun),700)}
const exo=(v,step,steps,title,...n)=>render("learn",[fbar(()=>verse(v),step,steps,colorOf(v)),h("p",{class:"kicker",style:"color:"+colorOf(v)},v.ref),h("h2",{class:"prompt"},title),...n],true);
const self=(v,m)=>h("div",{class:"grid2"},B("À revoir",()=>done(v,false,m),"ghost"),B("Je le savais",()=>done(v,true,m),"",C.ok));
function hide(v,s){const every=[0,3,2,1][s],p=h("p",{class:"verse"});v.txt.split(" ").forEach((w,k)=>{if(every&&k%every===every-1){const b=h("button",{type:"button",class:"gap","aria-label":"mot caché, toucher pour voir","aria-pressed":"false"},w);const al=b.getAttribute("aria-label");/* toucher encore : le mot se recache (pour se retester) */b.onclick=()=>{const on=b.classList.toggle("seen");b.setAttribute("aria-pressed",String(on));if(on)b.removeAttribute("aria-label");else b.setAttribute("aria-label",al);sfx.flip()};p.append(b," ")}else p.append(w+" ")});
exo(v,s+1,4,["Lis-le à voix haute","Quelques mots ont disparu","La moitié a disparu","Récite tout de mémoire"][s],h("section",{class:"card"},p),s?h("p",{class:"muted small"},"Touche un mot caché pour le voir, encore pour le recacher."):h("div",{class:"row",style:"gap:10px;align-items:center;flex-wrap:wrap"},listen(v),h("p",{class:"muted small",style:"margin:0;flex:1;min-width:160px"},"Prends ton temps. Ensuite, des mots vont s'effacer.")),s<3?B("Effacer plus de mots",()=>hide(v,s+1),"block",colorOf(v)):[reciteMic(v.txt,colorOf(v),v.id),self(v,"hide")])}
function initials(v){const p=h("p",{class:"verse"});v.txt.split(" ").forEach(w=>{const ini=(w.match(/^[^\p{L}\p{N}]*[\p{L}\p{N}]/u)||[w])[0],b=h("button",{type:"button",class:"ini","aria-pressed":"false"},ini);b.onclick=()=>{const on=b.getAttribute("aria-pressed")!=="true";b.textContent=on?w:ini;b.setAttribute("aria-pressed",String(on));sfx.flip()};p.append(b," ")});
exo(v,1,1,"Récite avec les initiales",h("section",{class:"card"},p),h("p",{class:"muted small"},"Bloqué ? Touche une lettre pour voir le mot, encore pour la recacher."),reciteMic(v.txt,colorOf(v),v.id),self(v,"init"))}
const clean=w=>w.replace(/[.,;:!?«»"]/g,"");
function fill(v){const w=v.txt.split(" ");let c=w.map((_,k)=>k).filter(k=>clean(w[k]).length>3);if(!c.length)c=w.map((_,k)=>k);const holes=shuffle(c).slice(0,Math.min(4,Math.max(2,Math.round(c.length/4)))).sort((a,b)=>a-b);let pos=0,miss=0;const slot={},p=h("p",{class:"verse"});
w.forEach((x,k)=>{if(holes.includes(k)){slot[k]=h("span",{class:"blank"}," ");p.append(slot[k]," ")}else p.append(x+" ")});
const pb=bar(0,holes.length,colorOf(v),"Mots retrouvés");
const bank=h("div",{class:"bank"},shuffle(holes).map(k=>{const b=B(clean(w[k]),()=>{const t=holes[pos];if(clean(w[k])===clean(w[t])){slot[t].textContent=w[t];b.disabled=true;b.style.visibility="hidden";pos++;barSet(pb,pos,holes.length);burst(slot[t],8);sfx.ok();if(pos===holes.length)later(()=>done(v,!miss,"fill"),500)}else{miss++;oops(b)}},"ghost");return b}));
render("learn",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:()=>verse(v)},ic("x")),pb),h("p",{class:"kicker",style:"color:"+colorOf(v)},v.ref),h("h2",{class:"prompt"},"Complète le verset"),h("section",{class:"card"},p),h("p",{class:"muted small"},"Touche les mots dans l'ordre des trous."),bank],true)}
function order(v){const w=v.txt.split(" "),n=w.length>16?4:w.length>6?3:1,parts=[];for(let k=0;k<w.length;k+=n)parts.push(w.slice(k,k+n).join(" "));let pos=0,miss=0;const p=h("p",{class:"verse",style:"min-height:3em","aria-live":"polite"},h("span",{class:"muted ohint"},"Touche les morceaux dans l'ordre : le verset se reconstruit ici."));const pb=bar(0,parts.length,colorOf(v),"Morceaux placés");
const bank=h("div",{class:"bank"},shuffle(parts.map((x,i)=>[x,i])).map(([x])=>{const b=B(x,()=>{if(x===parts[pos]){b.disabled=true;b.style.visibility="hidden";p.textContent=parts.slice(0,++pos).join(" ");barSet(pb,pos,parts.length);sfx.ok();if(pos===parts.length){burst(p);later(()=>done(v,!miss,"order"),500)}}else{miss++;oops(b)}},"ghost");return b}));
render("learn",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:()=>verse(v)},ic("x")),pb),h("p",{class:"kicker",style:"color:"+colorOf(v)},v.ref),h("h2",{class:"prompt"},"Remets le verset en ordre"),h("section",{class:"card"},p),h("p",{class:"muted small"},"Commence par le début du verset. Une erreur ? Le morceau tremble : essaie un autre."),bank],true)}
/* abréviations courantes des livres dans la recherche : « jn 3:16 », « ps 23 », « rom 8:28 », « 1jn 4:8 », « Salmos 23 » ; un début de nom suffit (« phil », « héb ») */
const ABBR={jn:"jean john juan",mt:"matthieu matthew mateo",mc:"marc marcos",mk:"mark",lc:"luc lucas",lk:"luke",ac:"actes acts hechos",rm:"romains romans romanos",gn:"genese genesis",ex:"exode exodus exodo",is:"esaie isaiah isaias",es:"esaie",jr:"jeremie jeremiah jeremias",ps:"psaume psaumes psalm psalms salmo salmos",sal:"salmo salmos psaume",salmos:"salmo",psaumes:"psaume",psalms:"psalm",pr:"proverbes proverbs proverbios",prov:"proverbes proverbs proverbios",ph:"philippiens philippians filipenses",fil:"filipenses",ep:"ephesiens ephesians efesios",he:"hebreux hebrews hebreos",jc:"jacques",jas:"james",stg:"santiago",ap:"apocalypse apocalipsis",rev:"revelation",co:"corinthiens corinthians corintios",th:"thessaloniciens thessalonians tesalonicenses",ti:"timothee timothy timoteo",jos:"josue joshua josue",dt:"deuteronome deuteronomy deuteronomio",lm:"lamentations"};
/* faute de frappe dans un nom de livre (« philipiens », « deuteronome ») : 1 lettre d'écart dès 5 lettres, 2 dès 8 */
let VOC=null;
/* noms des livres en anglais et en espagnol → nom français (« john 3:16 » dans l'appli en français) ; construit depuis lang.json */
const XBOOK={"genesis":"genese","exodus":"exode","leviticus":"levitique","numbers":"nombres","deuteronomy":"deuteronome","joshua":"josue","judges":"juges","kings":"rois","chronicles":"chroniques","ezra":"esdras","nehemiah":"nehemie","psalms":"psaumes","proverbs":"proverbes","ecclesiastes":"ecclesiaste","songofsolomon":"cantiquedescantiques","isaiah":"esaie","jeremiah":"jeremie","ezekiel":"ezechiel","hosea":"osee","obadiah":"abdias","jonah":"jonas","micah":"michee","habakkuk":"habacuc","zephaniah":"sophonie","haggai":"aggee","zechariah":"zacharie","malachi":"malachie","matthew":"matthieu","mark":"marc","luke":"luc","john":"jean","acts":"actes","romans":"romains","corinthians":"corinthiens","galatians":"galates","ephesians":"ephesiens","philippians":"philippiens","colossians":"colossiens","thessalonians":"thessaloniciens","timothy":"timothee","titus":"tite","hebrews":"hebreux","james":"jacques","peter":"pierre","revelation":"apocalypse","psalm":"psaume","exodo":"exode","levitico":"levitique","numeros":"nombres","deuteronomio":"deuteronome","jueces":"juges","rut":"ruth","reyes":"rois","cronicas":"chroniques","nehemias":"nehemie","ester":"esther","salmos":"psaumes","proverbios":"proverbes","eclesiastes":"ecclesiaste","cantares":"cantiquedescantiques","isaias":"esaie","jeremias":"jeremie","lamentaciones":"lamentations","ezequiel":"ezechiel","oseas":"osee","miqueas":"michee","sofonias":"sophonie","hageo":"aggee","zacarias":"zacharie","malaquias":"malachie","mateo":"matthieu","marcos":"marc","lucas":"luc","juan":"jean","hechos":"actes","romanos":"romains","corintios":"corinthiens","galatas":"galates","efesios":"ephesiens","filipenses":"philippiens","colosenses":"colossiens","tesalonicenses":"thessaloniciens","timoteo":"timothee","tito":"tite","filemon":"philemon","hebreos":"hebreux","santiago":"jacques","pedro":"pierre","judas":"jude","apocalipsis":"apocalypse","salmo":"psaume"};
const xNames=w=>{const o=[];for(const k of [w,w.replace(/s$/,""),w+"s"]){if(XBOOK[k])o.push(XBOOK[k])}return o};
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const nearBook=(w,bk)=>w.length>=5&&lev(w,bk)<=(w.length>=8?2:1);
function abbrHit(refs,f){const m=f.match(/^([123])?\s*([a-z]{2,})\.?\s*(\d[\d\s:.,-]*)$/);if(!m)return false;const n=m[1]||"",w=m[2],d=m[3].replace(/[^0-9]/g,""),names=[w,...(ABBR[w]||"").split(" ").filter(Boolean),...xNames(w)];
 return refs.some(r=>{const x=r.match(/^([123])?\s*([a-z ]+?)\s*(\d.*)$/);if(!x||(x[1]||"")!==n)return false;const bk=x[2].replace(/\s/g,"");return (names.some(nm=>bk.startsWith(nm)||nm.startsWith(bk)&&nm.length-bk.length<=1)||nearBook(w,bk))&&x[3].replace(/[^0-9]/g,"").startsWith(d)})}
/* une référence complète tapée dans la recherche (« Jean 3:17 », « jn 3 17 », « Salmo 91:2 ») → sa place dans la Bible de la langue choisie */
function refPos(f){const m=f.match(/^([123])?\s*([a-z][a-z ]*?)\.?\s*(\d{1,3})\s*[:., ]\s*(\d{1,3})$/);if(!m)return null;const n=m[1]||"",w=m[2].replace(/\s/g,""),names=[w,...(ABBR[w]||"").split(" ").filter(Boolean),...xNames(w)];
 const loc=bi=>{const fr=bi===18?"Psaume":BOOKS[bi];return (BK&&BK[fr]||fr).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")};let best=-1;
 const frn=bi=>(bi===18?"psaume":BOOKS[bi].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")).replace(/^[123]/,"");
 for(let bi=0;bi<BOOKS.length&&best<0;bi++){const x=loc(bi).match(/^([123]?)(.*)$/);if(x[1]!==n)continue;if(names.some(nm=>x[2]===nm||nm.length>=2&&x[2].startsWith(nm)||nm.startsWith(x[2])&&nm.length-x[2].length<=1)||w.length>=3&&(w===frn(bi)||frn(bi).startsWith(w)&&w.length>=4)||xNames(w).includes(frn(bi)))best=bi}
 if(best<0&&w.length>=5){let bd=9,tie=false;for(let bi=0;bi<BOOKS.length;bi++){const x=loc(bi).match(/^([123]?)(.*)$/);if(x[1]!==n||!nearBook(w,x[2]))continue;const d=lev(w,x[2]);if(d<bd){bd=d;best=bi;tie=false}else if(d===bd)tie=true}if(tie)best=-1}
 return best<0?null:{bi:best,c:+m[3],n:+m[4]}}
/* place dans la Bible d'un verset : ceux de l'appli (référence Segond), et ceux de « Mes versets » tapés librement
   dans la langue choisie (« John 3:18 », « jn 3.18 », « Juan 3:18-19 ») */
function posOf(v){const r=parseRef(v.ref);if(r||!v||v.th!=="Mes versets")return r;const f=String(v.ref||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim(),m=f.match(/^(.*?)\s*[-–]\s*(\d{1,3})$/),rp=refPos(m?m[1]:f);if(!rp)return null;const b=m?+m[2]:rp.n;return{bi:rp.bi,c:rp.c,a:rp.n,b:b>=rp.n?b:rp.n}}
async function openRef(rp){let bk;try{bk=await bibleBook(rp.bi)}catch(e){toast("Connexion nécessaire pour lire la suite de la Bible.");return}const t=bk[rp.c-1]&&bk[rp.c-1][rp.n-1];if(!t||!t.trim()){toast("Ce verset n'existe pas dans la Bible.");return}
 sfx.tap();bibleView(null,{...rp,txt:t},{go:learn,lbl:"Retour à la recherche"})}
const norm=w=>w.toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[^a-z0-9]/g,"");
const tokens=s=>s.replace(/[’'\-]/g," ").split(/\s+/).filter(w=>norm(w));
function write(v){const t=h("textarea",{id:"mem",rows:"6",maxlength:"1500",placeholder:"Écris le verset de mémoire…","aria-label":"Le verset, écrit de mémoire",spellcheck:"false",autocomplete:"off",autocapitalize:"sentences"}),out=h("div",{class:"stack"});
const go=B("Vérifier",()=>{const a=tokens(v.txt),b=tokens(t.value);if(!b.length){oops(t,false);return}const A=a.map(norm),Bn=b.map(norm),m=Array.from({length:A.length+1},()=>Array(Bn.length+1).fill(0));for(let i=A.length-1;i>=0;i--)for(let j=Bn.length-1;j>=0;j--)m[i][j]=A[i]===Bn[j]?1+m[i+1][j+1]:Math.max(m[i+1][j],m[i][j+1]);
const p=h("p",{class:"verse"});let i=0,j=0;while(i<A.length){if(j<Bn.length&&A[i]===Bn[j]){p.append(h("span",{class:"good"},a[i])," ");i++;j++}else if(j<Bn.length&&m[i][j+1]>=m[i+1][j])j++;else{p.append(h("span",{class:"miss"},a[i])," ");i++}}
const ok=m[0][0]===A.length&&Bn.length===A.length,pct=Math.round(m[0][0]/Math.max(A.length,Bn.length)*100);ok?good(go):pct>=70?sfx.ok():oops(go);
out.replaceChildren(h("section",{class:"card"},h("h2",{style:"color:"+(ok?"var(--ok)":pct>=70?C.sun:"var(--bad)")},pct+" % juste"),p,h("p",{class:"muted small"},"En rouge : les mots manquants ou différents.")),B("Continuer",()=>done(v,ok,"write"),"block",ok?C.ok:colorOf(v)));go.hidden=true;t.readOnly=true},"block",colorOf(v));
exo(v,1,1,"Écris-le de mémoire",t,h("p",{class:"muted small"},"Les accents et la ponctuation ne comptent pas."),go,out)}

/* ---------- prière ---------- */
function prayer(v){const[a,b,c]=PRAY[v.th]||PRAY["Mes versets"],col=colorOf(v);
render("learn",[fbar(()=>verse(v),1,1,col),h("h1",{},"Prier ce verset"),h("section",{class:"hero",style:"--c:"+col},h("div",{class:"deco",html:dove("slow")}),h("p",{class:"verse"},v.txt),h("p",{style:"font-weight:900"},v.ref)),listen(v),
 [["Remercie",a],["Parle à Dieu",b],["Confie-lui",c]].map(([t,x],k)=>h("section",{class:"card stepcard",style:"--c:"+col},h("span",{class:"num"},String(k+1)),h("div",{},h("h2",{},t),h("p",{class:"muted"},x)))),
 h("textarea",{id:"note","aria-label":"Ma prière",rows:"3",placeholder:"Ta prière avec tes mots (facultatif, rien n'est enregistré)"}),
 h("button",{type:"button",class:"link",onclick:()=>openJournal(()=>prayer(v))},"Ajouter un sujet à mon journal de prière"),h("button",{type:"button",class:"link",onclick:prayerGuide},"Apprendre à prier : le guide complet"),
 B("Amen",e=>{S.prayed++;markPray();save();sfx.win();flyDove();popWord("Amen !",col);later(()=>render("learn",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},"Amen."),h("p",{class:"verse"},"« "+v.txt+" »"),h("p",{class:"muted"},"Garde ce verset avec toi aujourd'hui.")),B("Continuer",()=>S.path?pathScreen(S.path.k):home(),"block",col),B("Revoir le verset",()=>verse(v),"ghost block")],true),900)},"block",col)],true)}

/* ---------- Croissance : réciter à voix haute, journal de prière, verset mystère du jour, bilan de la semaine ---------- */
/* Réciter à voix haute : la reconnaissance vocale du téléphone (gratuite, dans le navigateur) compare ce que tu dis au verset. */
function srClass(){return window.SpeechRecognition||window.webkitSpeechRecognition||null}
function wnorm(w){return String(w).toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}
const NUMW={fr:"zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dixsept dixhuit dixneuf vingt",en:"zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty",es:"cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte"};
const NUMX={fr:{30:"trente",40:"quarante",50:"cinquante",60:"soixante",100:"cent",1000:"mille"},en:{30:"thirty",40:"forty",50:"fifty",60:"sixty",100:"hundred",1000:"thousand"},es:{30:"treinta",40:"cuarenta",50:"cincuenta",60:"sesenta",100:"cien",1000:"mil"}};
function wnum(t){if(!/^\d+$/.test(t))return t;const n=+t,w=(NUMW[LANG]||NUMW.fr).split(" ");return n<=20?w[n]:(NUMX[LANG]||NUMX.fr)[n]||t}
function wtoks(x){return String(x).split(/[\s'’\-]+/).map(wnorm).filter(Boolean)}
function wordMatch(target,said){const TW=String(target).split(/\s+/).filter(Boolean),tk=[];TW.forEach((w,k)=>wtoks(w).forEach(t=>tk.push({k,t})));
 const tn=tk.map(x=>x.t),sn=wtoks(said).map(wnum),n=tn.length,m=sn.length;
 const L=[];for(let i=0;i<=n;i++)L.push(new Uint16Array(m+1));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=tn[i]===sn[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const hit=tn.map(()=>false);let i=0,j=0;while(i<n&&j<m){if(tn[i]===sn[j]){hit[i]=true;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
 const ok=TW.map(()=>true);tk.forEach((x,q)=>{if(!hit[q])ok[x.k]=false});
 return{T:TW,ok,score:Math.round(hit.filter(Boolean).length/Math.max(1,n)*100)}}
function reciteMic(target,c,vid){const SRC=srClass();if(!SRC)return null;let rec=null,txt="";const lab=h("span",{},"Réciter à voix haute"),out=h("div",{class:"stack",style:"gap:6px","aria-live":"polite"});
 const btn=B([ic("mic"),lab],()=>{if(rec){try{rec.stop()}catch(e){}return}
  try{rec=new SRC();REC=rec}catch(e){out.replaceChildren(h("p",{class:"muted small"},"La reconnaissance vocale n'a pas marché. Réessaie."));return}
  rec.lang={fr:"fr-FR",en:"en-US",es:"es-ES"}[LANG]||"fr-FR";rec.continuous=true;rec.interimResults=true;txt="";stopSpeech();
  lab.textContent="J'ai fini";btn.classList.add("rec");out.replaceChildren(h("p",{class:"muted small"},"Je t'écoute… récite le verset."));
  rec.onresult=e=>{let f="",tmp="";for(const r of e.results){if(r.isFinal)f+=r[0].transcript+" ";else tmp+=r[0].transcript+" "}txt=f+tmp;const p=out.firstChild;if(p)p.textContent=txt.trim()||p.textContent};
  rec.onerror=e=>{const er=e.error;out.replaceChildren(h("p",{class:"muted small"},er==="not-allowed"||er==="service-not-allowed"?"Micro refusé : autorise le micro pour Verset School dans les réglages du téléphone.":er==="no-speech"?"Je n'ai rien entendu. Réessaie un peu plus fort.":er==="network"?"La reconnaissance vocale a besoin d'internet.":"La reconnaissance vocale n'a pas marché. Réessaie."));txt=""};
  rec.onend=()=>{rec=null;REC=null;lab.textContent="Réciter à voix haute";btn.classList.remove("rec");if(!txt.trim())return;const r=wordMatch(target,txt),p=h("p",{class:"verse",style:"font-size:1.02rem"});
   r.T.forEach((w,k)=>p.append(h("span",{class:r.ok[k]?"wok":"wmiss"},w)," "));S.recite=Math.max(S.recite||0,r.score);if(vid){S.rec=S.rec&&typeof S.rec==="object"?S.rec:{};S.rec[vid]=Math.max(S.rec[vid]||0,r.score)}save();
   out.replaceChildren(h("p",{class:"rscore",style:"--c:"+(r.score>=85?"var(--ok)":r.score>=60?"var(--sunTxt)":"var(--bad)")},h("b",{},r.score+" %"),h("span",{},r.score>=95?"Parfait, tu le connais par cœur !":r.score>=85?"Très bien, presque parfait !":r.score>=60?"Bien parti ! Les mots soulignés t'ont échappé.":"Continue : relis-le, puis réessaie.")),p);
   if(r.score>=85){sfx.win();flyDove()}else sfx.flip()};
  try{rec.start()}catch(e){rec=null;lab.textContent="Réciter à voix haute";btn.classList.remove("rec")}},"block",c||C.grape);
 return h("div",{class:"stack",style:"gap:8px"},btn,out)}

/* Journal de prière : sujets, « j'ai prié », puis « Dieu a répondu ». Tout reste sur le téléphone. */
function markPray(){S.pdays=Array.isArray(S.pdays)?S.pdays:[];if(!S.pdays.includes(day()))S.pdays.push(day());S.pdays=S.pdays.slice(-120)}
function jPromise(x){const L=PB.filter(t=>t.id==="ecoute"||t.id==="promesse").flatMap(t=>t.v).filter(v=>PBV[v.r]);if(!L.length)return null;let hs=0;for(const ch of String(x.id))hs=hs*31+ch.charCodeAt(0)>>>0;const v=L[hs%L.length];
 return h("details",{class:"jprom"},h("summary",{},ic("book"),"Une promesse pour prier"),h("p",{class:"verse",style:"font-size:1rem;margin:6px 0 0"},"« "+PBV[v.r]+" »"),h("p",{class:"small",style:"margin:4px 0 0;font-weight:800"},TB(v.r)),v.h?h("p",{class:"muted small",style:"margin:4px 0 0"},v.h):null)}
function openJournal(back){journal.back=back||null;journal.lim=null;journal()}
function journal(){SESSION=false;if(!Array.isArray(S.journal))S.journal=[];const J=S.journal,back=journal.back||home;
 const inp=h("textarea",{id:"jtxt",rows:"3",maxlength:"400",autocapitalize:"sentences",placeholder:"Pour qui ou pour quoi veux-tu prier ?"}),msg=h("p",{class:"muted small","aria-live":"polite"});inp.value=typeof DR().j==="string"?DR().j:"";inp.oninput=()=>keepDraft("j",inp.value,400);
 /* un seul formateur de dates (le créer à chaque sujet coûtait cher) ; listes longues : 15 sujets et 10 exaucés d'abord, puis « Afficher plus » */
 if(!journal.df||journal.df.l!==LOCALE)journal.df={l:LOCALE,f:new Intl.DateTimeFormat(LOCALE,{day:"numeric",month:"long"})};const DF=journal.df.f;const lim=journal.lim||(journal.lim={o:15,a:10});
 const more=(k,n,step)=>n>lim[k]?B("Afficher plus ("+(n-lim[k])+(n-lim[k]>1?" autres)":" autre)"),()=>{const y=scrollY,n=lim[k];lim[k]+=step;journal();requestAnimationFrame(()=>scrollTo(0,y));focusNth(k==="o"?"main .jcard:not(.ans)":"main .jcard.ans",n)},"ghost block"):null;
 const fmt=t=>DF.format(new Date(t)),open=J.filter(x=>!x.a).sort((a,b)=>(a.pd===day())-(b.pd===day())),ans=J.filter(x=>x.a).sort((a,b)=>b.a-a.a);
 const row=x=>{let sure=false;const del=h("button",{type:"button",class:"link"},"Effacer");del.onclick=()=>{if(!sure){sure=true;del.textContent="Toucher encore pour effacer";return}S.journal=S.journal.filter(y=>y.id!==x.id);save();journal()};
  const edit=h("button",{type:"button",class:"link"},"Modifier");edit.onclick=()=>{const ta=h("textarea",{rows:"3",maxlength:"400",autocapitalize:"sentences","aria-label":"Modifier ce sujet"});ta.value=x.t;const card=edit.closest(".jcard");card.replaceChildren(ta,h("div",{class:"row",style:"gap:8px"},B("Enregistrer",()=>{const v=ta.value.trim();if(v.length>=2){x.t=v.slice(0,400);save()}journal()},"sm",C.rose),B("Annuler",journal,"sm ghost")));ta.focus()};
  const tell=()=>{const txt="🙏 "+x.t+"\n✨ "+T("Dieu a répondu")+(x.r?(LANG==="fr"?" : ":": ")+x.r:(LANG==="fr"?" !":"!"))+"\n— Verset School";if(navigator.share)navigator.share({text:txt}).catch(()=>{});else copy(txt,cout)},cout=h("p",{class:"small muted",style:"margin:0","aria-live":"polite"});
  return h("section",{class:"card jcard"+(x.a?" ans":"")},h("p",{class:"jt"},x.t),
   h("p",{class:"muted small",style:"margin:0"},x.a?["Dieu a répondu · ",fmt(x.a)]:["Depuis le ",fmt(x.d),x.n?(x.n===1?" · prié une fois":[" · prié ",String(x.n)," fois"]):null]),
   x.a&&x.r?h("p",{class:"small jr"},"« "+x.r+" »"):null,
   x.a?null:jPromise(x),
   x.a?h("div",{class:"row",style:"gap:12px;flex-wrap:wrap;align-items:center"},B([ic("ext"),"Partager ce témoignage"],tell,"sm ghost"),del,cout):h("div",{class:"jacts"},h("div",{class:"grid2 jbtn"},x.pd===day()?h("span",{class:"chip",style:"color:var(--mint)"},ic("check"),"Prié aujourd'hui"):B([ic("drop"),"J'ai prié"],()=>{x.n=(x.n||0)+1;x.l=Date.now();x.pd=day();S.prayed++;markPray();markPray();save();sfx.ok();toast("Amen. Continue de lui faire confiance.");journal()},"sm ghost"),B([ic("check"),"Dieu a répondu"],()=>answer(x),"sm","#12A150")),h("div",{class:"row jlinks"},edit,del)))};
 const answer=x=>{const t=h("textarea",{id:"jans",rows:"3",maxlength:"300",autocapitalize:"sentences",placeholder:"Comment ? (facultatif)"});
  render("learn",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:journal},ic("back")),h("h1",{},"Dieu a répondu !")),h("section",{class:"card"},h("p",{class:"jt"},x.t),h("label",{},"Raconte en quelques mots ce qu'il a fait",t)),
   B([ic("heart"),"Garder ce témoignage"],()=>{x.a=Date.now();x.r=t.value.trim().slice(0,300);save();sfx.win();flyDove();popWord("Gloire à Dieu !",C.mint);later(journal,900)},"block","#12A150"),B("Annuler",journal,"ghost block")])};
 render("learn",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>back()},ic("back")),h("h1",{},"Mon journal de prière")),
  h("p",{class:"muted"},"Note tes sujets de prière, prie pour eux, puis garde la trace de ce que Dieu fait. Tout reste sur ton téléphone."),
  ans.length?h("section",{class:"card jsum",style:"--c:var(--mint)"},ic("heart"),h("div",{},h("b",{},String(ans.length)),h("span",{},PLN(ans.length)?" prières exaucées notées":" prière exaucée notée"))):null,
  h("section",{class:"card"},h("label",{},"Nouveau sujet de prière",inp),B([ic("plus"),"Ajouter à mon journal"],()=>{const t=inp.value.trim();if(t.length<2){msg.textContent="Écris quelques mots.";inp.focus();return}J.unshift({id:"j"+Date.now(),t:t.slice(0,400),d:Date.now(),n:0});delete DR().j;save();sfx.ok();journal()},"block",C.rose),msg),
  h("h2",{},"Je prie pour…"),open.length?h("button",{type:"button",class:"btn ghost sm",style:"justify-self:start",onclick:()=>prayTime()},ic("timer"),"Prendre un temps de prière"):null,open.length?[open.slice(0,lim.o).map(row),more("o",open.length,20)]:h("p",{class:"muted"},"Aucun sujet pour l'instant. Ajoute le premier ci-dessus."),
  ans.length?[h("h2",{},"Dieu a répondu"),ans.slice(0,lim.a).map(row),more("a",ans.length,20)]:null,
  J.length?(()=>{const o=h("p",{class:"small muted","aria-live":"polite"});return h("div",{class:"stack",style:"gap:6px;margin-top:8px"},h("button",{type:"button",class:"link",style:"justify-self:start",onclick:()=>{const L=[T("Mon journal de prière")+" — Verset School",""];if(open.length){L.push(T("Je prie pour…"));open.forEach(x=>L.push("• "+x.t))}if(ans.length){L.push("",T("Dieu a répondu"));ans.forEach(x=>L.push("✓ "+x.t+" ("+fmt(x.a)+")"+(x.r?" — "+x.r:"")))}copy(L.join("\n"),o)}},"Copier tout mon journal"),o)})():null])}
function journalItem(back){const J=Array.isArray(S.journal)?S.journal:[],o=J.filter(x=>!x.a).length,a=J.filter(x=>x.a).length;
 return h("button",{type:"button",class:"item",onclick:()=>{sfx.tap();openJournal(back)}},h("span",{class:"sq",style:"background:var(--rose)"},ic("pen")),h("span",{class:"grow"},h("b",{},"Mon journal de prière"),h("small",{},J.length?[String(o),PLN(o)?" sujets en cours":" sujet en cours"," · ",String(a),PLN(a)?" exaucées":" exaucée"]:"Note tes prières et ce que Dieu fait")),ic("back","rot"))}

function seasonCard(){const d=new Date(),m=d.getMonth(),j=d.getDate();const X=m===11&&j>=24&&j<=26?["Luc 2:11","Joyeux Noël","Un Sauveur vous est né : le plus beau cadeau."]:m===0&&j<=3?["2 Corinthiens 5:17","Bonne année","Une année nouvelle, une vie nouvelle en Christ."]:null;if(!X)return null;
 const v=all().find(x=>x.ref===X[0]);if(!v)return null;
 return h("section",{class:"hero season",style:"--c:"+(m===11?"#B4318F":C.grape)},h("div",{class:"deco",html:dove("slow")}),h("p",{class:"kicker"},X[1],S.name?[", ",S.name]:null," !"),h("p",{class:"verse",style:"font-size:1.05rem"},"« "+v.txt+" »"),h("p",{style:"font-weight:900;margin:0"},TB(v.ref)),h("p",{class:"small",style:"margin:0;opacity:.95"},X[2]),
  h("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},B("Lire et apprendre ce verset",()=>verse(v),"sm white"),B([ic("ext"),"Partager"],()=>shareVerse(v),"sm white")))}
function journalLine(){const o=(Array.isArray(S.journal)?S.journal:[]).filter(x=>!x.a);if(!o.length||o.every(x=>x.pd===day()))return null;const n=o.filter(x=>x.pd!==day()).length;
 return h("button",{type:"button",class:"item",onclick:()=>{sfx.tap();openJournal(home)}},h("span",{class:"sq",style:"background:var(--rose)"},ic("pen")),h("span",{class:"grow"},h("b",{},"Prier pour mes sujets"),h("small",{},String(n),PLN(n)?" sujets t'attendent dans ton journal":" sujet t'attend dans ton journal")),ic("back","rot"))}
/* Verset mystère du jour : le même pour tout le monde, 3 essais, à partager. */
function mystRand(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function mystToday(){const mx=S.kids?18:40,pool=VERSES.filter(v=>!v.ex&&(v.fw||v.txt.split(" ").length)<=mx),r=mystRand(dayIndex()*31+(S.kids?11:7)),v=pool[Math.floor(r()*pool.length)];
 const others=VERSES.filter(x=>bookOf(x.ref)!==bookOf(v.ref)),opts=[v.ref];while(opts.length<6&&others.length){const x=others[Math.floor(r()*others.length)].ref;if(!opts.includes(x))opts.push(x)}
 for(let i=opts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]]}return{v,opts}}
const MYST0=(()=>{const d=new Date(2026,11,24);return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)-1})();
function mystState(){const d=day();if(!S.myst||S.myst.d!==d)S.myst={d,tries:[],ok:false};return S.myst}
function mystDone(){const M=S.myst;return !!(M&&M.d===day()&&(M.ok||M.tries.length>=3))}
function mystEmoji(M){return M.tries.map(t=>t===mystToday().v.ref?"🟩":"🟥").join("")+"⬜".repeat(Math.max(0,3-M.tries.length))}
function mystery(){SESSION=false;played("myst");const {v,opts}=mystToday(),M=mystState(),fin=M.ok||M.tries.length>=3,out=h("div",{"aria-live":"polite"});
 const clue=M.tries.length>=1&&!M.ok?h("p",{class:"chip",style:"color:var(--sky)"},ic("bulb"),testOf(v.ref)==="AT"?"Indice : Ancien Testament":"Indice : Nouveau Testament"):null;
 const clue2=M.tries.length>=2&&!M.ok?h("p",{class:"chip",style:"color:var(--sky)"},ic("bulb"),"Indice : thème ",v.th):null;
 const pick1=ref=>{if(mystDone())return;M.tries.push(ref);if(ref===v.ref){M.ok=true;const pts=[0,6,4,2][M.tries.length]||1;reward(pts);const mz=S.mystz||{};S.mystz={n:mz.last===day(-1)?(mz.n||0)+1:1,last:day()};S.mysth=(Array.isArray(S.mysth)?S.mysth:[]).concat(day()).slice(-60);sfx.win();flyDove()}else{sfx.bad&&sfx.bad();try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}}save();mystery()};
 const optBtns=opts.map(o=>{const tried=M.tries.includes(o),good=fin&&o===v.ref;const b=h("button",{type:"button",class:"opt"+(tried&&o!==v.ref?" wrong":"")+(good?" right":""),disabled:fin||tried?"":null,onclick:()=>pick1(o)},h("span",{},TB(o)));return b});
 const share=()=>{const txt="🕊️ Verset mystère n°"+(dayIndex()-MYST0)+" · "+new Date().toLocaleDateString(LOCALE,{day:"numeric",month:"long"})+"\n"+mystEmoji(M)+" "+(M.ok?"Trouvé !":"Pas trouvé cette fois")+"\nEt toi, tu le trouves ?\n"+location.href.split("#")[0]+"#mystere";
  if(navigator.share)navigator.share({text:txt}).catch(()=>{});else copy(txt,out)};
 const mz=S.mystz&&(S.mystz.last===day()||S.mystz.last===day(-1))?S.mystz.n:0;
 render("games",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>games()},ic("back")),h("h1",{},"Verset mystère du jour")),
  h("p",{class:"muted"},"D'où vient ce verset ? Tu as 3 essais. Le même verset pour tout le monde aujourd'hui."),
  h("section",{class:"hero",style:"--c:var(--sky)"},h("div",{class:"deco",html:dove("slow")}),h("p",{class:"verse"},"« "+v.txt+" »"),fin?h("p",{style:"font-weight:900"},TB(v.ref)):h("p",{class:"kicker"},"Essai ",String(Math.min(3,M.tries.length+1)),"/3")),
  clue,clue2,h("div",{class:"opts"},optBtns),
  fin?h("section",{class:"card",style:"text-align:center"},h("p",{class:"myemo","aria-hidden":"true"},mystEmoji(M)),h("h2",{},M.ok?(M.tries.length===1?"Du premier coup, bravo !":"Trouvé, bravo !"):"Pas cette fois…"),mz>1?h("p",{class:"chip",style:"color:var(--coral);justify-self:center"},ic("flame"),String(mz)," jours de suite"):null,h("p",{class:"muted small"},"Un nouveau verset mystère t'attend demain.",(()=>{const t=new Date();t.setHours(24,0,0,0);const m=Math.max(1,Math.round((t-Date.now())/6e4));return [h("br"),"Prochain verset dans ",m>=60?String(Math.floor(m/60))+" h "+String(m%60).padStart(2,"0"):String(m)+" min","."]})()),
   B("Défier mes amis",share,"block",C.sky),B("Lire et apprendre ce verset",()=>verse(v),"ghost block"),out):null]);if(M.tries.length){const f=fin?document.querySelector("main .card h2"):document.querySelector("main .opt:not([disabled])");if(f){if(fin)f.tabIndex=-1;f.focus({preventScroll:!fin})}}}
function mystLine(){if(mystDone())return null;return h("button",{type:"button",class:"item",onclick:()=>{sfx.tap();mystery()}},h("span",{class:"sq",style:"background:var(--sky)"},ic("search")),h("span",{class:"grow"},h("b",{},"Verset mystère du jour"),h("small",{},"Trouve d'où il vient en 3 essais")),ic("back","rot"))}

/* Bilan de la semaine : ce qui grandit, comparé à la semaine dernière. */
function growth(){const d7=[...Array(7)].map((_,k)=>day(k-6)),p7=[...Array(7)].map((_,k)=>day(k-13)),L7=S.log.filter(x=>d7.includes(x.d)),Lp=S.log.filter(x=>p7.includes(x.d));
 const vers=new Set(L7.map(x=>x.id)).size,pd=(Array.isArray(S.pdays)?S.pdays:[]).filter(x=>d7.includes(x)).length,jn=(Array.isArray(S.journal)?S.journal:[]).filter(x=>x.a&&x.a>Date.now()-7*864e5).length;
 const cnt={};L7.forEach(x=>cnt[x.id]=(cnt[x.id]||0)+1);const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],tv=top&&all().find(v=>v.id===top),diff=L7.length-Lp.length;
 const msg=!L7.length&&!pd?"Une nouvelle semaine commence : 3 minutes aujourd'hui suffisent pour démarrer.":!Lp.length?"Beau départ ! Reviens demain pour faire grandir ta série.":diff>0?"Tu progresses : plus d'exercices que la semaine dernière. Continue !":diff===0?"Belle régularité, comme la semaine dernière.":"Semaine plus calme. Reprends doucement, un verset à la fois.";
 return h("section",{class:"card growth"},h("h2",{},"Ta croissance cette semaine"),
  h("div",{class:"gstats"},[[L7.length,PLN(L7.length)?"exercices":"exercice",C.grape,"star"],[vers,PLN(vers)?"versets travaillés":"verset travaillé",C.sky,"book"],[pd,PLN(pd)?"jours de prière":"jour de prière",C.rose,"drop"],[jn,PLN(jn)?"prières exaucées":"prière exaucée",C.mint,"heart"]].map(([n,l,c,i])=>h("div",{class:"gst",style:"--c:"+c},ic(i),h("b",{},String(n)),h("small",{},l)))),
  Lp.length&&diff?h("p",{class:"small",style:"margin:0;font-weight:800;color:"+(diff>0?"var(--ok)":"var(--muted)")},(diff>0?"+":"")+diff," exercices par rapport à la semaine dernière"):null,
  (()=>{const m=(Array.isArray(S.mysth)?S.mysth:[]).filter(x=>d7.includes(x)).length;return !m?null:m===1?h("p",{class:"small",style:"margin:0"},"Verset mystère trouvé une fois cette semaine"):h("p",{class:"small",style:"margin:0"},"Verset mystère trouvé ",h("b",{},String(m))," fois cette semaine")})(),
  tv?h("p",{class:"small",style:"margin:0"},"Ton verset de la semaine : ",h("button",{type:"button",class:"link",style:"font-weight:800",onclick:()=>verse(tv)},TB(tv.ref))):null,
  h("p",{class:"muted small",style:"margin:0"},msg),
  L7.length||pd?(()=>{const o=h("p",{class:"small muted",style:"margin:0","aria-live":"polite"});return [h("button",{type:"button",class:"btn ghost sm",style:"justify-self:start",onclick:()=>{const pl=(n,a,b)=>n+" "+T(PLN(n)?b:a),t=T("🕊️ Ma semaine avec Verset School")+"\n⭐ "+pl(L7.length,"exercice","exercices")+" · 📖 "+pl(vers,"verset travaillé","versets travaillés")+" · 🙏 "+pl(pd,"jour de prière","jours de prière")+(jn?" · 💚 "+pl(jn,"prière exaucée","prières exaucées"):"")+"\n"+location.href.split("#")[0];if(navigator.share)navigator.share({text:t}).catch(()=>{});else copy(t,o)}},ic("ext"),"Partager ma semaine"),o]})():null)}
function growthLine(){const wd=new Date().getDay();if(wd!==0&&wd!==1)return null;return h("button",{type:"button",class:"item",onclick:()=>{sfx.tap();me("bilan")}},h("span",{class:"sq",style:"background:var(--grape)"},ic("chart")),h("span",{class:"grow"},h("b",{},"Ton bilan de la semaine est prêt"),h("small",{},"Vois ce qui a grandi en 7 jours")),ic("back","rot"))}

/* ---------- jeux ---------- */
/* Retours des jeux : son, particules et secousse seulement, sans mot flottant par-dessus le jeu. */
function gok(el){sfx.ok();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}burst(el,12)}
function gbad(el,word){sfx.bad();buzz();if(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}}
const LV=[["Facile","Les grands récits",C.mint],["Moyen","Personnages et lieux",C.sky],["Difficile","Pour les connaisseurs",C.rose]];
const GAMES=[["duel","Duel entre amis","En direct ou par lien","users",C.grape,()=>duelHome()],["myst","Verset mystère du jour","Un nouveau chaque jour, à partager","search",C.sky,()=>mystery()],["mot","Le mot manquant","Des parties à l'infini","puzzle",C.mint,()=>missing()],["who","Qui suis-je ?","Devine avec le moins d'indices","who",C.grape,()=>who()],["vf","Vrai ou faux","Démêle le vrai du faux","scale",C.sky,()=>trueFalse()],["ref","Trouve la référence","À qui est ce verset ?","target",C.rose,()=>findRef()],["books","Range les livres","L'ordre de la Bible","books",C.mint,()=>bookOrder()],["sprint","Sprint 45 s","Ancien ou Nouveau ?","timer",C.coral,()=>sprint()],["memory","Memory","Par familles de versets","cards",C.sun,()=>memory()]];
/* ---------- Mots & arcade ---------- */
let GAMESEG="classic";
function gamesSeg(mode){return h("div",{class:"seg s3",role:"group","aria-label":"Catégorie de jeux"},[["classic","Classiques"],["mots","Mots & arcade"],["puzzles","Puzzles"]].map(([m,l])=>h("button",{type:"button","aria-pressed":String(m===mode),onclick:()=>games(m)},l)))}
/* Mots mêlés : même grille pour tout le monde chaque jour (graine = date). Mots tirés de versets vérifiés sur Segond 1910. */
const MM=GDv("MM",[["GRÂCE","Éphésiens 2:8"],["PAIX","Jean 14:27"],["FOI","Hébreux 11:1"],["AMOUR","Galates 5:22"],["ESPÉRANCE","Romains 15:13"],["JOIE","Jean 15:11"],["LUMIÈRE","Jean 8:12"],["BERGER","Psaume 23:1"],["SAGESSE","Proverbes 9:10"],["VIE","Jean 14:6"],["PRIÈRE","Jacques 5:16"],["FORTIFIE","Philippiens 4:13"],["SALUT","Psaume 27:1"]]);
const norm1=s=>s.replace(/œ/g,"oe").replace(/Œ/g,"OE").replace(/æ/g,"ae").normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().replace(/[^A-Z]/g,"");
function mmBuild(seed,N=10,count=6){
 const r=rng(seed),g=Array.from({length:N},()=>Array(N).fill("")),pl=[],dirs=[[0,1],[1,0],[1,1]];
 sshuffle(MM,r).slice(0,count).forEach(([w,ref])=>{const word=norm1(w);let ok=false;
  for(let t=0;t<400&&!ok;t++){const d=dirs[Math.floor(r()*3)],sr=Math.floor(r()*N),sc=Math.floor(r()*N),er=sr+d[0]*(word.length-1),ec=sc+d[1]*(word.length-1);
   if(er>=N||ec>=N)continue;let fits=true;for(let k=0;k<word.length&&fits;k++){const c=g[sr+d[0]*k][sc+d[1]*k];if(c&&c!==word[k])fits=false}
   if(!fits)continue;for(let k=0;k<word.length;k++)g[sr+d[0]*k][sc+d[1]*k]=word[k];pl.push({w,word,ref,r:sr,c:sc,d,found:false});ok=true}});
 const L="ABCDEFGHIJLMNOPRSTUV";
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(!g[i][j])g[i][j]=L[Math.floor(r()*L.length)];
 return{N,g,pl};
}
function mmDay(){const s=S.mm&&S.mm.d===day()?S.mm:{d:day(),f:[],done:false};S.mm=s;return s}
function mmGame(){SESSION=false;played("mm");
 const P=mmBuild(day()+"-mm"),st=mmDay(),N=P.N,cells=[],grid=h("div",{class:"mmg",role:"grid","aria-label":"Grille de lettres",style:"grid-template-columns:repeat("+N+",1fr)"});
 for(let i=0;i<N;i++){cells.push([]);const row=h("div",{role:"row",style:"display:contents"});grid.append(row);for(let j=0;j<N;j++){const c=h("div",{class:"mmc",role:"gridcell",tabindex:i+j===0?"0":"-1","aria-label":P.g[i][j]+T(", ligne ")+(i+1)+T(", colonne ")+(j+1)},P.g[i][j]);c.dataset.r=i;c.dataset.c=j;cells[i].push(c);row.append(c)}}
 const prog=h("p",{class:"muted small","aria-live":"polite"}),barBox=h("div",{}),quotes=h("div",{class:"stack"}),finEl=h("div",{}),hintTxt=h("p",{class:"muted small","aria-live":"polite"}),wordsH=h("h2",{},"Versets trouvés");
 wordsH.hidden=true;
 const chips=P.pl.map(p=>h("span",{class:"chip",style:"color:"+C.mint},p.word.length+" lettres"));
 const words=h("div",{class:"row",style:"flex-wrap:wrap;gap:8px"},chips);
 const markCells=(p,cls)=>{for(let k=0;k<p.word.length;k++)cells[p.r+p.d[0]*k][p.c+p.d[1]*k].classList.add(cls)};
 const refresh=()=>{const n=P.pl.filter(p=>p.found).length;prog.textContent=n+" sur "+P.pl.length+" mots trouvés";barBox.replaceChildren(bar(n,P.pl.length,C.mint,"Mots trouvés"))};
 const showDone=()=>{finEl.replaceChildren(h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},"Bravo !"),h("p",{class:"muted"},"Tu as trouvé les mots du jour. Une nouvelle grille t'attendra demain.")),B("Autres défis",()=>games("mots"),"block",C.grape))};
 P.pl.forEach((p,i)=>{p.found=st.f.includes(i);if(p.found){markCells(p,"ok");chips[i].textContent=p.w;quotes.append(quote(p.ref))}});
 if(quotes.childNodes.length)wordsH.hidden=false;
 if(st.done)showDone();
 refresh();
 const hint=B("Indice",()=>{const p=P.pl.find(x=>!x.found);if(!p)return;const cell=cells[p.r][p.c];cell.classList.add("hint");later(()=>cell.classList.remove("hint"),2000);hintTxt.textContent="Indice : la case en surbrillance est la première lettre d'un mot à trouver."},"ghost block");
 let start=null,cur=null,anchor=null;
 const clearAnc=()=>cells.forEach(row=>row.forEach(c=>c.classList.remove("anc")));
 const pathOf=(a,b)=>{const dr=b[0]-a[0],dc=b[1]-a[1];if(!(dr===0||dc===0||Math.abs(dr)===Math.abs(dc)))return null;const len=Math.max(Math.abs(dr),Math.abs(dc)),sr=Math.sign(dr),sc=Math.sign(dc),out=[];for(let k=0;k<=len;k++)out.push([a[0]+sr*k,a[1]+sc*k]);return out};
 const cellAt=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);return t&&t.dataset&&t.dataset.r!==undefined?[+t.dataset.r,+t.dataset.c]:null};
 const paint=()=>{cells.forEach(row=>row.forEach(c=>c.classList.remove("on")));if(!start)return;(pathOf(start,cur||start)||[start]).forEach(([a,b])=>cells[a][b].classList.add("on"))};
 const finish=()=>{if(!start)return;let pth=pathOf(start,cur||start)||[start];start=null;cur=null;paint();
  if(pth.length<2){const t=pth[0];if(anchor&&(anchor[0]!==t[0]||anchor[1]!==t[1])){const p2=pathOf(anchor,t);anchor=null;clearAnc();if(!p2){gbad(grid,false);return}pth=p2}else{clearAnc();if(anchor){anchor=null;hintTxt.textContent="Choix de la première lettre annulé.";return}anchor=t;cells[t[0]][t[1]].classList.add("anc");hintTxt.textContent=T("Première lettre : ")+P.g[t[0]][t[1]]+T(". Choisis maintenant la dernière lettre du mot.");return}}else{anchor=null;clearAnc()}
  const s=pth.map(([a,b])=>P.g[a][b]).join(""),idx=P.pl.findIndex(p=>!p.found&&(p.word===s||p.word===[...s].reverse().join("")));
  if(idx<0){gbad(grid,false);hintTxt.textContent=T("Pas de mot ici : ")+s+".";return}
  hintTxt.textContent=T("Mot trouvé : ")+P.pl[idx].w+".";
  const p=P.pl[idx];p.found=true;st.f.push(idx);markCells(p,"ok");chips[idx].textContent=p.w;quotes.prepend(quote(p.ref));wordsH.hidden=false;reward(5);gok(grid);
  if(P.pl.every(x=>x.found)&&!st.done){st.done=true;reward(20);showDone();resFocus(finEl)}
  save();refresh()};
 grid.onpointerdown=e=>{const p=cellAt(e);if(!p)return;e.preventDefault();start=p;cur=p;try{grid.setPointerCapture(e.pointerId)}catch(err){}paint()};
 grid.onpointermove=e=>{if(!start)return;const p=cellAt(e);if(p){cur=p;paint()}};
 grid.onpointerup=()=>finish();grid.onpointercancel=()=>finish();
 /* au clavier (et lecteur d'écran) : flèches pour se déplacer, Entrée ou Espace sur la première puis la dernière lettre */
 let fr=0,fc=0;const mv=(r,c)=>{r=Math.max(0,Math.min(N-1,r));c=Math.max(0,Math.min(N-1,c));cells[fr][fc].tabIndex=-1;fr=r;fc=c;const x=cells[r][c];x.tabIndex=0;x.focus()};
 grid.onfocusin=e=>{const t=e.target;if(t.dataset&&t.dataset.r!==undefined){cells[fr][fc].tabIndex=-1;fr=+t.dataset.r;fc=+t.dataset.c;t.tabIndex=0}};
 grid.onkeydown=e=>{const k=e.key;if(k==="ArrowRight")mv(fr,fc+1);else if(k==="ArrowLeft")mv(fr,fc-1);else if(k==="ArrowDown")mv(fr+1,fc);else if(k==="ArrowUp")mv(fr-1,fc);else if(k==="Home")mv(fr,0);else if(k==="End")mv(fr,N-1);else if(k==="Enter"||k===" "){start=[fr,fc];cur=start;finish()}else return;e.preventDefault()};
 render("games",[headB("Mots mêlés",C.mint,games),
  h("p",{class:"muted"},"Glisse le doigt en ligne droite sur les lettres, ou touche la première puis la dernière lettre. Un mot peut se lire à l'endroit ou à l'envers. Chaque mot trouvé affiche son verset."),
  prog,barBox,h("h2",{},"Mots à trouver"),words,hint,hintTxt,grid,h("p",{class:"sr-only"},"Au clavier : flèches pour se déplacer dans la grille, Entrée sur la première puis sur la dernière lettre du mot."),finEl,wordsH,quotes]);
}

const FRUITS=GDv("FRUITS",["AMOUR","JOIE","PAIX","PATIENCE","BONTÉ","BÉNIGNITÉ","FIDÉLITÉ","DOUCEUR","TEMPÉRANCE"]);
function rrect(cx,x,y,w,hh,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+hh,r);cx.arcTo(x+w,y+hh,x,y+hh,r);cx.arcTo(x,y+hh,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
/* La colombe : attrape les fruits de l'Esprit dans l'ordre du verset (Galates 5:22-23). Les épines coûtent une vie. */
function arcadeDove(){SESSION=false;played("colombe");
 const W=340,H=460,[cv,cx]=gCanvas(W,H,"La colombe attrape les fruits de l'Esprit dans l'ordre");
 const TX=70;
 const targetEl=h("b",{},FRUITS[0]),countEl=h("b",{},"0 / 9"),lEl=h("b",{},"3"),bEl=h("b",{},String(S.colBest||0)),res=h("div",{class:"stack"}),
   info=h("p",{class:"muted small","aria-live":"polite",style:"min-height:2.8em;margin:4px 0"},"");
 let y=H/2,vy=0,prog=0,lives=3,tick=0,inv=0,obs=[],fr=[],timer=null,miss=0,glow=0;const st={started:false,over:false,paused:false};
 const flap=()=>{if(st.over)return;if(st.paused){st.paused=false;vy=0;return}st.started=true;vy=-5.4;sfx.tap()};
 const onKey=e=>{if(!cv.isConnected){document.removeEventListener("keydown",onKey);return}if(e.code!=="Space")return;if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||""))return;e.preventDefault();flap()};
 const stop=()=>{timer&&timer.stop();document.removeEventListener("keydown",onKey)};
 cv.onpointerdown=e=>{e.preventDefault();flap()};
 document.addEventListener("keydown",onKey);
 const endGame=win=>{if(st.over)return;st.over=true;stop();const best=Math.max(S.colBest||0,prog);S.colBest=best;reward(prog*2);save();bEl.textContent=String(best);
  res.replaceChildren(h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},win?"Les neuf fruits sont à toi !":"Fin de partie"),h("p",{class:"score",style:"color:"+C.mint},prog+" / 9 fruits dans l'ordre"),h("p",{class:"muted"},"Meilleur : "+best+"."),quote("Galates 5:22-23")),B("Rejouer",arcadeDove,"block",C.grape),B("Autres défis",()=>games("mots"),"ghost block"));setTimeout(()=>{res.scrollIntoView({behavior:noMo()?"auto":"smooth",block:"start"});resFocus(res)},60)};
 const hurt=()=>{if(inv>0||st.over)return;inv=80;lives--;lEl.textContent=String(lives);vy=-3;gbad(cv,false);info.textContent="Une épine ! Il te reste "+lives+PW(" vie",lives)+".";if(lives<=0)endGame(false)};
 const spawn=()=>{const gap=Math.max(126,150-prog*3),py=obs.length?obs[obs.length-1].top:H/2-gap/2,top=Math.max(50,Math.min(H-gap-50,py+(Math.random()*2-1)*150)),t=FRUITS[prog];obs.push({x:W+10,top,gap,w:36});
  const word=miss>=1||Math.random()<.5?t:pick(FRUITS.filter(f=>f!==t));miss=word===t?0:miss+1;
  cx.font="800 13px Nunito, system-ui, sans-serif";fr.push({x:W+28,y:top+gap/2,word,w:cx.measureText(word).width+20,got:false})};
 const catchFruit=f=>{f.got=true;const t=FRUITS[prog];
  if(f.word===t){prog++;glow=24;miss=0;countEl.textContent=prog+" / 9";targetEl.textContent=FRUITS[prog]||"";sfx.ok();info.textContent=(LANG==="es"?"¡":"")+T("Bravo : ")+t.toLowerCase()+(LANG==="fr"?" !":"!");if(prog===9)endGame(true)}
  else{sfx.tap();info.textContent="Ce fruit ne compte pas maintenant. On cherche « "+t.toLowerCase()+" »."}};
  const draw=()=>{const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#8D6DFF");g.addColorStop(1,"#1A8FE3");cx.fillStyle=g;cx.fillRect(0,0,W,H);
  obs.forEach(o=>{cx.fillStyle="#2B1D66";cx.fillRect(o.x,0,o.w,o.top);cx.fillRect(o.x,o.top+o.gap,o.w,H-o.top-o.gap);cx.strokeStyle="#F2552C";cx.lineWidth=3;cx.strokeRect(o.x,-3,o.w,o.top+3);cx.strokeRect(o.x,o.top+o.gap,o.w,H-o.top-o.gap+3)});
  fr.forEach(f=>{if(f.got)return;rrect(cx,f.x-f.w/2,f.y-14,f.w,28,14);cx.fillStyle="#FFFFFF";cx.fill();cx.lineWidth=3;cx.strokeStyle="#FFC83D";cx.stroke();cx.fillStyle="#1B1D3A";cx.font="800 13px Nunito, system-ui, sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(f.word,f.x,f.y+1)});
  if(glow>0){cx.beginPath();cx.arc(TX,y,22+(24-glow),0,Math.PI*2);cx.strokeStyle="rgba(255,200,61,"+(glow/24).toFixed(2)+")";cx.lineWidth=4;cx.stroke()}
  cx.save();cx.translate(TX,y);cx.rotate(Math.max(-.45,Math.min(.6,vy*.06)));cx.translate(-32,-22);cx.scale(.92,.92);cx.globalAlpha=inv>0&&Math.floor(inv/6)%2?.35:1;cx.fillStyle="#fff";cx.fill(new Path2D(WING));cx.fill(new Path2D(BODY));cx.restore();
  if(!st.started&&!st.over){cx.fillStyle="#fff";cx.font="800 20px Nunito, system-ui, sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("Touche l'écran pour voler",W/2,H-60)}
  if(st.paused)gPauseText(cx,W,H);
 };
 const step=still=>{
  if(st.over)return;
  if(still){draw();return}
  if(st.started){
   tick++;vy=Math.min(7.5,vy+0.32);y+=vy;if(glow>0)glow--;
   if(y<20){y=20;vy=0}
   if(y>H-20){y=H-20;vy=0;hurt()}
   if(tick%84===0||tick===20)spawn();
   const sp=2.2+prog*.06;obs.forEach(o=>o.x-=sp);fr.forEach(f=>f.x-=sp);
   if(inv>0)inv--;
   fr.forEach(f=>{if(!f.got&&!st.over&&Math.abs(f.x-TX)<f.w/2+16&&Math.abs(f.y-y)<26)catchFruit(f)});
   obs.forEach(o=>{if(o.x<TX+20&&o.x+o.w>TX-20&&(y-14<o.top||y+11>o.top+o.gap))hurt()});
   if(st.over){draw();return}
   obs=obs.filter(o=>o.x>-50);fr=fr.filter(f=>f.x>-60&&!f.got);
  }
  draw();
 };
 render("games",[headB("La colombe",C.sky,games),
  h("p",{class:"muted"},"Touche l'écran pour faire voler la colombe. Attrape les fruits de l'Esprit dans l'ordre du verset (Galates 5:22-23). Le mot demandé est écrit au-dessus du jeu. Les autres fruits ne comptent pas, et les épines te coûtent une vie."),matchMedia("(hover:hover) and (pointer:fine)").matches?h("p",{class:"muted small"},"Au clavier : barre d'espace pour voler."):null,
  h("div",{class:"row",style:"justify-content:space-between;width:100%;max-width:520px;margin:0 auto"},h("span",{class:"chip",style:"color:"+C.sky},"Attrape : ",targetEl),h("span",{class:"chip",style:"color:"+C.mint},ic("star"),countEl)),
  h("div",{class:"row",style:"justify-content:space-between;width:100%;margin:6px auto 0;max-width:520px"},h("span",{class:"chip",style:"color:"+C.coral},ic("heart"),lEl),h("span",{class:"chip",style:"color:"+C.sun},"Meilleur ",bEl)),
  info,cv,res]);
 draw();
 timer=gLoop(cv,step,st);
}

/* ---------- Rébus biblique : 5 rébus par jour, réponse en un mot ---------- */
const REBUS=GDv("REBUS",[["🌈🤝","ALLIANCE","Genèse 9:13"],["🦁🕳️","DANIEL","Daniel 6:16"],["⭐🧙","MAGES","Matthieu 2:1"],["🌬️🔥","ESPRIT","Actes 2:4"],["🔥🌳","BUISSON","Exode 3:2"],["🧱🗼","BABEL","Genèse 11:9"],["🐋🙏","JONAS","Jonas 2:2"],["🕊️🌿","PAIX","Genèse 8:11"]]);
function rebusGame(){SESSION=false;played("rebus");
 const st=S.rb&&S.rb.d===day()?S.rb:{d:day(),n:0};S.rb=st;
 const list=sshuffle(REBUS,rng(day()+"-rb")).slice(0,5);
 const box=h("div",{class:"stack"});
 const showQ=()=>{
  box.replaceChildren();
  if(st.n>=list.length){box.append(h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},"Bravo !"),h("p",{class:"muted"},"Tu as résolu les "+list.length+" rébus du jour. De nouveaux t'attendront demain."),B("Autres défis",()=>games("mots"),"block",C.grape)));return}
  const [em,ans,ref]=list[st.n];let tries=0;
  const inp=h("input",{id:"rbin",type:"text",maxlength:"40",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"Ta réponse",autocomplete:"off",autocapitalize:"characters","aria-label":"Ta réponse"});
  const hint=h("p",{class:"muted small","aria-live":"polite"});
  const check=()=>{
   const v=norm1(inp.value);if(!v)return;
   if(v===norm1(ans)){st.n++;save();reward(3);
    box.replaceChildren(h("p",{class:"muted"},"Bravo ! Complète maintenant le verset pour le retenir."),holeVerse(ref,holeCount(ref),{onDone:()=>{const nx=B(st.n>=list.length?"Voir le résultat":"Rébus suivant",()=>{showQ();if(st.n>=list.length)resFocus(box);else{const i=box.querySelector("#rbin");i&&i.focus()}},"block",C.mint);box.replaceChildren(quote(ref),nx);nx.focus()}}));gok(box);/* le champ du rébus a disparu : le focus passe au premier mot à compléter */{const f=box.querySelector("input.hole,button");f&&f.focus()}}
   else{tries++;inp.value="";gbad(inp);hint.textContent=tries>=2?"Le mot commence par « "+ans[0]+" » et compte "+ans.length+" lettres.":"Pas tout à fait, essaie encore."}
  };
  inp.onkeydown=e=>{if(e.key==="Enter")check()};
  box.append(h("p",{class:"muted"},"Trouve le mot caché dans ces images."),h("div",{class:"rb-em",role:"group","aria-label":"Indice en images"},em),h("p",{class:"muted small"},"Rébus "+(st.n+1)+" sur "+list.length+". Écris le mot en une seule fois."),inp,
   B("Valider",check,"block",C.sun),
   B("Indice",()=>{hint.textContent="Le mot commence par « "+ans[0]+" » et compte "+ans.length+" lettres."},"ghost block"),hint);
 };
 render("games",[headB("Rébus biblique",C.grape,games),box]);
 showQ();
}

/* ---------- Mots brouillés : chronométré, 60 secondes ---------- */
const ANAG=GDv("ANAG",[["PAIX","Jean 14:27"],["FOI","Hébreux 11:1"],["JOIE","Jean 15:11"],["BERGER","Psaume 23:1"],["SAGESSE","Proverbes 9:10"],["PRIERE","Jacques 5:16"],["LUMIERE","Jean 8:12"],["ESPERANCE","Romains 15:13"],["ARCHE","Genèse 6:14"],["MANNE","Exode 16:31"],["BETHLEHEM","Michée 5:1"],["EDEN","Genèse 2:8"],["JONAS","Jonas 2:1"]]);
const scramble=w=>{const a=[...w];let s=w;for(let k=0;k<20&&s===w;k++)s=shuffle(a).join("");return s};
function anagramGame(){SESSION=false;played("anagramme");
 const LEFT=TM(60);let left=LEFT,score=0,found=[],cur=null,queue=[],running=false,over=false,timer=0;
 const tEl=h("b",{},String(LEFT)),sEl=h("b",{},"0"),barBox=h("div",{}),area=h("div",{class:"stack"}),foundEl=h("div",{class:"row",style:"flex-wrap:wrap;gap:8px"});
 const scrEl=h("div",{class:"anag-l",role:"group","aria-label":"Lettres mélangées"}),fb=h("p",{class:"muted small","aria-live":"polite"});
 const inp=h("input",{id:"anin",type:"text",maxlength:"40",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"Ta réponse",autocomplete:"off",autocapitalize:"characters","aria-label":"Ta réponse"});
 const paint=()=>barBox.replaceChildren(bar(Math.max(0,left),LEFT,C.sun,"Temps restant (secondes)"));
 const tickTxt=()=>{tEl.textContent=String(Math.max(0,left));paint()};
 const next=()=>{if(!queue.length)queue=shuffle(ANAG);cur=queue.pop();scrEl.replaceChildren(...[...scramble(cur[0])].map(ch=>h("span",{class:"anag-c"},ch)));inp.value=""};
 const end=()=>{if(over)return;over=true;running=false;clearInterval(timer);const bk=RK("anBest"),best=Math.max(S[bk]||0,score);S[bk]=best;save();
  tickTxt();
  area.replaceChildren(h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},"Temps écoulé"),h("p",{class:"score",style:"color:"+C.sun},score+PW(" point",score)),h("p",{class:"muted"},found.length+(PLN(found.length)?" mots trouvés":" mot trouvé")+RL(". Meilleur score : ",". Meilleur score avec plus de temps : ")+best+".")),
   ...(found.length?[quote(found[found.length-1][1])]:[]),B("Rejouer",anagramGame,"block",C.grape),B("Autres défis",()=>games("mots"),"ghost block"));resFocus(area)};
 const tick=()=>{if(over||document.hidden)return;left--;tickTxt();if(left<=0)end()};
 const wrongAnswer=()=>{left=Math.max(0,left-2);tickTxt();gbad(inp);inp.value="";if(left<=0)end()};
 const hintWord=()=>{if(!cur||over)return;left=Math.max(0,left-3);tickTxt();fb.textContent="Indice : le mot commence par « "+cur[0][0]+" » et compte "+cur[0].length+" lettres (−3 s).";if(left<=0)end()};
 const showWord=()=>{area.replaceChildren(scrEl,inp,B("Valider",check,"block",C.mint),B("Indice (−3 s)",hintWord,"ghost block"),fb,foundEl);next();/* chrono lancé : le champ prend le focus pour taper tout de suite */try{inp.focus({preventScroll:true})}catch(e){}};
 const check=()=>{
  if(!running||over||!cur)return;const v=norm1(inp.value);if(!v)return;
  if(v!==cur[0]){fb.textContent="Pas tout à fait : −2 secondes.";wrongAnswer();return}
  const solved=cur;score+=10;left+=3;sEl.textContent=String(score);reward(10);found.push(solved);tickTxt();
  foundEl.prepend(h("span",{class:"chip",style:"color:"+C.mint},solved[0]+" · "+solved[1]));
  gok(scrEl);
  area.replaceChildren(h("p",{class:"muted small"},"Bravo, +3 secondes ! Complète ce verset pour gagner 5 secondes de plus."),
   holeVerse(solved[1],2,{
    onDone:skipped=>{if(over)return;
     if(skipped){left=Math.max(0,left-3);fb.textContent="Verset passé : −3 secondes."}
     else{score+=5;left+=5;sEl.textContent=String(score);reward(5);fb.textContent="Verset complet : +5 secondes."}
     tickTxt();if(left<=0){end();return}showWord()},
    onWrong:()=>{left=Math.max(0,left-2);tickTxt();if(left<=0)end()}}));
 };
 inp.onkeydown=e=>{if(e.key==="Enter")check()};
 const start=()=>{if(running||over)return;running=true;showWord();timer=every(tick,1000)};
 area.append(h("p",{class:"muted"},"Remets les lettres dans l'ordre pour trouver le mot biblique. Chaque bonne réponse ajoute 3 secondes, chaque erreur en retire 2. Après chaque mot, complète un petit verset pour gagner 5 secondes."),B("Commencer",start,"block",C.sun));
 render("games",[headB("Mots brouillés",C.sun,games),h("div",{class:"row",style:"justify-content:space-between;width:100%;max-width:520px;margin:0 auto"},h("span",{class:"chip",style:"color:"+C.sun},ic("timer"),tEl),h("span",{class:"chip",style:"color:"+C.mint},ic("star"),sEl)),barBox,area]);
 paint();
}

/* ---------- Attrape la manne : 60 secondes, 3 vies (Exode 16) ---------- */
/* boucle de jeu commune : 60 pas par seconde quel que soit l'écran, image nette, pause quand on quitte l'appli */
function gCanvas(W,H,label){const d=Math.min(4,(window.devicePixelRatio||1)*Math.max(1,Math.min(520,innerWidth-32)/W)),cv=h("canvas",{width:Math.round(W*d),height:Math.round(H*d),role:"img","aria-label":label}),cx=cv.getContext("2d");cx.setTransform(d,0,0,d,0,0);
 cv.style.cssText="width:100%;max-width:min(520px,calc((100svh - 250px)*"+(W/H).toFixed(3)+"));min-width:220px;height:auto;display:block;margin:0 auto;border-radius:22px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent";
 /* téléphone à l'horizontale : le jeu remplit l'écran et vient sous le doigt */
 setTimeout(()=>{if(!cv.isConnected||innerHeight>=560||innerWidth<=innerHeight)return;cv.style.maxWidth="min(520px,calc((100svh - 112px)*"+(W/H).toFixed(3)+"))";cv.style.minWidth="0";cv.style.scrollMarginTop="10px";cv.scrollIntoView({block:"start",behavior:"instant"})},90);return[cv,cx]}
function gLoop(cv,step,st){let last=0,acc=0,id=0,on=true;const run=t=>{if(!on)return;if(!cv.isConnected){on=false;document.removeEventListener("visibilitychange",vis);return}
  if(document.hidden||st.paused){last=0;id=requestAnimationFrame(run);if(st.paused&&!st.pdrawn){st.pdrawn=1;step(true)}return}
  st.pdrawn=0;if(!last)last=t;acc=Math.min(acc+(t-last),100);last=t;let n=0;while(acc>=1000/60&&n<6){acc-=1000/60;n++;step(false)}id=requestAnimationFrame(run)};
 const vis=()=>{if(document.hidden&&st.started&&!st.over)st.paused=true};document.addEventListener("visibilitychange",vis);id=requestAnimationFrame(run);
 return{stop(){on=false;cancelAnimationFrame(id);document.removeEventListener("visibilitychange",vis)}}}
function gPauseText(cx,W,H){cx.fillStyle="rgba(27,29,58,.55)";cx.fillRect(0,0,W,H);cx.fillStyle="#fff";cx.font="800 20px Nunito, system-ui, sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("Pause",W/2,H/2-14);cx.font="700 15px Nunito, system-ui, sans-serif";cx.fillText("Touche pour reprendre",W/2,H/2+14)}
function mannaGame(){SESSION=false;played("manne");const MT=TM(60);
 const W=340,H=460,[cv,cx]=gCanvas(W,H,"Attrape la manne qui tombe du ciel");
 const tEl=h("b",{},String(MT)),sEl=h("b",{},"0"),lEl=h("b",{},"3"),res=h("div",{class:"stack"});
 let bx=W/2,score=0,lives=3,items=[],frame=0,timer=null,flash=0,elapsed=0,off=0,drag=false,pops=[],keys=0;const st={started:false,over:false,paused:false};
 const lx=e=>{const r=cv.getBoundingClientRect();return(e.clientX-r.left)*(W/r.width)},clampX=x=>Math.min(W-38,Math.max(38,x));
 /* le panier suit le doigt sans passer dessous : on le fait glisser de n'importe où */
 cv.onpointerdown=e=>{e.preventDefault();if(st.over)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}if(st.paused){st.paused=false;return}
  const x=lx(e);if(!st.started){st.started=true;sfx.tap()}off=Math.abs(x-bx)<60?bx-x:0;if(!off)bx=clampX(x);drag=true};
 cv.onpointermove=e=>{if(drag&&!st.paused)bx=clampX(lx(e)+off)};
 cv.onpointerup=cv.onpointercancel=()=>{drag=false};
 const onKey=e=>{if(!cv.isConnected){document.removeEventListener("keydown",onKey);document.removeEventListener("keyup",onKey);return}const d=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!d)return;e.preventDefault();if(e.type==="keydown"){keys=d;if(!st.started)st.started=true;st.paused=false}else if(keys===d)keys=0};
 document.addEventListener("keydown",onKey);document.addEventListener("keyup",onKey);
 const end=why=>{if(st.over)return;st.over=true;timer&&timer.stop();document.removeEventListener("keydown",onKey);document.removeEventListener("keyup",onKey);const bk=RK("manBest"),best=Math.max(S[bk]||0,score);S[bk]=best;save();
  res.replaceChildren(h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},why),h("p",{class:"score",style:"color:"+C.sun},score+PW(" manne",score)),h("p",{class:"muted"},RL("Meilleur score : ","Meilleur score avec plus de temps : ")+best+"."),quote("Exode 16:31")),B("Rejouer",mannaGame,"block",C.grape),B("Autres défis",()=>games("mots"),"ghost block"));setTimeout(()=>{res.scrollIntoView({behavior:noMo()?"auto":"smooth",block:"start"});resFocus(res)},60)};
 const draw=()=>{
  const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#FFF1C2");g.addColorStop(1,"#F2B45E");cx.fillStyle=g;cx.fillRect(0,0,W,H);
  items.forEach(it=>{cx.beginPath();cx.arc(it.x,it.y,it.k==="m"?9:12,0,Math.PI*2);cx.fillStyle=it.k==="m"?"#FFFFFF":"#5E6270";cx.fill();if(it.k==="m"){cx.lineWidth=2;cx.strokeStyle="#D9A13B";cx.stroke()}});
  cx.fillStyle="#8A5A2B";cx.beginPath();cx.moveTo(bx-40,H-62);cx.lineTo(bx+40,H-62);cx.lineTo(bx+28,H-26);cx.lineTo(bx-28,H-26);cx.closePath();cx.fill();
  pops.forEach(p=>{cx.globalAlpha=Math.max(0,p.t/30);cx.fillStyle="#2B8A3E";cx.font="800 16px Nunito, system-ui, sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("+1",p.x,p.y-(30-p.t));cx.globalAlpha=1});
  if(flash>0){cx.fillStyle="rgba(242,85,44,"+(flash/40).toFixed(2)+")";cx.fillRect(0,0,W,H)}
  if(!st.started&&!st.over){cx.fillStyle="#2B1D66";cx.font="800 18px Nunito, system-ui, sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("Touche l'écran pour commencer",W/2,H/2)}
  if(st.paused)gPauseText(cx,W,H);
 };
 const step=still=>{
  if(st.over)return;
  if(still){draw();return}
  if(st.started){
   elapsed+=1000/60;if(keys)bx=clampX(bx+keys*6);if(flash>0)flash--;pops.forEach(p=>p.t--);pops=pops.filter(p=>p.t>0);
   const left=Math.max(0,Math.ceil((MT*1000-elapsed)/1000));
   if(String(left)!==tEl.textContent)tEl.textContent=String(left);
   if(elapsed>=MT*1000){end("Temps écoulé");draw();return}
   frame++;if(frame%Math.max(26,38-Math.floor(elapsed/10000)*2)===0){let x=24+Math.random()*(W-48);const k=Math.random()<.72?"m":"p",q=items[items.length-1];if(q&&q.y<40&&Math.abs(q.x-x)<40)x=(x+W/2)%(W-48)+24;items.push({x,y:-16,k})}
   const sp=2.2+Math.min(2.6,elapsed/22000);
   items.forEach(it=>{it.y+=sp;if(it.done||it.y<H-74||it.y>H-30||Math.abs(it.x-bx)>38)return;it.done=true;
    if(it.k==="m"){score++;sEl.textContent=String(score);reward(1);sfx.ok();pops.push({x:it.x,y:H-80,t:30})}
    else{lives--;lEl.textContent=String(lives);flash=18;gbad(cv,false);if(lives<=0)end("Plus de vies")}});
   if(st.over){draw();return}
   items=items.filter(it=>!it.done&&it.y<H+20);
  }
  draw();
 };
 render("games",[headB("Attrape la manne",C.coral,games),h("p",{class:"muted"},(MT===60?"Déplace le panier avec le doigt. Attrape la manne blanche et évite les pierres. 60 secondes, 3 vies.":"Déplace le panier avec le doigt. Attrape la manne blanche et évite les pierres. 90 secondes, 3 vies.")),matchMedia("(hover:hover) and (pointer:fine)").matches?h("p",{class:"muted small"},"Au clavier : flèches gauche et droite."):null,h("div",{class:"row",style:"justify-content:space-between;width:100%;max-width:520px;margin:0 auto"},h("span",{class:"chip",style:"color:"+C.sun},ic("timer"),tEl),h("span",{class:"chip",style:"color:"+C.mint},ic("star"),sEl),h("span",{class:"chip",style:"color:"+C.coral},ic("heart"),lEl)),cv,res]);
 draw();
 timer=gLoop(cv,step,st);
}

/* ---------- Étoiles de Bethléem : tape l'étoile dès qu'elle s'allume, 45 secondes ---------- */
function etoilesGame(){SESSION=false;played("etoiles");
 const E45=TM(45);let left=E45,score=0,lit=-1,litUntil=0,nextAt=500,ms=0,over=false,timer=0;
 const tEl=h("b",{},String(E45)),sEl=h("b",{},"0"),barBox=h("div",{}),board=h("div",{class:"etgrid"}),res=h("div",{class:"stack"});
 const cells=[];
 const off=()=>{if(lit>=0){cells[lit].classList.remove("on");lit=-1}};
 const light=()=>{const i=Math.floor(Math.random()*9);lit=i;cells[i].classList.add("on");litUntil=ms+900};
 const hit=(i,c)=>{if(over)return;if(i!==lit){sfx.tap();return}score++;sEl.textContent=String(score);reward(1);save();sfx.ok();off();c.classList.add("hit");later(()=>c.classList.remove("hit"),220);nextAt=ms+300};
 for(let i=0;i<9;i++){const c=h("button",{type:"button",class:"etc","aria-label":"Trou "+(i+1)},h("span",{class:"et","aria-hidden":"true"},"★"));c.onclick=()=>hit(i,c);cells.push(c);board.append(c)}
 /* partie quittée en cours (le minuteur a été arrêté par la navigation) : l'écouteur se retire lui-même */const vis=()=>{if(!board.isConnected){document.removeEventListener("visibilitychange",vis);return}if(document.hidden&&!over){off();nextAt=ms+600}};document.addEventListener("visibilitychange",vis);
 const key=e=>{if(!board.isConnected){document.removeEventListener("keydown",key);return}const n=+e.key;if(n>=1&&n<=9&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();hit(n-1,cells[n-1])}};document.addEventListener("keydown",key);
 const end=()=>{if(over)return;over=true;clearInterval(timer);document.removeEventListener("visibilitychange",vis);document.removeEventListener("keydown",key);off();const bk=RK("etBest"),best=Math.max(S[bk]||0,score);S[bk]=best;save();
  res.replaceChildren(h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},"Fin du temps"),h("p",{class:"score",style:"color:"+C.sun},score+PW(" étoile",score)),h("p",{class:"muted"},RL("Meilleur score : ","Meilleur score avec plus de temps : ")+best+"."),quote("Matthieu 2:10")),B("Rejouer",etoilesGame,"block",C.grape),B("Autres défis",()=>games("mots"),"ghost block"));setTimeout(()=>{res.scrollIntoView({behavior:noMo()?"auto":"smooth",block:"start"});resFocus(res)},60)};
 const step=()=>{
  if(!board.isConnected){clearInterval(timer);document.removeEventListener("visibilitychange",vis);document.removeEventListener("keydown",key);return}
  if(over||document.hidden)return;
  ms+=50;
  if(ms%1000===0){left--;tEl.textContent=String(Math.max(0,left));barBox.replaceChildren(bar(Math.max(0,left),E45,C.sun,"Temps restant (secondes)"));if(left<=0){end();return}}
  if(lit>=0&&ms>=litUntil){off();nextAt=ms+400}
  if(lit<0&&ms>=nextAt)light();
 };
 barBox.replaceChildren(bar(E45,E45,C.sun,"Temps restant (secondes)"));
 render("games",[headB("Étoiles de Bethléem",C.grape,games),h("p",{class:"muted"},E45===45?"Tape l'étoile dès qu'elle s'allume. Tu as 45 secondes pour en attraper le plus possible.":"Tape l'étoile dès qu'elle s'allume. Tu as 70 secondes pour en attraper le plus possible."),matchMedia("(hover:hover) and (pointer:fine)").matches?h("p",{class:"muted small"},"Au clavier : les touches 1 à 9 correspondent aux trous, dans l'ordre de lecture."):null,h("div",{class:"row",style:"justify-content:space-between;width:100%;max-width:520px;margin:0 auto"},h("span",{class:"chip",style:"color:"+C.sun},ic("timer"),tEl),h("span",{class:"chip",style:"color:"+C.mint},ic("star"),sEl)),barBox,board,res]);
 timer=every(step,50);
}

/* ---------- Mots & arcade : six défis ---------- */
function gamesWords(){render("games",[head("Jeux",C.coral),gamesSeg("mots"),
 h("h2",{},"Défis et arcade"),
 h("div",{class:"grid2"},[["mm","Mots mêlés","Trouve les mots du jour","target",C.mint,mmGame],["colombe","La colombe","Attrape les fruits de l'Esprit","drop",C.sky,arcadeDove],["rebus","Rébus biblique","Devine le mot caché dans l'image","puzzle",C.grape,rebusGame],["anagramme","Mots brouillés","Remets les lettres, contre la montre","type",C.sun,anagramGame],["manne","Attrape la manne",S.tm==="calm"?"Recueille la manne en 90 secondes":"Recueille la manne en 60 secondes","heart",C.coral,mannaGame],["etoiles","Étoiles de Bethléem","Tape les étoiles qui s'allument","star",C.grape,etoilesGame]].map(([id,n,d,i,c,f])=>{const t=h("button",{type:"button",class:"tile",style:"--c:"+c},S.played[id]?null:h("span",{class:"badge"},"Nouveau"),ic(i),h("span",{},h("b",{},n),h("br"),h("small",{},d)));t.onclick=()=>{sfx.tap();f()};return t}))])}

/* ---------- Aides communes : mots de texte, versets à trous ---------- */
const nw=t=>t.split(/(\p{L}+(?:-\p{L}+)+)/u).map((x,i)=>i%2?h("span",{class:"nw"},x):x);
const verseText=ref=>REFTXT[ref]||((all().find(v=>v.ref===ref)||{}).txt)||"";
const holeCount=ref=>Math.min(6,Math.max(2,Math.round(verseText(ref).split(" ").length/5)));
/* Verset à trous : n mots à retrouver. opts.onDone(passé) à la fin, opts.onWrong() à chaque erreur. */
function holeVerse(ref,n,opts){
 const t=verseText(ref),words=t.split(" ").filter(Boolean);
 const cand=words.map((w,i)=>[i,clean(w)]).filter(([i,c])=>/^\p{L}{4,}$/u.test(c));
 const box=h("div",{class:"stack"});
 if(!cand.length){box.append(quote(ref),B("Continuer",()=>opts.onDone(false),"block",C.mint));return box}
 const holes=shuffle(cand).slice(0,Math.min(n,cand.length)),ans={},inputs={};
 holes.forEach(([i,c])=>{ans[i]=c});
 const p=h("p",{class:"verse hv"}),hint=h("p",{class:"muted small","aria-live":"polite"});
 const check=()=>{
  let bad=0;
  Object.keys(inputs).forEach(k=>{const inp=inputs[k];if(inp.disabled)return;
   if(norm1(inp.value)===norm1(ans[k])){inp.disabled=true;inp.classList.remove("bad");inp.classList.add("ok")}
   else{bad++;inp.classList.add("bad")}});
  if(bad===0){opts.onDone(false);return}
  hint.textContent="Il reste "+bad+PW(" mot",bad)+" à corriger.";
  if(opts.onWrong)opts.onWrong(bad);
 };
 words.forEach((w,i)=>{
  if(ans[i]===undefined){p.append(w+" ");return}
  const pre=(w.match(/^[«"]*/)||[""])[0],suf=(w.match(/[»"\.,;:!?]*$/)||[""])[0];
  const inp=h("input",{type:"text",class:"hole",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"next","aria-label":"Mot à retrouver"});
  inp.style.width=(ans[i].length+1)+"ch";
  inp.oninput=()=>inp.classList.remove("bad");
  inp.onkeydown=e=>{if(e.key==="Enter")check()};
  inputs[i]=inp;
  p.append(pre,inp,suf+" ");
 });
 box.append(h("p",{class:"kicker"},"Complète le verset · "+ref),h("section",{class:"card"},p),hint,
  B("Vérifier",check,"block",C.sun),
  B("Indice",()=>{Object.keys(inputs).forEach(k=>{const inp=inputs[k];if(!inp.disabled&&!inp.value)inp.placeholder=ans[k][0].toLowerCase()+"…"});hint.textContent="Chaque case vide commence par la lettre indiquée."},"ghost block"),
  B("Passer le verset",()=>opts.onDone(true),"ghost block"));
 return box;
}

/* ---------- Mots croisés biblique : grille générée et vérifiée ---------- */
const CWD=GDv("CWD",{"h": 13, "w": 13, "grid": ["###L#MAGES#J#", "###U#A####FOI", "D##M#N###B#I#", "ALLIANCE#EDEN", "N##E#E#S#R##O", "I##R###P#G##E", "E#BETHLEHEM##", "L#U####R#R###", "##I##J#A##B##", "##S##O#N#PAIX", "##S##N#C##B##", "##O#SAGESSE##", "##N##S####L##"], "num": [[0, 0, 0, 1, 0, 2, 0, 0, 0, 0, 0, 3, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0], [5, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 0], [7, 0, 0, 0, 0, 0, 0, 8, 0, 9, 0, 0, 10], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 12, 0, 0, 0, 0, 13, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 14, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], "across": [{"n": 2, "clue": "Venus d'Orient guidés par une étoile", "ans": "MAGES", "ref": "Matthieu 2:1", "r": 0, "c": 5, "len": 5, "d": "A"}, {"n": 4, "clue": "Ferme assurance des choses qu'on espère", "ans": "FOI", "ref": "Hébreux 11:1", "r": 1, "c": 10, "len": 3, "d": "A"}, {"n": 7, "clue": "Engagement de Dieu scellé par l'arc dans les nuées", "ans": "ALLIANCE", "ref": "Genèse 9:13", "r": 3, "c": 0, "len": 8, "d": "A"}, {"n": 9, "clue": "Jardin où Dieu plaça l'homme", "ans": "EDEN", "ref": "Genèse 2:8", "r": 3, "c": 9, "len": 4, "d": "A"}, {"n": 11, "clue": "Ville où naquit Jésus", "ans": "BETHLEHEM", "ref": "Michée 5:1", "r": 6, "c": 2, "len": 9, "d": "A"}, {"n": 14, "clue": "Ce que Jésus laisse à ses disciples", "ans": "PAIX", "ref": "Jean 14:27", "r": 9, "c": 9, "len": 4, "d": "A"}, {"n": 15, "clue": "Le commencement de la ... , c'est la crainte de l'Éternel", "ans": "SAGESSE", "ref": "Proverbes 9:10", "r": 11, "c": 4, "len": 7, "d": "A"}], "down": [{"n": 1, "clue": "Jésus se présente comme la ... du monde", "ans": "LUMIERE", "ref": "Jean 8:12", "r": 0, "c": 3, "len": 7, "d": "D"}, {"n": 2, "clue": "Nourriture tombée du ciel dans le désert", "ans": "MANNE", "ref": "Exode 16:31", "r": 0, "c": 5, "len": 5, "d": "D"}, {"n": 3, "clue": "Le deuxième fruit de l'Esprit", "ans": "JOIE", "ref": "Galates 5:22-23", "r": 0, "c": 11, "len": 4, "d": "D"}, {"n": 5, "clue": "Serviteur de Dieu jeté dans la fosse aux lions", "ans": "DANIEL", "ref": "Daniel 6:16", "r": 2, "c": 0, "len": 6, "d": "D"}, {"n": 6, "clue": "« Le Seigneur est mon ... »", "ans": "BERGER", "ref": "Psaume 23:1", "r": 2, "c": 9, "len": 6, "d": "D"}, {"n": 8, "clue": "Vertu qui regarde vers l'avenir promis par Dieu", "ans": "ESPERANCE", "ref": "Romains 15:13", "r": 3, "c": 7, "len": 9, "d": "D"}, {"n": 10, "clue": "Construisit l'arche sur l'ordre de Dieu", "ans": "NOE", "ref": "Genèse 6:14", "r": 3, "c": 12, "len": 3, "d": "D"}, {"n": 11, "clue": "Il brûlait sans se consumer", "ans": "BUISSON", "ref": "Exode 3:2", "r": 6, "c": 2, "len": 7, "d": "D"}, {"n": 12, "clue": "Prophète avalé par un grand poisson", "ans": "JONAS", "ref": "Jonas 2:1", "r": 8, "c": 5, "len": 5, "d": "D"}, {"n": 13, "clue": "Tour que les hommes voulaient bâtir jusqu'au ciel", "ans": "BABEL", "ref": "Genèse 11:9", "r": 8, "c": 10, "len": 5, "d": "D"}]});
function crosswordGame(){SESSION=false;played("croise");
 const cwDesc=h("p",{id:"cwdesc",class:"sr-only"});
 const N=CWD.h,M=CWD.w,sol=CWD.grid,entries=[...CWD.across.map(e=>({...e,d:"A"})),...CWD.down.map(e=>({...e,d:"D"}))];
 const cells=[],clueEls=[],board=h("div",{class:"cwg",style:"grid-template-columns:repeat("+M+",1fr)"});
 let cur=null,dir="A",done=false,wasSel=false;
 const at=(r,c)=>(r>=0&&c>=0&&r<N&&c<M&&cells[r]&&cells[r][c])||null;
 const entryAt=(d,r,c)=>entries.find(e=>e.d===d&&(d==="A"?e.r===r&&c>=e.c&&c<e.c+e.len:e.c===c&&r>=e.r&&r<e.r+e.len))||null;
 const cellsOf=e=>[...Array(e.len)].map((_,k)=>at(e.d==="A"?e.r:e.r+k,e.d==="A"?e.c+k:e.c));
 const paintSel=()=>{
  cells.forEach(row=>row.forEach(x=>{if(x)x.cell.classList.remove("act","cur")}));
  const e=cur?entryAt(dir,cur.r,cur.c):null;
  if(e)cellsOf(e).forEach(x=>x.cell.classList.add("act"));
  const x=cur&&at(cur.r,cur.c);if(x)x.cell.classList.add("cur");
  clueEls.forEach(([en,el])=>el.classList.toggle("on",!!e&&en.d===e.d&&en.n===e.n));
 };
 const select=(r,c,d)=>{cur={r,c};dir=d;paintSel();const e=entryAt(d,r,c);cwDesc.textContent=e?e.n+(d==="A"?T(" horizontal"):T(" vertical"))+" : "+e.clue+" ("+e.len+PW(" lettre",e.len)+")":""};
 const focusCell=(r,c)=>{const x=at(r,c);if(x)x.inp.focus()};
 const step=(r,c,k)=>{const e=entryAt(dir,r,c);if(!e)return null;const i=(dir==="A"?c-e.c:r-e.r)+k;if(i<0||i>=e.len)return null;return dir==="A"?{r,c:e.c+i}:{r:e.r+i,c}};
 const complete=()=>cells.every(row=>row.every(x=>!x||x.inp.value===sol[x.r][x.c]));
 /* grille remplie mais fausse : on le dit (sinon rien ne se passe et on croit le jeu bloqué) */
 const full=()=>cells.every(row=>row.every(x=>!x||!!x.inp.value));
 const verify=()=>{let right=0,wrong=0,empty=0;cells.forEach(row=>row.forEach(x=>{if(!x)return;x.cell.classList.remove("good","bad");const v=x.inp.value;
  if(!v)empty++;else if(v===sol[x.r][x.c]){right++;x.cell.classList.add("good")}else{wrong++;x.cell.classList.add("bad")}}));return{right,wrong,empty}};
 const status=h("p",{class:"muted small","aria-live":"polite"},"");
 const finish=()=>{if(done)return;done=true;
  cells.forEach(row=>row.forEach(x=>{if(x){x.inp.disabled=true;x.cell.classList.remove("cur","act");x.cell.classList.add("good")}}));
  result("Grille complète !","Tous les mots sont justes. Chaque mot vient de la Bible.",20,crosswordGame,C.sky,
   h("div",{class:"row",style:"flex-wrap:wrap;gap:8px;justify-content:center"},entries.map(e=>h("span",{class:"chip",style:"color:"+C.sky},e.ans+" · "+e.ref))))};
 const verifyNow=()=>{if(done)return;const v=verify();
  status.textContent=v.wrong?v.wrong+PW(" lettre",v.wrong)+" à corriger, "+v.empty+PW(" case",v.empty)+PW(" vide",v.empty)+".":v.empty?"Tout est juste jusqu'ici. Continue !":"";
  if(complete())finish()};
 const hintNow=()=>{if(done)return;let t=null;
  if(cur){const e=entryAt(dir,cur.r,cur.c);if(e)t=cellsOf(e).find(x=>x.inp.value!==sol[x.r][x.c])||null}
  if(!t)t=cells.flat().find(x=>x&&x.inp.value!==sol[x.r][x.c])||null;
  if(!t)return;
  t.inp.value=sol[t.r][t.c];t.cell.classList.add("hintc");later(()=>t.cell.classList.remove("hintc"),1500);
  status.textContent="Indice : une lettre vient d'être placée.";
  if(complete())finish()};
 const clearWrong=()=>{if(done)return;cells.forEach(row=>row.forEach(x=>{if(x&&x.inp.value&&x.inp.value!==sol[x.r][x.c]){x.inp.value="";x.cell.classList.remove("bad")}}));status.textContent="Les lettres fausses sont effacées."};
 for(let r=0;r<N;r++){cells.push([]);for(let c=0;c<M;c++){
  if(sol[r][c]==="#"){cells[r].push(null);board.append(h("div",{class:"cwb","aria-hidden":"true"}));continue}
  const num=CWD.num[r][c];
  const inp=h("input",{type:"text",maxlength:"1",class:"cwc",autocomplete:"off",autocapitalize:"characters",autocorrect:"off",spellcheck:"false","aria-label":"Case ligne "+(r+1)+", colonne "+(c+1),"aria-describedby":"cwdesc"});
  const cell=h("div",{class:"cwcell"},num?h("span",{class:"cwn"},String(num)):null,inp);
  const x={r,c,cell,inp};cells[r].push(x);board.append(cell);
  inp.onpointerdown=()=>{wasSel=!!cur&&cur.r===r&&cur.c===c};
  inp.onfocus=()=>{inp.select();if(!(cur&&cur.r===r&&cur.c===c)){select(r,c,entryAt(dir,r,c)?dir:(dir==="A"?"D":"A"))}};
  inp.onclick=()=>{if(wasSel){const o=dir==="A"?"D":"A";if(entryAt(o,r,c))select(r,c,o)}};
  inp.oninput=()=>{const ch=norm1(inp.value).slice(-1);inp.value=ch;cell.classList.remove("good","bad");if(ch){const nx=step(r,c,1);if(nx)focusCell(nx.r,nx.c)}if(complete())finish();else if(full())status.textContent="La grille est pleine, mais des lettres sont fausses. Touche « Vérifier » pour les voir."};
  inp.onkeydown=e=>{
   if(e.key==="Backspace"&&!inp.value){const pv=step(r,c,-1);if(pv){e.preventDefault();const y=at(pv.r,pv.c);y.inp.value="";y.cell.classList.remove("good","bad");focusCell(pv.r,pv.c)}}
   else if(e.key.startsWith("Arrow")){e.preventDefault();const d=(e.key==="ArrowLeft"||e.key==="ArrowRight")?"A":"D";const k=(e.key==="ArrowRight"||e.key==="ArrowDown")?1:-1;const nr=r+(d==="D"?k:0),nc=c+(d==="A"?k:0);if(at(nr,nc)){dir=d;focusCell(nr,nc)}}
  };
 }}
 const clueBtn=e=>{const b=h("button",{type:"button",class:"cwclue"},h("b",{},e.n+(e.d==="A"?" →":" ↓")),h("span",{},e.clue));
  b.onclick=()=>{select(e.r,e.c,e.d);focusCell(e.r,e.c)};clueEls.push([e,b]);return b};
 const acrossBtns=CWD.across.map(e=>clueBtn({...e,d:"A"})),downBtns=CWD.down.map(e=>clueBtn({...e,d:"D"}));
 render("games",[headB("Mots croisés",C.sky,games),cwDesc,
  h("p",{class:"muted"},"Touche une case et écris la lettre. Touche une définition pour aller à ce mot. Retouche une case pour changer de sens (→ horizontal, ↓ vertical)."),
  board,
  h("div",{class:"row",style:"flex-wrap:wrap;gap:8px"},B("Vérifier",verifyNow,"ghost",C.sky),B("Indice",hintNow,"ghost",C.sun),B("Effacer les erreurs",clearWrong,"ghost")),
  status,
  h("h2",{},"Horizontal →"),h("div",{class:"stack"},acrossBtns),
  h("h2",{},"Vertical ↓"),h("div",{class:"stack"},downBtns)]);
 const first=CWD.across[0];select(first.r,first.c,"A");
}

/* ---------- Puzzle biblique : quatre niveaux, pièces à échanger ---------- */
const PZL=[["Facile",3,C.mint],["Moyen",4,C.sky],["Difficile",5,C.grape],["Expert",6,C.coral]];
let PZIMG=null;
function puzzleImage(){if(PZIMG)return PZIMG;
 const S2=480,c=document.createElement("canvas");c.width=S2;c.height=S2;const x=c.getContext("2d");
 const g=x.createLinearGradient(0,0,0,S2);g.addColorStop(0,"#6F8FF0");g.addColorStop(.5,"#FFB38A");g.addColorStop(1,"#FFE7A6");x.fillStyle=g;x.fillRect(0,0,S2,S2);
 const sun=x.createRadialGradient(340,150,10,340,150,170);sun.addColorStop(0,"rgba(255,252,230,1)");sun.addColorStop(1,"rgba(255,240,180,0)");x.fillStyle=sun;x.fillRect(0,0,S2,S2);
 x.fillStyle="#FFF8DA";x.beginPath();x.arc(340,150,46,0,Math.PI*2);x.fill();
 x.fillStyle="#86CC8A";x.beginPath();x.moveTo(0,330);x.quadraticCurveTo(130,270,250,315);x.quadraticCurveTo(380,355,480,300);x.lineTo(480,480);x.lineTo(0,480);x.closePath();x.fill();
 x.fillStyle="#4FA864";x.beginPath();x.moveTo(0,392);x.quadraticCurveTo(160,340,300,380);x.quadraticCurveTo(400,405,480,370);x.lineTo(480,480);x.lineTo(0,480);x.closePath();x.fill();
 x.strokeStyle="#3E7D4A";x.lineWidth=5;x.beginPath();x.moveTo(70,440);x.quadraticCurveTo(120,390,176,362);x.stroke();
 x.fillStyle="#5CA86B";[[96,412,-.6],[124,394,-.2],[150,376,.3],[84,430,-1.1],[110,418,-.9]].forEach(([px,py,a])=>{x.beginPath();x.ellipse(px,py,16,7,a,0,Math.PI*2);x.fill()});
 x.save();x.translate(120,70);x.scale(2.4,2.4);x.fillStyle="#FFFFFF";x.fill(new Path2D(WING));x.fill(new Path2D(BODY));x.restore();
 return PZIMG=c.toDataURL("image/png")}
function puzzleMenu(){SESSION=false;played("puzzle");
 render("games",[headB("Puzzle biblique",C.mint,games),
  h("p",{class:"muted"},"Touche une pièce, puis une autre pour les échanger. Quand l'image est remise dans l'ordre, c'est gagné. Choisis ton niveau :"),
  h("div",{class:"grid2"},PZL.map(([n,k,c])=>{const t=h("button",{type:"button",class:"tile",style:"--c:"+c+";min-height:112px"},ic("puzzle"),h("span",{},h("b",{},n),h("br"),h("small",{},(k*k)+" pièces ("+k+" × "+k+")")));t.onclick=()=>{sfx.tap();puzzleGame(k)};return t})),
  B("Retour aux puzzles",()=>games("puzzles"),"ghost block")]);
}
function puzzleGame(k){SESSION=false;played("puzzle");
 const N=k,total=N*N,img=puzzleImage(),lvl=PZL.find(p=>p[1]===k),c=lvl[2];
 let order=shuffle([...Array(total).keys()]);
 while(order.every((v,i)=>v===i))order=shuffle([...Array(total).keys()]);
 let sel=-1,moves=0,solved=false,hsrc=-1,hdst=-1;
 const movesEl=h("b",{},"0"),board=h("div",{class:"pzg",style:"grid-template-columns:repeat("+N+",1fr)"}),slots=[],
  model=h("img",{src:img,alt:"Modèle : l'image complète à reconstituer",class:"pzmodel"}),
  hintTxt=h("p",{class:"muted small","aria-live":"polite"},"Touche une pièce, puis une autre pour les échanger.");
 model.hidden=true;
 const paint=()=>{slots.forEach((b,i)=>{const p=order[i],r=Math.floor(p/N),col=p%N;
  b.style.backgroundImage="url("+img+")";b.style.backgroundSize=(N*100)+"% "+(N*100)+"%";
  b.style.backgroundPosition=(col/(N-1)*100)+"% "+(r/(N-1)*100)+"%";
  b.dataset.p=String(p);b.setAttribute("aria-pressed",String(i===sel));b.setAttribute("aria-label",T("Case ")+(i+1)+T(" : pièce ")+(p+1)+(p===i?T(", bien placée"):""));b.classList.toggle("sel",i===sel);b.classList.toggle("hsrc",i===hsrc);b.classList.toggle("hdst",i===hdst)})};
 const tap=i=>{if(solved)return;
  if(sel<0){sel=i;hsrc=-1;hdst=-1;paint();return}
  if(sel===i){sel=-1;paint();return}
  [order[sel],order[i]]=[order[i],order[sel]];sel=-1;moves++;movesEl.textContent=String(moves);hsrc=-1;hdst=-1;sfx.tap();paint();const ok=order.filter((v,j)=>v===j).length;hintTxt.textContent=T("Pièces bien placées : ")+ok+" / "+total;
  if(order.every((v,j)=>v===j)){solved=true;
   result("Image complète !","Tu as remis les "+total+" pièces en place en "+moves+PW(" échange",moves)+".",Math.max(5,total*2-Math.floor(moves/2)),()=>puzzleGame(k),c,quote("Jean 8:12"))}};
 const hint=()=>{if(solved)return;const i=order.findIndex((v,j)=>v!==j);if(i<0)return;
  hdst=i;hsrc=order.indexOf(i);sel=-1;paint();
  hintTxt.textContent="Indice : la pièce en vert doit aller à l'emplacement en pointillés.";
  later(()=>{hdst=-1;hsrc=-1;paint()},2400)};
 for(let i=0;i<total;i++){const b=h("button",{type:"button",class:"pz"});b.onclick=()=>tap(i);slots.push(b);board.append(b)}
 const modelBtn=B("Voir le modèle",()=>{model.hidden=!model.hidden;modelBtn.textContent=model.hidden?"Voir le modèle":"Cacher le modèle"},"ghost block");
 render("games",[headB("Puzzle · "+lvl[0],c,puzzleMenu),
  h("div",{class:"row",style:"justify-content:space-between"},h("span",{class:"chip",style:"color:"+c},ic("puzzle"),total+" pièces"),h("span",{class:"chip",style:"color:"+C.sun},"Échanges : ",movesEl)),
  hintTxt,board,
  h("div",{class:"row",style:"flex-wrap:wrap;gap:8px"},B("Indice",hint,"ghost",C.mint),modelBtn,B("Autre niveau",puzzleMenu,"ghost")),
  model]);
 paint();
}
function gamesPuzzles(){render("games",[head("Jeux",C.coral),gamesSeg("puzzles"),h("h2",{},"Réflexion"),
 h("div",{class:"grid2"},[["croise","Mots croisés","Remplis la grille avec les mots de la Bible","list",C.sky,crosswordGame],["puzzle","Puzzle biblique","Remets l'image en place, 4 niveaux","puzzle",C.mint,puzzleMenu]].map(([id,n,d,i,c,f])=>{const t=h("button",{type:"button",class:"tile",style:"--c:"+c},S.played[id]?null:h("span",{class:"badge"},"Nouveau"),ic(i),h("span",{},h("b",{},n),h("br"),h("small",{},d)));t.onclick=()=>{sfx.tap();f()};return t}))])}

function games(mode){if(typeof mode!=="string")mode=GAMESEG;SESSION=false;GAMESEG=mode;if(mode==="mots")return gamesWords();if(mode==="puzzles")return gamesPuzzles();render("games",[head("Jeux",C.coral),gamesSeg("classic"),
 h("h2",{},"Quiz biblique"),h("div",{class:"grid3"},LV.map(([n,d,c],l)=>{const t=h("button",{type:"button",class:"tile",style:"--c:"+c+";min-height:112px"},ic("star"),h("span",{},h("b",{},n),h("br"),h("small",{},S.quiz[l]!=null?"Record "+S.quiz[l]+"/10":QUIZ[l].length+" questions")));t.onclick=()=>{sfx.tap();play(l)};return t})),
 h("h2",{},"Mini-jeux"),h("div",{class:"grid2"},GAMES.map(([id,n,d,i,c,f])=>{if(id==="sprint"&&S.tm==="calm")n="Sprint 70 s";const md=id==="myst"&&mystDone()?(S.myst.ok?"Trouvé aujourd'hui ✓ · revient demain":"Revient demain avec un nouveau verset"):null;const t=h("button",{type:"button",class:"tile",style:"--c:"+c},S.played[id]?null:h("span",{class:"badge"},"Nouveau"),ic(i),h("span",{},h("b",{},n),h("br"),h("small",{},md||d)));t.onclick=()=>{sfx.tap();f()};return t}))])}
/* fin d'une partie affichée sur place : le titre du résultat prend le focus, pour être lu (« Temps écoulé », score) */
function resFocus(box){const t=box&&box.querySelector(".result h1");if(!t)return;t.setAttribute("tabindex","-1");try{t.focus({preventScroll:true})}catch(e){}}
function result(title,line,pts,again,c,extra){reward(pts);/* à 0 point : pas de fanfare ni de colombe, un son doux */if(pts>0){sfx.win();flyDove()}else sfx.flip();const sc=h("p",{class:"score",style:"color:"+c},"+0");
render("games",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap"),style:"color:"+c}),h("h1",{},title),h("p",{class:"muted"},line),sc,h("p",{class:"kicker"},PLN(pts)?"points":"point"),extra),B("Rejouer",again,"block",c),B("Tous les jeux",games,"ghost block")],true);let k=0;every(()=>{k=Math.min(pts,k+1);sc.textContent="+"+k},60)}
function runQuiz({name,c,items,make,end,close}){let i=0,pts=0;
const step=()=>{const it=make(items[i]);let answered=false;const pb=bar(i,items.length,c,"Questions répondues");
 const opts=it.options.map((o,k)=>{const b=h("button",{type:"button",class:"opt"},h("span",{class:"k"},"ABCD"[k]),h("span",{},o));b.onclick=()=>{if(answered)return;answered=true;const ok=o===it.good;if(ok){pts++;gok(b)}else gbad(b);opts.forEach(x=>{x.disabled=true;if(x.dataset.v===it.good)x.classList.add("right")});if(!ok)b.classList.add("wrong");pb.firstChild.style.width=(i+1)/items.length*100+"%";pb.setAttribute("aria-valuenow",String(i+1));
  sheet(ok,{answer:it.good,expl:it.expl,ref:it.ref,next:()=>{if(++i<items.length)step();else end(pts,items.length)}})};b.dataset.v=o;return b});
 render("games",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:close||games},ic("x")),pb),h("p",{class:"kicker",style:"color:"+c},name+" · "+(i+1)+"/"+items.length),it.body,h("div",{class:"opts"},opts)],true)};step()}
/* quiz au clavier (tablette, Chromebook) : A-D ou 1-4 choisissent la réponse quand aucune fenêtre n'est ouverte */
document.addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable))return;if(document.querySelector(".sheet,dialog[open],.livepop"))return;const k="abcd1234".indexOf((e.key||"").toLowerCase());if(k<0)return;const o=[...document.querySelectorAll("main .opts .opt")][k%4];if(o&&!o.disabled){e.preventDefault();o.click()}});
function play(l){played("quiz");const items=shuffle(QUIZ[l]).sort((x,y)=>(S.seenQ[x[0]]||0)-(S.seenQ[y[0]]||0)).slice(0,10);items.forEach(q=>S.seenQ[q[0]]=(S.seenQ[q[0]]||0)+1);save();
runQuiz({name:"Quiz "+LV[l][0].toLowerCase(),c:LV[l][2],items,make:([q,g,a,b,c2,ref,expl])=>({body:h("h1",{class:"prompt"},...nw(q)),options:shuffle([g,a,b,c2]),good:g,expl,ref}),
end:(p,n)=>{const rec=p>(S.quiz[l]||0)||S.quiz[l]==null;S.quiz[l]=Math.max(p,S.quiz[l]||0);result(p+" sur "+n,p>=8?"Tu connais bien ta Bible !":p>=5?"Bien joué, encore une partie ?":"Chaque partie t'apprend quelque chose.",p,()=>play(l),LV[l][2],rec&&p?h("span",{class:"chip",style:"color:"+C.sun},ic("star"),"Nouveau record"):null)}})}
/* Vrai ou faux : 10 affirmations dont 4 à 6 vraies (la liste en compte 7 sur 10 : répondre toujours « Vrai » ne doit pas suffire) ;
   mix et rnd viennent de la graine commune en duel, pour que les deux joueurs aient les mêmes questions */
function vfPick(mix,rnd=Math.random){const t=mix(VF.filter(x=>x[1]==="1")),f=mix(VF.filter(x=>x[1]!=="1")),k=4+Math.floor(rnd()*3);return mix([...t.slice(0,k),...f.slice(0,10-k)])}
const trueFalse=()=>{played("vf");runQuiz({name:"Vrai ou faux",c:C.sky,items:vfPick(shuffle),make:([t,v,ref,expl])=>({body:h("h1",{class:"prompt"},...nw(t)),options:["Vrai","Faux"],good:v==="1"?"Vrai":"Faux",expl,ref}),end:(p,n)=>result(p+" sur "+n,"Le vrai du faux n'a plus de secret pour toi.",p,trueFalse,C.sky)})};
const findRef=()=>{played("ref");runQuiz({name:"Trouve la référence",c:C.rose,items:shuffle(VERSES).slice(0,8),make:v=>({body:[h("h2",{},"De quel passage vient ce verset ?"),h("section",{class:"card"},h("p",{class:"verse"},v.txt))],options:shuffle([v.ref,...pickPref([VERSES.filter(x=>x.th===v.th&&bookOf(x.ref)!==bookOf(v.ref)).map(x=>x.ref),VERSES.filter(x=>testOf(x.ref)===testOf(v.ref)&&bookOf(x.ref)!==bookOf(v.ref)).map(x=>x.ref),VERSES.map(x=>x.ref)],3,[v.ref.toLowerCase()])]),good:v.ref,expl:v.note||"Ce verset fait partie du thème « "+v.th+" ». Ajoute-le à tes révisions depuis Apprendre.",ref:v.ref}),end:(p,n)=>result(p+" sur "+n,"Tu sais où trouver la Parole.",p,findRef,C.rose)})};
function who(){played("who");const qs=shuffle(WHO).slice(0,5);let i=0,pts=0;
const step=()=>{const[name,ref,...clues]=qs[i];let n=1,over=false;const list=h("div",{class:"stack"},h("section",{class:"card clue"},h("p",{class:"kicker"},"Indice 1 · 3 points"),h("p",{style:"font-size:1.1rem"},clues[0])));
 const more=B("Un autre indice",()=>{list.append(h("section",{class:"card clue"},h("p",{class:"kicker"},"Indice "+(n+1)+" · "+(3-n)+PW(" point",3-n)),h("p",{style:"font-size:1.1rem"},clues[n])));n++;sfx.flip();if(n===clues.length)more.hidden=true},"ghost block");
 const pb=bar(i,5,C.grape,"Questions répondues");const opts=shuffle([name,...pickPref([WHO.filter(w=>testOf(w[1])===testOf(ref)).map(w=>w[0]),WHO.map(w=>w[0])],3,[name.toLowerCase()])]).map((o,k)=>{const b=h("button",{type:"button",class:"opt"},h("span",{class:"k"},"ABCD"[k]),h("span",{},o));b.onclick=()=>{if(over)return;over=true;const ok=o===name,g=ok?4-n:0;pts+=g;ok?gok(b):gbad(b);opts.forEach(x=>{x.disabled=true;if(x.textContent.slice(1)===name)x.classList.add("right")});if(!ok)b.classList.add("wrong");more.hidden=true;barSet(pb,(i+1),5);
  sheet(ok,{title:ok?"+"+g+" · "+pick(PRAISE):null,answer:name,expl:clues.join(" "),ref,next:()=>{if(++i<5)step();else result(pts+(PLN(pts)?" points":" point"),"Sur 15 possibles. Moins d'indices, plus de points.",pts,who,C.grape)}})};return b});
 render("games",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:games},ic("x")),pb),h("p",{class:"kicker",style:"color:"+C.grape},"Qui suis-je ? · "+(i+1)+"/5"),list,more,h("div",{class:"opts"},opts)],true)};step()}
function bookOrder(){played("books");const bkn=x=>(typeof BK!=="undefined"&&BK&&BK[x])||x,pk=shuffle(BOOKS).slice(0,6),right=[...pk].sort((a,b)=>BOOKS.indexOf(a)-BOOKS.indexOf(b));let pos=0,miss=0;const pb=bar(0,6,C.mint,"Livres placés"),got=h("div",{class:"stack"});
const bank=h("div",{class:"bank"},pk.map(x=>{const b=B(x,()=>{if(x===right[pos]){const hadF=document.activeElement===b;b.disabled=true;b.style.visibility="hidden";got.append(h("div",{class:"item clue",style:"box-shadow:none"},h("span",{class:"sq",style:"background:"+C.mint+";width:34px;height:34px;border-radius:11px"},h("b",{},String(BOOKS.indexOf(x)+1))),h("b",{},bkn(x))));pos++;if(hadF){const nx=[...bank.querySelectorAll("button")].find(y=>!y.disabled);if(nx)nx.focus()}barSet(pb,pos,6);sfx.ok();if(pos===6){burst(got);later(()=>result(miss?"Terminé !":"Sans faute !","Le chiffre indique la place du livre parmi les 66.",Math.max(1,6-miss),bookOrder,C.mint),700)}}else{miss++;gbad(b);toast("Un autre livre vient avant "+bkn(x)+".")}},"ghost");return b}));
render("games",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:games},ic("x")),pb),h("h1",{class:"prompt"},"Range ces livres dans l'ordre de la Bible"),h("p",{class:"muted small"},"Touche d'abord le livre qui vient en premier. Chaque erreur baisse ton score."),bank,got],true)}
function sprint(){played("sprint");let pts=0,cur,lock=false,end=Date.now()+TM(45)*1000,hid=0;const clock=h("span",{class:"chip",style:"color:"+C.coral},ic("timer"),TM(45)+" s"),card=h("section",{class:"card sprint"},h("h1",{})),sc=h("p",{class:"kicker","aria-live":"polite"},"0 point");
const next=()=>{let x;do{x=pick(BOOKS)}while(x===cur);cur=x;card.firstChild.textContent=x};
const answer=(nt,b)=>{if(lock||Date.now()>end)return;const ok=(BOOKS.indexOf(cur)>=39)===nt;pts=Math.max(0,pts+(ok?1:-1));card.classList.remove("okf","badf");card.classList.add(ok?"okf":"badf");ok?(sfx.ok(),burst(b,6)):gbad(b,false);/* le joueur voit si c'était juste, et sinon la bonne réponse */sc.textContent=(ok?T("Juste !"):BOOKS.indexOf(cur)>=39?T("Raté : c'était le Nouveau Testament"):T("Raté : c'était l'Ancien Testament"))+" · "+pts+PW(" point",pts);sc.style.color=ok?"":"var(--coral)";next();lock=true;later(()=>{lock=false;card.classList.remove("okf","badf")},180)};
/* comme les autres jeux : le chrono s'arrête quand on quitte l'appli (appel, autre appli) et reprend au retour */
const vis=()=>{if(!card.isConnected){document.removeEventListener("visibilitychange",vis);return}if(document.hidden){if(!hid&&Date.now()<end)hid=Date.now()}else if(hid){end+=Date.now()-hid;hid=0}};document.addEventListener("visibilitychange",vis);
next();const at=B("Ancien Testament",e=>answer(false,at),"block",C.grape),nt=B("Nouveau Testament",e=>answer(true,nt),"block",C.sky);
const key=e=>{if(!card.isConnected||Date.now()>end){document.removeEventListener("keydown",key);return}if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="ArrowLeft"){e.preventDefault();answer(false,at)}else if(e.key==="ArrowRight"){e.preventDefault();answer(true,nt)}};document.addEventListener("keydown",key);
render("games",[h("div",{class:"row",style:"justify-content:space-between"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Quitter",onclick:games},ic("x")),clock),h("p",{class:"muted"},"Ce livre est-il dans l'Ancien ou le Nouveau Testament ? Va vite !"),card,sc,at,nt,matchMedia("(hover:hover) and (pointer:fine)").matches?h("p",{class:"muted small"},"Au clavier : flèche gauche pour l'Ancien, flèche droite pour le Nouveau."):null],true);
every(()=>{if(hid||document.hidden)return;const left=Math.ceil((end-Date.now())/1000);clock.lastChild.textContent=Math.max(0,left)+" s";if(left<=0){clearTimers();const bk=RK("best"),rec=pts>(S[bk]||0);S[bk]=Math.max(pts,S[bk]||0);result(pts+PW(" point",pts),RL("Ton record : ","Ton record avec plus de temps : ")+S[bk]+".",pts,sprint,C.coral,rec&&pts?h("span",{class:"chip",style:"color:"+C.sun},ic("star"),"Nouveau record"):null)}},250)}
function famSeries(th){const L=th==="Mes versets en cours"?all().filter(v=>S.lv[v.id]>0):all().filter(v=>v.th===th),out=[];for(let i=0;i<L.length;i+=6)out.push(L.slice(i,i+6));if(out.length>1&&out[out.length-1].length<3){const x=out.pop();out[out.length-1].push(...x)}return out.filter(x=>x.length>=2)}
const famColor=th=>THEMES[th]||C.grape;
function memory(){played("memory");S.mem=S.mem||{};const fams=[...Object.keys(THEMES).filter(t=>famSeries(t).length),...(famSeries("Mes versets en cours").length?["Mes versets en cours"]:[])];
render("games",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:games},ic("back")),h("h1",{},"Memory")),
 h("p",{class:"muted"},"Choisis une famille de versets. Chaque famille avance par séries de 6 : tu lis les versets, puis tu joues, et la série suivante se débloque."),
 h("div",{class:"grid2"},fams.map(th=>{const se=famSeries(th),d=Math.min(S.mem[th]||0,se.length),c=famColor(th);const t=h("button",{type:"button",class:"tile",style:"--c:"+c},d>=se.length?h("span",{class:"badge"},"Terminée ✓"):null,ic(TI[th]?th:"star"),h("span",{},h("b",{},th),h("br"),h("small",{},"Série "+Math.min(d+1,se.length)+" sur "+se.length)),h("div",{class:"bar",style:"background:rgba(255,255,255,.3)"},h("i",{style:"width:"+(d/se.length*100)+"%;background:#fff"})));t.onclick=()=>{sfx.tap();family(th)};return t}))])}
function family(th){const se=famSeries(th),d=S.mem[th]||0,c=famColor(th);
render("games",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:memory},ic("back")),h("div",{class:"grow"},h("p",{class:"kicker"},"Famille"),h("h1",{},th))),bar(Math.min(d,se.length),se.length,c,"Versets de la famille appris"),
 h("div",{class:"stack"},se.map((list,i)=>{const done=i<d,cur=i===Math.min(d,se.length-1)&&d<se.length,locked=i>d;const b=h("button",{type:"button",class:"item",disabled:locked||null,style:locked?"opacity:.5":null},h("span",{class:"sq",style:"background:"+(done?"var(--ok)":cur?c:"var(--line)")},done?ic("check"):h("b",{},String(i+1))),h("span",{class:"grow"},h("b",{},"Série "+(i+1)+" · "+list.length+" versets"),h("small",{class:"ex"},list.map(v=>v.ref).join(" · "))),cur?h("span",{class:"chip",style:"color:"+c},"À jouer"):locked?h("span",{class:"chip"},"Bloquée"):null);if(!locked)b.onclick=()=>{sfx.tap();series(th,i)};return b}))])}
function series(th,i){const list=famSeries(th)[i],c=famColor(th);
render("games",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>family(th)},ic("back")),h("div",{class:"grow"},h("p",{class:"kicker"},th),h("h1",{},"Série "+(i+1)))),
 h("p",{class:"muted"},"Lis ces "+list.length+" versets, puis retrouve-les dans le Memory."),
 list.map(v=>h("section",{class:"card",style:"border-left:5px solid "+c},h("p",{class:"verse",style:"font-size:1.08rem"},v.txt),h("p",{style:"font-weight:900;color:"+c},v.ref))),
 B([ic("cards"),"Jouer au Memory"],()=>memPlay(th,i),"block",c)])}
function memPlay(th,si){const pk=famSeries(th)[si],n=pk.length,c=famColor(th),cards=shuffle(pk.flatMap(v=>[{v,t:v.ref},{v,t:v.txt.split(" ").slice(0,5).join(" ")+"…"}]));let open=[],found=0,tries=0,lock=false,pend=null;const pb=bar(0,n,c,"Paires trouvées");const cnt=h("p",{class:"muted small mcount","aria-hidden":"true"}),upd=()=>{cnt.textContent=found+"/"+n+" "+T(PLN(found)?"paires":"paire")+" · "+tries+" "+T(PLN(tries)?"essais":"essai")};upd();
const live=h("p",{class:"sr-only","aria-live":"polite"}),hid=k=>T("Carte cachée ")+(k+1);
const grid=h("div",{class:"mem"},cards.map((cd,k)=>{const b=h("button",{type:"button",class:"mc","aria-label":hid(k)},h("span",{class:"in"},h("span",{class:"ba",html:dove(),style:"background:"+c}),h("span",{class:"fa"},cd.t)));
 /* deux cartes différentes : bord rouge un instant ; toucher une autre carte les retourne tout de suite */b.onclick=()=>{if(pend&&!b.classList.contains("open")&&!b.classList.contains("done"))pend();if(lock||b.classList.contains("open")||b.classList.contains("done"))return;b.classList.add("open");b.setAttribute("aria-label",cd.t);sfx.flip();open.push([b,cd]);if(open.length<2)return;tries++;upd();const[x,y]=open;
  if(x[1].v===y[1].v){lock=true;live.textContent=T("Paire trouvée : ")+x[1].v.ref;later(()=>{x[0].classList.add("done");y[0].classList.add("done");burst(y[0],10);sfx.ok();open=[];lock=false;found++;upd();barSet(pb,found,n);if(found===n)later(()=>memDone(th,si,tries),600)},350)}
  else{lock=true;x[0].classList.add("miss");y[0].classList.add("miss");try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}live.textContent=T("Pas une paire. Les cartes se retournent.");const back=()=>{if(pend!==back)return;pend=null;x[0].classList.remove("open","miss");y[0].classList.remove("open","miss");x[0].setAttribute("aria-label",hid(cards.indexOf(x[1])));y[0].setAttribute("aria-label",hid(cards.indexOf(y[1])));open=[];lock=false};pend=back;later(back,1400)}};return b}));
render("games",[h("div",{class:"fbar"},h("button",{type:"button",class:"x","aria-label":"Quitter",onclick:()=>series(th,si)},ic("x")),pb),h("p",{class:"kicker",style:"color:"+c},th+" · série "+(si+1)),h("h1",{class:"prompt"},"Associe chaque référence au début de son verset"),cnt,live,grid],true)}
function memDone(th,si,tries){const se=famSeries(th),first=(S.mem[th]||0)<=si;S.mem[th]=Math.max(S.mem[th]||0,si+1);const n=se[si].length,pts=Math.max(2,n*3-tries),c=famColor(th),last=si>=se.length-1;reward(pts);sfx.win();flyDove();const sc=h("p",{class:"score",style:"color:"+c},"+0");
render("games",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap"),style:"color:"+c}),h("h1",{},last&&first?"Famille « "+th+" » terminée !":"Série "+(si+1)+" réussie !"),h("p",{class:"muted"},"En "+tries+(PLN(tries)?" essais.":" essai.")+(first&&!last?" La série "+(si+2)+" est débloquée.":"")),sc,h("p",{class:"kicker"},"points")),
 last?B("Choisir une autre famille",memory,"block",c):B("Série suivante",()=>series(th,si+1),"block",c),B("Rejouer cette série",()=>memPlay(th,si),"ghost block"),B("Tous les jeux",games,"ghost block")],true);let k=0;every(()=>{k=Math.min(pts,k+1);sc.textContent="+"+k},60)}
function rng(seed){let a=0;for(const ch of seed)a=(Math.imul(a,31)+ch.charCodeAt(0))>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const sshuffle=(arr,r)=>arr.map(x=>[r(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function duelQs(code){const r=rng(code);return[...sshuffle(QUIZ[0],r).slice(0,4),...sshuffle(QUIZ[1],r).slice(0,4),...sshuffle(QUIZ[2],r).slice(0,2)].map(q=>({q,opts:sshuffle([q[1],q[2],q[3],q[4]],r)}))}
const newCode=()=>Array.from({length:4},()=>pick([..."ABCDEFGHJKMNPQRSTUVWXYZ23456789"])).join("");
/* ---------- Jeux : choix des mauvaises réponses plausibles (même nature de mot, même thème, même Testament) ---------- */
const bookOf=ref=>String(ref).replace(/ \d+(:[\d-]+)?$/,"");
const testOf=ref=>{const b=bookOf(ref).replace(/^Psaume$/,"Psaumes"),i=BOOKS.indexOf(b);return i<0?"?":i>=BOOKS.indexOf("Matthieu")?"NT":"AT"};
/* prend n éléments dans des groupes par ordre de préférence, sans doublon */
function pickPref(groups,n,avoid){const out=[],seen=new Set(avoid);for(const g of groups){for(const x of shuffle(g)){const k=typeof x==="string"?x.toLowerCase():x;if(out.length>=n)return out;if(!seen.has(k)){seen.add(k);out.push(x)}}}return out}
/* mots proches du bon mot : même terminaison (souvent même temps ou même genre), longueur voisine */
function nearWords(g,pool,avoid,n=3){const end=g.slice(-3),end2=g.slice(-2),L=g.length;
 return pickPref([pool.filter(w=>w.slice(-3)===end&&Math.abs(w.length-L)<=2),pool.filter(w=>w.slice(-2)===end2&&Math.abs(w.length-L)<=3),pool.filter(w=>Math.abs(w.length-L)<=2),pool],n,[g.toLowerCase(),...avoid])}
const missing=()=>{played("mot");const words=[...new Set(VERSES.flatMap(x=>x.txt.split(" ").map(clean)).filter(x=>x.length>4&&/^[a-zà-ÿ]/.test(x)))];
runQuiz({name:"Le mot manquant",c:C.mint,items:shuffle(VERSES).slice(0,10),make:v=>{const w=v.txt.split(" "),vw=new Set(w.map(clean));let ks=w.map((_,k)=>k).filter(k=>clean(w[k]).length>4&&/^[a-zà-ÿ]/.test(clean(w[k])));if(!ks.length)ks=w.map((_,k)=>k);const k=pick(ks),g=clean(w[k]);
 return{body:[h("h2",{},"Quel mot manque ?"),h("section",{class:"card"},h("p",{class:"verse"},w.map((x,i)=>i===k?"______":x).join(" ")),h("p",{class:"kicker"},v.ref))],options:shuffle([g,...nearWords(g,words,[...vw])]),good:g,expl:v.note||"Relis le verset entier : le mot juste rend tout son sens.",ref:v.ref}},
end:(p,n)=>result(p+" sur "+n,"Les mots de la Parole s'ancrent en toi.",p,missing,C.mint)})};
/* Bilan : un seul défi affiché (celui en cours, sinon le prochain à relever), les autres sur demande */
let CH_ALL=false;
function challenges(){const st=c=>{const x=S.ch[c.id];if(!x)return 1;const u=new Date(x.d+"T12:00");u.setDate(u.getDate()+c.len);return day()<u.toLocaleDateString("fr-CA")&&Math.min(c.goal,c.f(S.log.filter(y=>y.t>=x.t)))<c.goal?0:2};
 const one=[...CHALL].sort((a,b)=>st(a)-st(b))[0],list=CH_ALL?CHALL:[one];
 return h("div",{class:"stack"},list.map(c=>{const s=S.ch[c.id],until=s?(()=>{const d=new Date(s.d+"T12:00");d.setDate(d.getDate()+c.len);return d.toLocaleDateString("fr-CA")})():null,live=s&&day()<until,ev=s?S.log.filter(x=>x.t>=s.t&&x.d<until):[],n=Math.min(c.goal,c.f(ev)),win=n>=c.goal,out=h("p",{class:"muted small","aria-live":"polite"});
const text="Je te lance le défi « "+TL(c.n)+" » sur Verset School : "+TL(c.d).toLowerCase()+". Tu relèves ? "+location.href;
return h("section",{class:"card",style:"--c:"+c.c},h("div",{class:"row"},h("span",{class:"sq",style:"background:"+c.c},ic(win?"check":"bolt")),h("div",{class:"grow"},h("h2",{},c.n),h("p",{class:"muted small"},c.d))),s?bar(n,c.goal,c.c,"Avancée du défi"):null,s?h("p",{class:"small",style:"font-weight:800"},win?"Défi réussi !":n+" sur "+c.goal+(live?"":" · temps écoulé")):null,
 h("div",{class:"grid2 acts"},!live||win?B(s?"Recommencer":"Relever",()=>{S.ch[c.id]={d:day(),t:Date.now()};save();gok(null);me()},"sm",c.c):B("S'entraîner",()=>verse(nextVerse()),"sm",c.c),B([ic("users"),"Défier un ami"],()=>copy(text,out),"ghost sm")),out)}),CHALL.length>1?h("button",{type:"button",class:"link",style:"justify-self:center",onclick:()=>{CH_ALL=!CH_ALL;me()}},CH_ALL?"Afficher un seul défi":"Voir tous les défis ("+CHALL.length+")"):null)}


/* ---------- groupe d'église (sans serveur) ---------- */
function isoWeek(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())),dn=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-dn);const y=t.getUTCFullYear();return y+"-"+String(Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7)).padStart(2,"0")}
const weekLabel=w=>"semaine "+(+w.split("-")[1]);
const slug=x=>x.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40);
const cleanName=x=>x.replace(/[\[\]:|]/g,"").trim().slice(0,20);
const capName=x=>{const t=cleanName(x||"");return t?t.charAt(0).toLocaleUpperCase("fr-FR")+t.slice(1):""};
const groupLink=g=>location.href.split("#")[0]+"#groupe-"+g.code+"-"+encodeURIComponent(g.name.trim().replace(/\s+/g,"-").slice(0,40));
function weekVerse(g,w=isoWeek()){return sshuffle(VERSES.filter(v=>v.txt.split(" ").length<=24),rng(g.code+"V"+w))[0]}
function weekQuiz(g,w=isoWeek()){const r=rng(g.code+"Q"+w);return[...sshuffle(QUIZ[0],r).slice(0,4),...sshuffle(QUIZ[1],r).slice(0,4),...sshuffle(QUIZ[2],r).slice(0,2)].map(q=>({q,opts:sshuffle([q[1],q[2],q[3],q[4]],r)}))}
const gw=()=>{const w=isoWeek();S.gw=S.gw||{};return S.gw[w]=S.gw[w]||{v:0,q:null}};
const myRow=()=>{const x=gw();return{n:S.group.me,v:x.v,q:x.q,s:streak(),me:true}};
const pts=r=>r.v*10+(r.q||0)+Math.min(r.s||0,7);
function shareText(){const x=gw(),w=isoWeek(),g=S.group;return"🕊️ Verset School · "+g.name+" · "+weekLabel(w)+"\n"+g.me+" : verset "+(x.v?"appris ✓":"pas encore")+" · quiz "+(x.q==null?"pas joué":x.q+"/10")+" · série "+streak()+PW(" jour",streak())+"\n[VS:"+g.code+":"+w+":"+g.me+":"+x.v+":"+(x.q==null?"-":x.q)+":"+streak()+"]"}
function inviteText(g){return"Rejoins le groupe « "+g.name+" » sur Verset School ! Chaque semaine : un verset à apprendre ensemble et un quiz biblique. Ouvre ce lien : "+groupLink(g)+" (code du groupe : "+g.code+")"}
function parseBoard(text){const w=isoWeek(),re=/\[VS:([A-Z0-9]{4}):(\d{4}-\d{2}):([^:\]]{1,20}):([01]):(\d{1,2}|-):(\d{1,4})\]/g;let m,n=0;S.board=S.board||{};const b=S.board[w]=S.board[w]||{};
while((m=re.exec(text))){if(m[1]!==S.group.code||m[2]!==w||m[3]===S.group.me)continue;b[m[3]]={n:m[3],v:+m[4],q:m[5]==="-"?null:Math.min(10,+m[5]),s:+m[6]};n++}save();return n}
function groupHome(){SESSION=false;if(!S.group)return groupSetup();const g=S.group,w=isoWeek(),x=gw(),v=weekVerse(g),c=C.grape,out=h("div",{});
const rows=[myRow(),...Object.values((S.board||{})[w]||{})].sort((a,b)=>pts(b)-pts(a));
const paste=h("textarea",{id:"paste",rows:"4","aria-label":"Messages du groupe à coller",placeholder:"Colle ici les messages Verset School reçus dans le groupe WhatsApp"}),pm=h("p",{class:"muted small","aria-live":"polite"});
let sure=false;const quit=h("button",{type:"button",class:"link"},"Quitter le groupe");quit.onclick=()=>{if(!sure){sure=true;quit.textContent="Toucher encore pour quitter";return}if(ONLINE&&S.on&&S.on.g===g.code){fDel("/groups/"+g.code+"/members/"+S.on.uid).catch(()=>{});delete S.on.g}S.group=null;save();home()};
render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:home},ic("back")),h("div",{class:"grow"},h("p",{class:"kicker"},"Mon église · "+weekLabel(w)),h("h1",{},g.name))),
 h("section",{class:"hero",style:"--c:"+colorOf(v)},h("div",{class:"deco",html:dove("slow")}),h("p",{class:"kicker"},"Verset de la semaine, pour tout le groupe"),h("p",{class:"verse"},v.txt),h("p",{style:"font-weight:900"},v.ref+(v.ex?" (extrait)":"")),
  h("div",{class:"row"},x.v?h("span",{class:"chip",style:"color:var(--ok)"},ic("check"),"Appris cette semaine"):B([ic("play"),"L'apprendre"],()=>verse(v),"white"))),
 h("section",{class:"card",style:"display:flex;gap:14px;align-items:center"},h("span",{class:"sq",style:"background:"+C.coral},ic("star")),h("div",{class:"grow"},h("h2",{},"Quiz de la semaine"),h("p",{class:"muted small"},x.q==null?"10 questions, les mêmes pour tout le groupe.":"Ton score officiel : "+x.q+"/10 (premier essai)")),B(x.q==null?"Jouer":"Rejouer",()=>groupQuiz(),"sm",C.coral)),
 groupOnlineCard(),
 B([ic("users"),"Partager mon résultat dans le groupe"],()=>copy(shareText(),out),"block",c),out,
 h("h2",{},"Classement de la "+weekLabel(w)),
 h("div",{class:"stack"},rows.map((r,i)=>h("div",{class:"item",style:r.me?"border-color:"+c:null},h("span",{class:"sq",style:"background:"+(i===0?C.sun:i===1?"#9AA3B8":i===2?"#C98A4B":"var(--line)")+";width:38px;height:38px"},h("b",{},String(i+1))),h("span",{class:"grow"},h("b",{},r.n+(r.me?" (toi)":"")),h("small",{},(r.v?"Verset ✓":"Verset –")+" · quiz "+(r.q==null?"–":r.q+"/10")+" · série "+r.s)),h("b",{style:"color:"+c},pts(r)+" pts")))),
 rows.length<2?h("p",{class:"muted small"},"Le classement se remplit quand tu colles les résultats que les autres partagent dans le groupe WhatsApp."):null,
 h("details",{class:"more"},h("summary",{},"Ajouter les résultats reçus"),paste,B("Mettre à jour le classement",()=>{const n=parseBoard(paste.value);if(n){good(paste);groupHome()}else{pm.textContent="Aucun résultat de cette semaine trouvé pour ce groupe. Copie le message entier, avec la ligne entre crochets.";oops(paste,false)}},"block ghost"),pm),
 h("p",{class:"muted small"},"Points : verset appris 10, plus le score du quiz, plus la série de jours (7 au maximum)."),
 h("section",{class:"card"},h("h2",{},"Inviter l'église"),h("p",{class:"muted small"},"Envoie le lien dans le groupe WhatsApp de l'église. Code du groupe : "+g.code),B([ic("ext"),"Copier l'invitation"],()=>copy(inviteText(g),out2),"sm",C.sky),out2=h("div",{})),
 h("p",{class:"muted small"},"Rien n'est envoyé automatiquement : seuls ton prénom et tes résultats sont partagés, quand tu le décides."),quit])}
let out2;
function groupQuiz(){if(!S.group)return groupSetup();const g=S.group,w=isoWeek();played("group");
runQuiz({name:"Quiz de la "+weekLabel(w),c:C.coral,items:weekQuiz(g,w),close:groupHome,make:({q,opts})=>({body:h("h1",{class:"prompt"},q[0]),options:opts,good:q[1],expl:q[6],ref:q[5]}),
end:p=>{const x=gw(),first=x.q==null;if(first)x.q=p;save();reward(p);sfx.win();flyDove();
 render("home",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},p+" sur 10"),h("p",{class:"muted"},first?"C'est ton score officiel pour cette semaine.":"Ton score officiel reste celui du premier essai : "+x.q+"/10.")),B("Voir le classement",groupHome,"block",C.grape)],true)}})}
/* Entrée dans un formulaire : passe au champ suivant, puis valide avec le bouton qui suit */
function enterFlow(box){if(!box)return;const ins=[...box.querySelectorAll("input")].filter(i=>!i.onkeydown&&!/^(time|search|checkbox|radio)$/.test(i.type));ins.forEach((i,k)=>{i.onkeydown=e=>{if(e.key!=="Enter"||e.isComposing)return;e.preventDefault();const nx=ins[k+1];if(nx){nx.focus();return}const bs=[...box.querySelectorAll("button.btn")].filter(b=>i.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING);if(bs[0])bs[0].click()}})}
function groupSetup(pre){const nm=h("input",{id:"gname",autocapitalize:"sentences",placeholder:"Ex. Église de la Grâce, Jeunes…",maxlength:"40"}),me=h("input",{id:"gme",autocapitalize:"words",placeholder:"Ton prénom",maxlength:"20",autocomplete:"given-name",value:S.name||null}),code=h("input",{id:"gcode","aria-label":"Code du groupe",autocomplete:"off",autocapitalize:"characters",autocorrect:"off",spellcheck:"false",enterkeyhint:"go",placeholder:"Code reçu, ex. K7PM",maxlength:"300",style:"text-transform:uppercase"}),jn=h("input",{id:"gjname","aria-label":"Nom du groupe",autocapitalize:"sentences",placeholder:"Nom du groupe (facultatif)",maxlength:"40"}),me2=h("input",{id:"gme2",autocapitalize:"words",placeholder:"Ton prénom","aria-label":"Ton prénom",autocomplete:"given-name",maxlength:"20",value:S.name||null}),m1=h("p",{class:"muted small","aria-live":"polite"}),m2=h("p",{class:"muted small","aria-live":"polite"});
render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:home},ic("back")),h("h1",{},"Mon église")),
 h("section",{class:"hero",style:"--c:"+C.grape},h("div",{class:"deco",html:dove("slow")}),h("h2",{},"Apprendre la Parole ensemble"),h("p",{},"Chaque semaine, tout le groupe apprend le même verset et joue au même quiz. Chacun partage son résultat sur WhatsApp et le classement se construit.")),
 h("section",{class:"card"},h("h2",{},"Créer le groupe"),h("p",{class:"muted small"},"Pour le responsable : crée le groupe puis envoie le lien."),h("label",{},"Nom du groupe",nm),h("label",{},"Ton prénom",me),B("Créer et obtenir le lien",async()=>{const n=nm.value.trim().slice(0,40),p=cleanName(me.value);if(!n||!p){m1.textContent="Indique le nom du groupe et ton prénom.";oops(nm,false);return}let code=newCode();
 if(ONLINE&&S.on&&S.on.code)for(let k=0;k<5;k++){try{if(!(await fGet("/groups/"+code)))break}catch(e){break}code=newCode()}
 S.group={code,name:n,me:p};save();track("groupe-cree","Groupe créé");good(null);groupHome()},"block",C.grape),m1),
 h("section",{class:"card"},h("h2",{},"Rejoindre avec un code"),h("p",{class:"muted small"},"Le plus simple : ouvre le lien reçu. Sinon, tape le code."),code,jn,h("label",{},"Ton prénom",me2),B("Rejoindre",()=>{const c=pickCode(code.value,4,["GROUPE"]),p=cleanName(me2.value);if(!/^[A-Z0-9]{4}$/.test(c)||!p){m2.textContent="Le code fait 4 caractères, et ton prénom est nécessaire.";oops(code,false);return}S.group={code:c,name:jn.value.trim()||"Groupe "+c,me:p};save();track("groupe-rejoint","Groupe rejoint");good(null);groupHome()},"block ghost"),m2)]);document.querySelectorAll("main section.card").forEach(enterFlow)}
function groupInvite(c,name){if(S.group&&S.group.code===c)return groupHome();const me=h("input",{id:"gme3",autocapitalize:"words",placeholder:"Ton prénom","aria-label":"Ton prénom",autocomplete:"given-name",maxlength:"20",value:S.name||null}),m=h("p",{class:"muted small","aria-live":"polite"});
render("home",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("p",{class:"kicker"},"Invitation"),h("h1",{},name),h("p",{class:"muted"},"Chaque semaine : un verset à apprendre ensemble et un quiz biblique.")),h("label",{},"Ton prénom, visible par le groupe",me),
 B("Rejoindre le groupe",()=>{const p=cleanName(me.value);if(!p){m.textContent="Indique ton prénom.";oops(me,false);return}S.group={code:c,name,me:p};if(!S.seen){S.seen=true}save();track("groupe-rejoint","Groupe rejoint");good(null);groupHome()},"block",C.grape),m,h("button",{type:"button",class:"link",onclick:()=>S.seen?home():welcome(0)},"Plus tard")],true);enterFlow(document.querySelector("main"))}


/* ---------- guide de la prière ---------- */
const pq=(ref,c)=>h("div",{class:"pq",style:"--c:"+c},h("p",{class:"verse",style:"font-size:1.02rem"},"« "+(PTXT[ref]||PBV[ref]||(all().find(v=>v.ref===ref)||{}).txt||"")+" »"),h("a",{class:"reflink",href:bgUrl(ref),target:"_blank",rel:"noopener",style:"--c:"+c},ref+" · Segond 1910",ic("ext")));
const pgRead=()=>Object.keys(S.pg||{}).filter(k=>S.pg[k]).length;
function discoverSeg(mode){return h("div",{class:"seg",role:"group"},[["facts","Le savais-tu ?"],["pray","Prière"]].map(([m,l])=>h("button",{type:"button","aria-pressed":String(m===mode),onclick:()=>m==="pray"?prayerGuide():discover()},l)))}
function prayerGuide(){SESSION=false;const n=pgRead();
render("discover",[head("Découvrir",C.mint),discoverSeg("pray"),
 h("section",{class:"hero",style:"--c:"+C.rose},h("div",{class:"deco",html:dove("slow")}),h("p",{class:"kicker"},"Guide de la prière"),h("h2",{style:"font-size:1.45rem"},"Apprendre à prier avec la Bible"),h("p",{},"Pourquoi prier, avec quel cœur, sur quelle base, avec quelle autorité. Et comment, concrètement."),bar(n,GUIDE.length,"#fff","Étapes du guide déjà faites"),h("p",{class:"small"},n+PW(" chapitre",n)+PW(" lu",n)+" sur "+GUIDE.length),h("div",{},B([ic("play"),"Mon temps de prière"],()=>prayTime(),"white"))),
 h("button",{type:"button",class:"item pbentry",onclick:pbHome},h("span",{class:"sq",style:"background:#B4318F"},ic("book")),h("span",{class:"grow",style:"display:grid"},h("small",{style:"color:var(--pinkTxt);font-weight:900"},"Nouveau"),h("b",{},"Prier avec la Bible"),h("small",{},"Chercher Dieu, ses promesses, le combat spirituel")),ic("back","rot")),
 h("div",{class:"grid2"},GUIDE.map((g,k)=>{const t=h("button",{type:"button",class:"tile",style:"--c:"+g.c},(S.pg||{})[g.id]?h("span",{class:"badge"},"Lu ✓"):null,ic(g.i),h("span",{},h("small",{},"Chapitre "+(k+1)),h("br"),h("b",{},g.t)));t.onclick=()=>{sfx.tap();chapter(k)};return t})),
 h("button",{type:"button",class:"item",onclick:declarations},h("span",{class:"sq",style:"background:"+C.grape},ic("sound")),h("span",{class:"grow"},h("b",{},"Déclarations bibliques"),h("small",{},DECL.length+" versets à proclamer à voix haute")),ic("back","rot"))])}
function chapter(k){const g=GUIDE[k],c=g.c,read=(S.pg||{})[g.id];
render("discover",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:prayerGuide},ic("back")),h("p",{class:"kicker grow"},"Chapitre "+(k+1)+" sur "+GUIDE.length)),
 h("section",{class:"hero",style:"--c:"+c},h("div",{class:"deco",html:dove("slow")}),h("h1",{},g.t),h("p",{},g.intro)),
 g.pts.map(([t,x,ref])=>h("section",{class:"card"},h("h2",{style:"color:"+c},t),h("p",{},x),pq(ref,c))),
 g.warn?h("section",{class:"card warn"},h("h2",{},g.warn[0]),h("p",{},g.warn[1]),pq(g.warn[2],"var(--bad)")):null,
 g.note?h("section",{class:"card"},h("p",{class:"kicker"},"À savoir"),h("p",{class:"muted"},g.note)):null,
 h("section",{class:"card",style:"--c:"+c},h("p",{class:"kicker",style:"color:"+c},"Mettre en pratique"),h("ol",{class:"todo"},g.do.map(x=>h("li",{},x)))),
 g.id==="pratique"?B([ic("play"),"Lancer mon temps de prière"],()=>prayTime(),"block",c):null,
 read?h("span",{class:"chip",style:"color:var(--ok);justify-self:center"},ic("check"),"Chapitre lu"):B("J'ai lu ce chapitre · +10",e=>{S.pg=S.pg||{};if(S.pg[g.id])return;S.pg[g.id]=1;reward(10);good(e.currentTarget);later(()=>k<GUIDE.length-1?chapter(k+1):prayerGuide(),900)},"block",c),
 k<GUIDE.length-1?B("Chapitre suivant : "+GUIDE[k+1].t,()=>chapter(k+1),"ghost block"):B("Retour au guide",prayerGuide,"ghost block")])}
/* ---------- Instrumental de prière : nappe douce de louange, jouée par l'appli (aucun fichier, marche hors connexion) ----------
   Accords Ré – La/Do# – Si m – Sol, longues tenues, réverbération, quelques notes de piano légères. */
const PAD={on:false};
/* musique de louange originale (ElevenLabs Music), en boucle avec fondu ; la nappe ci-dessous sert de secours hors connexion */
function padStart(){if(PAD.on||S.music===false)return;if(!HAS_LOUANGE){padSynth();return}PAD.on=true;PAD.mode="file";const a=new Audio("audio/louange.mp3");a.loop=true;PAD.el=a;
 /* volume par Web Audio (seul réglage accepté par l'iPhone), sinon par a.volume */
 let g=null;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();const src=AC.createMediaElementSource(a);g=AC.createGain();g.gain.value=0;src.connect(g).connect(AC.destination)}catch(e){g=null}
 PAD.gain=g;const setV=v=>{if(g)g.gain.value=v;else a.volume=v},getV=()=>g?g.gain.value:a.volume;setV(0);PAD.setV=setV;PAD.getV=getV;
 const fail=()=>{if(PAD.el!==a)return;PAD.el=null;clearInterval(PAD.fade);PAD.on=false;padSynth()};a.onerror=fail;audGuard(a,()=>PAD.el===a,fail);
 const p=a.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name!=="AbortError")fail()});
 clearInterval(PAD.fade);PAD.fade=setInterval(()=>{if(PAD.el!==a){clearInterval(PAD.fade);return}setV(Math.min(.55,getV()+.03));if(getV()>=.55)clearInterval(PAD.fade)},200)}
function padSynth(){if(PAD.on||S.music===false)return;PAD.mode="synth";try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
 const ac=AC,out=ac.createGain(),comp=ac.createDynamicsCompressor(),rev=ac.createConvolver(),wet=ac.createGain(),dry=ac.createGain(),lp=ac.createBiquadFilter();
 if(!PAD.ir){const len=Math.round(ac.sampleRate*3.5),ir=ac.createBuffer(2,len,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++){const x=1-i/len;d[i]=(Math.random()*2-1)*x*x*x}}PAD.ir=ir}rev.buffer=PAD.ir;
 lp.type="lowpass";lp.frequency.value=1500;lp.Q.value=.3;wet.gain.value=.55;dry.gain.value=.6;
 lp.connect(dry).connect(comp);lp.connect(rev).connect(wet).connect(comp);comp.connect(out).connect(ac.destination);
 out.gain.setValueAtTime(0,ac.currentTime);out.gain.linearRampToValueAtTime(.5,ac.currentTime+4);
 const hz=m=>440*Math.pow(2,(m-69)/12);
 const CH=[[50,57,62,66,69,76],[49,57,61,64,69,73],[47,54,62,66,69,74],[43,55,59,62,66,71]],SPAN=9;
 const chord=(notes,t)=>notes.forEach((n,k)=>{[0,7].forEach(det=>{const o=ac.createOscillator(),g=ac.createGain();o.type=k===0?"sine":"triangle";o.frequency.value=hz(n);o.detune.value=det-3.5;
  const v=(k===0?.11:.045)/(det?1.6:1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+3.2);g.gain.setValueAtTime(v,t+SPAN-1);g.gain.linearRampToValueAtTime(0,t+SPAN+3.5);
  o.connect(g).connect(lp);o.start(t);o.stop(t+SPAN+4)})});
 const PENTA=[74,76,78,81,83,86],bell=t=>{const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),f=hz(PENTA[Math.floor(Math.random()*PENTA.length)]);o.type="sine";o2.type="sine";o.frequency.value=f;o2.frequency.value=f*2.01;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+4);o.connect(g);o2.connect(g);g.connect(lp);o.start(t);o2.start(t);o.stop(t+4.2);o2.stop(t+4.2)};
 let k=0,next=ac.currentTime+.05;
 const tick=()=>{while(next<ac.currentTime+SPAN){chord(CH[k%CH.length],next);[2.5,5.5,7].forEach(x=>{if(Math.random()<.55)bell(next+x+Math.random()*.6)});k++;next+=SPAN}};
 tick();PAD.timer=setInterval(tick,2000);PAD.out=out;PAD.on=true}catch(e){PAD.on=false}}
function padStop(fade=2.5){if(!PAD.on)return;PAD.on=false;clearInterval(PAD.fade);if(PAD.mode==="file"&&PAD.el){const a=PAD.el,setV=PAD.setV,getV=PAD.getV;PAD.el=null;const step=Math.max(.02,getV()/(fade*5));const t=setInterval(()=>{setV(Math.max(0,getV()-step));if(getV()<=0){clearInterval(t);a.pause()}},200);return}clearInterval(PAD.timer);try{const g=PAD.out.gain,t=AC.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+fade);const o=PAD.out;setTimeout(()=>{try{o.disconnect()}catch(e){}},fade*1000+200)}catch(e){}}
function musicBtn(){const b=h("button",{type:"button",class:"chip",style:"color:"+C.rose,"aria-pressed":String(S.music!==false),"aria-label":"Musique de prière"},ic("sound"),S.music===false?"Musique coupée":"Musique");
 b.onclick=()=>{S.music=S.music===false;save();if(S.music===false)padStop(1);else padStart();b.setAttribute("aria-pressed",String(S.music!==false));b.lastChild.textContent=S.music===false?"Musique coupée":"Musique"};return b}
function prayTime(){render("discover",[fbar(prayerGuide,0,8,C.rose),h("h1",{},"Mon temps de prière"),h("p",{class:"muted"},"8 étapes guidées, inspirées du Notre Père et des Psaumes. Combien de temps as-tu ?"),
 h("div",{class:"stack"},[[5,"5 minutes","Un temps court et fidèle",C.mint],[10,"10 minutes","Le bon rythme",C.sky],[20,"20 minutes","Un vrai moment à part",C.rose]].map(([m,t,d,c])=>h("button",{type:"button",class:"item",onclick:()=>prayStep(0,m)},h("span",{class:"sq",style:"background:"+c},ic("timer")),h("span",{class:"grow"},h("b",{},t),h("small",{},d))))),
 h("p",{class:"muted small"},"Une musique instrumentale douce t'accompagne. Tu peux la couper à tout moment. Passe à l'étape suivante quand tu veux.")],true)}
function prayStep(i,min,t0=Date.now()){const P=GUIDE[GUIDE.length-1].pts,[t,x,ref]=P[i],c=[C.sun,C.grape,C.sky,C.mint,C.coral,C.rose,"#2F5BEA",C.grape][i],per=Math.round(min*60/P.length);let left=per;/* minuteur sur l'heure réelle : juste même si le téléphone ralentit l'appli en arrière-plan */const end=Date.now()+per*1000;
const learned=all().filter(v=>S.lv[v.id]>0),extra=i===3?(()=>{const v=VERSES[dayIndex()%VERSES.length];return h("section",{class:"hero",style:"--c:"+colorOf(v)},h("p",{class:"kicker"},"La Parole du jour"),h("p",{class:"verse"},v.txt),h("p",{style:"font-weight:900"},v.ref))})():i===6?(()=>{const dr=pick(DECL),v=learned.length?pick(learned):all().find(x=>x.id===dr);return h("section",{class:"hero",style:"--c:"+colorOf(v)},h("p",{class:"kicker"},"Proclame à voix haute"),h("p",{class:"verse"},v.txt),h("p",{style:"font-weight:900"},v.ref),h("div",{},listen(v)))})():null;
const clock=h("span",{class:"chip",style:"color:"+c},ic("timer"),fmt(left)),/* fin du temps de l'étape annoncée (le compte à rebours lui-même n'est pas lu chaque seconde) */tdone=h("p",{class:"sr-only","aria-live":"polite"});
padStart();PAD.keep=true;
render("discover",[fbar(()=>prayerGuide(),i+1,P.length,c),h("div",{class:"row",style:"justify-content:space-between;gap:8px"},h("p",{class:"kicker grow",style:"color:"+c},"Étape "+(i+1)+" sur "+P.length),musicBtn(),clock),h("h1",{},t.replace(/^\d+\.\s*/,"")),h("p",{style:"font-size:1.1rem"},x),tdone,extra,pq(ref,c),
 h("textarea",{id:"pnote","aria-label":"Ma prière",rows:"3",placeholder:"Écris ta prière si tu veux (rien n'est enregistré)"}),
 i<P.length-1?B("Étape suivante",()=>prayStep(i+1,min,t0),"block",c):B("Amen",e=>{wakeOff();padStop(6);S.prayed++;markPray();/* minutes vraiment passées à prier (au moins 1, au plus le double du temps choisi) */S.ptime=(S.ptime||0)+Math.min(min*2,Math.max(1,Math.round((Date.now()-t0)/60000)));save();sfx.win();flyDove();popWord("Amen !",C.rose);later(()=>render("discover",[h("div",{class:"result"},h("div",{class:"dv float",html:dove("flap")}),h("h1",{},"Amen."),h("p",{class:"muted"},"« Priez sans cesse. » 1 Thessaloniciens 5:17"),h("span",{class:"chip",style:"color:"+C.rose},ic("drop"),S.ptime+" minutes de prière avec Verset School")),B("Retour au guide",prayerGuide,"block",C.rose),B("Accueil",home,"ghost block")],true),900)},"block",C.rose)],true);
wakeOn();
every(()=>{if(left<=0)return;const n=Math.max(0,Math.ceil((end-Date.now())/1000));if(n===left)return;left=n;clock.lastChild.textContent=fmt(left);if(left===0){tone(784,.35,"sine",0,.08);tone(1046,.5,"sine",.2,.06);clock.lastChild.textContent="Temps écoulé";tdone.textContent=i<P.length-1?"Temps de cette étape écoulé. Passe à l'étape suivante quand tu veux.":"Temps écoulé. Termine par « Amen » quand tu veux."}},1000)}
const fmt=n=>Math.floor(n/60)+":"+String(n%60).padStart(2,"0");
function declarations(){render("discover",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:prayerGuide},ic("back")),h("h1",{},"Déclarations bibliques")),
 h("p",{class:"muted"},"Proclame ces versets à voix haute. Déclarer la Parole, c'est accorder tes paroles et ta foi avec ce que Dieu a déjà dit."),
 DECL.map(r=>{const v=all().find(x=>x.id===r);const c=colorOf(v);return h("section",{class:"hero",style:"--c:"+c},h("p",{class:"verse"},"« "+v.txt+" »"),h("p",{style:"font-weight:900"},v.ref+(v.ex?" (extrait)":"")),h("div",{class:"row"},listen(v),B("Je le proclame",e=>{good(e.currentTarget);/* on peut proclamer autant qu'on veut ; le point ne compte qu'une fois par verset et par jour (classements) */const dc=S.declp&&S.declp.d===day()?S.declp:{d:day(),r:[]};if(!dc.r.includes(v.ref)){dc.r.push(v.ref);S.declp=dc;reward(1)}},"white sm")))}),
 B("Retour au guide",prayerGuide,"ghost block")])}
function pbTop(back,label){return h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:back},ic("back")),h("p",{class:"kicker grow"},label))}
function pbHome(){SESSION=false;const done=S.pbd||{},tot=PB.reduce((n,t)=>n+t.v.length,0),nd=PB.reduce((n,t)=>n+t.v.filter(v=>done[v.r]).length,0);
render("discover",[pbTop(prayerGuide,"Guide de la prière"),
 h("section",{class:"hero",style:"--c:#B4318F"},h("div",{class:"deco",html:dove("slow")}),h("p",{class:"kicker"},"Prier avec la Bible"),h("h2",{style:"font-size:1.4rem"},"Appuie ta prière sur la Parole"),h("p",{},"Chercher Dieu, savoir qu'il entend, répondre à ses invitations, s'appuyer sur ses promesses, tenir ferme dans le combat."),bar(nd,tot,"#fff","Étapes déjà faites"),h("p",{class:"small"},nd+PW(" verset",nd)+PW(" prié",nd)+" sur "+tot)),
 journalItem(pbHome),
 h("button",{type:"button",class:"item pbrule",onclick:pbRule},h("span",{class:"sq",style:"background:var(--bad)"},ic("scale")),h("span",{class:"grow"},h("small",{},done._rule?"Lu ✓":"À lire en premier"),h("b",{},PB_RULE.t),h("small",{},"Les conditions qui accompagnent les promesses")),ic("back","rot")),
 h("section",{class:"card",style:"--c:#B4318F"},h("h2",{},"Comment prier avec un verset"),h("ol",{class:"todo"},PB_METHOD.map(([t,x])=>h("li",{},h("b",{},t+". "),x)))),
 h("div",{class:"grid2"},PB.map((t,k)=>{const n=t.v.filter(v=>done[v.r]).length;const b=h("button",{type:"button",class:"tile",style:"--c:"+t.c+(k===PB.length-1&&PB.length%2?";grid-column:1/-1":"")},n?h("span",{class:"badge"},n+"/"+t.v.length):null,ic(t.i),h("span",{},h("small",{},t.v.length+" versets"),h("br"),h("b",{},t.t)));b.onclick=()=>{sfx.tap();pbTheme(k)};return b})),
 B("Retour au guide",prayerGuide,"ghost block")])}
function pbRule(){const c="#C2410C",done=(S.pbd||{})._rule;
render("discover",[pbTop(pbHome,"À lire en premier"),
 h("section",{class:"hero",style:"--c:"+c},h("div",{class:"deco",html:dove("slow")}),h("h1",{},PB_RULE.t),h("p",{},PB_RULE.intro)),
 PB_RULE.pts.map(([t,x,ref])=>h("section",{class:"card"},h("h2",{style:"color:"+c},t),h("p",{},x),pq(ref,c))),
 h("section",{class:"card pbnote"},h("p",{class:"kicker"},"L'essentiel"),h("p",{},PB_RULE.note),pq("Marc 9:24",c)),
 done?h("span",{class:"chip",style:"color:var(--ok);justify-self:center"},ic("check"),"Lu"):B("J'ai compris · +5",e=>{S.pbd=S.pbd||{};if(S.pbd._rule)return;S.pbd._rule=1;reward(5);good(e.currentTarget);later(pbHome,900)},"block",c),
 B("Voir les thèmes",pbHome,"ghost block")])}
function pbTheme(k){const t=PB[k],c=t.c,done=S.pbd||{};
render("discover",[pbTop(pbHome,"Thème "+(k+1)+" sur "+PB.length),
 h("section",{class:"hero",style:"--c:"+c},h("div",{class:"deco",html:dove("slow")}),h("h1",{},t.t),h("p",{},t.intro)),
 t.id==="promesse"||t.id==="combat"?h("button",{type:"button",class:"item pbrule",onclick:pbRule},h("span",{class:"sq",style:"background:var(--bad)"},ic("scale")),h("span",{class:"grow"},h("b",{},"Pas une formule magique"),h("small",{},"Relis les conditions avant de t'appuyer sur ces versets")),ic("back","rot")):null,
 t.v.map(v=>{const mark=done[v.r]?h("span",{class:"chip",style:"color:var(--ok)"},ic("check"),"Prié"):B([ic("drop"),"J'ai prié avec"],e=>{S.pbd=S.pbd||{};if(S.pbd[v.r])return;S.pbd[v.r]=1;markPray();reward(2);good(e.currentTarget);const el=e.currentTarget;later(()=>el.replaceWith(h("span",{class:"chip",style:"color:var(--ok)"},ic("check"),"Prié")),500)},"sm",c);
  return h("section",{class:"card pbv"},pq(v.r,c),h("p",{},h("b",{style:"color:"+c},"Pour prier : "),v.h),v.k?h("div",{class:"pbk"},h("b",{},"À garder en tête : "),v.k):null,h("div",{class:"pbp",style:"--c:"+c},h("p",{class:"kicker",style:"color:"+c},"Je peux dire"),h("p",{class:"pbpt"},"« "+v.p+" »")),h("div",{class:"row"},listen({txt:PBV[v.r],ref:v.r}),mark))}),
 k<PB.length-1?B("Thème suivant : "+PB[k+1].t,()=>pbTheme(k+1),"block",PB[k+1].c):null,
 B("Tous les thèmes",pbHome,"ghost block")])}

/* ---------- découvrir ---------- */
function discover(cat="Tout",lim=10){SESSION=false;const nKnown=Object.keys(S.facts).length,list=FACTS.filter(f=>cat==="Tout"||f.cat===cat),today=FACTS[dayIndex()%FACTS.length];
const chips=h("div",{class:"chips"},["Tout",...Object.keys(FCOL)].map(k=>h("button",{type:"button","aria-pressed":String(k===cat),style:FCOL[k]?"--c:"+FCOL[k]:null,onclick:()=>discover(k)},FCOL[k]?h("i"):null,k)));
render("discover",[head("Découvrir",C.mint,h("span",{class:"chip",style:"color:"+C.mint},ic("bulb"),nKnown+"/"+FACTS.length)),discoverSeg("facts"),
 h("p",{class:"muted"},"Mots hébreux, grecs et araméens, histoire de la Bible, vie chrétienne. Touche « Je l'ai appris » pour gagner des points."),bar(nKnown,FACTS.length,C.mint,"Découvertes apprises"),chips,
 cat==="Tout"?factCard(today,"Le savais-tu ? · aujourd'hui"):null,
 /* les mots pas encore appris d'abord, par pages de 10 : une page moins longue à faire défiler */(()=>{const r0=list.filter(f=>cat!=="Tout"||f!==today),r=r0.filter(f=>!S.facts[f.id]).concat(r0.filter(f=>S.facts[f.id]));return [r.slice(0,lim).map(f=>factCard(f)),r.length>lim?B("Afficher plus ("+(r.length-lim)+(r.length-lim>1?" autres)":" autre)"),()=>{const y=scrollY;discover(cat,lim+10);scrollTo(0,y);focusNth("main article.fact",lim+(today&&cat==="Tout"?1:0))},"ghost block"):null]})()])}
function factCard(f,label){const c=FCOL[f.cat],known=S.facts[f.id];const b=B(known?[ic("check"),"Appris"]:"Je l'ai appris · +5",()=>{if(S.facts[f.id])return;S.facts[f.id]=1;reward(5);good(b);b.replaceChildren(ic("check"),"Appris");b.style.setProperty("--c","var(--ok)")},"sm",known?"var(--ok)":c);
return h("article",{class:"fact",style:"--c:"+c},h("span",{class:"tag"},label||f.cat),h("p",{class:"w"},f.word),f.orig?h("p",{class:"o",dir:"auto",lang:f.cat==="Grec"?"grc":"he"},f.orig):null,h("p",{},f.text),f.ref&&REFTXT[f.ref]?h("details",{class:"more"},h("summary",{},"Lire "+f.ref+" dans la Segond"),h("p",{class:"verse",style:"font-size:1.02rem"},"« "+REFTXT[f.ref]+" »")):null,h("div",{class:"row",style:"justify-content:space-between"},refLink(f.ref,c)||h("span"),b))}

/* ---------- progrès ---------- */
/* Verset School Plus : aperçu seulement (aucun paiement). Mesure l'intérêt des testeurs de façon anonyme. */
const PLUS_FREE=["Les 301 versets, leur contexte et la séance du jour","La voix d'Étienne sur chaque verset","Les révisions au bon moment","Les jeux, le quiz et « Prier avec la Bible »","Réciter à voix haute, le journal de prière et le verset mystère du jour"];
const PLUS_IN=[["play","Mode écoute, tous les thèmes","Les versets lus à la suite, en musique. Un thème reste gratuit."],["users","Duels illimités","Défie tes amis autant que tu veux, dans les 9 jeux."],["church","Espace responsable de groupe","Suis la progression de ton groupe d'église."],["star","Thèmes de couleurs en plus","Personnalise l'appli à ton goût."],["heart","Verset School Junior · en préparation","L'appli pour les enfants de 3 à 9 ans, incluse dès sa sortie."]];
const PLUS_PRICES=[["mois","2,99 €","par mois",""],["an","19,99 €","par an","Le plus avantageux"],["famille","29,99 €","par an, jusqu'à 5 personnes","Famille"],["vie","59 €","une seule fois","Accès à vie"],["eglise","49 €","par an, pour une église","Jusqu'à 30 personnes"]];
function plusItem(){return h("button",{type:"button",class:"item",onclick:()=>{sfx.tap();plusScreen()}},h("span",{class:"sq",style:"background:"+C.sun},ic("star")),h("span",{class:"grow"},h("b",{},"Verset School Plus · bientôt"),h("small",{},"Des options en plus. La Parole reste gratuite.")),ic("back","rot"))}
function plusScreen(){track("plus-vu","Plus : écran vu");const from=tab,back=()=>from==="me"?me():home(),out=h("div",{});
 const choice=S.plusPick||null;
 render(from,[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:back},ic("back")),h("h1",{},"Verset School Plus")),
  h("section",{class:"hero",style:"--c:"+C.sun},h("p",{class:"kicker"},"Bientôt disponible"),h("h2",{style:"font-size:1.4rem"},"Va plus loin, à ton rythme"),h("p",{},"Rien n'est payant pour l'instant. Dis-nous ce qui t'intéresse.")),
  h("section",{class:"card"},h("h2",{},"Toujours gratuit"),h("div",{class:"stack",style:"gap:8px"},PLUS_FREE.map(t=>h("p",{style:"display:grid;grid-template-columns:auto 1fr;gap:8px;align-items:start;margin:0"},h("span",{style:"color:var(--ok)"},ic("check")),h("span",{},t))))),
  h("h2",{},"Inclus dans Plus"),
  h("div",{class:"stack"},PLUS_IN.map(([i,t,d])=>h("div",{class:"item",style:"cursor:default"},h("span",{class:"sq",style:"background:"+C.grape},ic(i)),h("span",{class:"grow"},h("b",{},t),h("small",{},d))))),
  h("h2",{},"Prix prévus"),h("p",{class:"muted small"},"Touche la formule que tu choisirais. Rien ne sera payé."),h("p",{class:"muted small"},"7 jours d'essai gratuit sur les abonnements. Des prix adaptés sont prévus pour l'Afrique francophone."),
  h("div",{class:"stack"},PLUS_PRICES.map(([id,pr,per,tag])=>h("button",{type:"button",class:"item","aria-pressed":String(choice===id),style:choice===id?"border-color:"+C.sun+";box-shadow:0 0 0 2px "+C.sun:"",onclick:()=>{S.plusPick=id;save();track("plus-choix-"+id,"Plus : formule "+id);toast("Merci, c'est noté !");plusScreen()}},h("span",{class:"grow"},h("b",{class:"nowrap",style:"font-size:1.15rem"},pr),h("small",{},per)),tag?h("span",{class:"chip",style:"color:var(--sun-t)"},tag):null,choice===id?ic("check"):null))),
  h("details",{class:"card more"},h("summary",{},h("b",{},"La formule Famille, la formule Église : qui a accès à quoi ?")),
   h("p",{style:"margin-top:10px"},h("b",{},"Famille"),". Un parent paie pour tout le foyer, jusqu'à 5 personnes. Chacun a Plus sur son propre téléphone, et Verset School Junior pour les enfants dès sa sortie."),
   h("p",{},h("b",{},"Église"),". Le pasteur ou un responsable paie une fois par an pour toute l'église :"),
   h("ul",{class:"plain"},h("li",{},"Il reçoit un code d'église à partager, par exemple dans le groupe WhatsApp."),h("li",{},"Jusqu'à 30 membres entrent ce code : chacun a Plus sur son propre téléphone, sans rien payer."),h("li",{},"Le responsable a en plus l'espace de groupe : le verset de la semaine, le quiz et le classement de la semaine."),h("li",{},"Chacun garde ses progrès sur son téléphone. Le groupe voit seulement le prénom et les résultats de la semaine."),h("li",{},"Plus de 30 personnes : une formule sur demande.")),
   h("p",{class:"muted small"},"Les membres qui ne rejoignent pas avec le code gardent l'appli gratuite, comme tout le monde.")),
  h("section",{class:"card"},h("h2",{},"Ça t'intéresse ?"),h("p",{class:"muted small"},S.plusYes?"Merci, ta réponse est notée. Plus n'est pas encore disponible.":"Ta réponse nous aide à décider. Elle est anonyme."),
   S.plusYes?null:h("div",{class:"row",style:"gap:8px"},B("Oui, ça m'intéresse",()=>{S.plusYes=true;save();track("plus-interesse","Plus : intéressé");good(out);plusScreen()},"sm",C.sun),B("Pas pour moi",()=>{track("plus-non","Plus : pas intéressé");toast("Merci pour ta réponse.");back()},"ghost sm")),out)])}
/* Accueil : « Prier avec la Bible » mis en avant sur une ligne */
function pbLine(){const done=S.pbd||{},tot=PB.reduce((n,t)=>n+t.v.length,0),nd=PB.reduce((n,t)=>n+t.v.filter(v=>done[v.r]).length,0);
 return h("button",{type:"button",class:"item pbentry",onclick:()=>{sfx.tap();pbHome()}},h("span",{class:"sq",style:"background:#B4318F"},ic("drop")),h("span",{class:"grow"},h("b",{},"Prier avec la Bible"),h("small",{},nd?nd+" sur "+tot+" versets priés":"Appuie ta prière sur la Parole")),ic("back","rot"))}
/* Accueil : bouclier gagné ou utilisé */
function shieldNote(){const t=S.shieldNote;if(!t)return null;const used=String(t).indexOf("used:")===0,m=used?+String(t).slice(5):0;
 const c=h("section",{class:"card shnote",role:"status"},h("span",{class:"sq",style:"background:"+C.sky},ic("shield")),h("div",{class:"grow"},h("b",{},used?"Ton bouclier a protégé ta série":"Bouclier gagné !"),h("p",{class:"muted small",style:"margin:2px 0 0"},used?(m>1?m+" jours oubliés, ta flamme continue.":"Un jour oublié, ta flamme continue."):"Si tu oublies un jour, il protégera ta flamme tout seul.")),h("button",{type:"button",class:"x","aria-label":"Fermer",onclick:()=>{delete S.shieldNote;save();c.remove()}},ic("x")));return c}

/* ---------- Mode écoute : les versets d'un thème lus à la suite, sur la musique de louange ---------- */
const LISTEN_OPEN=true; /* pendant le test, tous les thèmes sont offerts ; sinon seul le premier est gratuit */
let LP=null;
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&LP&&LP.on&&LP.wake)LP.wake()});
const listenThemes=()=>{const m={};all().filter(kidsOK).forEach(v=>{(m[v.th]=m[v.th]||[]).push(v)});return Object.keys(m).map(t=>[t,m[t]])};
function listenLine(){return h("button",{type:"button",class:"item",style:"border-color:color-mix(in srgb,"+C.sky+" 45%,var(--line))",onclick:()=>{sfx.tap();listenHome()}},h("span",{class:"sq",style:"background:"+C.sky},ic("sound")),h("span",{class:"grow"},h("b",{},"Mode écoute"),h("small",{},"Les versets lus à la suite, en musique")),ic("back","rot"))}
function listenHome(){const th=listenThemes();
 render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>home()},ic("back")),h("h1",{},"Mode écoute")),
  h("p",{class:"muted"},"Choisis un thème : les versets sont lus l'un après l'autre, sur une musique de louange douce. En voiture, en marchant ou avant de dormir."),
  LISTEN_OPEN?h("p",{class:"muted small"},"Pendant le test, tous les thèmes sont offerts. Ensuite, un thème restera gratuit et les autres feront partie de Verset School Plus."):null,
  h("div",{class:"stack"},th.map(([t,vs],k)=>{const free=k===0||t==="Mes versets",open=free||LISTEN_OPEN;
   const b=h("button",{type:"button",class:"item"},h("span",{class:"sq",style:"background:"+(THEMES[t]||C.sky)},ic(open?"play":"star")),h("span",{class:"grow"},h("b",{},TL(t)),h("small",{},vs.length+(PLN(vs.length)?" versets":" verset")),h("span",{class:"lbadge"+(free?" free":"")},free?"Gratuit":(LISTEN_OPEN?"Plus · offert":"Plus"))));
   b.onclick=()=>{sfx.tap();if(open)listenPlay(t,vs);else plusScreen()};return b}))])}
function listenPlay(t,vs,start=0){const c=THEMES[t]||C.sky;
 const P={i:start,on:false,tok:0,tm:0,fin:false,wl:null,a:new Audio()};try{P.a.preservesPitch=true}catch(e){}
 const cnt=h("p",{class:"kicker"}),txt=h("p",{class:"verse"}),ref=h("p",{style:"font-weight:900"});
 const playB=h("button",{type:"button",class:"lsplay","aria-label":"Lecture"},ic("play"));
 const prevB=h("button",{type:"button","aria-label":"Verset précédent"},ic("back")),nextB=h("button",{type:"button","aria-label":"Verset suivant"},ic("back","rot"));
 const repB=h("button",{type:"button",class:"chip lsrep","aria-pressed":String(!!S.lrep)},ic("check"),"Répéter chaque verset 2 fois");
 const alive=()=>LP===P&&document.body.contains(playB);
 const wake=async()=>{try{if(navigator.wakeLock&&(!P.wl||P.wl.released)){P.wl=await navigator.wakeLock.request("screen");if(!P.on||!alive()){P.wl.release();P.wl=null}}}catch(e){}};
 const relWake=()=>{try{if(P.wl)P.wl.release()}catch(e){}P.wl=null};
 const duck=low=>{if(!PAD.on||PAD.mode!=="file"||!PAD.setV)return;clearInterval(PAD.fade);const to=low?.2:.42;PAD.fade=setInterval(()=>{const v=PAD.getV(),d=to-v;if(Math.abs(d)<=.03){PAD.setV(to);clearInterval(PAD.fade)}else PAD.setV(v+Math.sign(d)*.03)},60)};
 const ms=()=>{if(!("mediaSession" in navigator))return;try{const v=vs[P.i];navigator.mediaSession.metadata=new MediaMetadata({title:v.ref,artist:"Verset School",album:TL(t)});
  [["previoustrack",()=>jump(-1)],["nexttrack",()=>jump(1)],["pause",()=>{if(P.on)play()}],["play",()=>{if(!P.on)play()}]].forEach(([a,f])=>navigator.mediaSession.setActionHandler(a,f))}catch(e){}};
 const show=()=>{const v=vs[P.i];cnt.textContent=TL(t)+" · "+(P.i+1)+"/"+vs.length;txt.textContent=v.txt;ref.textContent=v.ref+(v.ex?" (extrait)":"");
  playB.replaceChildren(ic(P.on?"pause":"play"));playB.setAttribute("aria-label",P.on?"Pause":"Lecture");prevB.disabled=P.i===0;nextB.disabled=P.i>=vs.length-1;ms()};
 const say=(v,cb)=>{const k=++P.tok,end=()=>{if(k===P.tok&&alive()&&P.on)cb()},fail=()=>{if(k===P.tok&&alive()&&P.on){P.on=false;halt();show();relWake();padStop(1)}};
  if(voiced(v)){const a=P.a;let fb=false;/* une seule voix de secours par verset : l'erreur du fichier et le refus de play() arrivent souvent tous les deux */const back=()=>{if(fb||k!==P.tok)return;fb=true;ttsSay(v,1,end,fail)};a.onended=end;a.onerror=()=>{a.onerror=null;back()};a.src="audio/"+vslug(v.ref)+".mp3";VA=a;audGuard(a,()=>k===P.tok&&P.on&&!fb,back);const pr=a.play();if(pr&&pr.catch)pr.catch(e=>{if(e&&e.name!=="AbortError")back()})}
  else ttsSay(v,1,end,fail)};
 const step=()=>{if(!alive()||!P.on)return;const v=vs[P.i];show();let again=!!S.lrep;
  const once=()=>{duck(true);say(v,()=>{duck(false);if(again){again=false;P.tm=setTimeout(()=>{if(alive()&&P.on)once()},1500);return}
   P.tm=setTimeout(()=>{if(!alive()||!P.on)return;if(P.i<vs.length-1){P.i++;step()}else{P.on=false;P.fin=true;show();relWake();padStop(4);toast("Fin du thème. Que la Parole demeure en toi !",2600)}},2500)})};once()};
 const halt=()=>{P.tok++;clearTimeout(P.tm);stopSpeech();try{P.a.pause()}catch(e){}};
 const play=()=>{if(P.on){P.on=false;halt();show();relWake();padStop(1);return}
  P.on=true;if(P.fin){P.i=0;P.fin=false}if(!P.used){P.used=true;track("ecoute-lancee","Mode écoute : lancé")}padStart();wake();step()};
 const jump=d=>{const n=P.i+d;if(n<0||n>=vs.length)return;halt();P.i=n;P.fin=false;if(P.on)step();else show()};
 P.stop=()=>{P.on=false;halt();relWake();try{if("mediaSession" in navigator){navigator.mediaSession.metadata=null;["previoustrack","nexttrack","pause","play"].forEach(a=>navigator.mediaSession.setActionHandler(a,null))}}catch(e){}};P.wake=wake;
 playB.onclick=()=>{sfx.tap();play()};prevB.onclick=()=>jump(-1);nextB.onclick=()=>jump(1);
 repB.onclick=()=>{S.lrep=!S.lrep;save();repB.setAttribute("aria-pressed",String(S.lrep))};
 render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:()=>listenHome()},ic("back")),h("h1",{class:"grow"},"Mode écoute"),musicBtn()),
  h("section",{class:"hero lshero",style:"--c:"+c},cnt,txt,ref),
  h("div",{class:"lsctl",style:"--c:"+c},prevB,playB,nextB),
  h("div",{class:"row",style:"justify-content:center"},repB),
  h("p",{class:"muted small",style:"text-align:center"},"Garde l'appli ouverte pendant l'écoute : l'écran reste allumé.")]);
 LP=P;show()}
/* Accueil : une seule carte pour tout ce qui se fait à plusieurs */
function togetherCard(){const t=(i,c,title,sub,f)=>h("button",{type:"button",class:"tile",style:"--c:"+c+";min-height:104px",onclick:()=>{sfx.tap();f()}},ic(i),h("b",{},title),h("small",{},sub));
 return h("section",{class:"card"},h("h2",{},"Ensemble"),groupTeaser(),ONLINE?h("div",{style:"margin-top:10px"},friendsTeaser()):null,h("div",{class:"grid2",style:"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"},t("ext",C.sky,"Inviter un ami","Partager l'appli",inviteScreen),t("users",C.grape,"Défier un ami","Mêmes questions, qui gagne ?",()=>duelHome())))}
function inviteScreen(){render("home",[h("div",{class:"top"},h("button",{type:"button",class:"btn ghost sm","aria-label":"Retour",onclick:home},ic("back")),h("h1",{},"Inviter un ami")),inviteCard()])}
/* Plus : présenté une seule fois, à la fin de la 3e séance terminée ; ensuite dans Progrès › Réglages */
function plusPop(){if(S.plusPop||Object.keys(S.sess||{}).length<3)return;
 setTimeout(()=>{if(S.plusPop||document.querySelector(".pluspop"))return;S.plusPop=true;save();track("plus-fenetre","Plus : fenêtre vue");
  const close=()=>d.remove();
  const d=h("div",{class:"pluspop",role:"dialog","aria-modal":"true","aria-labelledby":"plust","aria-describedby":"plusd",style:"position:fixed;inset:0;z-index:60;background:rgba(10,12,35,.55);display:flex;align-items:center;justify-content:center;padding:18px"},
   h("div",{class:"card",style:"max-width:360px;width:100%;text-align:center;position:relative"},
    h("button",{type:"button",class:"x","aria-label":"Fermer",style:"position:absolute;right:10px;top:10px",onclick:close},ic("x")),
    h("span",{class:"sq",style:"background:"+C.sun+";margin:4px auto 0"},ic("star")),
    h("h2",{id:"plust"},"Bientôt : Verset School Plus"),
    h("p",{class:"muted small",id:"plusd"},"Le mode écoute sur tous les thèmes, les duels illimités et d'autres options. La Parole reste gratuite."),
    B("Voir ce qui est prévu",()=>{close();plusScreen()},"block",C.sun),
    h("button",{type:"button",class:"link",onclick:close},"Plus tard")));
  d.addEventListener("click",e=>{if(e.target===d)close()});document.body.append(d)},1800)}
/* Inviter un ami : menu de partage du téléphone, ou copie du message en secours */
const APP_URL="https://verset-school-app.github.io/Verset-school/";
const INVITE_TXT="Je te partage Verset School : une appli gratuite pour apprendre la Bible par cœur, un verset à la fois. "+APP_URL;
function inviteCard(){const out=h("div",{});
 const go=async()=>{sfx.tap();try{if(navigator.share){await navigator.share({title:"Verset School",text:INVITE_TXT,url:APP_URL});return}}catch(e){if(e&&e.name==="AbortError")return}copy(INVITE_TXT,out)};
 return h("section",{class:"card"},h("h2",{},"Inviter un ami"),h("p",{class:"muted small"},"Envoie-lui le lien de l'appli. Elle est gratuite et fonctionne sans compte."),B([ic("ext"),"Partager le lien"],go,"block",C.sky),out,
  h("details",{class:"more"},h("summary",{},"Comment l'installer"),h("p",{class:"small"},"Android : ouvre le lien dans Chrome, puis menu ⋮ et « Ajouter à l'écran d'accueil »."),h("p",{class:"small"},"iPhone : ouvre le lien dans Safari, puis bouton Partager et « Sur l'écran d'accueil »."))) }
/* le message « Copié ! » est annoncé (zone d'état), et la zone de secours porte un nom générique : on copie aussi des liens et des résultats */
function copy(text,out,lbl){if(!out.getAttribute("aria-live"))out.setAttribute("aria-live","polite");const fail=()=>{out.replaceChildren(h("p",{},"Copie ce texte :"),h("textarea",{id:"copybox",rows:"4",readonly:"","aria-label":lbl||"Texte à copier"},text))};try{navigator.clipboard.writeText(text).then(()=>{out.textContent="Copié ! Colle-le dans ta messagerie.";good(out)},fail)}catch(e){fail()}}
/* Progrès en 3 onglets : Bilan (où j'en suis), Badges (récompenses), Réglages */
let ME_VIEW="bilan";
function me(view){if(typeof view==="string")ME_VIEW=view;const V=ME_VIEW;SESSION=false;const week=[...Array(7)].map((_,k)=>{const d=day(k-6);return{d,n:S.log.filter(x=>x.d===d).length}}),max=Math.max(1,...week.map(x=>x.n)),m=mastered();
const BADGES=badges();
const pn=h("input",{id:"pname2",autocapitalize:"words",maxlength:"20",placeholder:"Ton prénom","aria-label":"Mon prénom",autocomplete:"given-name",value:S.name||null}),o1=h("div",{}),o2=h("div",{}),inp=h("textarea",{id:"restore",rows:"3",placeholder:"Colle ici ton code de sauvegarde","aria-label":"Code de sauvegarde"});
const tg=h("button",{type:"button",class:"tg",role:"switch","aria-checked":String(!!S.sound),"aria-label":"Sons"});tg.onclick=()=>{S.sound=!S.sound;save();tg.setAttribute("aria-checked",String(S.sound));sfx.ok()};
const won=BADGES.filter(b=>b[3]).length,nextB=BADGES.find(b=>!b[3]);
const seg=h("div",{class:"seg s3",role:"group","aria-label":"Sections de Progrès"},[["bilan","Bilan"],["badges","Badges "+won+"/"+BADGES.length],["reglages","Réglages"]].map(([m,l])=>h("button",{type:"button","aria-pressed":String(m===V),onclick:()=>{sfx.tap();me(m)}},l)));
const views={
 bilan:()=>[
 h("div",{class:"grid3 stats"},[[streak(),PLN(streak())?"jours de suite":"jour de suite",C.coral,"flame"],[m,PLN(m)?"versets maîtrisés":"verset maîtrisé",C.grape,"star"],[xp(),[PLN(xp())?"points":"point",h("br"),"niveau "+level()],C.sun,"bolt"]].map(([n,l,c,i])=>h("div",{class:"tile",style:"--c:"+c},ic(i),h("b",{},String(n)),h("small",{},l)))),
 h("button",{type:"button",class:"link",style:"justify-self:center",onclick:explain},"À quoi servent la flamme, les points et les étoiles ?"),
 growth(),journalItem(()=>me("bilan")),
 h("section",{class:"card"},h("h2",{},"Ta semaine"),(()=>{const tot=week.reduce((a,x)=>a+x.n,0),td=(week.find(x=>x.d===day())||{n:0}).n;return h("p",{class:"sr-only"},tot?T("Cette semaine : ")+tot+" "+T(PLN(tot)?"exercices":"exercice")+T(", dont ")+td+T(" aujourd'hui."):T("Aucun exercice cette semaine pour l'instant."))})(),h("div",{class:"week","aria-hidden":"true"},week.map(x=>h("div",{class:x.d===day()?"today":null},h("b",{style:x.n?"color:var(--fg)":"opacity:.35"},x.n?String(x.n):"·"),h("span",{},h("i",{style:"height:"+Math.max(4,x.n/max*100)+"%"+(x.d===day()?";background:"+C.coral:"")})),wkday(x.d)))),week.every(x=>!x.n)?h("p",{class:"muted small",style:"margin:0","aria-hidden":"true"},"Aucun exercice cette semaine pour l'instant. Un seul suffit pour lancer ta courbe."):null),
 nextB?h("button",{type:"button",class:"item",onclick:()=>me("badges")},h("span",{class:"sq",style:"background:"+C.sun},ic(nextB[2])),h("span",{class:"grow"},h("b",{},"Prochain badge : "+nextB[0]),h("small",{},nextB[1])),ic("back","rot")):null,
  h("h2",{},"Défis"),challenges(),
  notesList(),
  h("section",{class:"card"},h("h2",{},"Ton avis compte"),h("p",{class:"muted small"},"Version test : dis-nous ce qui va et ce qui bloque."),B("Copier un modèle d'avis",()=>copy("Mon avis sur Verset School\nCe que j'ai aimé : \nLà où j'ai été bloqué : \nUne erreur vue dans un verset ou une question : \nJe reviendrais demain ? ",o1),"sm",C.grape),h("a",{class:"btn ghost sm",href:"mailto:witnessfactory.brand@gmail.com?subject="+encodeURIComponent("Avis sur Verset School")+"&body="+encodeURIComponent("Ce que j'ai aimé : \n\nLà où j'ai été bloqué : \n\nUne erreur vue dans un verset ou une question : \n\nJe reviendrais demain ? \n\nTéléphone utilisé : ")},"Envoyer mon avis par e-mail"),h("p",{class:"muted small"},"Adresse : witnessfactory.brand@gmail.com"),o1),],
 badges:()=>[h("p",{class:"muted small"},won?"Bravo : "+won+PW(" badge",won)+(LANG==="es"?(won>1?" ganadas":" ganada"):PW(" gagné",won))+". Les badges grisés restent à gagner.":"Les badges se gagnent en apprenant, en jouant et en revenant chaque jour."),
  h("div",{class:"badges"},BADGES.map(([n,d,i,ok])=>h("div",{class:"bdg"+(ok?" won":"")},h("span",{class:"md"},ic(i)),h("b",{},n),d)))],
 reglages:()=>[plusItem(),h("h2",{},"Langue"),h("section",{class:"card"},langPick(()=>me("reglages"))),h("h2",{},"Rappel"),remindCard(),
  h("h2",{},"Apparence"),lookCard(),
  h("h2",{},"Profil"),h("section",{class:"card"},h("p",{style:"font-weight:800"},"Mon prénom"),h("p",{class:"muted small"},"Affiché à l'accueil et prérempli dans les groupes."),pn,B("Enregistrer",()=>{const v=capName(pn.value);if(!v){toast("Indique ton prénom.");oops(pn,false);return}S.name=v;save();toast("Prénom enregistré.");me()},"ghost sm")),h("section",{class:"card"},h("p",{style:"font-weight:800"},"Objectif du jour"),h("div",{class:"chips"},[1,3,5].map(g=>h("button",{type:"button","aria-pressed":String(S.goal===g),style:"--c:"+C.sun,onclick:()=>{S.goal=g;save();me()}},g+" par jour"))),h("div",{class:"switch"},h("span",{},"Sons et effets"),tg),h("button",{type:"button",class:"link",style:"justify-self:start;padding-left:0",onclick:()=>welcome(0)},"Revoir la présentation")),kidsCard(),
  typeof accountCard==="function"?accountCard():null,h("section",{class:"card"},h("h2",{},"Sauvegarde"),h("p",{class:"muted small"},S.on&&S.on.em?"Ton compte sauvegarde déjà tes progrès. Ce code reste une copie de secours.":"Ta progression reste sur ce téléphone. Copie ton code pour la retrouver ailleurs."),B("Copier mon code",()=>copy(JSON.stringify(S,(k,v)=>k==="on"&&v&&typeof v==="object"?undefined:v),o2,"Mon code de sauvegarde"),"ghost sm"),inp,B("Restaurer",e=>{let d;try{const cut=t=>{const i=t.indexOf("{"),j=t.lastIndexOf("}");if(i<0||j<i)throw 0;return JSON.parse(t.slice(i,j+1))};try{d=cut(inp.value)}catch(y){d=cut(inp.value.replace(/[“”„]/g,'"'))}if(inp.value.length>3e6||!d||typeof d!=="object"||Array.isArray(d)||!Array.isArray(d.log)||!Array.isArray(d.mine))throw 0}catch(x){o2.textContent="Ce code n'est pas valide. Copie-le en entier, sans rien changer.";oops(inp,false);return}
   const btn=e&&e.currentTarget||e&&e.target&&e.target.closest("button");
   if(S.log.length&&!(btn&&btn.dataset.sure)){if(btn){btn.dataset.sure="1";btn.textContent=T("Toucher encore pour remplacer ma progression")}o2.textContent=T("Ta progression actuelle sur ce téléphone sera remplacée par celle du code (")+d.log.length+T(" réponses).");return}
   S=Object.assign(S,cleanBackup(d));fixS();save();applyLook();me();toast("Progression restaurée.")},"ghost sm"),o2),
  h("p",{class:"muted small",style:"text-align:center"},"Versets : Louis Segond 1910. Les liens ouvrent BibleGateway."),h("p",{class:"muted small",style:"text-align:center"},"Pour améliorer Verset School, l'appli compte des visites et des retours de façon anonyme (GoatCounter, sans cookie). Ta progression reste sur ton téléphone."),h("p",{class:"small legal",style:"text-align:center;display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center"},[["confidentialite","Politique de confidentialité"],["conditions","Conditions d'utilisation"],["mentions","Mentions légales"],["credits","Crédits"]].map(([f,t])=>h("a",{href:f+".html?lang="+LANG,target:"_blank",rel:"noopener"},T(t))))]};
render("me",[head("Progrès",C.sun),seg,views[V]?views[V]():views.bilan()]);if(V==="reglages")enterFlow(pn.closest("section"))}

window.addEventListener("load",trackReturn);
/* Réseau perdu ou retrouvé : on le dit simplement */
window.addEventListener("offline",()=>toast("Hors connexion : tes versets, tes jeux et tes progrès restent disponibles.",3500));
window.addEventListener("online",()=>toast("Connexion retrouvée.",2000));
/* Bouton retour : demander confirmation avant de quitter l'appli */
let leaving=false;
function askQuit(){if(document.querySelector(".quitdlg"))return;const d=h("div",{class:"quitdlg",role:"alertdialog","aria-modal":"true","aria-labelledby":"quitt","aria-describedby":"quitd",style:"position:fixed;inset:0;z-index:60;background:rgba(10,12,35,.55);display:flex;align-items:center;justify-content:center;padding:18px"},h("div",{class:"card",style:"max-width:360px;width:100%;text-align:center"},h("h2",{id:"quitt"},"Tu veux quitter Verset School ?"),h("p",{class:"muted small",id:"quitd"},"Ta progression reste enregistrée sur ce téléphone."),B("Rester",()=>d.remove(),"block",C.grape),h("button",{type:"button",class:"link",onclick:()=>{const n=trapped?2:1;trapped=false;leaving=true;d.remove();history.go(-n);setTimeout(()=>{if(leaving){leaving=false;toast("Pour quitter, ferme l'appli depuis ton téléphone.")}},700)}},"Quitter")));d.addEventListener("click",e=>{if(e.target===d)d.remove()});document.body.append(d)}
/* Chrome ignore une entrée d'historique créée sans geste de l'utilisateur, puis laisse sortir de l'appli au retour.
   L'entrée « piège » n'est donc créée que pendant un geste (toucher relâché, clic, touche), jamais dans l'événement retour. */
let trapped=false;
function armTrap(){if(trapped||leaving)return;trapped=true;history.pushState({vs:1},"")}
window.addEventListener("pointerup",armTrap,{passive:true});
window.addEventListener("click",armTrap);
window.addEventListener("keydown",armTrap);
function closeDlg(){const dlg=[...document.querySelectorAll('[aria-modal="true"]')].pop();if(!dlg)return false;if(dlg.classList.contains("quitdlg")){dlg.remove();return true}const c=dlg._close;if(typeof c==="function")c();else dlg.remove();return true}
window.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(closeDlg()){e.preventDefault();return}const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))){t.blur();return}if(document.querySelector(".sheet,.splash,[class*=splash]"))return;const bk=document.querySelector("main .top > button:first-child:not(.logo)")||document.querySelector("main .fbar > .x");if(bk){e.preventDefault();bk.click()}});
/* Fenêtres : le focus entre dans la fenêtre, y reste avec Tab, puis revient où il était à la fermeture. */
const FOCQ='button:not([disabled]),[href],input:not([disabled]),textarea,select,[tabindex]:not([tabindex="-1"])';
const topDlg=()=>[...document.querySelectorAll('[aria-modal="true"]')].pop();
window.addEventListener("keydown",e=>{if(e.key!=="Tab")return;const d=topDlg();if(!d)return;const f=[...d.querySelectorAll(FOCQ)].filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1],cur=document.activeElement;
 if(!d.contains(cur)){e.preventDefault();(e.shiftKey?z:a).focus()}else if(e.shiftKey&&cur===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&cur===z){e.preventDefault();a.focus()}});
let lastFoc=null;document.addEventListener("focusin",e=>{if(!e.target.closest||!e.target.closest('[aria-modal="true"]'))lastFoc=e.target});
/* clavier du téléphone ouvert : la barre du bas se retire pour ne pas cacher le champ où l'on écrit */
const isField=t=>t&&t.matches&&t.matches('textarea,input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit]),[contenteditable="true"]');
document.addEventListener("focusin",e=>{if(isField(e.target))document.body.classList.add("typing")});
document.addEventListener("focusout",e=>{if(isField(e.target))setTimeout(()=>{if(!isField(document.activeElement))document.body.classList.remove("typing")},60)});
new MutationObserver(ms=>{for(const m of ms){for(const n of m.addedNodes)if(n.nodeType===1&&n.getAttribute("aria-modal")==="true"){n._back=n.contains(document.activeElement)?lastFoc:document.activeElement;requestAnimationFrame(()=>{if(n.isConnected&&!n.contains(document.activeElement)){const f=[...n.querySelectorAll(FOCQ)].find(x=>!x.classList.contains("x"))||n.querySelector(FOCQ);if(f)f.focus()}})}
 for(const n of m.removedNodes)if(n.nodeType===1&&n._back){const b=n._back;n._back=null;setTimeout(()=>{if(!topDlg()&&b.isConnected&&!document.querySelector("main").contains(document.activeElement)&&document.activeElement===document.body)b.focus({preventScroll:true})},0)}}}).observe(document.body,{childList:true});
/* Tablette ou ordinateur avec clavier : A-F ou 1-6 pour répondre, flèches pour le verset d'avant / d'après. */
document.addEventListener("keydown",e=>{if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;if(document.querySelector('[aria-modal="true"],.sheet'))return;
 const k=e.key.toLowerCase(),n="abcdef".indexOf(k)>=0?"abcdef".indexOf(k):"123456".indexOf(k);
 if(n>=0&&k.length===1){const o=[...document.querySelectorAll("main .opts .opt")][n];if(o&&!o.disabled){e.preventDefault();o.click()}return}
 if(e.key==="ArrowLeft"||e.key==="ArrowRight"){const d=e.key==="ArrowRight";const b=document.querySelector("main .vnav."+(d?"next":"prev"))||[...document.querySelectorAll("main .lnav")][d?1:0];if(b){e.preventDefault();b.click()}}});
/* Retour du téléphone : ferme d'abord une fenêtre ouverte, puis revient à l'écran précédent (comme la flèche ‹ en haut), sinon à l'accueil. */
window.addEventListener("popstate",()=>{if(leaving)return;trapped=false;
 if(closeDlg())return;
 const bk=!SESSION&&(document.querySelector("main .top > button:first-child:not(.logo)")||document.querySelector("main .fbar > .x"));if(bk){bk.click();return}
 if(tab!=="home"||SESSION){SESSION=false;home();return}askQuit()});
/* Écran d'accueil animé d'environ 10 s, avec un « Le savais-tu ? » ; il ne se ferme pas au toucher */
function splash(){
 const first=!(S.seen||S.log.length),DUR=10000;
 const f1=pick(FACTS),letters=[..."Verset School"].map((c,i)=>h("span",{class:"sl",style:"--i:"+i},c===" "?"\u00a0":c));
 const fact=h("div",{class:"sp-fact"},h("p",{class:"sp-tag"},"Le savais-tu ?"),h("p",{class:"sp-word"},f1.word),h("p",{class:"sp-text"},f1.text));
 let tm2=0,done=false,el=null;
 const close=()=>{if(done)return;done=true;clearTimeout(tm2);el.animate([{opacity:1},{opacity:0}],{duration:350,fill:"forwards"}).onfinish=()=>el.remove()};
 const bar=h("i",{});
 el=h("div",{class:"splash",role:"dialog","aria-label":"Verset School, chargement","aria-busy":"true"},
  h("div",{class:"sp-dove float",html:dove("flap")}),
  h("h1",{class:"sp-title"},letters),
  h("p",{class:"sp-motto"},"Apprends la Parole, garde-la, prie avec elle."),
  fact,
  h("div",{class:"sp-bar"},bar),
  h("small",{class:"sp-skip"},"Verset School se prépare… Touche pour passer"));
 el.addEventListener("click",close);
 document.body.append(el);const pb=document.getElementById("preboot");if(pb)pb.remove();
 bar.animate([{width:"0%"},{width:"100%"}],{duration:DUR,fill:"forwards",easing:"linear"});
 tm2=setTimeout(close,DUR);
}
/* Lien de duel, de groupe ou d'ami ouvert alors que l'appli est déjà ouverte : on l'applique. */
/* raccourcis de l'icône (appui long sur Android, voir manifest.json) */
const SHORT={"#mystere":()=>mystery(),"#jeux":()=>games(),"#prier":()=>pbHome(),"#journal":()=>openJournal(home)};
window.addEventListener("hashchange",()=>{if(/^#(duel|live|groupe|ami)-/.test(location.hash))location.reload();else if(Object.hasOwn(SHORT,location.hash))SHORT[location.hash]()});
const hm=(location.hash||"").match(/^#duel-([A-Z0-9]{4})-(\d{1,2})(?:-([a-z0-9]{2,3}(?:\.\d{1,2})?))?$/);
const lm=(location.hash||"").match(/^#live-([A-Z0-9]{4})$/);
const gm=(location.hash||"").match(/^#groupe-([A-Z0-9]{4})(?:-([A-Za-z0-9%._~'()!*-]{1,400}))?$/);
const am=(location.hash||"").match(/^#ami-([A-Z0-9]{6})$/);
applyLook();splash();if(ONLINE&&S.on&&S.on.code)oLiveStart();if(am&&ONLINE){if(!S.seen){S.seen=true;save()}friendsHome(am[1])}else if(lm){if(!S.seen){S.seen=true;save()}liveJoin(lm[1])}else if(hm)duelInvite(hm[1],Math.min(10,+hm[2]),hm[3]?dCfgParse(hm[3]):{m:"mix",t:-1,old:1});else if(gm)groupInvite(gm[1],gm[2]?(()=>{try{return decodeURIComponent(gm[2]).replace(/-/g," ").slice(0,40)}catch(e){return gm[2].replace(/-/g," ")}})():"Groupe "+gm[1]);else if(location.hash==="#mystere"){if(!S.seen){S.seen=true;save()}try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}mystery()}else if(Object.hasOwn(SHORT,location.hash)&&(S.seen||S.log.length)){const f=SHORT[location.hash];try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}f()}else S.seen||S.log.length?home():welcome(0);

/* préchauffage : le tout premier formatage de date charge les données de langue du navigateur (≈ 100 ms sur un petit téléphone) ;
   on le fait au premier moment libre après l'ouverture, pour que le premier appui sur Progrès soit immédiat */
(window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>{try{for(let i=0;i<7;i++)wkday(day(-i))}catch(e){}},{timeout:5000});
