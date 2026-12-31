'use strict'
A.tierXP=900
A.premiumPrice=5900
A.seasonMs=30*86400000
A.seasonNames702=Object.freeze(["Primeiras impressões", "Céus de Aira", "Ecos do Horizonte", "Forja das Estrelas", "Marés Indomáveis", "Além do Véu", "Revolta de Órion", "Coração da Floresta", "Cidade Neon", "Luzes do Amanhã", "Tempestade Astral", "A Era dos Heróicos", "Ritmo da Rebelião", "Reinos de Cristal", "O Segredo das Relíquias", "Queda dos Titãs", "Fragmentos da Eternidade", "Laços Inquebráveis", "O Último Eclipse", "Ascensão Celestial", "Universo Infinito"]);
A.seasonName702=n=>A.seasonNames702[n-1]||("Novas fronteiras • "+n);
// 00h00 de Brasília. Uma mesma data de virada em todos os perfis.
A.epoch=Date.UTC(2026,11,21,3)
A.calendar=(now=Date.now())=>{
 const period=1+Math.max(0,Math.floor((now-A.epoch)/A.seasonMs))
 const start=A.epoch+(period-1)*A.seasonMs
 return {period,start,end:start+A.seasonMs}
}
A.tier=p=>Math.min(90,Math.floor(p.passXP/A.tierXP))
// Permanent, repeatable post-pass reward. Lifetime chest inventory remains;
 // only this season's credited counter resets on rollover.
