'use strict';
(()=>{
 const id=A.prismaId=54;
 const h={id,name:'Croma',rarity:4,role:'Tiro Preciso',hp:4600,speed:5.5,damage:1180,delay:.52,range:10,count:1,price:3600,attack:'Espelho Cromático',superName:'Farol Refrator',special:'Posiciona um Farol a até 7 m. Cinco vezes, ele desenha três linhas de luz que giram antes de pulsar (650 de dano por inimigo). Mire o próximo ataque no Farol para refratar quatro raios mais fortes. Obstáculos bloqueiam a luz.',color:'#70f5f7',coat:'#335ac3',superColor:'#ffd26f',skin:'Original',bio:'Nasceu quando o sol atravessou uma geoda escondida. Croma adora colecionar cores e dividir a luz em caminhos que ninguém espera.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Escolha um ponto do chão até 6 m para criar um espelho. Após 0,25 s, a luz chega ao espelho (1.180 de dano) e se abre lateralmente (909 por raio); em pontos distantes, o espelho se inclina para refletir a luz até o alvo. O mesmo inimigo só recebe dano uma vez por ataque, e paredes bloqueiam os feixes.';
 A.superInfo[id]=h.special;A.titles[id]='Coração de Luz';A.collections[id]=[];
 A.gear56[id]=['Polir Cristal','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['O próximo Espelho Cromático projeta linhas 0,15 m mais largas.',{prismaWidth:.15}];
 A.evoForms[id]=['Aurora Cristalina','halo','#f4bcff','prismaBasic','prismaSuper'];
 A.evoBasics.prismaBasic='O Espelho Cromático acrescenta um raio frontal. Ao mirar no Farol, abre cinco raios em vez de quatro.';
 A.evoSupers.prismaSuper='O Farol emite seis pulsos em vez de cinco, com linhas de 5,2 m.';
 A.traits701[id]=['Aurora Cristalina','Espelho com raio frontal adicional e Farol Refrator mais duradouro.'];
 A.wakes[id]=['Sol dos Cristais','O Farol Refrator dispara dois pulsos extras.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
