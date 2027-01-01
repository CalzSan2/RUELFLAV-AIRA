'use strict';
(()=>{
 const id=A.carretelId=56;
 const h={id,name:'Carretel',rarity:4,role:'Suporte',hp:4600,speed:5.8,damage:850,delay:.56,range:10.5,count:1,price:3600,attack:'Ponto Zig-Zag',superName:'Costura de União',special:'Por 7 s, liga Carretel e até 3 aliados (5,5 m): recebem 180 PV por segundo e 15% de redução de dano inimigo. Parte do dano evitado vira remendo extra (até 70 PV/s) para o membro mais ferido. Funciona também em solo.',color:'#4dc9b7',coat:'#77334c',superColor:'#f0bf65',skin:'Original',bio:'Costureiro viajante de Aurélia, Carretel guarda caminhos e amizades em cada fio. Sua agulha fecha feridas, e sua linha mantém a equipe unida.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Uma agulha costura um caminho em zig-zag: para no primeiro inimigo (850 de dano) ou obstáculo e deixa um fio no chão por 2,4 s. Aliados que cruzam o fio recuperam 440 PV uma vez, e inimigos tropeçam e ficam lentos por 0,55 s. Até 3 fios ativos. Cura efetiva ou dano carrega um ponto do Super por disparo.';
 A.superInfo[id]=h.special;A.titles[id]='Mestre dos Fios';A.collections[id]=[];
 A.gear56[id]=['Remendo de Bolso','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['O próximo fio cura 20% a mais.',{carretelHeal:1.2}];
 A.evoForms[id]=['Tecelão Dourado','halo','#ffe291','carretelBasic','carretelSuper'];
 A.evoBasics.carretelBasic='Pontos mais largos, fio dura 3,2 s, cura 600 PV e tropeço de 0,75 s.';
 A.evoSupers.carretelSuper='Costura dura 9 s, alcança 6,5 m, cura 220 PV/s, reduz dano em 22% e gera remendos extras de até 90 PV/s.';
 A.traits701[id]=['Tecelão Dourado','Fios mais largos e duradouros, remendos extras e conexão reforçada.'];
 A.wakes[id]=['Trama Imortal','A Costura dura dois segundos a mais.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
