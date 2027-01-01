'use strict';
(()=>{
 const id=A.tremorId=55;
 const h={id,name:'Tremor',rarity:4,role:'Tanque',hp:6900,speed:5.05,damage:1120,delay:.67,range:8.4,count:1,price:3600,attack:'Falha Sísmica',superName:'Broca Tectônica',special:'Crava a broca a até 6,2 m. Ela emite 5 pulsos de 420 de dano num raio de 3,3 m, a cada 0,9 s, desacelerando brevemente os inimigos. A broca desaparece se Tremor for eliminado.',color:'#e6af38',coat:'#576570',superColor:'#f8b73d',skin:'Original',bio:'Tremor escuta as histórias que a pedra conta. Sua broca encantada revela os ritmos escondidos das arenas; quando ele marcha, até as montanhas lhe respondem.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Envia uma onda sísmica em leque que se expande pelo chão. Dano escalonado: 880 de perto, 1.120 no meio e 1.350 na borda. Cada inimigo só é atingido uma vez por onda; paredes bloqueiam o impacto.';
 A.superInfo[id]=h.special;A.titles[id]='Coração da Montanha';A.collections[id]=[];
 A.gear56[id]=['Remendo Rochoso','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['A próxima onda tem alcance 10% maior.',{tremorReach:1.1}];
 A.evoForms[id]=['Núcleo Tectônico','halo','#ffac39','tremorBasic','tremorSuper'];
 A.evoBasics.tremorBasic='A onda alcança 9,2 m e abre um leque mais largo.';
 A.evoSupers.tremorSuper='O raio da broca sobe para 3,9 m e seu último pulso causa 550 de dano.';
 A.traits701[id]=['Núcleo Tectônico','Onda mais larga e longa; broca maior, com último pulso reforçado.'];
 A.wakes[id]=['Pulso do Núcleo','A Broca Tectônica ganha um pulso extra.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(v=>A.looks(v.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
