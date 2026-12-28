// Le service worker de l'appli ne touche pas aux pages indépendantes du site (dossier soiree31) : pas de cache,
// pas de page de secours de Verset School ; il continue de gérer les pages et fichiers de l'appli
const fs=require('fs'),vm=require('vm');const src=fs.readFileSync(__dirname+'/../sw.js','utf8');const E=[];
const L={};const self={addEventListener:(t,f)=>L[t]=f,location:{origin:'https://x.github.io'},clients:{claim(){}},skipWaiting(){}};
vm.runInNewContext(src,{self,location:self.location,caches:{open:async()=>({match:async()=>null,put:async()=>{}}),match:async()=>null,keys:async()=>[]},fetch:async()=>({ok:true,status:200,clone(){return this}}),URL,Response:function(){},setTimeout,clearTimeout,Promise,console});
const go=(path,mode)=>{let r=false;L.fetch({request:{method:'GET',url:'https://x.github.io/Verset-school'+path,mode:mode||'no-cors',headers:{get:()=>null}},respondWith(){r=true},waitUntil(){}});return r};
if(go('/soiree31/','navigate'))E.push('soiree31 page interceptée');if(go('/soiree31/jouer.html','navigate'))E.push('jouer.html interceptée');if(go('/soiree31/net.js'))E.push('net.js mis en cache');
if(!go('/','navigate'))E.push("page de l'appli non gérée");if(!go('/icon-192.png'))E.push('icône non gérée');if(!go('/audio/jean-3-16.mp3'))E.push('voix non gérée');
if(!/verset-school-v\d+/.test(src))E.push('nom du cache');
console.log('ERRORS',JSON.stringify(E));
