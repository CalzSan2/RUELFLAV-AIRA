'use strict'
// Guardiões da Luz. Cada conta compartilha o calendário global e tem seu próprio histórico de resgates.
A.irisId=38
A.heroes.push({id:38,name:'Íris',rarity:5,role:'Tiro Preciso',hp:4900,speed:5.7,damage:940,delay:.42,range:14,count:1,attack:'Raio de Âmbar',superName:'Leque Solar',special:'Abre as asas e solta cinco raios em leque. Cada raio causa 680 de dano e pode ricochetear duas vezes.',price:0,event611:true,color:'#48edd5',coat:'#332060',superColor:'#ffb039',skin:'Aurora Imperial',bio:'Uma mariposa que guarda a última lâmpada do céu. Íris lê a luz nas próprias asas e encontra caminhos até pelas paredes.'})
A.basicInfo[38]='Um raio de 940 de dano que rebate uma vez na parede. Acerte pelas laterais para surpreender um rival.'
A.superInfo[38]=A.heroes[38].special
A.titles[38]='Farol da madrugada'
A.collections[38]=[]
A.wakes[38]=['Coroa de luz','O Leque Solar ganha dois raios e cada um pode ricochetear três vezes.']
A.gear56[38]=['Lente dupla','Próximo ataque básico em até 8 s • O próximo raio percorre 30% a mais e rebate duas vezes.',()=>{}]
A.basicGear65[38]=['O próximo raio percorre 30% a mais e rebate duas vezes.',{lens611:true}]
const priorLooks611=A.looks
A.looks=id=>id!==38?priorLooks611(id):[{id,i:0,key:'base:38',name:'Original',color:'#4fe4ce',price:0,tier:'Original'},{id,i:1,key:'aurora:38',name:'Aurora Imperial',color:'#ff91cf',price:0,tier:'Mega Rara',event611:true}]
A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id))
A.irisCast611=(s,p,power,boost=false,lens=false)=>{
 const count=power?(boost?7:5):1,vel=power?19:25,range=power?19:lens?18.2:14
 const colors=p.skin===1?['#ff71ca','#fff3a2','#ad8aff']:['#54ffe3','#f6e875','#85dbff'],ticket=power?null:{}
 for(let n=0;n<count;n++){
  const a=p.angle+(n-(count-1)/2)*.20
  s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:vel*Math.cos(a),vz:vel*Math.sin(a),r:power?.29:.19,life:range/vel,damage:(power?680:940)*(A.survival(s.mode)?.56:1),bounce:true,iris611:power?(boost?3:2):lens?2:1,color:colors[n%3],power,ticket,...A.shvSourceFields(p)})
 }
 return true
}
A.light611=Object.freeze({start:Date.parse('2026-12-28T19:30:00Z'),end:Date.parse('2027-01-04T19:30:00Z'),chances:[.08,.12,.16,.2,.25,.35,1]})
A.day611=(now=Date.now())=>Math.min(7,Math.max(0,1+Math.floor((now-A.light611.start)/86400000)))
A.open611=(now=Date.now())=>now>=A.light611.start&&now<A.light611.end
A.rewards611=[{coins:200},{xp:450},{gems:30},{chests:1},{coins:500},{gems:70},{skin:true}]
A.next611=p=>p.light611?.claims?.length||0
A.ready611=p=>A.next611(p)<7&&(p.light611?.energy||0)>=3
A.record611=(p,s,v,now=Date.now())=>{
 if(s.forfeit909||s.teamPractice||s.practice||s.school60||s.story!=null||s.penaltyPractice||v.bench||v.bot||s.winner==null)return null
 if(!A.open611(now))return null
 const e=p.light611??={claims:[],energy:0}
 if(e.claims.length>=A.day611(now)||e.energy>=3)return null
 e.energy=Math.min(3,e.energy+(s.winner===v.team?2:1))
 return e.energy===3?'Guardiões da Luz • Resgatar recompensa':'Guardiões da Luz • '+e.energy+' / 3 de luz'
}
A.claim611=(p,i,rng=Math.random)=>{
 const e=p.light611
 if(!e||!Number.isInteger(i)||i!==A.next611(p)||!A.ready611(p))return null
 // Só uma etapa que já recebeu os três pontos durante o evento pode ser resgatada após o fim.
 const r={...A.rewards611[i]}
 if(!p.items.includes('hero:38')&&(i===6||rng()<A.light611.chances[i])){p.items.push('hero:38');r.hero=true}
 if(r.skin&&!p.items.includes('aurora:38'))p.items.push('aurora:38')
 p.coins+=r.coins||0;p.gems+=r.gems||0;p.xp+=r.xp||0;p.passXP+=r.xp||0;p.ruinChests+=r.chests||0
 e.claims.push(r);e.energy=0
 return r
}
const finish611=A.finish
const paid611=new WeakMap()
A.finish=(p,s,v)=>{
 if(paid611.get(s)?.has(p))return paid611.get(s).get(p)
 const loot=finish611(p,s,v)
 if(s.ranked&&!s.forfeit909&&!s.practice&&!v.bench&&!v.bot&&s.series&&Math.max(...s.series.score)>=2){
  const win=s.winner===v.team,coins=win?75:25,xp=win?150:50
  p.coins+=coins;p.xp+=xp;p.passXP+=xp;loot.coins+=coins;loot.xp+=xp
  if(win){p.gems+=10;loot.rankGems=10;loot.gems=(loot.gems||0)+10}
 }
 loot.flare611=A.record611(p,s,v)
 if(!paid611.has(s))paid611.set(s,new WeakMap())
 paid611.get(s).set(p,loot)
 return loot
}
