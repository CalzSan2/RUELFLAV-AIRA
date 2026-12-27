'use strict'
// Todas as contas recebem o mesmo conjunto até a meia-noite de Brasília.
A.tasks=(hero=0,day=Math.floor((Date.now()-10800000)/86400000))=>{
 const rotate=(items,offset=0)=>items[(day+offset)%items.length]
 const daily=[
   rotate([['Jogue 2 partidas','games',2],['Vença uma partida','wins',1],['Jogue 3 partidas','games',3]]),
   rotate([['Cause 4.000 de dano','damage',4000],['Elimine 3 adversários','kills',3],['Use o Super 2 vezes','supers',2],['Recupere 1.000 de vida','heals',1000]]),
   rotate([['Jogue uma partida de Ruínas','ruins',1],['Fique entre os 10 melhores em Ruínas','topTen',1],['Elimine 1 rival em Ruínas','ruinKills',1],['Sobreviva por 45 s em Ruínas','survivor',1]]),
   rotate([['Jogue Bola Explosiva','mode2'],['Jogue Sobrevivência Solo','mode1'],['Jogue Mata-mata','mode3'],['Jogue Mosaico','mode4'],['Jogue Sobrevivência Duo','mode7'],['Jogue Eclipse','mode6'],['Jogue Sobrevivência Trio','mode8']]),
   rotate([['Cause 12.000 de dano','damage',12000],['Elimine 6 adversários','kills',6],['Use o Super 4 vezes','supers',4],['Vença 2 partidas','wins',2]],2)
 ]
 return [
 ...daily.map(([name,key,n],i)=>[i===2?'Diária • Ruínas':'Diária',name,key,n||1,100+i*30,'day']),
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
 ['Explorador das ruínas','ruins',1],['Entre os dez','topTen',5],['Pódio do templo','topThree',3],
 ['Último de pé','ruinWins',1],['Rei das ruínas','ruinWins',10],['Caçador de relíquias','ruinKills',50],
 ['Sem cair','flawless',5],['Demolidor','damage',100000],['Poder total','supers',50],
 ['Artilharia','kills',100],['Lenda de Aira','wins',100],['Na prorrogação','football',10]]
A.finish=(p,s,v)=>{
 A.roll(p)
 const win=s.winner===v.team,draw=s.winner===-1
 const ruins=s.mode===16,champion=ruins&&win
 if(champion){p.gems+=100;p.ruinChests+=5}
 const xp=(win?95:50)+v.kills*10,coins=(win?55:25)+v.kills*4,trophies=s.mode===17?(v.robotEarned||0):champion?200:win?10:draw?0:-Math.min(3,p.trophies)
 p.xp+=xp;p.passXP+=xp;p.coins+=coins;p.trophies+=s.mode===17?Math.max(0,trophies-(s.robotPaid||0)):trophies
 A.recordProgress(p,s,v)
 const sinalEnergy=A.sinalClanCredit?.(p,s,v)||0
 p.log.unshift({sinalEnergy,mode:A.mode(s.mode,s.day).name,map:A.maps[s.map].name,hero:v.hero,kills:v.kills,deaths:v.deaths,xp,coins,trophies,gems:champion?100:0,chests:champion?5:0,place:v.place,result:win?'Vitória':draw?'Empate':'Derrota'})
 p.log.length=Math.min(p.log.length,15)
 return p.log[0]
}
A.recordProgress=(p,s,v)=>{
 const win=s.winner===v.team,ruins=s.mode===16,champion=ruins&&win
 for(const scope of ['all','day','week','season']){
   const o=p[scope]
   for(const [k,n] of Object.entries({games:1,wins:+win,kills:v.kills,damage:Math.floor(v.damage||0),heals:Math.floor(v.healing||0),supers:v.casts||0,
      ['mode'+s.mode]:1,flawless:+(win&&!v.deaths),ruins:+ruins,ruinWins:+champion,ruinKills:ruins?v.kills:0,
      topTen:+(ruins&&v.place<=10),topThree:+(ruins&&v.place<=3),survivor:+(ruins&&(v.eliminatedAt??s.t)>=45),series:+(win&&s.mode===3),football:+(win&&s.mode===2),['win'+v.hero]:+win}))o[k]=(o[k]||0)+n
 }
}


// Sinal Aberto: progresso semanal de entregas; salvamento nas contas existentes.
A.sinalClanWeek=()=>Math.floor((A.day()+3)/7);
A.sinalClanRewards=Object.freeze([{goal:10,label:'300 moedas',coins:300},{goal:25,label:'1 Baú RVM',chests:1},{goal:50,label:'Emblema Sinal Aberto',emblem:true}]);
A.sinalClanState=(p,week=A.sinalClanWeek())=>{
 if(!A.clanIdValid(p.clanId)||!A.playerIdValid(p.accountId))return null;
 const e=p.sinalClanEvent??={};if(e.week!==week){e.week=week;e.clans={};e.claimed=[];e.seen=[]}
 const c=e.clans[p.clanId]??={personal:0,members:{}};return {e,c};
};
A.sinalClanCredit=(p,s,v)=>{
 if(!p.clan||s.practice||s.story!=null||s.winner==null||![0,5,11].includes(s.mode)||v.bot||v.bench||typeof s.sinalMatchId!=='string')return 0;
 const state=A.sinalClanState(p);if(!state)return 0;const {e,c}=state;
 if(e.seen.includes(s.sinalMatchId))return 0;
 const total=A.sinalClanTotal(p);
 const n=s.mode===0&&total<10?Math.min(15,Math.max(0,Math.floor(v.sinalDeliveries||0))):s.mode===5&&total>=10&&total<25&&s.winner===v.team?15:s.mode===11&&total>=25&&total<50&&s.winner===0&&v.team===0?25:0;if(!n)return 0;
 e.seen.push(s.sinalMatchId);c.personal=Math.min(50,c.personal+n);c.members[p.accountId]=c.personal;return n;
};
A.sinalClanMerge=(p,from,week,count)=>{
 const state=A.sinalClanState(p);if(!state||week!==state.e.week||!A.playerIdValid(from)||from===p.accountId||!Number.isInteger(count)||count<0||count>50)return false;
 const clan=p.clanData?.[p.clanId];if(!clan?.members?.[from])return false;
 state.c.members[from]=Math.max(state.c.members[from]||0,count);return true;
};
A.sinalClanTotal=p=>{const d=A.sinalClanState(p);if(!d)return 0;const roster=p.clanData?.[p.clanId]?.members||{};return Math.min(50,d.c.personal+Object.entries(d.c.members).reduce((n,[id,v])=>n+(id!==p.accountId&&roster[id]?Math.min(50,Math.max(0,Number(v)||0)):0),0));};
A.sinalClanClaim=(p,index)=>{
 const r=A.sinalClanRewards[index],state=A.sinalClanState(p);if(!r||!state||state.c.personal<1||A.sinalClanTotal(p)<r.goal||state.e.claimed.includes(index))return false;
 if(r.emblem&&p.items.includes('emblem:sinal'))return false;
 state.e.claimed.push(index);if(r.coins)p.coins+=r.coins;if(r.chests)p.ruinChests=(p.ruinChests||0)+r.chests;if(r.emblem)p.items.push('emblem:sinal');return true;
};
