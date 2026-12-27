// Rappel quotidien : fichier agenda (.ics) conforme (CRLF, lignes ≤ 75 octets, textes échappés, traduit) en FR/EN/ES ;
// lien Google Agenda valide même pour un rappel à 23:58 (fin le lendemain)
const {chromium}=require('playwright');const URL=process.env.VS_URL||'http://127.0.0.1:8766/index.html';
(async()=>{const b=await chromium.launch(),E=[];
for(const L of ['fr','en','es']){const p=await b.newPage();p.on('pageerror',e=>E.push(L+' '+e.message));
await p.addInitScript(L=>{if(L!=='fr')localStorage.setItem('vs-lang',L);localStorage.setItem('verset-school',JSON.stringify({seen:true,name:'Ben',log:[],goal:3}))},L);
await p.goto(URL+'?a=1,b;2');await p.waitForTimeout(900);
const r=await p.evaluate(()=>{const ics=icsText("07:30"),enc=new TextEncoder();const lines=ics.split("\r\n");
 const unf=ics.replace(/\r\n /g,"");const sum=(unf.match(/\r\nSUMMARY:(.*)\r\n/)||[])[1],desc=(unf.match(/\r\nDESCRIPTION:(.*)\r\n/)||[])[1];
 const g=new URL(gcal("23:58")),dates=g.searchParams.get("dates").split("/");
 return {crlf:!/[^\r]\n/.test(ics)&&ics.endsWith("\r\n"),long:lines.filter(l=>enc.encode(l).length>75).length,bare:lines.filter(l=>l&&!/^[A-Z-]+[:;]/.test(l)&&!l.startsWith(" ")).length,sum,desc,start:(unf.match(/DTSTART:(\d{8}T\d{6})/)||[])[1],dates}});
if(!r.crlf)E.push(L+' fins de ligne');if(r.long)E.push(L+' '+r.long+' lignes trop longues');if(r.bare)E.push(L+' lignes mal repliées');
if(!r.start||!r.start.endsWith('T073000'))E.push(L+' DTSTART '+r.start);
const want={fr:'ta séance',en:'daily session',es:'sesión del día'}[L];if(!r.sum||!r.sum.includes(want))E.push(L+' titre : '+r.sum);
if(!r.desc||/[^\\][,;]/.test(r.desc))E.push(L+' description mal échappée : '+r.desc);
const [a,z]=r.dates;if(!(a.endsWith('T235800')&&z.endsWith('T000300')&&z.slice(0,8)>a.slice(0,8)))E.push(L+' Google Agenda 23:58 : '+r.dates.join('/'));
await p.close()}
console.log('ERRORS',JSON.stringify(E));await b.close()})()
