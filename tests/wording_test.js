// Textes de l'interface au masculin évités (FR/ES) : vérifie l'appli construite et les fichiers de langue
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..');const E=[];
const files=['index.html','lang/en.js','lang/es.js'].map(f=>[f,fs.readFileSync(path.join(R,f),'utf8')]);
const BAN=["que je suis aimé","quand tu es inquiet","Tu n'es pas connecté","soy amado","estás inquieto","No estás conectado"];
for(const [f,s] of files)for(const b of BAN)if(s.includes(b))E.push(f+' : « '+b+' »');
console.log('ERRORS',JSON.stringify(E));
