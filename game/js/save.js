'use strict'
A.profile=()=>A.roll({name:'Jogador',avatar:'fox',emote:'star',effect:0,hero:0,skins:{},items:['hero:0','avatar:fox','emote:star'],heroicoOwnership702:1,coins:1200,gems:80,trophies:0,xp:0,all:{claims:[]},day:{},week:{},season:{},log:[]})
A.member=(p,hero=p.hero)=>{if(!A.canUseHero(p,hero))hero=0;return ({footballSlot908:A.footballSlotValid908(p.footballSlot908)?p.footballSlot908:null,rankEntitlement901:A.isRankHero901(hero)&&p.items.includes("hero:"+hero),secretEntitlement:A.isSecretHero(hero)&&A.ownsSecretHero(p),accountId:p.accountId||"",clanId:p.clanId||"",entry:p.entry||0,clan:p.clan||"",name:p.name,hero,evolved:A.evolved(p,hero),gange:p.items.includes("gange:"+hero),hasGear:p.items.includes("gear:"+hero),skin:p.skins[hero]||0,emote:p.emote,effect:p.effect,level:p.training?.[hero]?.level||1,talent:p.training?.[hero]?.talent||0,gadget:p.training?.[hero]?.gadget||0})}
A.load=(key,defaults)=>{
 try{const saved=JSON.parse(JSON.stringify(window.airaCloud.data[key]||{})||'{}');if(key==='profile'&&saved.items){defaults.calendarVersion=saved.calendarVersion||0;defaults.weyRoster=saved.weyRoster||0;defaults.heroicoOwnership702=saved.heroicoOwnership702||0};return Object.assign(defaults,saved)}catch{return defaults}
}
A.save=(key,data)=>{
 if(key==='profile')A.passBonusSync910?.(data);
 try{window.airaCloud.save(key,data)}
 catch{alert('O navegador bloqueou o salvamento. Permita o armazenamento local.')}
}

A.playerIdValid=id=>typeof id==='string'&&/^AIRA-[A-Z0-9]{5}\.[A-Z0-9]{5}$/.test(id)
A.clanIdValid=id=>typeof id==='string'&&/^AIRA-C-[A-Z0-9]{7}$/.test(id)
A.identityCode=(clan=false)=>{const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',raw=Array.from(crypto.getRandomValues(new Uint8Array(clan?7:10)),v=>alphabet[v%32]).join('');return clan?'AIRA-C-'+raw:'AIRA-'+raw.slice(0,5)+'.'+raw.slice(5)}
A.ensureIdentity=p=>{if(!A.playerIdValid(p.accountId))p.accountId=A.identityCode();if(p.clan&&!A.clanIdValid(p.clanId))p.clanId=A.identityCode(true);return p}
