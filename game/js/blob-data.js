'use strict';
(()=>{
 const id=A.blobId=49;
 const h={id,name:'Blob',rarity:5,role:'Destruidor',hp:5400,speed:5.65,damage:1050,delay:.46,range:11,count:1,price:4500,attack:'Pedaço Mutante',superName:'Mutação Tripla',special:'Escolha a transformação com Q (Modo no celular) e use o Super para assumir a forma por 12 s. A forma Gigante é pesada e lenta; a Veloz é ágil e dispara dois pedaços; a Dividida vira três corpos conectados que disparam em leque.',color:'#71da64',coat:'#0c735f',superColor:'#9bff6a',skin:'Original',bio:'Um organismo de laboratório que escapou do próprio frasco. Blob não se quebra: cada pedaço se transforma em uma nova arma.'};
 A.heroes.push(h);
 A.forms[id]=[
  {name:'Gigante',color:'#69b72b',range:8,damage:1780,speed:13,shots:1,spread:0,radius:.57,move:.73,info:'Super: pedaço pesado e largo, 1.780 de dano, -27% de velocidade.'},
  {name:'Veloz',color:'#25dbc9',range:13,damage:610,speed:25,shots:2,spread:.14,radius:.22,move:1.32,info:'Super: duas gotas rápidas de 610 de dano, +32% de velocidade.'},
  {name:'Dividido',color:'#bfec56',range:10.5,damage:510,speed:19,shots:3,spread:.32,radius:.27,move:.96,info:'Super: três pedaços de 510 de dano em leque, -4% de velocidade.'}
 ];
 A.blobBase=Object.freeze({name:'Normal',color:h.color,range:h.range,damage:h.damage,speed:19,shots:1,spread:0,radius:.35,move:1});
 const old=A.form;
 A.form=p=>p.hero===id?(A.forms[id][p.blobMorph?.form]||A.blobBase):old(p);
 A.basicInfo[id]='Dispara um pedaço de gelatina do próprio corpo por FIX; o pedaço se regenera instantaneamente. 1.050 de dano e 11 metros. A seleção de Q só muda a próxima transformação do Super.';
 A.superInfo[id]=h.special;A.titles[id]='O Mutante';A.collections[id]=[];
 A.gear56[id]=['Regeneração Celular','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['Próximo pedaço ganha 15% de velocidade.',{blobSpeed:1.15}];
 A.evoForms[id]=['Mutação Primordial','halo','#ffb764','blobBasic','blobSuper'];
 A.evoBasics.blobBasic='Os pedaços mantêm a mesma força, independentemente do modo.';
 A.evoSupers.blobSuper='Cada transformação dura 15 s.';
 A.traits701[id]=['Mutação Primordial','As três formas permanecem ativas por 15 s.'];
 A.wakes[id]=['Instinto Mutante','Próxima mutação dura mais 3 segundos.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(v=>A.looks(v.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
