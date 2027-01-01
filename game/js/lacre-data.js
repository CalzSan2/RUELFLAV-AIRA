'use strict';
(()=>{
 const id=A.lacreId=57;
 const h={id,name:'Lacre',rarity:4,role:'Controle',hp:5100,speed:5.65,damage:850,delay:.62,range:7.6,count:1,price:4200,attack:'Desenrola e Cola',superName:'Armadilha de Fita',special:'Desenrola três faixas em zigue-zague por 6 s. Inimigos que pisam nelas grudam ao chão e só podem caminhar em um pequeno círculo por 1,55 s. Cada rival só cai uma vez por Super. Aliados passam livremente; paredes interrompem as fitas.',color:'#f4aa48',coat:'#246b70',superColor:'#ffc45c',skin:'Original',bio:'Um rolo de fita que escapou da bancada de reparos. Para Lacre, toda batalha é apenas mais uma coisa que precisa ficar no lugar.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Estica a própria fita até 7,6 m e a recolhe como um chicote. Ao tocar o primeiro rival, causa 850 de dano e cola suas pernas ao terreno por 1,25 s; ele ainda anda dentro de um raio de 1,65 m e consegue atacar normalmente. A fita rasga se houver teleporte ou deslocamento amplo.';
 A.superInfo[id]=h.special;A.titles[id]='Não Sai Daqui';A.collections[id]=[];
 A.gear56[id]=['Remendo rápido','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['O próximo desenrolar da fita é 20% mais rápido.',{lacreSpeed:1.2}];
 A.evoForms[id]=['Selagem Industrial','halo','#1bdecf','lacreBasic','lacreSuper'];
 A.evoBasics.lacreBasic='A fita dura 1,65 s e o círculo livre diminui para 1,4 m.';
 A.evoSupers.lacreSuper='As faixas duram 8 s, ficam 29% mais largas e prendem por 1,95 s em raio de 1,15 m.';
 A.traits701[id]=['Selagem Industrial',A.evoBasics.lacreBasic+' '+A.evoSupers.lacreSuper];
 A.wakes[id]=['Adesão máxima','Armadilha de Fita dura 2 segundos extras.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
