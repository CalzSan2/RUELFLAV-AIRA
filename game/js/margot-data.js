'use strict';
(()=>{
 const id=A.margotId=50;
 A.heroes[id]={id,name:'Marguet',rarity:4,role:'Controle',hp:5100,speed:5.6,damage:320,delay:.55,range:9,count:1,price:3600,attack:'Ímã Aprisionador',superName:'Campo Repulsor',special:'Ativa por 10 segundos um campo magnético que repele projéteis inimigos. Ataques de lançadores que caem de cima atravessam o campo.',color:'#d3c3fa',coat:'#333e6b',superColor:'#a4d9ff',skin:'Original',bio:'Um pequeno inventor magnético que descobriu como atrair seus inimigos e repelir o perigo.'};
 A.basicInfo[id]='Lança um ímã até 9 m. Os inimigos próximos são atraídos para o ponto de impacto e ficam presos por 3 segundos, sofrendo 320 de dano por segundo. Um novo ataque desativa o ímã anterior.';
 A.superInfo[id]=A.heroes[id].special;A.titles[id]='Polo Magnético';A.collections[id]=[];
 A.gear56[id]=['Recarga de Polaridade','Recupera 600 PV.',a=>A.heal(a.p,600)];A.basicGear65[id]=['Amplia o raio do próximo ímã em 0,5 m.',{margotReach:.5}];
 A.evoForms[id]=['Polaridade Suprema','halo','#bb79ff','margotBasic','margotSuper'];
 A.evoBasics.margotBasic='Raio do ímã aumenta para 4,2 m. A prisão e o dano permanecem iguais.';
 A.evoSupers.margotSuper='Raio do repulsor cresce para 2,55 m. Continua ativo durante 10 segundos.';
 A.traits701[id]=['Polaridade Suprema','Aumenta a área de atração e de repulsão.'];
 A.wakes[id]=['Polo Supremo','O repulsor cobre uma área maior.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:'#d3c3fa',price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
