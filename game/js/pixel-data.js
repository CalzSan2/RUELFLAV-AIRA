'use strict';
(()=>{
 const id=A.pixelId=53;
 const h={id,name:'Pixel',rarity:5,role:'Controle',hp:4450,speed:5.8,damage:1040,delay:.48,range:12,count:1,price:4500,attack:'Byte Fantasma',superName:'Zona Glitch',special:'Abre uma zona de glitch por 7 s, com raio de 3,6 m. Qualquer Xunk vivo que entrar (inclusive Pixel e aliados) é teleportado para um ponto aleatório seguro a 5–10 m, fora da zona. Cada Xunk tem proteção de 2 s contra outro teleporte.',color:'#53f5e8',coat:'#233662',superColor:'#e970ff',skin:'Original',bio:'Do último quadro congelado de um jogo esquecido, uma criatura de bits ganhou vida. Pixel dobra o caminho e transforma a arena em um erro de programação.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Dispara um pixel de 1.040 de dano. O fragmento desaparece brevemente duas vezes, reaparece no mesmo ponto e vira instantaneamente em direção diferente. Não acerta invisível nem atravessa paredes; evolução tem três mudanças.';
 A.superInfo[id]=h.special;A.titles[id]='Falha Impossível';A.collections[id]=[];
 A.gear56[id]=['Restauração de Arquivo','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['Aumenta a velocidade do próximo pixel em 15%.',{pixelSpeed:1.15}];
 A.evoForms[id]=['OVERGLITCH','halo','#fa69ff','pixelBasic','pixelSuper'];
 A.evoBasics.pixelBasic='Três desaparecimentos e mudanças instantâneas de direção, em vez de dois.';
 A.evoSupers.pixelSuper='A zona tem raio de 4,4 m e dura 9 segundos.';
 A.traits701[id]=['OVERGLITCH','Ataques fazem uma transição extra; a zona cresce e permanece por mais tempo.'];
 A.wakes[id]=['Recompilação','Zona Glitch dura dois segundos extras.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
