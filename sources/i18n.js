/* Langues : français (texte d'origine), anglais, espagnol.
   I18N vient de lang/<langue>.js (LUI), construit depuis lang.json : le français n'en a pas besoin. Les chaînes de app.js et live.js
   sont entourées de T() au moment de la construction. */
const LANGS=[["fr","Français"],["en","English"],["es","Español"]];
/* Langue gardée dans le téléphone ; si le navigateur bloque l'enregistrement (navigation privée, données de site refusées),
   elle passe dans l'adresse (?lang=en) pour survivre au rechargement. */
const URLLANG=(location.search.match(/[?&]lang=(fr|en|es)(?:&|$)/)||[])[1]||null;
let LANG=(()=>{let l=null;try{l=localStorage.getItem("vs-lang")}catch(e){}l=l||URLLANG;return l==="en"||l==="es"?l:"fr"})();
/* fichier de langue absent (hors connexion, pas encore téléchargé) : on reste en français plutôt qu'à moitié traduit */
if(LANG!=="fr"&&!(typeof LUI!=="undefined"&&LUI&&LUI.ui&&LUI.ui[LANG]))LANG="fr";
const VNAME={fr:"Louis Segond 1910",en:"King James Version",es:"Reina-Valera 1909"}[LANG];
const BGVER={fr:"LSG",en:"KJV",es:"RVA"}[LANG];
const LOCALE={fr:"fr-FR",en:"en-GB",es:"es-ES"}[LANG];
const UI=LANG==="fr"?null:I18N.ui[LANG]||null,DLAB=LANG==="fr"?null:I18N.labels[LANG]||null,BK=LANG==="fr"?null:I18N.books[LANG]||null;
function T(s){if(!UI||typeof s!=="string")return s;const t=UI[s];return t===undefined?s:t}
/* La langue choisie est téléchargée avant de recharger : elle reste ensuite disponible hors connexion. */
function setLang(l){let kept=false;try{localStorage.setItem("vs-lang",l);kept=localStorage.getItem("vs-lang")===l}catch(e){}
 const go=kept?()=>location.reload():()=>location.replace(location.pathname+"?lang="+l+location.hash);const fail=()=>{try{localStorage.setItem("vs-lang",LANG)}catch(e){}try{toast(T("Pas de connexion : cette langue n'a pas pu être téléchargée. Réessaie une fois connecté."),5000)}catch(e){}};
 if(l==="fr")go();else fetch("lang/"+l+".js").then(r=>r.ok?go():fail(),fail)}
/* Livres : « Jean 3:16 » devient « John 3:16 ». */
const BKRE=BK?new RegExp("(^|[^0-9A-Za-zÀ-ÿ])("+Object.keys(BK).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")(?= \\d)","g"):null;
/* Numéros : la Segond compte souvent le titre d'un psaume comme verset 1 ; la King James et la Reina-Valera non.
   VX (dans lang/xx.js) donne la correspondance : [livre, chapitre, du verset, au verset, chapitre cible, décalage]. */
const VXR=LANG!=="fr"&&typeof VX!=="undefined"?VX:[];
const bkN=b=>b==="Psaume"?"Psaumes":b;
function xcv(b,c,v){b=bkN(b);for(const r of VXR)if(r[0]===b&&r[1]===c&&v>=r[2]&&v<=r[3])return[r[4],v+r[5]];return[c,v]}
function xcvInv(b,c,v){b=bkN(b);for(const r of VXR)if(r[0]===b&&r[4]===c&&v-r[5]>=r[2]&&v-r[5]<=r[3])return[r[1],v-r[5]];return[c,v]}
const BKRE2=BK?new RegExp("(^|[^0-9A-Za-zÀ-ÿ])("+Object.keys(BK).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+") (\\d+)(?::(\\d+)(?:[-–](\\d+))?)?","g"):null;
function TB(s){if(!BKRE2||typeof s!=="string")return s;return s.replace(BKRE2,(m,a,b,c,v,w)=>{if(!v)return a+BK[b]+" "+c;const x=xcv(b,+c,+v);let r=a+BK[b]+" "+x[0]+":"+x[1];if(w){const y=xcv(b,+c,+w);r+="-"+(y[0]===x[0]?y[1]:y[0]+":"+y[1])}return r})}
/* Libellés venant des données (thèmes, parcours, défis, livres seuls). */
function TL(s){if(!DLAB||typeof s!=="string")return s;return DLAB[s]||BK[s]||s}
function trText(t){const raw=t.nodeValue;if(!raw||raw.length>600||(t.parentNode&&t.parentNode.tagName==="TEXTAREA"))return;const k=raw.trim();if(!k)return;
  let v=UI[k]!==undefined?UI[k]:DLAB[k]!==undefined?DLAB[k]:BK[k];
  if(v===undefined){const m=k.match(/^(.+?)( · .*)$/);if(m&&DLAB[m[1]]!==undefined)v=DLAB[m[1]]+m[2]}
  if(v===undefined)v=TB(k);
  if(v!==k)t.nodeValue=raw.replace(k,v)}
function trAttr(e){for(const a of ["placeholder","aria-label","title"]){const x=e.getAttribute&&e.getAttribute(a);if(x){const k=x.trim(),v=UI[k]!==undefined?UI[k]:DLAB[k]!==undefined?DLAB[k]:TB(k);if(v!==k)e.setAttribute(a,v)}}}
function trTree(n){if(n.nodeType===3){trText(n);return}if(n.nodeType!==1||n.tagName==="SCRIPT"||n.tagName==="STYLE")return;trAttr(n);const w=document.createTreeWalker(n,5);let c;while(c=w.nextNode()){if(c.nodeType===3)trText(c);else trAttr(c)}}
if(UI){document.documentElement.lang=LANG;{const nv=document.getElementById("nav");if(nv)nv.setAttribute("aria-label",T("Navigation principale"))}
  new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList")m.addedNodes.forEach(trTree);else if(m.type==="attributes")trAttr(m.target)}}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["placeholder","aria-label","title"]});
  addEventListener("DOMContentLoaded",()=>trTree(document.body))}
