'use strict';
(()=>{
 const id=A.fumId=51;
 const h={id,name:'Fum',rarity:5,role:'Controle',hp:4700,speed:5.95,damage:360,delay:.6,range:11,count:1,price:4500,attack:'Nuvem de Fumaça',superName:'Corpo de Vapor',special:'Transforma-se em fumaça por 8 s: ataques inimigos atravessam Fum, ele passa por paredes e causa 500 de dano por segundo nas proximidades. Não pode carregar a bola enquanto está em vapor.',color:'#8c89ac',coat:'#3f335c',superColor:'#b997ff',skin:'Original',bio:'Da primeira faísca nasceu uma criatura que jamais pôde ser agarrada. Fum faz das nuvens o seu esconderijo.'};A.heroes.push(h);
 A.basicInfo[id]='Lança uma nuvem a até 11 m, causando 360 de dano por segundo aos inimigos dentro dela. Mantém no máximo três nuvens: a quarta substitui a mais antiga. Nuvens iguais não acumulam dano.';
 A.superInfo[id]=h.special;A.titles[id]='Inatingível';A.collections[id]=[];
 A.gear56[id]=['Brasa Oculta','Recupera 600 PV.',a=>A.heal(a.p,600)];A.basicGear65[id]=['A próxima nuvem fica 0,45 m maior.',{fumRadius:.45}];
 A.evoForms[id]=['Ascensão Nebulosa','halo','#d7a5ff','fumBasic','fumSuper'];A.evoBasics.fumBasic='Nuvens maiores: raio de 3,4 m.';A.evoSupers.fumSuper='Forma de fumaça dura 10 segundos.';A.traits701[id]=['Ascensão Nebulosa','Aumenta o tamanho das nuvens e a duração do Super.'];
 A.wakes[id]=['Tempestade Cinzenta','A forma de vapor recebe 2 segundos extras.'];
 const looks=A.looks;A.looks=n=>n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:h.color,price:0}]:looks(n);A.looksAll=A.rosterHeroes().flatMap(v=>A.looks(v.id));
 const evo=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:evo(s,p,u,sup);
})();
