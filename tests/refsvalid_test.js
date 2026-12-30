// Références bibliques : chaque « Livre chapitre:verset » cité dans les sources de l'appli (versets, contextes, quiz,
// « Le savais-tu ? », prière…) existe dans la Segond 1910 : le chapitre existe et le verset ne dépasse pas sa fin
// (nombres de versets de la source UBS dans tests/fixtures/lsg_counts.json ; « 1 Jean 1:5-2:2 » et « Jude 20-21 » admis)
const fs=require('fs');const F=JSON.parse(fs.readFileSync(__dirname+'/fixtures/lsg_counts.json','utf8'));const E=[];let n=0;
const names=[...F.books,'Psaume'].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
const rx=new RegExp('(?<![\\wÀ-ÿ])('+names.join('|')+')\\s+(\\d+)(?::(\\d+)(?:[-–](\\d+)(?::(\\d+))?)?)?','g');
const ONE=new Set(['Abdias','Philémon','2 Jean','3 Jean','Jude']);
for(const f of fs.readdirSync(__dirname+'/../sources').filter(f=>f.endsWith('.js'))){const s=fs.readFileSync(__dirname+'/../sources/'+f,'utf8');
 for(const m of s.matchAll(rx)){n++;const bk=m[1]==='Psaume'?'Psaumes':m[1],bi=F.books.indexOf(bk),C=F.n[bi];let c=+m[2],a=m[3]&&+m[3],z=m[4]&&+m[4],c2=m[5]&&+m[4],a2=m[5]&&+m[5];
  if(!a&&ONE.has(bk)&&c>1){a=c;c=1}  // Jude 20-21
  if(c<1||c>C.length){E.push(f+' : '+m[0]+' (le livre a '+C.length+' chapitre(s))');continue}
  if(a&&(a<1||a>C[c-1]))E.push(f+' : '+m[0]+' (le chapitre a '+C[c-1]+' versets)');
  if(c2){if(c2<c||c2>C.length||a2>C[c2-1])E.push(f+' : '+m[0]+' (fin du passage)')}else if(z&&!ONE.has(bk)&&(z<a||z>C[c-1]))E.push(f+' : '+m[0]+' (fin du passage, le chapitre a '+C[c-1]+' versets)')}}
if(n<2000)E.push('trop peu de références : '+n);
console.log('ERRORS',JSON.stringify(E.slice(0,30)),n)
