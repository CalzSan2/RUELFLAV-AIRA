'use strict';
(()=>{
 const id=A.origamiId=52;
 const h={id,name:'Origami',rarity:4,role:'Assassino',hp:4350,speed:6.2,damage:980,delay:.44,range:12,count:1,price:3600,attack:'Voo de Papel',superName:'Folha Veloz',special:'Transforma-se em uma folha de papel por 7 segundos, desliza 80% mais rápido e atravessa frestas ainda menores. Não atravessa paredes sólidas e não fica invencível.',color:'#f7e4ad',coat:'#b73e47',superColor:'#ffe3a3',skin:'Original',bio:'Dobrado a partir da última carta de um viajante, Origami conhece o caminho que ninguém mais consegue seguir.'};
 A.heroes.push(h);A.basicInfo[id]='Lança um avião de papel que curva durante o voo, alternando esquerda e direita a cada FIX. Seu corpo dobrado também passa por frestas menores.';A.superInfo[id]=h.special;A.titles[id]='Arte em Dobras';A.collections[id]=[];
 A.gear56[id]=['Dobra Renovada','Recupera 600 PV.',a=>A.heal(a.p,600)];A.basicGear65[id]=['O próximo avião voa 20% mais rápido.',{origamiSpeed:1.2}];
 A.evoForms[id]=['Asas Douradas','halo','#f4c46c','origamiBasic','origamiSuper'];A.evoBasics.origamiBasic='O avião faz uma curva mais acentuada.';A.evoSupers.origamiSuper='A forma de folha permanece por 9 segundos.';A.traits701[id]=['Asas Douradas','Voa por mais tempo na forma de folha.'];A.wakes[id]=['Dobra Suprema','A forma de folha dura mais 2 segundos.'];
 const old=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:old(n);A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
