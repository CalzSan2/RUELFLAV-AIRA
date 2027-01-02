'use strict';
(()=>{
 const id=A.britoId=58;
 const h={id,name:'Brito',rarity:4,role:'Tiro Preciso',hp:5000,speed:5.8,damage:1050,delay:.57,range:9.5,count:1,price:3900,attack:'Disco de Impacto',superName:'Pulso Turbinado',special:'Arremessa um disco cinético gigante que atravessa rivais e rebate até três vezes nas paredes. Cada rival sofre 1650 de dano uma única vez e um empurrão curto. Dura 1,6 s.',color:'#26dce9',coat:'#252a35',superColor:'#50eaff',skin:'Original',bio:'Brito transformou sua paixão pela velocidade em manoplas cinéticas. Ele conhece os cantos das arenas e adora acertar aquele rebote impossível.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Lança um disco de energia que rebate uma vez na parede. No primeiro rebote o dano sobe de 1050 para 1365. O disco desaparece no primeiro inimigo atingido.';
 A.superInfo[id]=h.special;A.titles[id]='Mestre do Rebote';A.collections[id]=[];
 A.gear56[id]=['Na Velocidade','Ganha 22% de velocidade por 2 s.',a=>a.p.haste=Math.max(a.p.haste||0,2)];
 A.basicGear65[id]=['O próximo disco pode rebater uma vez a mais.',{britoBounce:1}];
 A.evoForms[id]=['Brito Turbo','halo','#ffce63','britoBasic','britoSuper'];
 A.evoBasics.britoBasic='Dois rebotes, com dano 40% maior depois do primeiro.';
 A.evoSupers.britoSuper='O disco gigante rebate quatro vezes, dura 2 s e tem raio maior.';
 A.traits701[id]=['Brito Turbo',A.evoBasics.britoBasic+' '+A.evoSupers.britoSuper];
 A.wakes[id]=['Sobrecarga Cinética','Pulso Turbinado rebate uma vez a mais e dura 0,4 s extras.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