A.passBonusState910=p=>{
 const period=p.season?.period||A.calendar().period,extra=Math.max(0,Math.floor(Number(p.passXP)||0)-90*A.tierXP);
 const earned=Math.floor(extra/A.tierXP),credited=p.passBonus910?.period===period?Math.max(0,Math.floor(Number(p.passBonus910.credited)||0)):0;
 return {period,earned,credited,progress:extra%A.tierXP,remaining:A.tierXP-extra%A.tierXP};
};
A.passBonusSync910=(p,period=A.calendar().period)=>{
 if(!p?.season||p.season.period!==period)return 0;
 const b=A.passBonusState910(p),delta=Math.max(0,b.earned-b.credited);
 if(delta){p.ruinChests=(Number(p.ruinChests)||0)+delta;}
 p.passBonus910={period,credited:Math.max(b.earned,b.credited)};
 return delta;
};
A.pass=Array.from({length:90},(_,i)=>{
 const n=i+1
 const free=({3:'emote:heart',5:'avatar:bolt',8:'avatar:crystal',10:'exclusive:1',30:'limited:2',60:'limited:3'})[n]||
   (n%2?'coins:'+(120+n*3):'gems:'+(15+n))
 const special={1:'fragments:6',5:'secret:0',10:'foster6:19',15:'numeral4:20',20:'eclipse:11',25:'secret:1',30:'numeral4:21',35:'sinal5:27',40:'val4:25',45:'pote5:39',50:'collapse4:22',55:'gente4:26',60:'dc4:23',65:'pulso5:33',70:'cd4:24',75:'secret:8',80:'collector3:37',85:'secret:7',90:'shv5:34'}
 const paid=special[n]||(n%2?'gems:'+(160+n*3):'coins:'+(850+20*n))
 return [free,paid]
})
// Preserve original evidence for an owner-reviewed restoration; no balance, skin, or training is erased.
// Catalog by season: permanent first-premium fragments; rotating thematic cosmetics and resources.
const seasonThemes702=[
 [0,2,10,29], [4,12,33,37], [3,5,19,22], [14,25,32], [4,12,15,34],
 [1,13,22,23,24], [2,16,30,31], [13,15,34,39], [31,33,38,29],
 [4,7,29,33], [7,8,11], [26,28,27,9], [1,4,33,20,21],
 [37,38,12], [9,16,22,39], [12,33,37,4], [17,18,39,15,34],
 [5,11,7,4], [20,21,31,38], [0,4,8,33,37]
];
const passCache702=new Map();
A.passForSeason702=period=>{
 period=Math.max(1,Math.floor(Number(period)||1));
 if(period===1)return A.pass;
 if(passCache702.has(period))return passCache702.get(period);
 const rotate=(a,n)=>a.length?a.slice(n%a.length).concat(a.slice(0,n%a.length)):[];
 const theme=seasonThemes702[(period-2)%seasonThemes702.length];
 const available=A.looksAll.filter(l=>l.i>0&&l.price>0&&!A.isRetiredHero(l.id)&&!A.isSecretHero(l.id)&&!A.heroes[l.id].origin&&!A.heroes[l.id].event611);
 const premium=available.filter(l=>['Lendária','Secreta'].includes(l.tier));
 const onTheme=rotate(premium.filter(l=>theme.includes(l.id)),period-2);
 const other=rotate(premium.filter(l=>!theme.includes(l.id)),period*7);
 const finale=onTheme.at(-1)||other.at(-1);
 const selection=[...onTheme.filter(l=>l!==finale),...other.filter(l=>l!==finale)].slice(0,17).concat(finale);
 const free=rotate(available.filter(l=>theme.includes(l.id)&&['Rara','Épica','Mítica'].includes(l.tier)),period);
 const avatar=['avatar:auroraAvatar','avatar:astronautAvatar','avatar:lanternAvatar','avatar:dragonAvatar','avatar:prismAvatar','avatar:foxAvatar'];
 const emote=['emote:happyEmote','emote:sleepEmote','emote:rageEmote','emote:partyEmote','emote:wowEmote','emote:ggEmote'];
 const variation=(period%5)*10;
 const track=A.pass.map((row,i)=>{
  const n=i+1;
  const reward=({3:emote[period%emote.length],5:avatar[period%avatar.length],8:avatar[(period+2)%avatar.length],10:free[0]?.key,30:free[1]?.key,60:free[2]?.key})[n]||
    (n%2?'coins:'+(120+n*3+variation):'gems:'+(15+n+Math.floor(variation/5)));
  const paid=n===1?'fragments:6':n%5===0?selection[n/5-1].key:n%2?'gems:'+(160+n*3+variation):'coins:'+(850+n*20+variation*2);
  return [reward,paid];
 });
 // Keep the cache bounded long into the game's life.
 if(passCache702.size>=24)passCache702.delete(passCache702.keys().next().value);
 passCache702.set(period,track);return track;
};
A.passForProfile702=p=>A.passForSeason702(p?.season?.period||A.calendar().period);
A.reconcileHeroicos702=(p,now)=>{
 if(p.heroicoOwnership702===1)return;
 const ids=A.trioLivre702, present=ids.filter(id=>p.items.includes('hero:'+id));
 const receipts=p.heroicoPurchases702&&typeof p.heroicoPurchases702==='object'?p.heroicoPurchases702:{};
 if(present.length===ids.length){
   const unverified=present.filter(id=>!receipts[id]);
   if(unverified.length){
     p.heroicoReview702={version:1,at:now,archived:unverified,reason:'Desbloqueio indistinguível da concessão automática Protein'};
     p.items=p.items.filter(k=>!unverified.some(id=>k==='hero:'+id));
   }
 }
 p.heroicoOwnership702=1;
};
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
 A.reconcileHeroicos702(p,now)
 // A previous buyer who already redeemed old tier one receives the upgrade once.
 if(p.premium&&p.passClaims.includes(1)&&p.premiumFragments702Season!==calendar.period&&p.season?.period===calendar.period){
   p.wild701=(Number.isSafeInteger(p.wild701)?p.wild701:0)+6;
   p.premiumFragments702Season=calendar.period;
 }
 if(!A.canUseHero(p,p.hero)||!p.items.includes('hero:'+p.hero))p.hero=0
 p.ladder??=0;p.training??={};p.banner??=0;p.frame??=0;p.title??=-1
 p.spentXP??=0;p.chests??={};p.ruinChests??=0
 const day=Math.floor((now-10800000)/86400000)
 const ids={day,week:Math.floor((day+3)/7),season:calendar.period}
 for(const [key,id] of Object.entries(ids))if(p[key].period!==id){
   p[key]={period:id,claims:[]}
   if(key==='season'){p.chests={};p.passXP=0;p.premium=false;p.passClaims=[];p.passBonus910={period:id,credited:0}}
 }
 A.passBonusSync910(p,calendar.period);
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
 const pool=A.looksAll.filter(l=>l.i>0&&!l.event611&&!l.passOnly800&&!p.items.includes(l.key)&&(!A.heroes[l.id].origin||p.items.includes('hero:'+l.id)))
 if(pool.length&&(c.stage===10||Math.random()<.12+.055*c.stage)){
   r.skin=pool[Math.floor(Math.random()*pool.length)].key
   p.items.push(r.skin)
 }
}
