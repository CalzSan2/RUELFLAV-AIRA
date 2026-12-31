'use strict';
(()=>{
 // IDs 42-46 were used by the withdrawn experiment. Never grant Void
 // to a profile just because it held one of those old entitlements.
 const previous=A.isRetiredHero;
 A.isRetiredHero=id=>previous(id)||(Number.isInteger(id)&&id>=42&&id<=46);
 A.retiredHeroes=Object.freeze([...A.retiredHeroes,42,43,44,45,46]);
 for(let id=42;id<=46;id++)A.heroes.push({id,name:'Xunk indisponível',rarity:0,role:'Controle',hp:1,speed:1,damage:0,delay:1,range:1,count:1,price:0,attack:'',superName:'',special:'',color:'#151523',coat:'#151523',superColor:'#151523',skin:'Original',bio:'',retired:true});
 const id=A.voidId=47;
 A.heroes.push({id,name:'Void',rarity:5,role:'Controle',hp:4900,speed:5.65,damage:600,delay:.55,range:14,count:1,attack:'Sombras Vivas',superName:'Dimensão do Vazio',special:'Abre um círculo de 5,5 m: Void e os Xunks dentro dele entram em outra dimensão por 10 segundos. Ao acabar, retornam à posição atual.',price:4500,color:'#08090e',coat:'#151520',superColor:'#8572dd',skin:'Original',bio:'Nenhum rosto, nenhuma voz. Uma silhueta viva que habita o espaço entre duas realidades.'});
 A.basicInfo[id]='Cada FIX invoca uma sombra com 400 PV. Ela persegue o rival mais próximo e causa 600 de dano por golpe. Até seis sombras vivas, cada uma dura até oito segundos.';
 A.superInfo[id]=A.heroes[id].special;A.titles[id]='O Vazio';A.collections[id]=[];
 A.gear56[id]=['Manto do Vazio','Recupera 600 PV.',a=>a.heal(a.p,600)];A.basicGear65[id]=['Sombra veloz no próximo ataque.',{voidSpeed:1.2}];
 A.evoForms[id]=['Abismo Alado','halo','#9879ff','voidBasic','voidSuper'];
 A.evoBasics.voidBasic='As sombras evoluídas perseguem 20% mais rápido. Vida e dano não mudam.';
 A.evoSupers.voidSuper='O círculo cresce para 7 m; a dimensão dura os mesmos 10 segundos.';
 A.traits701[id]=['Asas do Abismo','Sombras 20% mais rápidas e círculo do Super ampliado.'];
 A.wakes[id]=['Umbra Absoluta','O círculo alcança 7 metros.'];
 const old=A.looks;A.looks=n=>n>=42&&n<=46?[]:n===id?[{id,i:0,key:'base:'+id,name:'Original',tier:'Original',color:'#08090e',price:0}]:old(n);
 A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
 const base=A.castEvo;A.castEvo=(s,p,u,sup)=>p.hero===id?undefined:base(s,p,u,sup);
})();
