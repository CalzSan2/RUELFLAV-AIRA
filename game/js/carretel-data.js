'use strict';
(()=>{
 const id=A.carretelId=56;
 const h={id,name:'Carretel',rarity:4,role:'Suporte',hp:4600,speed:5.8,damage:850,delay:.56,range:10.5,count:1,price:3600,attack:'Ponto de Vida',superName:'Costura de União',special:'Por 7 s, forma uma costura entre Carretel e até 3 aliados próximos (5,5 m). Cada membro conectado recebe 180 PV por segundo e 15% de redução de dano inimigo enquanto estiver ligado. Em solo, Carretel continua recebendo os benefícios.',color:'#4dc9b7',coat:'#77334c',superColor:'#f0bf65',skin:'Original',bio:'Costureiro viajante de Aurélia, Carretel guarda caminhos e amizades em cada fio. Sua agulha fecha feridas, e sua linha mantém a equipe unida.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Lança uma agulha de linha que atravessa aliados, restaurando 440 PV uma vez por aliado atingido. Para no primeiro inimigo (850 de dano) ou obstáculo. Cura efetiva ou dano carrega um ponto do Super por disparo.';
 A.superInfo[id]=h.special;A.titles[id]='Mestre dos Fios';A.collections[id]=[];
 A.gear56[id]=['Remendo de Bolso','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['O próximo fio cura 20% a mais.',{carretelHeal:1.2}];
 A.evoForms[id]=['Tecelão Dourado','halo','#ffe291','carretelBasic','carretelSuper'];
 A.evoBasics.carretelBasic='Cada aliado tocado por um fio recupera 600 PV.';
 A.evoSupers.carretelSuper='Costura dura 9 s, tem alcance de 6,5 m, cura 220 PV/s e reduz dano inimigo em 22%.';
 A.traits701[id]=['Tecelão Dourado','Linhas douradas curam mais e fortalecem a conexão.'];
 A.wakes[id]=['Trama Imortal','A Costura dura dois segundos a mais.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
