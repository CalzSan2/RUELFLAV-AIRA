'use strict'
// Todas as contas recebem o mesmo conjunto até a meia-noite de Brasília.
A.tasks=(hero=0,day=Math.floor((Date.now()-10800000)/86400000))=>{
 const rotate=(items,offset=0)=>items[(day+offset)%items.length]
 const daily=[
   rotate([['Jogue 2 partidas','games',2],['Vença uma partida','wins',1],['Jogue 3 partidas','games',3]]),
   rotate([['Cause 4.000 de dano','damage',4000],['Elimine 3 adversários','kills',3],['Use o Super 2 vezes','supers',2],['Recupere 1.000 de vida','heals',1000]]),
   rotate([['Jogue um Duelo 1x1','mode24',1],['Complete dois duelos 1x1','mode24',2],['Vença no Duelo 1x1','duelWin',1]]),
   rotate([['Jogue Bola Explosiva','mode2'],['Jogue Sobrevivência Solo','mode1'],['Jogue Mata-mata','mode3'],['Jogue Mosaico','mode4'],['Jogue Sobrevivência Duo','mode7'],['Jogue Eclipse','mode6'],['Jogue Sobrevivência Trio','mode8']]),
   rotate([['Cause 12.000 de dano','damage',12000],['Elimine 6 adversários','kills',6],['Use o Super 4 vezes','supers',4],['Vença 2 partidas','wins',2]],2)
 ]
 return [
 ...daily.map(([name,key,n],i)=>[i===2?'Diária • Duelo':'Diária',name,key,n||1,100+i*30,'day']),
 ['Semanal','Elimine 10 adversários','kills',10,220,'week'],
 ['Semanal','Jogue 5 partidas','games',5,150,'week'],
 ['Semanal','Vença 6 partidas','wins',6,300,'week'],
 ['Semanal','Cause 45.000 de dano','damage',45000,350,'week'],
 ['Temporada','Elimine 80 adversários','kills',80,600,'season'],
 ['Temporada','Use 50 Supers','supers',50,500,'season'],
 ['Especial','Vença uma série de Mata-mata','series',1,200,'all'],
 ['Temporada','Vença 15 partidas','wins',15,480,'season'],
 ['Xunk','Vença com '+A.heroes[hero].name,'win'+hero,1,130,'all'],

].map(([type,name,key,goal,coins,scope])=>({type,name,key,goal,coins,scope,id:key+scope+(scope==='day'?goal:'')}))
}
A.medals=[['Estreante','games',1],['Na mira','kills',20],['Campeão','wins',10],['Finalista','series',1],
  ['Frente a frente','mode24',1],['Desafiante','mode24',10],['Duelo de elite','mode24',30],
  ['Primeiro triunfo','duelWin',1],['Duelista','duelWin',10],['Lenda do duelo','duelWin',50],
 ['Sem cair','flawless',5],['Demolidor','damage',100000],['Poder total','supers',50],
 ['Artilharia','kills',100],['Lenda de Aira','wins',100],['Na prorrogação','football',10]]
// Derrotas nas partidas comuns seguem a classe de maestria do Xunk.
A.trophyLoss909=(p,s,v)=>{
 if(s.mode===25)return Math.min(200,p.trophies);
 const event=!!(s.ecos||s.tournament907||s.story!=null||s.mode===16);
 const rank=event?0:Math.max(0,Math.min(10,Math.floor(Math.max(0,Number(p.training?.[v.hero]?.mastery)||0)/650)));
 return Math.min(Math.max(0,p.trophies||0),3+Math.ceil(rank/2));
};
A.finish=(p,s,v)=>{
 if(s.teamPractice||s.practice)return {xp:0,coins:0,trophies:0};
 A.roll(p)
 const win=s.winner===v.team,draw=s.winner===-1
 const ruins=s.mode===16,champion=ruins&&win
 if(champion){p.gems+=100;p.ruinChests+=5}
 const xp=s.forfeit909?0:(win?95:50)+v.kills*10,coins=s.forfeit909?0:(win?55:25)+v.kills*4,trophies=s.mode===25?(win?200:draw?0:-A.trophyLoss909(p,s,v)):s.mode===17?(s.forfeit909?0:v.robotEarned||0):champion?200:win?10:draw?0:-A.trophyLoss909(p,s,v)
 p.xp+=xp;p.passXP+=xp;p.coins+=coins;p.trophies+=s.mode===17?Math.max(0,trophies-(s.robotPaid||0)):trophies
 A.recordProgress(p,s,v)
 const sinalEnergy=A.sinalClanCredit?.(p,s,v)||0
 const passBonus910=A.passBonusSync910?.(p)||0;
 p.log.unshift({passBonus910,sinalEnergy,mode:A.mode(s.mode,s.day).name,map:A.maps[s.map].name,hero:v.hero,kills:v.kills,deaths:v.deaths,xp,coins,trophies,gems:champion?100:0,chests:champion?5:0,place:v.place,result:win?'Vitória':draw?'Empate':'Derrota'})
 p.log.length=Math.min(p.log.length,15)
 return p.log[0]
}
A.recordProgress=(p,s,v)=>{
 const win=s.winner===v.team,ruins=s.mode===16,champion=ruins&&win
 for(const scope of ['all','day','week','season']){
   const o=p[scope]
   for(const [k,n] of Object.entries({games:1,duelWin:+(win&&s.mode===24),wins:+win,kills:v.kills,damage:Math.floor(v.damage||0),heals:Math.floor(v.healing||0),supers:v.casts||0,
      ['mode'+s.mode]:1,flawless:+(win&&!v.deaths),ruins:+ruins,ruinWins:+champion,ruinKills:ruins?v.kills:0,
      topTen:+(ruins&&v.place<=10),topThree:+(ruins&&v.place<=3),survivor:+(ruins&&(v.eliminatedAt??s.t)>=45),series:+(win&&s.mode===3),football:+(win&&s.mode===2),['win'+v.hero]:+win}))o[k]=(o[k]||0)+n
 }
}


// Torre de Transmissão encerrada. Lemos dados antigos sem criar/alterar
// temporadas, e mantemos as recompensas já recebidas no inventário.
A.sinalClanWeek=()=>Math.floor((A.day()+3)/7);
A.sinalClanRewards=Object.freeze([{goal:10,label:'300 moedas',coins:300},{goal:25,label:'1 Baú RVM',chests:1},{goal:50,label:'Emblema Sinal Aberto',emblem:true}]);
A.sinalClanState=(p,week)=>{const e=p.sinalClanEvent;if(!e||(week!=null&&e.week!==week))return null;const c=e.clans?.[p.clanId];return c?{e,c}:null};
A.sinalClanCredit=()=>0;
A.sinalClanMerge=()=>false;
A.sinalClanTotal=p=>{const d=A.sinalClanState(p);if(!d)return 0;const roster=p.clanData?.[p.clanId]?.members||{};return Math.min(50,(d.c.personal||0)+Object.entries(d.c.members||{}).reduce((n,[id,v])=>n+(id!==p.accountId&&roster[id]?Math.min(50,Math.max(0,Number(v)||0)):0),0))};
A.sinalClanClaim=()=>false;
