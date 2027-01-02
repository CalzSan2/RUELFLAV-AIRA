'use strict';
(()=>{
 const id=A.britoId=58;
 const h={id,name:'Brito',rarity:4,role:'Controle',hp:5000,speed:5.8,damage:1250,delay:.84,range:8.5,count:1,price:3900,attack:'Campo de Trovão',superName:'Chuva de Raios',special:'Cria uma tempestade de 4,6 m de raio com oito relâmpagos em pontos sinalizados. Cada impacto causa 620 de dano em 1,65 m. É possível escapar das marcas.',color:'#26dce9',coat:'#252a35',superColor:'#50eaff',skin:'Original',bio:'Brito controla a eletricidade com suas manoplas, concentra inimigos em campos magnéticos e convoca tempestades.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Cria um campo de 2,3 m que puxa inimigos para o centro por 0,65 s. Um raio cai no final, causando 1250 de dano aos inimigos no campo.';
 A.superInfo[id]=h.special;A.titles[id]='Mestre do Rebote';A.collections[id]=[];
 A.gear56[id]=['Na Velocidade','Ganha 22% de velocidade por 2 s.',a=>a.p.haste=Math.max(a.p.haste||0,2)];
 A.basicGear65[id]=['O próximo campo atrai inimigos numa área 15% maior.',{britoField:1.15}];
 A.evoForms[id]=['Brito Turbo','halo','#ffce63','britoBasic','britoSuper'];
 A.evoBasics.britoBasic='Campo de 2,7 m e raio de 1500 de dano.';
 A.evoSupers.britoSuper='Tempestade de 5,2 m com dez relâmpagos de 720 de dano.';
 A.traits701[id]=['Brito Turbo',A.evoBasics.britoBasic+' '+A.evoSupers.britoSuper];
 A.wakes[id]=['Sobrecarga Elétrica','A Chuva de Raios recebe dois relâmpagos adicionais.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
