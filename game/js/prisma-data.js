'use strict';
(()=>{
 const id=A.prismaId=54;
 const h={id,name:'Croma',rarity:4,role:'Tiro Preciso',hp:4600,speed:5.5,damage:1180,delay:.52,range:11,count:1,price:3600,attack:'Espectro em Leque',superName:'Farol Refrator',special:'Projeta um cristal de luz a até 7 m. Ele pulsa 5 vezes, lançando três raios que mudam de direção a cada segundo. Cada raio causa 550 de dano e para ao atingir um alvo ou parede.',color:'#70f5f7',coat:'#335ac3',superColor:'#ffd26f',skin:'Original',bio:'Nasceu quando o sol atravessou uma geoda escondida. Croma adora colecionar cores e dividir a luz em caminhos que ninguém espera.'};
 A.heroes[id]=h;
 A.basicInfo[id]='Dispara luz de 1.180 de dano. Se não atingir um alvo ou obstáculo nos primeiros 5 m, ela se abre em três raios: 540 de dano no centro e 350 em cada lateral, até 11 m.';
 A.superInfo[id]=h.special;A.titles[id]='Coração de Luz';A.collections[id]=[];
 A.gear56[id]=['Polir Cristal','Recupera 600 PV.',a=>A.heal(a.p,600)];
 A.basicGear65[id]=['O próximo raio inicial se divide 1 m antes.',{prismaEarly:1}];
 A.evoForms[id]=['Aurora Cristalina','halo','#f4bcff','prismaBasic','prismaSuper'];
 A.evoBasics.prismaBasic='A luz se divide em cinco feixes: dois raios externos extras de 230 de dano.';
 A.evoSupers.prismaSuper='O prisma emite seis pulsos em vez de cinco, e os raios alcançam 5,2 m.';
 A.traits701[id]=['Aurora Cristalina','Duas cores externas inéditas e Farol Refrator mais duradouro.'];
 A.wakes[id]=['Sol dos Cristais','O Farol Refrator dispara dois pulsos extras.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
