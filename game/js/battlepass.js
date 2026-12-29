'use strict'
A.tierXP=900
A.premiumPrice=5900
A.seasonMs=30*86400000
// 00h00 de Brasília. Uma mesma data de virada em todos os perfis.
A.epoch=Date.UTC(2026,11,21,3)
A.calendar=(now=Date.now())=>{
 const period=1+Math.max(0,Math.floor((now-A.epoch)/A.seasonMs))
 const start=A.epoch+(period-1)*A.seasonMs
 return {period,start,end:start+A.seasonMs}
}
A.tier=p=>Math.min(90,Math.floor(p.passXP/A.tierXP))
A.pass=Array.from({length:90},(_,i)=>{
 const n=i+1
 const free=({3:'emote:heart',5:'avatar:bolt',8:'avatar:crystal',10:'exclusive:1',30:'limited:2',60:'limited:3'})[n]||
   (n%2?'coins:'+(120+n*3):'gems:'+(15+n))
 const paid=({1:'avatar:crown',3:'effect:1',5:'exclusive:0',7:'emote:crown',10:'exclusive:5'})[n]||
   (n%10===0?'royal:'+((n/10)%10):n%2?'gems:'+(70+n*2):'coins:'+(450+10*n))
 return [free,paid]
})
A.roll=(p,now=Date.now())=>{
 const calendar=A.calendar(now)
 // Arquive o inventário antigo antes de reutilizar o índice 17 para Wey.
 if(!p.weyRoster){
   const retired=k=>/^(hero|base|skin|exclusive|limited|sail|mecha|witch|royal|secret):(1[7-9]|2[0-4])$/.test(k)
   const old=p.items.filter(retired)
   if(old.length)p.retired20={items:old,training:{},skins:{}}
   p.items=p.items.filter(k=>!retired(k))
   for(let i=17;i<=24;i++)for(const key of ['training','skins']){
     if(!p[key]?.[i])continue
     if(p.retired20)p.retired20[key][i]=p[key][i]
     delete p[key][i]
   }
   if(p.title>=17)p.title=-1
   for(const r of p.log||[])if(r.hero>=17)r.hero=-1
   for(const c of Object.values(p.chests||{}))if(c.reward?.skin&&retired(c.reward.skin))delete c.reward.skin
   if(p.chapter>=15&&!p.items.includes('hero:17'))p.items.push('hero:17')
   if(p.chapter>=25&&!p.items.includes('secret:17'))p.items.push('secret:17')
   p.weyRoster=1
 }
 // A primeira conversão preserva compras, resgates e progresso do passe antigo.
 if(p.calendarVersion!==1){
   p.calendarVersion=1
   p.season={claims:[],...p.season,period:calendar.period}
 }
 p.seasonStart=calendar.start
 p.passXP??=0;p.passClaims??=[];p.premium??=false
 if(!p.items.includes('hero:0'))p.items.unshift('hero:0')
 for(const id of A.trioLivre702)if(!p.items.includes('hero:'+id))p.items.push('hero:'+id)
 if(!A.canUseHero(p,p.hero)||!p.items.includes('hero:'+p.hero))p.hero=0
 p.ladder??=0;p.training??={};p.banner??=0;p.frame??=0;p.title??=-1
 p.spentXP??=0;p.chests??={};p.ruinChests??=0
 const day=Math.floor((now-10800000)/86400000)
 const ids={day,week:Math.floor((day+3)/7),season:calendar.period}
 for(const [key,id] of Object.entries(ids))if(p[key].period!==id){
   p[key]={period:id,claims:[]}
   if(key==='season'){p.chests={};p.passXP=0;p.premium=false;p.passClaims=[]}
 }
 return p
}
A.level=p=>1+Math.floor(p.xp/300)
A.availableXP=p=>Math.max(0,p.xp-(p.spentXP||0))
A.chestReward=stage=>({coins:40+stage*25,gems:stage*4+(stage===10?60:0),xp:100+stage*35})
A.openChest=(p,i,seal=false)=>{
 if(!Number.isInteger(i)||i<0||i>=A.tier(p))throw Error('Patamar bloqueado')
 const c=p.chests[i]??={stage:1}
 return A.rollChest(p,c,seal)
}
A.openRuinChest=(p,seal=false)=>{
 if(!p.ruinChests)throw Error('Você já abriu todos os baús de Ruínas.')
 if(!p.ruinChest||p.ruinChest.reward)p.ruinChest={stage:1}
 A.rollChest(p,p.ruinChest,seal)
 if(p.ruinChest.reward)p.ruinChests--
}
A.rollChest=(p,c,seal=false)=>{
 if(c.reward)throw Error('Este baú já foi aberto')
 if(seal){
   if(c.sealed||c.stage>=10)throw Error('Selo indisponível neste baú')
   c.sealed=true;c.stage++;return
 }
 if(c.stage<10&&Math.random()<.78){c.stage++;return}
 const r=c.reward=A.chestReward(c.stage)
 const fragment=A.rollFragment(p)
 if(fragment)r.fragment=fragment
 p.coins+=r.coins;p.gems+=r.gems;p.xp+=r.xp;p.passXP+=r.xp
 const pool=A.looksAll.filter(l=>l.i>0&&!l.event611&&!p.items.includes(l.key)&&(!A.heroes[l.id].origin||p.items.includes('hero:'+l.id)))
 if(pool.length&&(c.stage===10||Math.random()<.12+.055*c.stage)){
   r.skin=pool[Math.floor(Math.random()*pool.length)].key
   p.items.push(r.skin)
 }
}
