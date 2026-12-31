const auto=require('fs').readFileSync('c1.js','utf8').match(/const auto=`(.*?)`;/s)[1];
module.exports=async({p,av,S})=>{for(let c=0;c<5;c++){await p.evaluate(c=>jeu.menu(c),c);await av(2);await p.evaluate(()=>jeu.lancer(0));await av(7,auto);await S('q'+c);await p.evaluate(()=>{jeu.K.v=1;jeu.S.G=32});await av(.5,auto);await S('q'+(5+c));await p.evaluate(()=>{jeu.K.v=0})}}
