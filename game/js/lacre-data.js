'use strict';
(()=>{
 const id=A.lacreId=57;
 const h={id,name:'Lacre',rarity:4,role:'Controle',hp:5100,speed:5.65,damage:920,delay:.56,range:9.5,count:1,price:4200,attack:'Fita Dupla',superName:'Faixa Adesiva',special:'Estende uma faixa pegajosa de até 8 m por 6 s. Inimigos que pisam nela andam 40% mais devagar; aliados passam normalmente. A fita não atravessa paredes.',color:'#f4aa48',coat:'#246b70',superColor:'#ffc45c',skin:'Original',bio:'Um rolo de fita que escapou da bancada de reparos. Para Lacre, toda batalha é apenas mais uma coisa que precisa ficar no lugar.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Arremessa uma ponta de fita a 9,5 m. Dois acertos confirmados no mesmo rival em até 3 s combinam as marcas e prendem seus pés por 0,8 s. O rival ainda consegue atacar; não há dano extra.';
 A.superInfo[id]=h.special;A.titles[id]='Não Sai Daqui';A.collections[id]=[];
 A.gear56[id]=['Remendo rápido','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['O próximo disparo de fita é 20% mais rápido.',{lacreSpeed:1.2}];
 A.evoForms[id]=['Selagem Industrial','halo','#1bdecf','lacreBasic','lacreSuper'];
 A.evoBasics.lacreBasic='A prisão dura 1,1 s e as marcas permanecem por 4 s.';
 A.evoSupers.lacreSuper='A faixa dura 8 s, fica 40% mais larga e reduz a velocidade dos inimigos em 50%.';
 A.traits701[id]=['Selagem Industrial',A.evoBasics.lacreBasic+' '+A.evoSupers.lacreSuper];
 A.wakes[id]=['Adesão máxima','Faixa Adesiva dura 2 segundos extras.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
