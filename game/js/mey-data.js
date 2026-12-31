'use strict';
(()=>{
 const id=A.meyId=48;
 A.heroes.push({id,name:'MEY',rarity:4,role:'Controle',hp:5200,speed:5.9,damage:960,delay:.42,range:11,count:1,price:3600,attack:'Shuriken Guardiã',superName:'Três em Um',special:'Cria dois clones inteligentes por 12 s. MEY e os clones ficam com 50% da vida e dano. Eles lutam, perseguem a bola e passam para MEY.',color:'#55cfd1',coat:'#12334b',superColor:'#62e6e8',skin:'Original',bio:'Uma garrafa PET que aprendeu a arte ninja. A sua shuriken protege o próximo movimento.'});
 A.basicInfo[id]='1 FIX. Primeiro ataque ativa a shuriken gigante orbital por 5 s (recarga de 8 s); enquanto ela gira, os ataques normais lançam uma estrela ninja. A shuriken bloqueia projéteis rivais que realmente a alcançam.';
 A.superInfo[id]=A.heroes[id].special;A.titles[id]='Ninja Reciclado';A.collections[id]=[];
 A.gear56[id]=['Garrafa Reforçada','Recupera 600 PV.',a=>A.heal(a.p,600)];A.basicGear65[id]=['Shuriken veloz no próximo ataque.',{meySpeed:1.20}];
 A.evoForms[id]=['Ascensão da Garrafa','halo','#bb68ff','meyBasic','meySuper'];
 A.evoBasics.meyBasic='A shuriken mantém a mesma defesa precisa.';
 A.evoSupers.meySuper='Os dois clones e MEY permanecem com 100% da vida e dano originais por 15 s.';
 A.traits701[id]=['Trindade Ninja','Super mantém a vida e o dano completos e dura 15 s.'];
 A.wakes[id]=['Ninja de Elite','Clones e MEY preservam seus valores na evolução.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:'#55cfd1',price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
