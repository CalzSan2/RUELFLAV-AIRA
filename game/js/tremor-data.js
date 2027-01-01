'use strict';
(()=>{
 const id=A.tremorId=55;
 const h={id,name:'Tremor',rarity:4,role:'Tanque',hp:6900,speed:5.05,damage:1120,delay:.67,range:8.4,count:1,price:3600,attack:'Três Estrondos',superName:'Broca Tectônica',special:'Crava a broca a até 6,2 m. Cinco ondas sísmicas expandem-se pelo chão em um raio de 3,3 m, cada vez mais fortes. A última causa 620 de dano e empurra rivais; as demais causam 330–460. As ondas respeitam paredes.',color:'#e6af38',coat:'#576570',superColor:'#f8b73d',skin:'Original',bio:'Tremor escuta as histórias que a pedra conta. Sua broca encantada revela os ritmos escondidos das arenas; quando ele marcha, até as montanhas lhe respondem.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Bate a broca no chão e abre uma fissura que detona três placas de pedra em sequência. Causa 880 / 1.120 / 1.400 de dano, do primeiro ao último estrondo. O terceiro empurra um pouco os rivais. Cada inimigo recebe um só impacto e paredes interrompem a fissura.';
 A.superInfo[id]=h.special;A.titles[id]='Coração da Montanha';A.collections[id]=[];
 A.gear56[id]=['Remendo Rochoso','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['A próxima fissura tem alcance 10% maior.',{tremorReach:1.1}];
 A.evoForms[id]=['Núcleo Tectônico','halo','#ffac39','tremorBasic','tremorSuper'];
 A.evoBasics.tremorBasic='As três placas alcançam mais longe, até 9,2 m, e suas áreas de erupção ficam maiores.';
 A.evoSupers.tremorSuper='O epicentro atinge 3,9 m; o último terremoto causa 760 de dano e empurra mais longe.';
 A.traits701[id]=['Núcleo Tectônico','Fissura mais longa, placas de pedra maiores e epicentro de broca reforçado.'];
 A.wakes[id]=['Pulso do Núcleo','A Broca Tectônica ganha um pulso extra.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(v=>A.looks(v.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
