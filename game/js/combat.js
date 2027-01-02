'use strict'
const pulsoPreviousTargets=A.targets;
A.targets=(s,p)=>[...pulsoPreviousTargets(s,p).filter(q=>!q.dedeSpecter909),...(s.clones||[]).filter(q=>(q.pulsoFarol||q.shvClone||q.bitaCannon||q.dedeBody909)&&q.life>0&&q.hp>0&&q.team!==p.team)];
// RVM crates are neutral damage targets, never player-only targeting/healing targets.
A.damageTargets=(s,p)=>[...A.targets(s,p),...(s.boxes||[]).filter(q=>!q.dead)];
A.rvmShared=s=>s.mode===7||s.mode===8;
A.rvmAdd=(s,p,n)=>{
 if(!p||!Number.isFinite(n)||n<=0)return false;
 const team=A.rvmShared(s)?s.players.filter(v=>v.team===p.team&&!v.dead&&!v.bench):p.dead?[]:[p];
 if(!team.length)return false;
 if(A.rvmShared(s)){s.rvmTeams??={};s.rvmTeams[p.team]=(s.rvmTeams[p.team]||0)+n;}
 for(const v of team){
  v.cubes=(v.cubes||0)+n;
  const body=v.fantomPossession?.base||v;
  body.max+=400*n;body.hp=Math.min(body.max,body.hp+400*n);
  if(v.fantomHostBy!=null){const controller=s.players[v.fantomHostBy];if(controller?.fantomPossession?.target===v.id){controller.max=v.max;controller.hp=v.hp;}}
  A.fx(s,v,'#aaff44',2.4);
 }
 return true;
};
A.rvmDrop=(s,p)=>{
 if(!p.cubes&&!(A.rvmShared(s)&&s.rvmTeams?.[p.team]))return;
 let n=p.cubes||0;
 if(A.rvmShared(s)&&s.rvmTeams?.[p.team]!=null){
   n=s.players.some(v=>v!==p&&v.team===p.team&&!v.dead&&!v.bench&&v.hp>0)?0:s.rvmTeams[p.team];
   if(n)s.rvmTeams[p.team]=0;
 }
 if(n)(s.cubes??=[]).push({x:p.x,z:p.z,n,id:++s.seq});
 p.max-=400*(p.cubes||0);p.cubes=0;
};
A.rvmRestore=(s,p)=>{
 if(!A.rvmShared(s))return;
 const n=s.rvmTeams?.[p.team]||0;p.max+=400*(n-(p.cubes||0));p.cubes=n;
};
A.rvmHit=(s,q,source,damage)=>{
 if(q.dead||!source||!Number.isFinite(damage)||damage<=0)return;
 const owner=s.players.find(v=>v.id===source.id);
 if(!owner||owner.bench)return;
 const dealt=Math.min(q.hp,damage*(1+.1*(source.cubes||0)));
 if(!(dealt>0))return;
 q.hp=Math.max(0,q.hp-dealt);q.rvmHitAt=s.t;
 if(s.t-(q.rvmFxAt??-10)>=.14||q.hp===0){
   q.rvmFxAt=s.t;A.fx(s,q,'#ffc15c',1.25);
   Object.assign(s.fx.at(-1),{damage:Math.round(dealt),rvm:true,target:q.id});
   if(owner)A.audioEvent803(s,'impact',owner,{x:q.x,z:q.z,target:q.id,variant:'box'});
 }
 if(q.hp>0)return;
 q.dead=1;
 if(!A.rvmShared(s)||!A.rvmAdd(s,owner,1))(s.cubes??=[]).push({x:q.x,z:q.z,n:1,id:++s.seq});
 A.fx(s,q,'#aaff44',2.2);
};
A.fx=(s,p,color,n=1)=>s.fx.push({x:p.x,z:p.z,color,n,id:++s.seq,time:.35})
// Audio cues are authoritative presentation metadata, not simulation inputs.
// Independent ID counter, immutable append (aim-preview copies can't leak),
// short bounded history surviving an ordinary network snapshot interval.
A.audioEvent803=(s,kind,p,opts={})=>{
 if(!s||s.audioPreview803)return;
 const x=Number(opts.x??p?.x),z=Number(opts.z??p?.z),h=Number(opts.hero??p?.hero??-1);
 if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(s.t))return;
 const e={i:s.audioSeq803=(s.audioSeq803||0)+1,t:s.t,k:kind,x,z,h,a:p?.id??-1,f:Number(opts.form??p?.form??0)};
 if(Number.isFinite(opts.target))e.v=opts.target;if(opts.variant)e.b=opts.variant;if(opts.boost)e.u=1;
 s.audio803=[...(s.audio803||[]).filter(q=>s.t-q.t<.85).slice(-31),e];
};

A.hit=function hit705(s,p,k,damage,ticket,exactFantom=false){
 if(p.dedeBody909){A.dedeBodyHit909(s,p,k,damage,ticket);return;}
 if(p.dedeSpecter909&&!p.dedeBodyHit909)return;
 if(!exactFantom&&k?.collectorEcho)damage*=k.collectorScale||.45;
 if(p.shvClone){A.shvCloneHit(s,p,k,damage,ticket);return}
 if(p.pulsoFarol){A.pulsoFarolHit(s,p,k,damage,ticket);return}
 if(p.bitaCannon){A.bitaCannonHit(s,p,k,damage,ticket);return}
 if(p.box){A.rvmHit(s,p,k,damage);return}
 if(p.vault){A.vaultHit(s,p,k,damage,ticket);return}
 if(p.dead||(!exactFantom&&(A.brothers(p,k)||p.bag||p.flight>0||(k&&(p.snGhostUntil>s.t||p.snFlightUntil>s.t))||((p.shield>0||p.spawnShield>0||p.dash)&&k))))return
 if(!exactFantom&&k&&snIncoming(s,p,k,damage))return;
 if(exactFantom&&k)A.credit(s,k,ticket);
 if(k&&!exactFantom){
   damage*=1+.1*(k.cubes||0);
   if(k.hero===23&&k.hp<k.max*.3)damage*=1.25
   if(k.horde)damage*=.26+s.wave*.021
   if(k.storyDamage)damage*=k.storyDamage
   A.credit(s,k,ticket)
   damage*= (1+.035*(k.level-1))*(k.talent===1&&k.hp<k.max*.5?1.18:1)
 }
 if(!exactFantom&&p.jeyMonsterUntil>s.t)damage*=.7
 if(!exactFantom&&k&&p.guard>0)damage*=.52
 if(!exactFantom&&k&&(s.mode===7||s.mode===8))damage*=.54
 if(k&&!exactFantom)damage=A.pulsoMitigate(s,p,k,damage)
 if(k){
   let absorbed=0
   if(!exactFantom&&p.armor67>0&&p.armorUntil>s.t){
     absorbed=Math.min(damage,p.armor67)
     damage-=absorbed;p.armor67-=absorbed
   }
   if(s.mode===25&&!p.voidPhase&&A.footballDamage804?.(s,p,k,damage,ticket)===false)return;
   const dealt=absorbed+Math.min(damage,p.hp)
   if(dealt>=35){p.snLastDmg=dealt;p.snGroghReady=true;}
   if(dealt>=35){
     // One hit marker per volley, even when multiple pellets connect.
     const hit=s.fx.find(f=>f.time===.35&&f.source===k.id&&f.target===p.id)
     if(hit)hit.damage+=Math.round(dealt)
     else{
       const style=A.impacts[k.effect]||A.impacts[0]
       A.fx(s,p,style.color,1.15)
       Object.assign(s.fx.at(-1),{source:k.id,target:p.id,damage:Math.round(dealt),style:k.effect||0})
       A.audioEvent803(s,'impact',k,{x:p.x,z:p.z,target:p.id,variant:absorbed>0&&damage<=0?'armor':'hit'})
     }
   }
   A.onDamage(s,p,k,dealt)
   k.damage+=dealt
 }
 if(!k&&s.mode===25&&!p.voidPhase&&A.footballDamage804?.(s,p,k,damage,ticket)===false)return;
 p.hp=Math.max(0,p.hp-damage);p.rest=3.5;p.flash=.38
 if(k?.evolved&&ticket&&damage>0)A.evoContact701(s,k,p,ticket)
 // The occupied actor uses the victim's health pool, never Fantom's. A hit
 // keeps the possession in place unless that body genuinely reaches zero.
 if(p.fantomPossession){
   const host=s.players[p.fantomPossession.target];
   if(host&&host.fantomHostBy===p.id)host.hp=p.hp;
   if(p.hp<=0){
     // Restore the original controller and apply its own exact exit cost;
     // finish the actual victim's KO only once. Do not reward friendly kills.
     A.fantomRelease(s,p,true);
     hit705(s,p,null,p.max*.15,undefined,true);
     if(host&&!host.dead&&host.hp<=0)hit705(s,host,k&&k.team!==host.team?k:null,0,undefined,true);
     return;
   }
 }
 if(p.hp||p.dead)return
 if(k&&p.evolved&&A.evoRescue701(s,p))return
 A.clearWeyTrail805?.(s,p);
 const skinSight800=A.skinKOContext800?.(p);
 A.rvmDrop(s,p);
 p.gearReady65=0;p.genteUntil=0;p.genteBank=0;p.jeyMonsterUntil=0;p.hidden=false;p.poison=p.burn=p.slow=p.guard=p.ultra=p.stun=p.rush=0;p.dead=3;p.down=A.rvmShared(s)?14:0;p.revive=0;p.respawnAt917=A.rvmShared(s)?s.t+14:0;p.respawnAnchor917=null;p.deaths++;p.walk=false
 if(s.mode===16){p.eliminatedAt=s.t;p.place=1+s.players.filter(v=>!v.dead).length}
 p.armor67=p.armorUntil=p.frenzyUntil=0;p.pickup67=null
 A.onKO(s,p,k);A.collectorCapture(s,p,k);A.fx(s,p,'#ff7454',3)
 A.skinKO800?.(s,s.fx.at(-1),p,k,skinSight800)
 A.koDustRecord916(s,p,skinSight800);
 if(A.rvmShared(s)&&!A.cancelWipedTeam917(s,p.team))A.survivalAnchor917(s,p);
 if(k){k.kills++;if(k.hero===18)k.jeyBoost=s.t+3}
 if(s.ball.owner===p.id){if(s.mode===25)A.footballDropOnKO804?.(s,p);else Object.assign(s.ball,{owner:-1,vx:0,vz:0})}
 p.carrying=false
}
// Compact cosmetic KO ledger; no extra attack, time, hitbox or RNG. Reuse
// the authoritative KO sequence; nearby settled deposits coalesce, and a
// long-running arena retains at most 72 deposits.
A.koDustRecord916=(s,p,sight)=>{
 if(s.audioPreview803||!s.players.includes(p)||p.bench||p.horde||p.boss)return;
 const list=s.koDust916??=[],q={id:s.seq,who:p.id,death:p.deaths,x:+p.x.toFixed(2),z:+p.z.toFixed(2),t:+s.t.toFixed(3),a:p.angle,hero:p.hero,skin:p.skin||0,team:p.team,phase:p.voidPhase||0,hidden:!!sight,count:1};
 const same=r=>r.phase===q.phase&&r.hidden===q.hidden&&(!q.hidden||r.team===q.team);
 const near=list.findIndex(r=>same(r)&&q.t-r.t>1.82&&Math.hypot(r.x-q.x,r.z-q.z)<1.65);
 if(near>=0){q.count=Math.min(8,list[near].count+1);list.splice(near,1);}
 if(list.length>=72){
   const old=list.shift(),target=list.filter(r=>r.phase===old.phase&&r.hidden===old.hidden&&(!r.hidden||r.team===old.team)).sort((a,b)=>Math.hypot(a.x-old.x,a.z-old.z)-Math.hypot(b.x-old.x,b.z-old.z))[0];
   if(target)target.count=Math.min(8,target.count+old.count);
 }
 list.push(q);
};
const fantomRawHit705=A.hit; // Exact possession penalty, including timeout.

// Dedé: every volley uses one shared credit ticket. The two/three contact
// rhythm is per cast, per target/life; evolution refund has a global cooldown.
A.dedeBasic902=(s,p,gear=false)=>{
 const h=A.heroes[A.dedeId],triple=gear===true||p.shotIndex%3===0,first=s.shots.length,cast=++s.seq,color=A.looks(41)[p.skin]?.color||h.superColor;
 volley(s,p,triple?3:2,triple?.24:.135,triple?430:h.damage,21,h.range,false,{color});
 for(const b of s.shots.slice(first))Object.assign(b,{dedePulse901:true,dedeCast902:cast,dedeLife902:p.deaths,dedeTriple902:triple,r:triple?.33:.30});
 if(triple){A.fx(s,p,color,1.1);Object.assign(s.fx.at(-1),{time:.35});}
};
A.dedeContact902=(s,p,v,b)=>{
 if(p.hero!==A.dedeId||p.dead||p.shvActor||p.collectorEcho||b.dedeLife902!==p.deaths||v.dead||v.box||v.vault||!s.players.includes(v))return;
 const m=p.dedeMemory902?.death===p.deaths?p.dedeMemory902:(p.dedeMemory902={death:p.deaths,hits:{},cool:0});
 for(const k of Object.keys(m.hits))if(m.hits[k].until<s.t)delete m.hits[k];
 const k=b.dedeCast902+':'+v.id+':'+v.deaths,hit=m.hits[k]??=( {n:0,until:s.t+1.1} );
 if(++hit.n!==2)return;
 v.slow=Math.max(v.slow||0,.75);p.haste=Math.max(p.haste||0,.8);
 A.fx(s,v,b.color||'#ffd259',1.22);
 if(p.evolved&&m.cool<=s.t){m.cool=s.t+3.5;p.fix=Math.min(3,p.fix+1);p.trait701??={};p.trait701.flash=s.t+1.3;p.trait701.cool=m.cool;A.fx(s,p,'#ca90ff',1.45);A.audioEvent803(s,'gear',p,{hero:41,variant:'rhythm'});}
};
// Astral separation: one authoritative player plus a stationary body hit target.
// A hit on the spirit is ignored; damage to the body uses the original HP pool,
// standard armor/damage/KO attribution and the body location for football fouls.
A.dedeBody909=(s,p)=>p?.dedeSpecter909&&(s.clones||[]).find(q=>q.dedeBody909&&q.id===p.dedeSpecter909.id&&q.owner===p.id);
A.dedeReturn909=(s,p,restore=true)=>{
 const state=p.dedeSpecter909;if(!state)return false;
 const q=A.dedeBody909(s,p),x=q?.x??state.x,z=q?.z??state.z,angle=q?.angle??state.angle;
 s.clones=(s.clones||[]).filter(c=>!(c.dedeBody909&&c.owner===p.id));
 delete p.dedeSpecter909;delete p.dedeBodyHit909;
 if(restore){Object.assign(p,{x,z,angle,vx:0,vz:0,walk:false,dash:0,flight:0,sinalFlight:null,stun:0,queued:null});A.land(s,p);A.fx(s,p,'#c987ff',2);}
 return true;
};
A.dedeBodyHit909=(s,q,k,damage,ticket)=>{
 const p=s.players[q.owner],state=p?.dedeSpecter909;
 if(!state||state.id!==q.id||p.dead||q.life<=0||s.t<state.protectedUntil||k&&k.team===p.team)return;
 const spirit={x:p.x,z:p.z,angle:p.angle,shield:p.shield,spawnShield:p.spawnShield,dash:p.dash,flight:p.flight,bag:p.bag,snGhostUntil:p.snGhostUntil,snFlightUntil:p.snFlightUntil};
 Object.assign(p,{x:q.x,z:q.z,angle:q.angle,shield:0,spawnShield:0,dash:0,flight:0,bag:0,snGhostUntil:0,snFlightUntil:0,dedeBodyHit909:true});
 try{A.hit(s,p,k,damage,ticket);}finally{delete p.dedeBodyHit909;}
 q.hp=p.hp;q.max=p.max;q.flash=p.flash;
 if(p.dead){A.dedeReturn909(s,p,false);return;}
 if(p.dedeSpecter909?.id===q.id)Object.assign(p,spirit);
};
A.dedeSync909=(s)=>{
 for(const p of s.players){const state=p.dedeSpecter909;if(!state)continue;
  const q=A.dedeBody909(s,p);
  if(p.dead){A.dedeReturn909(s,p,false);continue;}
  if(!q||s.t>=state.until-1e-7||s.winner!==null||s.penalties||s.goalPause>0||s.breakTime>0){A.dedeReturn909(s,p);continue;}
  q.life=Math.max(.001,state.until-s.t);q.hp=p.hp;q.max=p.max;q.shield=Math.max(0,state.protectedUntil-s.t);
 }
};
// Keep the name as an internal compatibility entry point; the old stomp is gone.
A.dedeStomp901=(s,p,boost,u={})=>{
 if(p.dedeSpecter909||p.dead||p.bag||p.flight||p.fantomPossession||p.fantomHostBy!=null)return false;
 const until=s.t+10,protectedUntil=s.t+(p.evolved&&!p.shvActor&&!p.collectorEcho?5:0),id=1000000+(++s.seq);
 const q={id,owner:p.id,team:p.team,hero:A.dedeId,skin:p.skin,evolved:!!p.evolved,x:p.x,z:p.z,angle:p.angle,hp:p.hp,max:p.max,life:10,dedeBody909:true,shield:protectedUntil-s.t,spawnShield:0,dash:0,dead:0,flight:0,bag:0,fix:0,cd:0,name:'Corpo do Dedé',level:p.level,deaths:p.deaths};
 s.clones??=[];s.clones.push(q);p.dedeSpecter909={id,x:q.x,z:q.z,angle:q.angle,until,protectedUntil,boost:!!boost};
 Object.assign(p,{shield:0,spawnShield:0,dash:0,guard:0,queued:null,carrying:false});
 // No ball or physical resource can be carried by the disembodied spirit.
 if(s.ball.owner===p.id)Object.assign(s.ball,{owner:-1,x:q.x,z:q.z,vx:0,vz:0,vy:0,y:.51,air803:false,lock:.3});
 A.fx(s,p,'#dbaaff',2.1);A.audioEvent803(s,'land',p,{hero:41,variant:'astral'});
 return true;
};

A.landing=(p,u,s=A)=>{
 const d=A.clamp(u.distance??6,0,A.heroes[p.hero].range)
 return {x:A.clamp(p.x+Math.cos(u.a)*d,-s.W+.1,s.W-.1),z:A.clamp(p.z+Math.sin(u.a)*d,-s.H+.1,s.H-.1)}
}
function volley(s,p,count,spread,damage,speed,range,power=false,element=null){
 const ticket=power?null:{form702:p.form}
 if(p.skin===8&&!s.ranked&&!power){speed*=1.14;range*=1.05}
 for(let j=0;j<count;j++){
   const a=p.angle+(j-(count-1)/2)*spread
   const spell=element==='cycle'?A.forms[8][j%4]:element
   const flavor=!power&&p.hero===17?j:undefined
   s.shots.push({ticket,flavor,effect:p.hero===19&&!power?'foster':(p.hero===14||p.hero===23&&!power)?'water':spell?.effect,color:A.flavors[flavor]||spell?.color||(p.skin?A.skinColors[p.skin]:p.hero>=11?A.heroes[p.hero].superColor:null),id:++s.seq,x:p.x,z:p.z,owner:p.id,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,r:power?(p.wake?.42:.34):.19,life:range/speed,damage:damage*(p.boss?1.5:A.survival(s.mode)?.56:1),power,egg:p.hero===10,pencil:p.hero===6})
 }
}
function effect(s,p,v,kind,angle){
 if(v.box||v.dedeBody909||v.dedeSpecter909)return;
 if(v.vault||v.dead||v.bag||v.flight>0||v.snGhostUntil>s.t||v.snFlightUntil>s.t||v.shield>0||v.dash)return
 if(kind==='toxin'){v.poison=p.collectorEcho?2*p.collectorScale:2;v.poisoner=p.id}
 if(kind==='water')v.slow=1.7
 if(kind==='earth')p.guard=1.4
 if(kind==='fire'||kind==='foster'){v.snBlackFire=false;v.burn=kind==='foster'?3:2;v.burner=p.id;v.burnDps=(kind==='foster'?200:210)*(p.collectorEcho?p.collectorScale:1)}
 if(kind==='wind')for(let i=0;i<14;i++)A.move(s,v,.2*Math.cos(angle),.2*Math.sin(angle))
}
// Jone: toxic attacks against rivals become restorative attacks against allies.
// Healing uses half the cast's damage, with the same 2s status and refresh (not
// stacking). The status is separate from poison, so it never hurts teammates.
A.joneHealAble=(s,source,v)=>v.id!==source.id&&v.team===source.team&&!v.dead&&!v.bench&&!v.bag&&!v.flight&&!v.poison&&!(v.snGhostUntil>s.t)&&!(v.snFlightUntil>s.t)&&v.hp<v.max-1e-8;
A.joneHealHit=(s,source,v,damage)=>{
 if(!A.joneHealAble(s,source,v)||!Number.isFinite(damage)||damage<=0)return false;
 // Same outgoing damage multipliers as the normal hit; defensive shields,
 // armour, and mitigation do not penalise a friendly heal.
 const scale=(1+.1*(source.cubes||0))*(1+.035*((source.level||1)-1))*(source.talent===1&&source.hp<source.max*.5?1.18:1)*(source.storyDamage||1)*(source.horde?.26+s.wave*.021:1)*((s.mode===7||s.mode===8)?.54:1);
 A.heal(v,damage*.5*scale,source);
 v.joneRegen=source.collectorEcho?2*source.collectorScale:2;
 v.joneRegenDps=45*scale*(source.collectorEcho?source.collectorScale:1);
 v.joneHealerId=source.id;
 A.fx(s,v,'#53ffad',1.1);
 return true;
};
function tickStatus(s,p,dt){
 if(p.joneRegen>0){
   const amount=Math.min(dt,p.joneRegen),source=s.players.find(o=>o.id===p.joneHealerId);
   p.joneRegen=p.joneRegen<=dt+1e-9?0:p.joneRegen-dt;
   if(source&&source.team===p.team&&Number.isFinite(p.joneRegenDps))A.heal(p,amount*p.joneRegenDps,source);
 }
 for(const [status,owner,dps] of [['poison','poisoner',90],['burn','burner',p.burnDps||210]]){
   if(p[status]<=0)continue
   const amount=Math.min(dt,p[status])
   p[status]=p[status]<=dt+1e-9?0:p[status]-dt
   const rest=p.rest,wasPossessed=!!p.fantomPossession;
   A.hit(s,A.dedeBody909(s,p)||p,s.players.find(o=>o.id===p[owner]),amount*dps)
   if(wasPossessed&&!p.fantomPossession)return;
   p.rest=status==='burn'&&p.snBlackFire?Math.max(rest,3.5):rest
   if(p.dead)return
 }
}

// Bita: persistent, destructible healing cannon. Explicit team choice.
A.bitaHealingSide='enemies';
A.bitaPoint=(s,p,u,boost=false)=>{
 const reach=boost?9:7,a=Number.isFinite(u.a)?u.a:p.angle,dist=A.clamp(Number.isFinite(u.distance)?u.distance:reach,0,reach);
 const q={x:A.clamp(p.x+Math.cos(a)*dist,-s.W+.6,s.W-.6),z:A.clamp(p.z+Math.sin(a)*dist,-s.H+.6,s.H-.6)};A.land(s,q);return q;
};
A.bitaDeploy=(s,p,u={},boost=false)=>{
 const q=A.bitaPoint(s,p,u,boost),hp=boost?5250:4200;
 s.clones=s.clones.filter(v=>!v.bitaCannon||v.owner!==p.id);
 s.clones.push({...q,id:++s.seq,owner:p.id,team:p.team,bitaCannon:true,hp,max:hp,life:1,r:boost?6:5,dead:0,color:'#7bffad',boost});A.fx(s,q,'#8affbc',1.6);return true;
};
A.bitaCannonHit=(s,q,k,damage,ticket)=>{
 if(!k||k.team===q.team||q.hp<=0||q.dead)return;
 const dealt=Math.min(q.hp,damage*(1+.035*(k.level-1))*(1+.1*(k.cubes||0)));q.hp-=dealt;k.damage+=dealt;A.credit(s,k,ticket);
 if(q.hp<=0){q.hp=0;q.life=0;q.dead=1;A.fx(s,q,'#ffcb67',2);}else A.fx(s,q,'#6cffbe',.55);
};
A.bitaTick=(s,q,dt)=>{
 if(q.hp<=0||q.dead||q.life<=0)return false;
 const owner=s.players.find(p=>p.id===q.owner);if(!owner)return false;
 if(owner.evolved){A.evoStation701(s,owner,q,dt);return true}
 for(const v of s.players){
  if(v.dead||v.bench||v.bag||v.flight||v.poison||v.hp>=v.max||A.dist(v,q)>q.r||!A.clear(s,q,v))continue;
  const healTeam=A.bitaHealingSide==='enemies'?v.team!==q.team:v.team===q.team;if(!healTeam)continue;
  const amount=Math.min(v.max-v.hp,120*dt);v.hp+=amount;if(v.team===q.team){owner.healing+=amount;if(v.id!==owner.id)owner.allyHealing920=(owner.allyHealing920||0)+amount;}
 }
 return true;
};
// Zapp: each contact is a real projectile. When both connect, the circuit
// closes and sends a secondary shock to one nearby rival, never through cover.
A.zappContact=(s,p,v,b,before)=>{
 if(!b.zappBolt||v.dead||v.box||v.vault||v.shvClone||v.bitaCannon||v.hp>=before)return;
 const marks=v.zappContacts??={};
 for(const [k,m] of Object.entries(marks))if(m.until<s.t)delete marks[k];
 const key=b.owner+':'+b.zappCast,mark=marks[key]??={hits:0,until:s.t+1.2};
 if(++mark.hits!==2)return;
 delete marks[key];if(p.evolved)A.evoPair701(s,p,v);v.slow=Math.max(v.slow||0,.75);A.hit(s,v,p,220,null);
 const next=A.targets(s,p).filter(q=>q!==v&&A.superVulnerable(q,p)&&A.dist(v,q)<=4.5&&A.clear(s,v,q)).sort((a,c)=>A.dist(v,a)-A.dist(v,c))[0];
 if(next){A.hit(s,next,p,420,null);A.fx(s,next,'#a9faff',.85);Object.assign(s.fx.at(-1),{superLink:true,fromX:v.x,fromZ:v.z,time:.4});}
 A.fx(s,v,'#f8f184',1);
};
// Supers direcionais e telegrafados. O estado usa drops/shots/storms já sincronizados pelo anfitrião.
A.reworkedSupers=Object.freeze([3,7,13,14,19,23,24])
A.castReworked=(s,p,id,boost,u)=>{
 const a=p.angle,castId=++s.seq,color=A.heroes[id].superColor
 const point=dist=>({x:A.clamp(p.x+Math.cos(a)*dist,-s.W+.5,s.W-.5),z:A.clamp(p.z+Math.sin(a)*dist,-s.H+.5,s.H-.5)})
 const target=range=>point(A.clamp(Number.isFinite(u.distance)?u.distance:range,0,range))
 const drop=(q,kind,life,r,extra={})=>s.drops.push({...q,fromX:p.x,fromZ:p.z,owner:p.id,id:++s.seq,castId,life,duration:life,r,superKind:kind,color,boost:!!boost,...extra})
 const shot=(kind,speed,range,r,damage)=>s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,r,life:range/speed,damage,superKind:kind,color,boost:!!boost,hits:{}})
 switch(id){
  case 3: // Fissura: três erupções em sequência, uma por alvo.
   for(let j=1;j<=(boost?4:3);j++)drop(point(j*2.6),'brasa',.35+j*.25,boost?2.2:1.9)
   break
  case 7: shot('venom',18,boost?14:11,.46,1600);break
  case 14: shot('bubble',11,boost?12:9,boost?.83:.68,0);break
  case 13:{const q=target(boost?11:9);A.land(s,q);drop(q,'zapp',.65,boost?5.6:4.7);break}
  case 19:{
   for(let j=1;j<=(boost?4:3);j++){const q=point(j*2.4);if(!A.clear(s,p,q,.2))break;drop(q,'foster',.4+j*.14,boost?2:1.7)}
   break
  }
  case 23:{const q=target(boost?9:7);A.land(s,q);drop(q,'dc',.55,boost?3.4:2.8,{phase:0});p.fix=3;p.reload=0;break}
  case 24:{const q=target(boost?13:10);A.land(s,q);drop(q,'cd',.85,boost?4.5:3.3);break}
 }
}
A.superVulnerable=(v,p)=>!v.dedeSpecter909&&v.team!==p.team&&!v.dead&&!v.bag&&!v.flight&&!v.snGhostUntil&&!v.snFlightUntil&&!v.shield&&!v.spawnShield&&!v.dash&&!A.brothers(v,p)
A.resolveReworked=(s,p,d)=>{
 if(!p)return false
 const targets=()=>[...A.targets(s,p),...(s.boxes||[])].filter(v=>A.superVulnerable(v,p)&&A.dist(d,v)<=d.r+(v.vault?1:0)&&A.attackClear(s,d,v,.14,p.team))
 const pulse=(r=d.r)=>{A.fx(s,d,d.color,r);Object.assign(s.fx.at(-1),{dcPhase:3,time:.65})}
 switch(d.superKind){
  case 'brasa':
   A.breakWalls(s,d,d.r)
   for(const v of targets()){const key='brasaSuper'+p.id;if(v[key]===d.castId)continue;v[key]=d.castId;A.hit(s,v,p,1900);if(d.boost&&!v.box&&!v.vault&&!v.dead)effect(s,p,v,'fire')}
   pulse();break
  case 'dc':
   if(!d.phase){
    for(const v of targets())if(!v.box&&!v.vault){const dist=A.dist(v,d);if(dist>.75)A.push(s,v,Math.atan2(d.z-v.z,d.x-v.x),Math.min(1.5,dist-.65))}
    pulse();d.phase=1;d.life=d.duration=.55;return true
   }
   for(const v of targets()){A.hit(s,v,p,2200);if(!v.box&&!v.vault&&!v.dead)A.push(s,v,Math.atan2(v.z-d.z,v.x-d.x),2)}
   pulse();break
  case 'cd':
   for(const v of targets())if(!v.box&&!v.vault){v.invertUntil=Math.max(v.invertUntil||0,s.t+1.5);A.fx(s,v,d.color,1)}
   if(!p.dead)p.overloadUntil=s.t+3
   pulse();break
  case 'zapp':
  case 'foster':
   s.storms.push({...d,id:++s.seq,life:d.superKind==='zapp'?(d.boost?6:5):5,duration:d.superKind==='zapp'?(d.boost?6:5):5,next:d.superKind==='zapp'?1:.5,ticks:0});pulse();break
 }
 if(s.mode===9&&A.dist(s.target,d)<=d.r&&d.superKind!=='cd')A.droneHit(s,p)
 return false
}
A.tickReworkedField=(s,b,p,dt)=>{
 if(!p)return false
 b.life-=dt;b.next-=dt
 if(['snMudPool','snLava','snHole'].includes(b.superKind)){snFieldTick(s,b,p,dt);if(b.next<=1e-8)b.next+=.5;return b.life>1e-8;}
 if(b.next<=1e-8){
  b.next+=b.superKind==='zapp'?1:.5;b.ticks++
  const candidates=[...A.targets(s,p),...(s.boxes||[])].filter(v=>A.superVulnerable(v,p))
  if(b.superKind==='snFirewall'){
   for(const v of candidates)if(A.dist(v,b)<=b.r&&A.clear(s,b,v)){
     const key='snFireWall'+p.id;if((v[key]||0)>s.t)continue;v[key]=s.t+.49;A.hit(s,v,p,b.damage*.5);
   }
  }else if(b.superKind==='foster'){
   for(const v of candidates)if(A.dist(v,b)<=b.r&&A.clear(s,b,v)){
    const key='fosterSuper'+p.id;if((v[key]||0)>s.t)continue;v[key]=s.t+.49;A.hit(s,v,p,325)
   }
  }else if(b.superKind==='zapp'){
   const inside=candidates.filter(v=>A.dist(b,v)<=b.r&&A.clear(s,b,v)),used=new Set(inside.map(v=>v.id));
   for(const v of inside){
     A.hit(s,v,p,560);if(!v.dead&&!v.box&&!v.vault)v.slow=Math.max(v.slow||0,.35);
     A.fx(s,v,b.color,.7);Object.assign(s.fx.at(-1),{superLink:true,fromX:b.x,fromZ:b.z,time:.35});
   }
   const linked=inside.flatMap(v=>candidates.filter(q=>!q.dead&&!used.has(q.id)&&A.dist(v,q)<=3.5&&A.clear(s,v,q)).map(q=>({v,q,d:A.dist(v,q)}))).sort((a,c)=>a.d-c.d)[0];
   if(linked){A.hit(s,linked.q,p,300);A.fx(s,linked.q,b.color,.7);Object.assign(s.fx.at(-1),{superLink:true,fromX:linked.v.x,fromZ:linked.v.z,time:.4});}

  }
 }
 return b.life>1e-8
}

// Shared basic attack dispatcher: living players and SHV copies use the SAME mechanics.
A.fireBasic=(s,p,u={})=>{
 if(p.hero===A.fantomId){
  if(u.fantomContact705!==false&&A.fantomTryContact(s,p)){A.audioEvent803(s,'attack',p,{hero:A.fantomId,variant:'possess'});return true;}
  if(p.dead||p.stun||p.bag||(!p.collectorEcho&&p.cd>0)||p.fix<=0||A.solid(s,p.x,p.z,.18))return false;
  const h=A.heroes[A.fantomId];
  // Native spectral bolt uses the same collision, ammo, damage scale and
  // Super credit as other attacks. No shots pass through walls.
  p.fix--;p.shotIndex++;p.cd=h.delay;p.casting=.42;p.spawnShield=0;p.revealUntil=s.t+2;p.hidden=!!p.inBush;
  volley(s,p,1,0,h.damage,19,h.range,false,{color:A.looks(A.fantomId)[p.skin]?.color||h.color});
  const bolt=s.shots.at(-1);Object.assign(bolt,{fantomBolt:true,r:.27});
  A.audioEvent803(s,'attack',p,{hero:A.fantomId});
  return true;
 }
 // Coletor only borrows possession with his own live body, on a contact press.
 // Distant attacks retain the native projectile; no automatic possession by
 // held fire, essence proxies, super casts, or invisible copied projectiles.
 if(p.hero===A.collectorId&&p.collectorEssence?.hero===A.fantomId&&u.fantomContact705!==false&&A.fantomTryContact(s,p,true)){A.audioEvent803(s,'attack',p,{hero:A.fantomId,variant:'possess'});return true;}
 const h=A.heroes[p.hero];
   const mod65=p.gearReady65>s.t?A.basicGear65[p.hero][1]:null,firstShot65=s.shots.length,firstDrop65=s.drops.length
   if(mod65)p.gearReady65=0
   p.fix--;const phase67=2-p.fix
   p.shotIndex++;p.spawnShield=0;p.casting=.48;p.revealUntil=s.t+2;p.hidden=!!p.inBush
   if(p.hero===A.proteinId){A.proteinCast702(s,p,false,false,mod65?.scoop702)}
   else if(p.hero===A.irisId){A.irisCast611(s,p,false,false,mod65?.lens611)}
   else if(p.hero===A.collectorId){A.collectorCast(s,p,false,u,false);}
   else if(p.hero===A.secretHeroId){A.felixCast(s,p,false,u,false);}
   else if(p.hero===A.tolId){A.tolCast(s,p,false,u,false,mod65);}
   else if(p.hero===A.shvId){A.shvCast(s,p,false,u);}
   else if(p.hero===13){const cast=++s.seq;volley(s,p,2,.17,h.damage,16,h.range);for(const b of s.shots.slice(-2))Object.assign(b,{zappBolt:true,zappCast:cast,color:'#e9ffff'});}
   else if(A.pulsoHero(p.hero)){A.pulsoCast(s,p,p.hero,false,u,false,mod65);}
   else if(A.sinalHero(p.hero)){A.sinalCast(s,p,p.hero,false,u);}
   else if(p.hero===A.dedeId){A.dedeBasic902(s,p,mod65?.dedeRhythm);}
   else if(p.hero===A.voidId){A.voidBasic(s,p,mod65);}
   else if(p.hero===A.meyId){A.meyBasic(s,p,mod65);}
   else if(p.hero===A.blobId){A.blobBasic(s,p,mod65);}
   else if(p.hero===A.margotId){A.margotBasic(s,p,u,mod65);}
   else if(p.hero===A.fumId){A.fumBasic(s,p,u,mod65);}
   else if(p.hero===A.origamiId){A.origamiBasic(s,p,u,mod65);}
   else if(p.hero===A.pixelId){A.pixelBasic(s,p,u,mod65);}
   else if(p.hero===A.prismaId){A.prismaBasic(s,p,u,mod65);}
   else if(p.hero===A.tremorId){A.tremorBasic(s,p,u,mod65);}
   else if(p.hero===A.carretelId){A.carretelBasic(s,p,u,mod65);}
   else if(p.hero===A.lacreId){A.lacreBasic(s,p,u,mod65);}
   else if(p.hero===A.britoId){A.britoBasic(s,p,u,mod65);}
   else if(p.hero>=27){snCast(s,p,p.hero,false,u);}
   else if(p.hero===26){const color=A.looks(26)[p.skin]?.color||h.color;for(let j=-1;j<=1;j++){s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,ox:p.x,oz:p.z,angle:p.angle+j*.32,curve:j===0?1.15:j*2.1,age:0,duration:1,life:1,vx:0,vz:0,r:.48,damage:450,orbit:true,color,skin:p.skin,death:p.deaths,hits:{},ticket:{}});}}

   else if(p.hero===25){
 const point=A.landing(p,{a:p.angle,distance:u.distance},s);s.drops.push({...point,fromX:p.x,fromZ:p.z,owner:p.id,id:++s.seq,life:.62,duration:.62,ticket:{},waterVal:true,color:A.looks(25)[p.skin]?.color||h.color,r:2.2,damage:1100,valPhase:phase67});
 }else if(p.hero===24){
     const point=A.landing(p,{a:p.angle,distance:u.distance},s);A.land(s,point);
     s.drops.push({...point,fromX:p.x,fromZ:p.z,owner:p.id,id:++s.seq,life:.8,duration:.8,ticket:{},cdTerminal:true,death:p.deaths,skin:p.skin,color:A.looks(24)[p.skin]?.color||h.superColor,r:2.2,damage:h.damage});
   }else if(p.hero===23){
     const phase=2-phase67, radius=(phase===2?8:phase===1?6:4.5)+(mod65?.reach||0), damage=(phase===2?750:phase===1?1150:1650)*(mod65?.damage||1), ticket={};
     const color=A.looks(23)[p.skin]?.color||h.color;
     A.fx(s,p,color,radius);Object.assign(s.fx.at(-1),{dcPhase:phase,angle:p.angle,time:.65});
     for(const v of A.damageTargets(s,p)){
       if(v.dead||v.team===p.team||v.shield||v.spawnShield||v.flight||v.dash||v.bag||A.dist(p,v)>radius||!A.attackClear(s,p,v))continue;
       const angle=Math.atan2(v.z-p.z,v.x-p.x);
       if(phase!==0&&Math.cos(angle-p.angle)<.47)continue;
       A.hit(s,v,p,damage,ticket);if(v.dead)continue;
       if(phase===2){A.push(s,v,angle+Math.PI,Math.min(2.5,Math.max(0,A.dist(p,v)-1)));v.slow=1.2;}
       if(phase===0)A.push(s,v,angle,2);
       A.fx(s,v,color,1.4);
     }
     if(s.mode===9&&A.dist(p,s.target)<=radius&&A.attackClear(s,p,s.target)&&(phase===0||Math.cos(Math.atan2(s.target.z-p.z,s.target.x-p.x)-p.angle)>=.47))A.droneHit(s,p);
   }else if(p.hero===22){volley(s,p,1,0,h.damage,19,h.range);const shot=s.shots.at(-1);shot.color=A.looks(22)[p.skin]?.color||h.color;shot.remote=true;shot.skin=p.skin;shot.damage=h.damage;}
   else if(p.hero===6||(p.hero===20||p.hero===21)){
     const point=A.landing(p,{a:p.angle,distance:u.distance},s)
     s.drops.push({...point,fromX:p.x,fromZ:p.z,owner:p.id,id:++s.seq,life:p.hero===20?.78:.62,duration:p.hero===20?.78:.62,ticket:{},numeral:(p.hero===20||p.hero===21)?p.hero-14:0,zone:p.hero===21?2:0,color:(p.hero===20||p.hero===21)?(A.looks(p.hero)[p.skin]?.color||h.color):null,r:p.hero===21?2.1:p.hero===20?2.15:1.68,damage:h.damage*(A.survival(s.mode)?.65:1)})
     A.fx(s,p,'#ffba1e',.65)
   }else if(p.hero===9||p.hero===16||(p.hero===7||p.hero===11)&&p.form===0){
     const style=A.form(p),f=mod65?{...style,range:style.range+(mod65.reach||0),damage:style.damage*(mod65.damage||1)}:style,ticket={form702:p.form}
     if(p.hero===11)A.push(s,p,p.angle,1.3)
     if(s.mode===9&&A.dist(p,s.target)<=f.range&&Math.cos(Math.atan2(s.target.z-p.z,s.target.x-p.x)-p.angle)>.47&&A.attackClear(s,p,s.target))A.droneHit(s,p)
     for(const v of A.damageTargets(s,p)){
       if(v.dead||v.team===p.team&&p.hero!==7||A.dist(v,p)>f.range)continue
       const angle=Math.atan2(v.z-p.z,v.x-p.x)
       if(Math.cos(angle-p.angle)<.47||!A.attackClear(s,p,v))continue
       const damage=f.damage*(A.survival(s.mode)?.56:1);
       if(v.team===p.team){if(s.players.includes(v))A.joneHealHit(s,p,v,damage);continue;}
       A.hit(s,v,p,damage,ticket)
       effect(s,p,v,f.effect,p.angle)
     }
   }else if(p.hero===18&&p.jeyMonsterUntil>s.t){
     const ticket={}; A.fx(s,p,"#b346ff",3);
     for(const v of A.damageTargets(s,p))if(v.team!==p.team&&!v.dead&&A.dist(p,v)<3.5&&A.attackClear(s,p,v))A.hit(s,v,p,h.damage*3,ticket);
     if(s.mode===9&&A.dist(p,s.target)<3.5)A.droneHit(s,p);
   }else if(A.forms[p.hero]){
     const f=A.form(p);volley(s,p,1,0,f.damage,f.speed,f.range,false,f)
   }else{
     volley(s,p,h.count,p.hero===5?.072:.17,h.damage,p.hero===4?23:16,h.range)
   }
   if(mod65)A.modifyBasic65(s,p,u,firstShot65,firstDrop65,mod65)
   if(p.hero===A.collectorId&&!p.shvActor&&!p.collectorEcho)A.collectorBorrow(s,p,u,p.collectorBoostUntil>s.t?p.collectorBoostScale:.45);
   // Keep arcing abilities, curved boomerangs and supers on their own paths.
   if(Number.isFinite(u.pitch)){
     const pitch=A.clamp(u.pitch,-.73,1.17)
     for(let i=firstShot65;i<s.shots.length;i++){
       const b=s.shots[i]
       if(b.owner!==p.id||b.gente||b.orbit||b.dedePulse901||b.power||b.superKind||b.alt!=null)continue
       const speed=Math.hypot(b.vx,b.vz)
       if(!speed)continue
       b.alt=(p.boss?2.45:1.58)+A.lift(s,p)
       b.vy=-Math.sin(pitch)*speed
       b.vx*=Math.cos(pitch);b.vz*=Math.cos(pitch)
     }
   }
   if(p.evolved)A.castEvo(s,p,u)
   if(p.shvActor)A.shvTagBasic(s,p,firstShot65,firstDrop65);
   p.cd=h.delay/(p.frenzyUntil>s.t?1.25:1)*(mod65?.delay||1)
   A.audioEvent803(s,'attack',p,{variant:s.drops.length>firstDrop65?'lob':p.hero===23&&phase67===2?'blast':undefined});
};

// The same speed cap applies to player input, AI and network prediction.
A.walkSpeed610=(s,p)=>{const h=A.heroes[p.hero];return Math.min(p.jeyMonsterUntil>s.t?9:7.1,(p.flight?5.9:h.speed)*(p.astralSlowUntil>s.t?.4:p.slow?.62:1)*(p.form===1&&p.hero===11?1.1:1)*(p.rush?1.38:p.haste?1.22:1)*(p.jeyBoost>s.t?1.15:1)*(p.jeyMonsterUntil>s.t?1.25:1))*(s.mode===17&&p.boss?.4:1)}
// Sequenced combat clicks survive adjacent input frames and repeated network snapshots.
A.consumeFire906=(p,u)=>{
 if(!Number.isSafeInteger(u.fireEpoch906)||!Number.isSafeInteger(u.fireSeq906))return null;
 let count=0;
 if(p.fireEpoch906!==u.fireEpoch906){count=u.fire?Math.min(3,Math.max(0,u.fireCount906||0)):0;p.fireEpoch906=u.fireEpoch906;p.fireSeq906=u.fireSeq906;}
 else if(u.fireSeq906>p.fireSeq906){count=Math.min(3,u.fireSeq906-p.fireSeq906);p.fireSeq906=u.fireSeq906;}
 return count;
};
function act(s,p,u,dt){
 if(A.fumActive?.(p)){u={...u,fire:false,special:false,dodge:false,gear:false,wake:false,pass:false,fireClicks906:0};p.request54=0;p.queued=null;}
 if((s.mode!==2&&s.mode!==25)||s.ball.owner!==p.id||p.dead||p.stun||p.bag||p.flight||p.sinalFlight||p.snTrapUntil>s.t){p.footballCharge803=0;p.footballBotCross803=null;}
 if(p.fantomHostBy!=null)return;
 if(p.dedeSpecter909||p.hero===A.voidId&&p.voidPhase){u={...u,special:false};p.request54=0;}
 if(p.fantomPossession&&u.dodge&&!p.dodge&&(!p.bot||!s.players.some(v=>v.team!==p.team&&v.fantomHostBy==null&&!v.dead&&!v.bench)&&s.t-p.fantomPossession.started>4)){A.fantomRelease(s,p,true);fantomRawHit705(s,p,null,p.max*.15,undefined,true);p.dodge=3;return;}

 if(A.sinalAir(s,p,u))return;
 const takeoff=u.jump&&!p.jumpHeld
 p.jumpHeld=!!u.jump
 if(takeoff&&!p.bench&&!p.down&&!p.bag&&!p.stun&&!p.dash&&!p.flight&&!(p.snFlightUntil>s.t)&&!(p.snTrapUntil>s.t)&&(p.jumpAt==null||s.t-p.jumpAt>=1.08))p.jumpAt=s.t

 if(p.invertUntil>s.t)u={...u,x:-(u.x||0),z:-(u.z||0),a:Number.isFinite(u.a)?u.a+Math.PI:u.a};
 if((p.stolen??p.hero)===A.shvId&&!A.shvCopyOK(p.shvLast?.hero)&&u.special){u={...u,special:false};p.request54=0;}
 if(!s.noSuper){
   if(u.special&&p.ult<=1&&!p.flight&&s.ball.owner!==p.id)p.request54=s.t+.16
   if(p.request54>s.t&&p.ult<=0&&!p.flight&&s.ball.owner!==p.id)u={...u,special:true}
 }
 if(u.special&&!s.noSuper&&p.ult<=0&&s.ball.owner!==p.id){if(u.superAuto)u={...u,...A.superAutoAim(s,p)};u={...u,fire:false};}
 const clicks=u.fireClicks906;
 const tap=clicks==null?u.fire&&!p.trigger:clicks>0
 p.trigger=!!u.fire
 if(p.stun||p.bag||p.flight||p.fix<=0||p.snTrapUntil>s.t||p.snAttackLock>s.t||p.snFlightUntil>s.t||s.ball.owner===p.id||p.passBlock||u.special||p.queued?.until<s.t)p.queued=null
 if(p.snTrapUntil>s.t){if(u.dodge&&!p.dodge&&!(p.snNoDodgeUntil>s.t)){p.snTrapUntil=0;p.snLavaEscapeUntil=s.t+1.4;p.snFlightUntil=s.t+.65;A.fx(s,p,'#ff9f20',1.4)}else{p.walk=false;p.vx=p.vz=0;return}}
 if(p.stun||p.bag){p.pulsoDash=null;p.vx=p.vz=0;p.walk=false;return}
 if(A.pulsoDashTick(s,p,dt))return;
 if(A.forms[p.hero]?.[u.form]&&u.form!==p.form&&Number.isInteger(u.form)){
   p.form=u.form
   if(p.hero===51&&p.hero!==A.fumId){p.snForm=snRandom(p);A.fx(s,p,A.heroes[p.snForm].color,1.5)}
   A.fx(s,p,A.form(p).color,1.2)
 }
 const h=A.heroes[p.hero],len=Math.hypot(u.x||0,u.z||0)||0
 const football911=s.mode===25&&s.defFootball804?.phase==='play';
 const dribbleEdge=!!u.dribble&&!p.dribbleHeld911;p.dribbleHeld911=!!u.dribble;
 if(football911&&dribbleEdge&&s.ball.owner===p.id&&!p.dash&&!p.flight&&!(p.dribbleCD911>s.t)){
   const a=len?Math.atan2(u.z||0,u.x||0):u.a??p.angle;
   const nearest=s.players.filter(v=>v.team!==p.team&&!v.dead&&!v.footballKnock911&&A.dist(p,v)<4).sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0];
   const side=nearest?Math.sign(Math.sin(Math.atan2(nearest.z-p.z,nearest.x-p.x)-a))||1:1;
   const angle=a-side*.95;p.dribbleCD911=s.t+1.8;p.footballDribble911={until:s.t+.28,angle,side:-side};p.queued=null;A.fx(s,p,'#53caff',1.0);
 }
 if(football911&&p.footballDribble911?.until>s.t&&s.ball.owner===p.id){
   const q=p.footballDribble911;p.walk=true;p.vx=Math.cos(q.angle)*9;p.vz=Math.sin(q.angle)*9;A.move(s,p,p.vx*dt,p.vz*dt);return;
 }
 if(u.dodge&&!p.dodge&&!p.flight&&!(p.snNoDodgeUntil>s.t)&&(s.ball.owner!==p.id||s.mode===2||s.mode===25)){
   p.dodge=3;p.dash=.18;p.dashAngle=len?Math.atan2(u.z||0,u.x||0):u.a??p.angle
   p.queued=null;A.fx(s,p,'#90f8ff',1.3);if(p.evolved)A.evoDodge701(s,p)
 }
 if(p.dash){
   p.walk=true;p.vx=14*Math.cos(p.dashAngle);p.vz=14*Math.sin(p.dashAngle)
   A.move(s,p,p.vx*dt,p.vz*dt);return
 }
 p.walk=len>.04;p.vx=p.vz=0
 if(p.walk){
   const speed=A.walkSpeed610(s,p)*(p.dedeSpecter909?.boost?1.15:1)*(football911&&u.sprint?1.30:1)*dt/Math.max(len,.4)
   const x=p.x,z=p.z;A.move(s,p,(u.x||0)*speed,(u.z||0)*speed);p.vx=(p.x-x)/dt;p.vz=(p.z-z)/dt
 }
 if(Number.isFinite(u.a))p.angle=u.a
 if(u.mood&&p.mood<=0)p.mood=2
 if(p.flight>0||p.snFlightUntil>s.t)return
 if(p.snAttackLock>s.t)return
 if(!p.dedeSpecter909&&A.sportsAct?.(s,p,u,dt))return;
 if(s.ball.owner===p.id){
   if(s.mode===2&&u.footballHold){p.footballCharge803=Math.min(1,(p.footballCharge803||0)+dt/.85);return;}
   if(u.fire||u.pass){
     const target=u.pass?A.passTarget(s,p,p.angle):null
     if(u.pass&&!target){p.footballCharge803=0;return;}
     const point=target&&A.passPoint(s,p,target)
     const a=point?Math.atan2(point.z-p.z,point.x-p.x):p.angle
     const charge=s.mode===2?(p.footballCharge803||0):0,cross=charge>=.38;
     // Holding is measured in simulation time, never a client supplied power value.
     const speed=cross?(target?A.clamp(A.dist(p,target)*1.05+7,12,37):30+9*charge):point?point.speed:26;
     Object.assign(s.ball,{owner:-1,x:p.x,z:p.z,vx:speed*Math.cos(a),vz:speed*Math.sin(a),sender:p.id,meyPassReceiver:null,lock:.05});
     if(s.mode===2){Object.assign(s.ball,{y:.51,vy:cross?8.2+3.3*charge:0,air803:cross});A.matchFootballRelease920?.(s,p,target?'pass':'shot',target);}
     p.footballCharge803=0;
     A.audioEvent803?.(s,'kick',p,{variant:cross?'cross':target?'pass':'shot'});
     p.cd=.32;p.passBlock=true
     A.fx(s,p,target?'#3affbd':'#ffdc46')
   }else if(s.mode===2)p.footballCharge803=0;
   return
 }
 A.wakePower(s,p,u);A.actionPower(s,p,u);
 if(!u.fire&&!u.special)p.passBlock=false
 if(p.passBlock)return
 if(clicks!=null)u={...u,fire:clicks>0};
 if(p.hero===22){
   const target=s.players.find(v=>v.id===p.remoteTarget&&!v.dead&&v.deaths===p.remoteDeath);
   if(!target)p.remoteTarget=null;
   if(target&&tap&&!u.special){p.spawnShield=0;p.remoteTarget=null;p.queued=null;if(p.evolved)A.evoDetonate701(s,p,target);A.hit(s,target,p,A.ownerControls?.kitaa?.remote??1500);A.audioEvent803(s,'land',p,{x:target.x,z:target.z,hero:22,variant:'detonate'});A.fx(s,target,A.looks(22)[p.skin]?.color||h.color,3+p.skin*.35);p.revealUntil=s.t+2;p.hidden=!!p.inBush;return;}
   u={...u,fire:tap&&!target};
 }
 // Manual taps spend available FIX immediately. Bots and legacy held input retain
 // their normal animation cadence; empty clicks never queue future attacks.
 p.queued=null;
 if(!u.special&&p.fix>0){
   const instant=!p.bot&&(clicks!=null?clicks:tap?1:0);
   const count=instant?Math.min(3,p.fix,instant):!p.bot&&clicks!=null?0:(p.hero===A.fantomId?(p.bot?u.fire:tap):u.fire)&&p.cd<=0?1:0;
   for(let i=0;i<count&&p.fix>0;i++){
     if(p.bot){u=A.botAimShot(s,p,u);p.angle=u.a??p.angle;}
     if(instant)p.cd=0;
     A.fireBasic(s,p,{...u,fantomContact705:p.bot||tap});
     if(p.fantomPossession?.base.hero===h.id)return;
   }
 }
 if(!s.noSuper&&u.special&&p.ult<=0){
   const id=p.stolen??p.hero,boost=p.armed
   if(id===A.meyId&&p.meySplit)return;
   if(id===A.blobId&&p.blobMorph?.until>s.t)return;
   if(id===A.origamiId&&p.origamiSheet?.until>s.t)return;
   if(id===A.shvId&&!A.shvCopyOK(p.shvLast?.hero))return;
   A.clearWeyTrail805?.(s,p);
   p.spawnShield=0;p.revealUntil=s.t+2;p.hidden=!!p.inBush;p.request54=0;p.cast54={at:s.t,id,boost};p.ult=7;p.armed=false;p.casts++;p.wake=boost?1.15:0
   A.fx(s,p,A.heroes[id].superColor,boost?3:2);p.burst=.42
   A.audioEvent803(s,'super',p,{hero:id,boost});
   if(p.evolved&&id===p.hero)A.castEvo(s,p,u,true)
   if(id===A.voidId){A.voidSuper(s,p,boost);return;}
   if(id===A.meyId){A.meySuper(s,p);return;}
   if(id===A.blobId){A.blobSuper(s,p,u,boost);return;}
   if(id===A.margotId){A.margotSuper(s,p);return;}
   if(id===A.fumId){A.fumSuper(s,p,boost);return;}
   if(id===A.origamiId){A.origamiSuper(s,p,boost);return;}
   if(id===A.pixelId){A.pixelSuper(s,p,boost,u);return;}
   if(id===A.prismaId){A.prismaSuper(s,p,boost,u);return;}
   if(id===A.tremorId){A.tremorSuper(s,p,boost,u);return;}
   if(id===A.carretelId){A.carretelSuper(s,p,boost,u);return;}
   if(id===A.lacreId){A.lacreSuper(s,p,boost,u);return;}
   if(id===A.britoId){A.britoSuper(s,p,boost,u);return;}
   if(id===A.dedeId){A.dedeStomp901(s,p,boost,u);return;}
   if(id===A.fantomId){A.fantomSuper(s,p,boost);return;}
   if(id===A.proteinId){A.proteinCast702(s,p,true,boost);return}
   if(id===A.irisId){A.irisCast611(s,p,true,boost);return}
   if(id===A.collectorId){A.collectorCast(s,p,true,u,boost);return;}
   if(id===A.secretHeroId){A.felixCast(s,p,true,u,boost);return;}
   if(id===A.tolId){A.tolCast(s,p,true,u,boost);return;}
   if(id===A.shvId){A.shvCast(s,p,true,u,boost);return;}
   if(A.pulsoHero(id)){A.pulsoCast(s,p,id,true,u,boost);return;}
   if(A.sinalHero(id)){A.sinalCast(s,p,id,true,u,boost);return;}
   if(id>=27){snCast(s,p,id,true,u,boost);return;}
   if(A.reworkedSupers.includes(id)){p.burst=0;A.castReworked(s,p,id,boost,u);return;}
   switch(id){
     default:A.extraSuper(s,p,id,boost);break
     case 26:{const q=A.landing(p,{a:p.angle,distance:u.distance},s);s.drops.push({...q,fromX:p.x,fromZ:p.z,owner:p.id,id:++s.seq,life:.85,duration:.85,r:3,damage:boost?1400:1100,genteSuper:true,color:A.looks(26)[p.skin]?.color||'#ffcf22'});break;}
     case 25:{const width=boost?3.5:2.5;for(const v of A.damageTargets(s,p)){const dx=v.x-p.x,dz=v.z-p.z,along=dx*Math.cos(p.angle)+dz*Math.sin(p.angle),side=Math.abs(-dx*Math.sin(p.angle)+dz*Math.cos(p.angle));if(v.team!==p.team&&!v.dead&&along>=0&&along<=16&&side<=width){A.hit(s,v,p,1800);if(!v.dead)A.push(s,v,p.angle,2);}}for(let j=1;j<=8;j++){const q={x:p.x+Math.cos(p.angle)*j*2,z:p.z+Math.sin(p.angle)*j*2};A.fx(s,q,"#43dfff",width);Object.assign(s.fx.at(-1),{dcPhase:3,time:.65});}valChain(s,p,s.storms.filter(q=>q.valPool&&q.owner===p.id),false);break;}
     case 22:{s.clones=s.clones.filter(q=>!q.cannon||q.owner!==p.id);const q={id:++s.seq,owner:p.id,x:p.x+Math.cos(p.angle)*1.5,z:p.z+Math.sin(p.angle)*1.5,cannon:true,boost:!!boost,hp:Math.round((A.ownerControls?.kitaa?.hp??5200)*(boost?1.25:1)),life:1,cd:(A.ownerControls?.kitaa?.interval??1.5)*(boost?.85:1),skin:p.hero===22?p.skin:0};A.land(s,q);s.clones.push(q);break;}
     case 20:{const center=A.landing(p,{a:p.angle,distance:u.distance},s);s.drops.push({...center,fromX:p.x,fromZ:p.z,owner:p.id,id:++s.seq,life:1.05,duration:1.05,ticket:{},numeral:6,color:A.looks(20)[p.skin]?.color||'#21e5ff',r:boost?5:4,damage:boost?3000:2250,shock:true});break;}
     case 21:{const center=A.landing(p,{a:p.angle,distance:u.distance},s);s.drops.push({...center,fromX:p.x,fromZ:p.z,owner:p.id,id:++s.seq,life:.62,ticket:{},numeral:7,color:'#ffae38',r:boost?5:4,damage:900,zone:5,trap:true});break;}
     case 18:{
       if(p.evolved)(p.trait701??={}).feasts=0;p.jeyMonsterUntil=s.t+(boost?10:7);A.fx(s,p,'#b346ff',3);break
     }
     case 17:A.spill(s,p,boost);break
     case 0:volley(s,p,boost?11:7,.119,990,18,18,true,boost?{effect:"fire"}:null);break
     case 1:A.bitaDeploy(s,p,u,boost);break
     case 2:for(let v of s.players)if(!v.dead&&p.team===v.team&&A.dist(v,p)<(boost?9:6)){if(boost)v.poison=v.burn=0;A.heal(v,boost?3000:2400,p);A.fx(s,v,'#38ff81',2)}break
     case 4:{
       const distance=A.clamp(Number.isFinite(u.distance)?u.distance:6,1,12);
       let x=p.x,z=p.z;
       for(let i=0;i<distance;i+=.25){const nx=p.x+Math.cos(p.angle)*i,nz=p.z+Math.sin(p.angle)*i;if(Math.abs(nx)>s.W-.5||Math.abs(nz)>s.H-.5||A.solid(s,nx,nz,.3))break;x=nx;z=nz;}
       s.storms.push({id:++s.seq,owner:p.id,x,z,r:boost?6:5,life:3,next:.5,astral:true,skin:p.hero===4?p.skin:0,boost:!!boost,ticks:0});
       p.astralCast=s.t+.8;break
     }
     case 10:
       p.flight=7;p.eggs=0;p.slow=p.burn=p.poison=0
       p.eggBoost=boost
       break
     case 9:A.buildDoors(s,p,boost);break
     case 8:volley(s,p,boost?24:16,Math.PI/(boost?12:8),1210,16,15,true,'cycle');break
     case 6:volley(s,p,boost?5:3,boost?.295:.46,1940,17,16,true);break
     case 5:volley(s,p,boost?36:24,Math.PI/(boost?18:12),1500,12,13,true,boost?{effect:"wind"}:null);break
   }
 }
}
// Same authority as gameplay: previews execute the native cast on a tiny
// isolated snapshot. No real damage, cooldown, wall, score or projectile changes.
A.aimGround=(p,power=false)=>power?([1,4,13,20,21,23,24,26,27,29,30,31,35,36,37].includes(p.stolen??p.hero)||[A.pixelId,A.prismaId,A.tremorId,A.lacreId].includes(p.stolen??p.hero)):([6,20,21,24,25,35].includes(p.hero)||p.hero===A.margotId||p.hero===A.fumId||p.hero===A.prismaId);
A.superAutoAim=(s,p)=>{
 const id=p.stolen??p.hero,ground=A.aimGround(p,true);
 const ally=id===1&&(p.evolved||A.bitaHealingSide!=='enemies');
 const pool=[...s.players.filter(q=>!q.dedeSpecter909),...(s.clones||[]).filter(q=>q.dedeBody909)].filter(q=>q.id!==p.id&&!q.dead&&!q.bench&&!q.bag&&!q.flight&&A.canSee(p,q)&&(ally?q.team===p.team&&q.hp<q.max:q.team!==p.team&&!q.shield&&!q.spawnShield)&&(ground||A.attackClear(s,p,q))).sort((a,b)=>A.dist(p,a)-A.dist(p,b));
 const q=id===7?(pool.find(q=>A.dist(p,q)<(p.armed?14:11))||s.players.filter(q=>A.joneHealAble(s,p,q)&&A.dist(p,q)<(p.armed?14:11)&&A.clear(s,p,q)).sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0]||pool[0]):pool[0];
 return q?{a:Math.atan2(q.z-p.z,q.x-p.x),distance:A.dist(p,q)}:{a:p.angle,distance:ally?0:A.heroes[id]?.range||8};
};
// The same steering functions and fixed step as the real projectile simulation.
A.curvedShotGuide914=(s,b,p)=>{
 const dt=1/60,points=[{x:b.x,z:b.z}],turns=[],fake={fx:[],seq:0};
 let wallHit=false,hidden=false,n=0;
 while(b.life>1e-8&&n++<180){
   if(b.origamiPlane)A.origamiSteer(b,dt);
   if(b.pixelShot){A.pixelSteer(fake,b,dt);if(b.pixelHidden){if(!hidden)turns.push({x:b.x,z:b.z});hidden=true;b.life=Math.max(0,b.life-dt);continue;}hidden=false;}
   const travel=Math.min(dt,b.life),steps=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vz,b.vy||0)*travel/.17));
   b.life-=travel;
   for(let j=0;j<steps;j++){
     const x=b.x+b.vx*travel/steps,z=b.z+b.vz*travel/steps;
     if(Math.abs(x)>s.W||Math.abs(z)>s.H||A.solid(s,x,z,(b.r||.19)*.65,p.team)){wallHit=true;break;}
     b.x=x;b.z=z;
     if(b.alt!=null){b.alt+=b.vy*travel/steps;if(b.alt<.05){wallHit=true;break;}}
     points.push({x,z});
   }
   if(wallHit)break;
 }
 return {kind:'curve',points,turns,r:b.r,trajectory914:b.pixelShot?'pixel':'origami',wallHit};
};
A.aimPlan=(s,p,u={},power=false)=>{
 const id918=power?(p.stolen??p.hero):p.hero;
 if(id918===A.britoId)return A.britoAim(s,p,u,power);
 if(id918===A.prismaId&&typeof A.prismaAim==='function'){const out=A.prismaAim(s,p,u,power);if(Array.isArray(out))return out;}
 if(!power&&id918===A.carretelId&&typeof A.carretelAim==='function')return A.carretelAim(s,p,u);
 if(power&&id918===A.carretelId)return [{kind:'circle',x:p.x,z:p.z,r:p.evolved?6.5:5.5}];
 if(power&&id918===A.lacreId&&typeof A.lacreStripTarget==='function'){
   const q=A.lacreStripTarget(s,p,u);if(q&&[q.x,q.z,q.ex,q.ez].every(Number.isFinite))return [{kind:'line',x:q.x,z:q.z,a:Math.atan2(q.ez-q.z,q.ex-q.x),range:Math.hypot(q.ex-q.x,q.ez-q.z),r:q.width}];
 }

 if(power&&(p.stolen??p.hero)===A.pixelId){const q=A.pixelZoneTarget(s,p,u);return [{kind:'circle',x:q.x,z:q.z,r:p.evolved?4.4:3.6},{kind:'lob',x:p.x,z:p.z,tx:q.x,tz:q.z}];}
 if(power&&(p.stolen??p.hero)===A.origamiId)return [{kind:'circle',x:p.x,z:p.z,r:.85}];
 if(p.hero===A.fantomId){
  const a=Number.isFinite(u.a)?u.a:p.angle,reach=A.fantomRange(p,p.gearReady65>s.t?A.basicGear65[p.hero]?.[1]:null);
  if(power)return [{kind:'circle',x:p.x,z:p.z,r:6+(p.armed?1.5:0)}];
  const circle={kind:'circle',x:p.x,z:p.z,r:reach};
  if(s.players.some(v=>A.fantomValidTarget(s,p,v)&&A.dist(p,v)<=reach))return [circle];
  let range=0;for(let i=.13;i<=A.heroes[p.hero].range+.13;i+=.13){const d=Math.min(i,A.heroes[p.hero].range),x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;if(Math.abs(x)>s.W||Math.abs(z)>s.H||A.solid(s,x,z,.27*.65))break;range=d;}
  return [circle,{kind:'line',x:p.x,z:p.z,a,range,r:.27}];
 }
 if(p.hero===A.fumId&&power)return [{kind:'circle',x:p.x,z:p.z,r:1.4}];
 if(p.hero===A.margotId&&power)return [{kind:'circle',x:p.x,z:p.z,r:A.margotRepulsorRadius(p)}];
 if(p.hero===A.dedeId&&power)return [{kind:'circle',x:p.x,z:p.z,r:1.25}];
 const fakeP=JSON.parse(JSON.stringify(p));fakeP.angle=Number.isFinite(u.a)?u.a:p.angle;fakeP.bot=false;fakeP.dead=0;fakeP.bench=false;fakeP.fix=Math.max(1,p.fix||0);fakeP.cd=0;fakeP.queued=null;fakeP.trigger=false;fakeP.stun=fakeP.bag=fakeP.flight=fakeP.dash=0;fakeP.request54=0;
 const fake={...s,audioPreview803:true,evoZones:[],traps701:[],seq:s.seq||0,mode:s.mode===9?0:s.mode,players:[fakeP],shots:[],drops:[],storms:[],clones:[],fx:[],boxes:[],cubes:[],doors:(s.doors||[]).map(q=>({...q})),walls:(s.walls||A.maps[s.map].blocks).map(q=>({...q})),score:[...(s.score||[0,0])],ball:{...s.ball,owner:-1},sinalPassages:[],sports:s.sports?{...s.sports}:undefined,vaults:(s.vaults||[]).map(q=>({...q}))};
 const id=power?(p.stolen??p.hero):p.hero,gear=!power&&p.gearReady65>s.t?A.basicGear65[p.hero]?.[1]:null,shapes=[],a=fakeP.angle;
 const origin={x:p.x,z:p.z},circle=(x,z,r)=>shapes.push({kind:'circle',x,z,r}),sector=(r,half)=>shapes.push({kind:'sector',x:p.x,z:p.z,r,half,a});
 const point=(r,b=a)=>({x:p.x+Math.cos(b)*r,z:p.z+Math.sin(b)*r});
 try{
  if(power){fakeP.ult=0;act(fake,fakeP,{...u,a,special:true,fire:false,x:0,z:0},0);}
  else A.fireBasic(fake,fakeP,{...u,a});
 }catch{} // Unknown legacy entries retain a generic guide, not a broken frame.
 for(const b of fake.shots){
  if(b.origamiPlane||b.pixelShot){shapes.push(A.curvedShotGuide914(s,b,p));continue;}
  if(b.orbit||b.batuqueNote){
   const points=[];
   for(let i=0;i<=28;i++){const t=i/28,reach=(b.reach65||b.reach||10)*Math.sin(Math.PI*t),side=b.orbit?b.curve*Math.sin(2*Math.PI*t):b.noteSide*3*Math.sin(Math.PI*t)+.85*Math.sin(2*Math.PI*t),angle=b.angle??a;points.push({x:b.ox+Math.cos(angle)*reach-Math.sin(angle)*side,z:b.oz+Math.sin(angle)*reach+Math.cos(angle)*side});}
   shapes.push({kind:'curve',points,r:b.r});continue;
  }
  const speed=Math.hypot(b.vx||0,b.vz||0);if(!speed)continue;
  const range=b.sinalNeedle?b.remaining:speed*b.life,angle=Math.atan2(b.vz,b.vx),r=b.r||.19;
  let length=0;
  for(let i=.13;i<range+.13;i+=.13){const d=Math.min(i,range),q={x:b.x+Math.cos(angle)*d,z:b.z+Math.sin(angle)*d};if(Math.abs(q.x)>s.W||Math.abs(q.z)>s.H||A.solid(s,q.x,q.z,r*.65))break;length=d;}
  shapes.push({kind:'line',x:b.x,z:b.z,a:angle,range:length,r,return:!!b.sinalNeedle});
 }
 for(const q of [...fake.drops,...fake.storms,...fake.evoZones,...fake.clones.filter(q=>q.bitaCannon||q.pulsoFarol||q.cannon)])if(Number.isFinite(q.r)||q.cannon){circle(q.x,q.z,q.r||7);if(q.bitaCannon&&A.dist(q,origin)>.3)shapes.push({kind:'lob',x:p.x,z:p.z,tx:q.x,tz:q.z});if(q.fromX!=null&&A.dist(q,origin)>.3)shapes.push({kind:'lob',x:q.fromX,z:q.fromZ,tx:q.x,tz:q.z});}
 for(const q of fake.doors)if(!s.doors?.some(x=>x.id===q.id))shapes.push({kind:'rectangle',x:q.x,z:q.z,w:q.w,h:q.h});
 if(!power){
  const f=A.form(p),r=f.range+(gear?.reach||0);
  if([9,16,30].includes(id)||[7,11].includes(id)&&!p.form)sector(r,Math.acos(.47));
  if(id===23)sector((p.fix>=3?8:p.fix===2?6:4.5)+(gear?.reach||0),p.fix<=1?Math.PI:Math.acos(.47));
  if(id===18&&p.jeyMonsterUntil>s.t)circle(p.x,p.z,3.5);
  if(id===22&&p.remoteTarget!=null){const v=s.players.find(q=>q.id===p.remoteTarget&&!q.dead&&q.deaths===p.remoteDeath);if(v){shapes.length=0;circle(v.x,v.z,1);}}
 }else{
  if(id===A.proteinId)circle(p.x,p.z,p.armed?7:5);
   if(id===2)circle(p.x,p.z,p.armed?9:6);
  if(id===32)circle(p.x,p.z,p.armed?11:8);
  if(id===16)sector(p.armed?6.4:4.8,Math.acos(.24));
  if(id===28&&!shapes.length)circle(p.x,p.z,p.armed?6:4.8);
  if(id===29||id===30){const r=A.clamp(Number.isFinite(u.distance)?u.distance:id===29?9:8,2,id===29?9:8);shapes.push({kind:'line',x:p.x,z:p.z,a,range:r,r:id===29?1.15:.65});}
  if(id===27){const walls=A.wallList(s),reach=A.clamp(u.distance||9,1,12),v={x:Math.cos(a),z:Math.sin(a)};
   let wall=null,best=Infinity;for(const b of walls){if(Math.min(b.w,b.h)>1.6||b.sinalRail||b.sinalPart||b.sinalPeak)continue;const dx=b.x-p.x,dz=b.z-p.z,along=dx*v.x+dz*v.z,side=Math.abs(dx*v.z-dz*v.x),edge=Math.max(b.w,b.h)/2;if(along>=0&&along<=reach+edge&&side<=edge+1&&along<best){wall=b;best=along;}}
   if(wall)shapes.push({kind:'rectangle',x:wall.x,z:wall.z,w:wall.w>=wall.h?Math.min(wall.w,p.armed?4:3):wall.w,h:wall.w>=wall.h?wall.h:Math.min(wall.h,p.armed?4:3)});
  }
 }
 if(!shapes.length&&(!power||![12,15,17,18,34].includes(id)))shapes.push({kind:'line',x:p.x,z:p.z,a,range:A.form(p).range||8,r:.2});
 return shapes;
};

function tickFlight(s,p,dt){
 if(!p.flight)return
 p.flight=p.flight<=dt+1e-8?0:p.flight-dt
 while(p.eggs<14&&7-p.flight+1e-8>=(p.eggs+1)*.5){
   p.eggs++
   s.drops.push({id:++s.seq,x:p.x,z:p.z,fromX:p.x,fromZ:p.z,owner:p.id,egg:true,life:.32,r:p.eggBoost?2.48:1.72,damage:(A.survival(s.mode)?345:570)*(p.eggBoost?1.35:1)})
 }
 if(!p.flight){
   A.land(s,p);if(p.evolved&&p.hero===10)A.evoLanding701(s,p)
   A.fx(s,p,'#fff1aa',1.4)
 }
}
// Shared deterministic safe-area policy. Survival retains its original damage/radius.
const gasRules704={3:[35,75,85],20:[95,140,150],24:[70,110,120]};
A.gasInfo704=s=>{
 if(s.practice||s.story!=null||s.winner!=null||s.breakTime>0)return null;
 if([1,7,8,16].includes(s.mode))return {radius:s.radius,visible:true,warning:false,survival:true,dps:s.mode===16?(s.radius<10?2400:s.radius<45?970:560):1300};
 const rule=gasRules704[s.mode];if(!rule)return null;
 const t=s.t-(s.mode===3?(s.gasRoundAt||0):0),[start,end,limit]=rule;
 const initial=Math.hypot(s.W,s.H)+1,min=s.map===16?10:7,u=A.clamp((t-start)/(end-start),0,1);
 return {radius:initial+(min-initial)*u,visible:t>=start,warning:t>=start-10&&t<start,seconds:Math.max(0,Math.ceil(start-t)),left:Math.max(0,limit-t),dps:850+650*u,survival:false};
};
// Nearest usable point inside the safe zone; no RNG or client-only state.
A.gasSafeGoal704=(s,p,g=A.gasInfo704(s))=>{
 if(!g||!g.visible)return null;
 const r=Math.max(.3,g.radius-1.3),base=Math.atan2(p.z,p.x);
 let best=null,cost=Infinity;
 for(const f of [.88,.55,.25,0])for(let i=0;i<(f?16:1);i++){
   const a=base+i*Math.PI/8,x=Math.cos(a)*r*f,z=Math.sin(a)*r*f;
   if(Math.abs(x)>s.W-.65||Math.abs(z)>s.H-.65||A.solid(s,x,z,.58))continue;
   // Moving bridges remain navigable; prefer either platform over the gap.
   if(s.map===16&&!A.large(s.mode)&&Math.abs(x)<4.95&&Math.abs(z)<14.1)continue;
   const d=Math.hypot(p.x-x,p.z-z);
   if(d<cost){best={x,z};cost=d}
 }
 return best;
};
function gasDamage704(s,dt){
 const g=A.gasInfo704(s);
 if(!g||g.survival||!g.visible)return;
 for(const p of s.players){const q=A.dedeBody909(s,p)||p;if(!p.dead&&!p.bench&&Math.hypot(q.x,q.z)>g.radius)A.hit(s,q,null,dt*g.dps);}
}
function gasRespawn704(s,p){
 if(s.mode!==20&&s.mode!==24)return;
 const g=A.gasInfo704(s);
 if(g?.visible&&Math.hypot(p.x,p.z)>g.radius-1){const q=A.gasSafeGoal704(s,p,g);if(q){p.x=q.x;p.z=q.z}}
}
// The knockout round intermission is authoritative and snapshot-safe. The
// camera can already see every team's future spawn while the fight is paused.
function roundEntryPoint800(s,dest,team){
 for(const dx of [team?-1.2:1.2,0,team?1.2:-1.2])for(const dz of [0,.9,-.9]){
  const q={x:dest.x+dx,z:dest.z+dz};
  if(!A.solid(s,q.x,q.z,.52)&&A.clear(s,q,dest,.52))return q;
 }
 return {x:dest.x,z:dest.z};
}
function roundPath800(s,start,dest){
 const path=[start];let at=start;
 for(let i=0;i<30;i++){
  if(A.clear(s,at,dest,.52)){path.push(dest);return path;}
  const q=A.route(s,at,dest);
  if(!q||A.dist(at,q)<.25||path.some(v=>A.dist(v,q)<.20)||!A.clear(s,at,q,.52))break;
  at={x:q.x,z:q.z};path.push(at);
 }
 return null;
}
function beginRoundReturn800(s){
 s.breakTime=3;
 s.roundReturn800={ready:false,rows:s.players.filter(p=>!p.bench).map(p=>{
  const copy={...p};A.spawn(s,copy);const dest={x:copy.x,z:copy.z,angle:copy.angle},from={x:p.x,z:p.z};
  let start=p.dead||A.solid(s,p.x,p.z,.52)?roundEntryPoint800(s,dest,p.team):from;
  let path=roundPath800(s,start,dest);
  if(!path){start=roundEntryPoint800(s,dest,p.team);path=[start,dest];}
  const lengths=path.slice(1).map((q,i)=>A.dist(path[i],q));
  return {id:p.id,team:p.team,from,dest,start,path,lengths,total:lengths.reduce((a,b)=>a+b,0),revive:!!p.dead};
 })};
}
function tickRoundReturn800(s,dt){
 const r=s.roundReturn800;if(!r)return;
 const time=3-s.breakTime;
 if(time>=.85&&!r.ready){
  r.ready=true;
  for(const row of r.rows){const p=s.players.find(q=>q.id===row.id);if(!p)continue;
   A.spawn(s,p);p.x=row.start.x;p.z=row.start.z;p.walk=false;
   A.fx(s,p,p.team===0?'#a4f8ff':'#ffb2d8',2);
  }
 }
 if(!r.ready)return;
 const u=A.clamp((time-.85)/1.80,0,1),v=u*u*(3-2*u);
 for(const row of r.rows){const p=s.players.find(q=>q.id===row.id);if(!p)continue;
  let left=row.total*v,x=row.dest.x,z=row.dest.z;
  for(let i=0;i<row.lengths.length;i++){const len=row.lengths[i];if(left<=len&&len>1e-6){const a=row.path[i],b=row.path[i+1],f=left/len;x=a.x+(b.x-a.x)*f;z=a.z+(b.z-a.z)*f;break;}left-=len;}
  p.vx=(x-p.x)/Math.max(dt,.001);p.vz=(z-p.z)/Math.max(dt,.001);p.x=x;p.z=z;p.walk=u<1&&Math.hypot(p.vx,p.vz)>.25;
  p.angle=p.walk?Math.atan2(p.vz,p.vx):row.dest.angle;
 }
}
// Survival teams only: the moment the last standing Xunk is eliminated,
 // every pending return for that team is irrevocably cancelled. Countdown
 // is engine time (not wall-clock or a client HUD timer).
A.teamAlive917=(s,team)=>s.players.filter(v=>v.team===team&&!v.dead&&!v.bench&&v.hp>0);
A.survivalAnchor917=(s,p,requested)=>{
 if(!A.rvmShared(s)||!p.dead||!(p.respawnAt917>0))return null;
 const living=A.teamAlive917(s,p.team).sort((a,b)=>a.id-b.id);
 // Only a living player ID from the authenticated player's own team may be
 // selected; an enemy, dead ally, arbitrary coordinates or spectator cannot
 // become a spawn destination. Invalid commands preserve the valid anchor.
 const chosen=living.find(v=>v.id===requested)||living.find(v=>v.id===p.respawnAnchor917)||living[0];
 p.respawnAnchor917=chosen?.id??null;return chosen||null;
};
A.cancelWipedTeam917=(s,team)=>{
 if(A.teamAlive917(s,team).length)return false;
 for(const p of s.players)if(p.team===team&&p.dead){p.down=0;p.revive=0;p.respawnAt917=0;p.respawnAnchor917=null;}
 return true;
};
A.survivalReturnPoint917=(s,p,allies)=>{
 // The living ally anchors the spawn. Prefer open, safe ground on their
 // side of the fight; never send the returning player to the old KO mark.
 const alive=s.players.filter(v=>!v.dead&&!v.bench&&v.hp>0),foes=alive.filter(v=>v.team!==p.team);
 const chosen=allies.find(v=>v.id===p.respawnAnchor917)||allies[0];
 const anchors=[chosen];
 const candidates=[];let winner=null,best=-Infinity;
 for(const a of anchors)for(const r of [1.5,2.7,4.0])for(let i=0;i<8;i++){
   const angle=Math.atan2(-a.z,-a.x)+i*Math.PI/4;
   candidates.push({x:a.x+Math.cos(angle)*r,z:a.z+Math.sin(angle)*r,a,r});
 }
 for(const q of candidates){
   if(Math.abs(q.x)>s.W-.58||Math.abs(q.z)>s.H-.58||Math.hypot(q.x,q.z)>Math.max(.12,s.radius-.35)||A.solid(s,q.x,q.z,.54)||alive.some(v=>Math.hypot(v.x-q.x,v.z-q.z)<1.07))continue;
   const pressure=Math.min(12,...foes.map(v=>Math.hypot(v.x-q.x,v.z-q.z)));
   const value=pressure*1.45-q.r*.8+q.a.hp/q.a.max*.8+(q.a.voidPhase?-3:0);
   if(value>best){winner=q;best=value;}
 }
 if(winner)return {x:winner.x,z:winner.z};
 // Very late gas circles can leave no separated point. Prefer playable
 // ground near the safe circle, then a living ally rather than block respawn.
 const anchor=anchors[0],safe=A.gasSafeGoal704?.(s,anchor,{visible:true,radius:s.radius});
 return safe||{x:anchor.x,z:anchor.z};
};
A.survivalRespawn917=(s,p,allies)=>{
 const at=A.survivalReturnPoint917(s,p,allies),earned={ult:p.ult,energy:p.energy,charge:p.charge,armed:p.armed};
 A.spawn(s,p);A.rvmRestore(s,p);Object.assign(p,earned,at,{dead:0,down:0,revive:0,respawnAt917:0,respawnAnchor917:null,hp:p.max*.5,rest:2,shield:1,spawnShield:1,brain:null,think:s.t});
 A.land(s,p);A.fx(s,p,'#53ffcb',2);
};
A.survivalRespawns917=s=>{
 if(!A.rvmShared(s))return;
 const teams=new Map();
 for(const p of s.players)if(!p.dead&&!p.bench&&p.hp>0){const list=teams.get(p.team)||[];list.push(p);teams.set(p.team,list);}
 for(const p of s.players)if(p.dead){
   const allies=teams.get(p.team);
   if(s.winner!=null||!allies?.length){p.down=0;p.revive=0;p.respawnAt917=0;p.respawnAnchor917=null;continue;}
   if(!(p.respawnAt917>0))continue;
   A.survivalAnchor917(s,p);
   p.down=Math.max(0,p.respawnAt917-s.t);p.revive=0;
   if(s.t+1e-7>=p.respawnAt917){A.survivalRespawn917(s,p,allies);allies.push(p);}
 }
};
function objectives(s,dt){
 if(s.practice&&!s.schoolBall)return
 gasDamage704(s,dt);
 const alive=s.players.filter(p=>!p.dead)
 if(s.mode===16){
   s.radius=A.clamp(116*(1-s.t/149),0,116)
   for(const p of alive){const q=A.dedeBody909(s,p)||p;if(Math.hypot(q.x,q.z)>s.radius||s.radius===0)A.hit(s,q,null,dt*(s.radius<10?2400:s.radius<45?970:560))}
   const left=alive.filter(p=>!p.dead)
   if(left.length<=1||!s.left){
     left.sort((a,b)=>b.hp-a.hp||b.kills-a.kills||b.damage-a.damage)
     left.forEach((p,i)=>p.place=i+1)
     s.winner=left[0]?.team??-1
   }
   return
 }
 if(s.mode>=10)return A.newGoals(s,dt)
 if(s.mode===3){
   const g=A.gasInfo704(s);if(g)s.left=g.left;
   const teams=[0,1].map(t=>alive.filter(p=>p.team===t&&!p.bench))
   if(!teams[0].length||!teams[1].length||s.left<=0){
     const total=side=>side.length*1000+side.reduce((hp,v)=>hp+v.hp/v.max,0)
     let diff=total(teams[0])-total(teams[1])
     const winner=diff===0?-1:diff>0?0:1
     if(winner!==-1&&++s.score[winner]===2)s.winner=winner
     else {s.roundWinner=winner;beginRoundReturn800(s)}
     s.ribbons=[];s.shots=[];s.drops=[];s.doors=[];s.storms=[];s.clones=[];if(s.winner===null)s.fx=[]
   }
   return
 }
 if(s.mode===0){
   for(const p of alive){
     if(!p.carrying&&A.dist(p,s.bases[p.team])<2.25){p.carrying=true;A.fx(s,p,'#44ccff')}
     if(p.carrying&&A.dist(p,s.target)<1.85){
       p.carrying=false;p.sinalDeliveries=(p.sinalDeliveries||0)+1;A.credit611(p);s.score[p.team]++;A.fx(s,p,'#ffcb33',2)
       s.target=s.spots[(s.score[0]+s.score[1])%s.spots.length]
     }
   }
 }else if(A.survival(s.mode)){
   s.radius=Math.max(.6,(A.powerMode(s.mode)?116-s.t*.78:38-s.t*.47))
   for(let p of alive){const q=A.dedeBody909(s,p)||p;if(Math.hypot(q.x,q.z)>s.radius)A.hit(s,q,null,dt*1300)}
   const left=s.players.filter(p=>!p.dead)
   const teams=[...new Set(left.map(p=>p.team))]
   if(teams.length<=1)s.winner=teams[0]??-1
   else if(s.left<=0){
     const hp=t=>left.filter(p=>p.team===t).reduce((n,p)=>n+p.hp,0)
     teams.sort((a,b)=>hp(b)-hp(a));s.winner=hp(teams[0])===hp(teams[1])?-1:teams[0]
   }
   A.survivalRespawns917(s);
 }else if(s.mode===2){
   const b=s.ball;captureClassic911(s);
   // Defensive guard for resumed or externally supplied match state.
   const airOwner=alive.find(p=>p.id===b.owner&&p.sinalFlight);
   if(airOwner){const f=airOwner.sinalFlight;if(s.map===15)A.sinalDropFootball(s,airOwner,f.x,f.z);else A.trampolineDropFootball804(s,airOwner,f.x,f.z);}
   const owner=alive.find(p=>p.id===b.owner&&!p.dedeSpecter909&&!A.fumActive?.(p))
   if(owner){b.x=owner.x;b.z=owner.z;b.vx=b.vz=0;b.y=.51;b.vy=0;b.air803=false}
   else{
     b.lock=(b.lock||0)-dt
     if(!b.air803)A.sinalBallSafe800?.(s);
     const airborne=!!b.air803,from905={x:b.x,z:b.z,y:b.y||.51};A.footballMove(s,b,dt);
     if(!b.air803)A.sinalBallSafe800?.(s);
     const drag=airborne?.48:1.26;b.vx*=1-dt*drag;b.vz*=1-dt*drag
     // Keeper saves are swept against the actual ball path, requiring reachable distance, height and clear line of sight.
     const vx=b.x-from905.x,vz=b.z-from905.z,den=vx*vx+vz*vz;
     const keeper=alive.filter(p=>!p.voidPhase&&!A.fumActive?.(p)&&A.keeper904(p)&&!p.dedeSpecter909&&!p.flight&&!p.bag&&!p.stun&&!p.sinalFlight&&p.fantomHostBy==null&&(p.id!==b.sender||b.meyPassReceiver===p.id||b.lock<-.29)).map(p=>{
       const f=den?A.clamp(((p.x-from905.x)*vx+(p.z-from905.z)*vz)/den,0,1):0;
       const at={x:from905.x+vx*f,z:from905.z+vz*f},y=from905.y+((b.y||.51)-from905.y)*f,d=A.dist(p,at),reach=p.dash>0?1.85:1.51;
       return {p,d,at,ok:d<=reach&&y<=1.53+A.lift(s,p)*1.15&&A.clear(s,p,at,.10)};
     }).filter(o=>o.ok).sort((a,c)=>a.d-c.d||a.p.id-c.p.id)[0];
     if(keeper){const p=keeper.p;A.matchFootballTouch920?.(s,p,true,keeper.at);Object.assign(b,{owner:p.id,x:p.x,z:p.z,y:.51,vx:0,vz:0,vy:0,air803:false,lock:0});p.footballSaves905=(p.footballSaves905||0)+1;p.think=s.t;A.fx(s,p,p.team?'#ff8695':'#83dfff',1);}
     else if(b.lock<=0){b.owner=alive.filter(p=>!p.voidPhase&&!A.fumActive?.(p)&&!A.keeper904(p)&&!p.dedeSpecter909&&!p.flight&&!p.bag&&!p.sinalFlight&&(p.id!==b.sender||b.meyPassReceiver===p.id||b.lock<-.29)&&A.dist(p,b)<1&&!b.air803).sort((a,c)=>A.dist(a,b)-A.dist(c,b)||a.id-c.id)[0]?.id??-1;if(b.owner>=0)A.matchFootballTouch920?.(s,s.players.find(v=>v.id===b.owner));}
   }
   if(b.owner<0&&Math.abs(b.x)>=s.W+.10&&Math.abs(b.z)<A.footballGoal904.scoreHalfWidth&&(b.y||.51)+.22<A.footballGoal904.height){
     const scorer=b.x>0?0:1,last=s.players.find(p=>p.id===b.sender);
     if(!last||last.team!==scorer){Object.assign(b,{x:Math.sign(b.x)*(s.W-1.2),vx:-Math.sign(b.x)*9,vz:0,owner:-1,lock:.35,sender:-1});return;}
     const frames=captureClassic911(s,true).slice();
     s.classicReplay911=frames.length>=2?{id:s.t,team:scorer,side:Math.sign(b.x),shooter:last.id,startedAt:s.t+1,until:s.t+7,frames}:null;classicReplay911.delete(s);
     A.matchFootballGoal920?.(s,last,scorer);A.credit611(last);s.score[b.x>0?0:1]++;if(s.footballPhase==='golden')s.goalWinner=scorer;A.fx(s,b,'#ffef50',5)
     A.audioEvent803(s,'goal',last,{x:b.x,z:b.z});
     s.ribbons=[];s.shots=[];s.drops=[];s.doors=[];s.storms=[];s.clones=[];s.goalTime=s.t;s.lastGoal=b.x>0?0:1
     Object.assign(b,{owner:-1,vx:0,vz:0,y:.51,vy:0,air803:false});s.goalPause=s.classicReplay911?9.45:3.6;s.goalScorer=last.id;s.goalDest=null;s.goalFrom=s.players.map(p=>({x:p.x,z:p.z}));s.goalBall={x:b.x,z:b.z};
   }
 }else if(s.mode===4){
   const tick=s.t>=s.tileTime
   if(tick)s.tileTime+=4
   for(const cell of s.tiles){
     const touch=alive.filter(v=>!v.dedeSpecter909&&A.dist(cell,v)<1.38)
     if(touch.length&&touch.every(v=>v.team===touch[0].team)&&cell.owner!==touch[0].team){cell.owner=touch[0].team;for(const v of touch)A.credit611(v)}
     if(tick&&cell.owner!==-1)s.score[cell.owner]++
   }
 }else if(s.mode===5){
   for(const team of [0,1]){
     const on=s.pair.every(q=>alive.some(v=>!v.dedeSpecter909&&v.team===team&&A.dist(v,q)<2.15))
     s.hold[team]=on?s.hold[team]+dt:0
     if(s.hold[team]>=2){
       for(const v of alive)if(v.team===team&&!v.dedeSpecter909&&s.pair.some(q=>A.dist(v,q)<2.15))A.credit611(v);s.score[team]++;s.hold=[0,0]
       for(const q of s.pair)A.fx(s,q,'#abff52',2)
       const i=(s.score[0]+s.score[1])%4
       s.pair=[s.spots[i*2+1],s.spots[i*2+2]]
       break
     }
   }
 }else if(s.mode===6){
   if(s.t>=s.nextPulse){
     for(const p of alive){
       if(A.dist(p,s.target)<=3.75){A.credit611(p);s.score[p.team]++;A.fx(s,p,'#fff464',2)}
       else A.hit(s,p,null,1000)
     }
     s.nextPulse+=9;s.target=s.spots[(s.nextPulse/9-1)%s.spots.length]
   }
 }
 if(s.mode!==2&&!A.survival(s.mode)&&Math.max(...s.score)>=(s.meta||A.modes[s.mode].goal)&&s.score[0]!==s.score[1])s.winner=Number(s.score[1]>s.score[0])
 if(s.mode===2&&!s.practice&&s.left<=0&&s.winner===null&&!s.goalPause){
   if(s.score[0]!==s.score[1])s.winner=+(s.score[1]>s.score[0]);
   else if(s.footballPhase==='regular'){
     s.footballPhase='golden';s.left=90;s.goalOvertime=true;s.goalPause=3.6;s.goalWinner=null;s.goalScorer=null;s.goalDest=null;
     // Release possession before recording original slots and formation.
     A.fantomSync(s);
     s.ribbons=[];s.shots=[];s.drops=[];s.doors=[];s.storms=[];s.clones=[];s.evoZones=[];s.traps701=[];
     s.goalFrom=s.players.map(p=>({x:p.x,z:p.z}));s.goalBall={x:s.ball.x,z:s.ball.z};
     Object.assign(s.ball,{owner:-1,vx:0,vz:0,y:.51,vy:0,air803:false});
   }
   else A.startPenalties(s);
 }
}
const classicReplay911=new WeakMap();
function captureClassic911(s,force=false){
 let fs=classicReplay911.get(s);if(!fs){fs=[];classicReplay911.set(s,fs)}
 if(!force&&fs.length&&s.t-fs.at(-1).t<1/15)return fs;
 const n=v=>Math.round((Number(v)||0)*1000)/1000;
 const t=n(s.t);if(fs.at(-1)?.t===t){if(!force)return fs;fs.pop()}
 fs.push({t,ball:{x:n(s.ball.x),z:n(s.ball.z),y:n(s.ball.y||.51)},players:s.players.map(p=>({id:p.id,x:n(p.x),z:n(p.z),angle:n(p.angle),walk:!!p.walk,jumpAt:p.jumpAt==null?null:n(p.jumpAt),hero:p.hero,skin:p.skin,evolved:!!p.evolved,dead:p.dead||0,bag:p.bag||0,dash:p.dash||0,vx:n(p.vx),vz:n(p.vz),flight:p.flight||null,sinalFlight:p.sinalFlight||null,shield:p.shield||0,stun:p.stun||0}))});
 while(fs.length>55||fs.length>1&&s.t-fs[0].t>3.5)fs.shift();return fs;
}
A.step=(s,inputs,dt)=>{
 if(s.audio803?.length&&s.t-s.audio803[0].t>.85)s.audio803=s.audio803.filter(q=>s.t-q.t<=.85);
 A.dedeSync909(s);
 if(s.winner!==null){A.fantomSync(s);return;}
 if(s.penalties){A.fantomSync(s);A.penaltyStep(s,inputs,dt);return}
 s.t+=dt
 A.dedeSync909(s);A.fantomSync(s);
 for(const q of s.boxes||[])if(!q.dead&&q.rvmBurnUntil>s.t-dt){
   const owner=s.players.find(v=>v.id===q.rvmBurner),step=Math.min(dt,q.rvmBurnUntil-(s.t-dt));
   if(owner&&step>0)A.hit(s,q,owner,step*q.rvmBurnDps);
 }
 if(s.cubes){for(const p of s.players){if(p.dead||p.bag||p.flight||p.dedeSpecter909)continue;for(const q of s.cubes){if(q.n&&A.dist(p,q)<1.25){const n=q.n;q.n=0;A.rvmAdd(s,p,n)}}}s.cubes=s.cubes.filter(q=>q.n);s.boxes=s.boxes.filter(q=>!q.dead)}
 if(s.goalPause>0){
   s.evoZones=[];s.traps701=[]
   s.goalPause=Math.max(0,s.goalPause-dt);s.fx=s.fx.filter(f=>(f.time-=dt)>0);
   for(const p of s.players){p.flash=Math.max(0,(p.flash||0)-dt);p.walk=false;p.vx=p.vz=0;}
   if(s.goalPause<=2.45&&!s.goalDest){
     s.goalDest=s.players.map(p=>{const copy={...p};A.spawn(s,copy);return {x:copy.x,z:copy.z,angle:copy.angle}});
     if(s.goalOvertime)for(const p of s.players){
       p.dead=0;p.bag=0;p.hp=p.max;p.flash=0;p.stun=0;p.shield=0;p.spawnShield=1.6;
       A.fx(s,p,p.team===0?'#8bdfff':'#ff809a',1.5);
     }
   }
   if(s.goalDest){const u=A.clamp((2.45-s.goalPause)/1.65,0,1),v=u*u*(3-2*u);s.players.forEach((p,i)=>{const dest=s.goalDest[i],from=s.goalFrom[i],x=from.x+(dest.x-from.x)*v,z=from.z+(dest.z-from.z)*v;p.vx=(x-p.x)/dt;p.vz=(z-p.z)/dt;p.walk=Math.hypot(p.vx,p.vz)>.25;if(p.walk)p.angle=Math.atan2(p.vz,p.vx);else p.angle=dest.angle;p.x=x;p.z=z;});s.ball.x=s.goalBall.x*(1-v);s.ball.z=s.goalBall.z*(1-v);}
   if(!s.goalPause){delete s.classicReplay911;classicReplay911.delete(s);Object.assign(s.ball,{x:0,z:0,vx:0,vz:0,owner:-1,sender:-1,lock:.2,y:.51,vy:0,air803:false});A.sinalKickoff800?.(s);for(const p of s.players){const dest=s.goalDest[p.id];A.spawn(s,p);if(dest)Object.assign(p,dest);}s.goalDest=null;s.goalOvertime=false;if(s.goalWinner!=null){s.winner=s.goalWinner;s.goalWinner=null;}}
   return;
 }
 if(s.breakTime>0){
   s.evoZones=[];s.traps701=[]
   s.breakTime=Math.max(0,s.breakTime-dt)
   s.fx=s.fx.filter(f=>(f.time-=dt)>0);
   if(s.mode===3&&s.roundReturn800){for(const p of s.players){p.walk=false;p.vx=p.vz=0;p.flash=Math.max(0,(p.flash||0)-dt);}tickRoundReturn800(s,dt);}
   if(!s.breakTime){
     s.round=1+s.score[0]+s.score[1]
     if(s.mode===3){s.gasRoundAt=s.t;s.left=gasRules704[3][2]}
     if(s.roundReturn800){for(const row of s.roundReturn800.rows){const p=s.players.find(q=>q.id===row.id);if(p){Object.assign(p,row.dest,{vx:0,vz:0,walk:false});A.land(s,p);}}delete s.roundReturn800;}
     else for(const p of s.players)if(!p.bench){A.spawn(s,p);}
   }
   return
 }
 A.sinalTick(s,dt);
 if(s.traps701?.length)A.trapTick701(s)
 s.doors=s.doors.filter(d=>(d.life-=dt)>1e-8)
 s.droneWait=Math.max(0,(s.droneWait||0)-dt)
 if(s.mode===2&&!s.practice)s.left=Math.max(0,s.left-dt)
 s.fx=s.fx.filter(f=>(f.time-=dt)>0)
 for(let p of s.players){
   if(p.fantomHostBy!=null)continue;
   if(p.dead){
     if(s.mode!==17&&!(s.mode===12&&p.team===1)&&!A.survival(s.mode)&&(s.mode!==3||s.practice)&&(p.dead-=dt)<=0){A.spawn(s,p);gasRespawn704(s,p);A.fx(s,p,"#75faff",2)}
     continue
   }
   for(let k of ['dodge','dash','wake','cd','shield','spawnShield','rest','flash','mood','burst','casting','slow','guard','rush','gear','haste','stun','padCD','trapCD','portalCD'])p[k]=(p[k]||0)<=dt+1e-9?0:p[k]-dt
   A.tickExtra(s,p,dt);snTickPlayer(s,p,dt);A.pulsoPlayerTick(s,p)
   if(p.dead||p.bag)continue
   if(p.evolved)A.traitTick701(s,p,dt)
   tickFlight(s,p,dt)
   tickStatus(s,p,dt)
   if(p.dead)continue
   if(p.hero===26){const orbit=s.shots.find(b=>b.orbit&&b.owner===p.id&&b.death===p.deaths);p.fix=orbit?0:1;p.reload=orbit?A.clamp(orbit.age/orbit.duration,0,1):0;}else if(p.fix<(p.hero===A.meyId?1:3)){
     p.reload+=dt/A.fixTime(p)
     if(p.reload>=1-1e-9){p.fix++;p.reload=p.fix<(p.hero===A.meyId?1:3)?Math.max(0,p.reload-1):0}
   }
   if(!p.rest&&!p.poison&&!p.fantomPossession&&!p.dedeSpecter909)A.heal(p,p.max*.063*dt)
 }
 // Todos os efeitos do passo anterior terminam antes de qualquer novo ataque.
 for(const p of s.players){
   const fireClicks906=p.bot?null:A.consumeFire906(p,inputs[p.id]||{});
   if(p.dead&&A.rvmShared(s)&&!p.bot&&Number.isInteger(inputs[p.id]?.spectateAlly917))A.survivalAnchor917(s,p,inputs[p.id].spectateAlly917);
   if(p.dead||p.fantomHostBy!=null)continue
   if(p.bot&&!s.practice&&(!p.brain||s.t>=p.think)){
     p.brain=A.think(s,p);p.think=s.t+(s.mode===2&&s.tournament907?(A.keeper904(p)?.09:.055+(p.id%3)*.005):s.mode===2&&A.keeper904(p)?.11:A.large(s.mode)?.35+(p.id%11)*.017:.12)
   }
   let command=p.bot?p.brain||{}:{...(inputs[p.id]||{}),fireClicks906};
   if(s.mode===25&&p.bot&&p.footballRole804!=='GK'&&!command.footballHold&&(Math.hypot(command.x||0,command.z||0)>.8)&&A.dist(p,s.ball)>3)command={...command,sprint:true};
   // AI sends a release between KITAA taps, and after passing the ball, just as human controls require.
   if(p.bot&&(p.passBlock&&(command.fire||command.special)||p.hero===22&&p.trigger&&command.fire))command={...command,fire:false,special:false};
   if(s.mode===25&&p.bot&&!p.voidPhase&&!p.footballKnock911&&s.ball.owner<0&&s.ball.air803&&s.ball.y>=1.15&&s.ball.y<=3.05&&A.dist(p,s.ball)<1.4&&A.footballDirection804){
     const goal={x:A.footballDirection804(s,p.team)*s.W,z:Math.max(-2.8,Math.min(2.8,-p.z*.16))};
     if(A.dist(p,goal)<18)command={...command,fire:true,a:Math.atan2(goal.z-p.z,goal.x-p.x),special:false};
   }
   if(s.mode===2&&p.bot&&A.footballHeadCan920?.(s,p))command=A.footballHeaderAI920(s,p,command);
   const aiStart=s.seq,footballAction=s.mode===25?A.footballBeginAction804?.(s,p):null;act(s,p,command,dt);if(footballAction)A.footballEndAction804?.(s,p,footballAction);
   if(s.seq!==aiStart)A.botStampVolley(s,p,aiStart);
 }
 // Separate overlapping players.
 for(const p of s.players)for(const q of s.players){
   if((A.voidSame&&!A.voidSame(p,q))||p.footballKnock911||q.footballKnock911||p.dedeSpecter909||q.dedeSpecter909||A.fumActive?.(p)||A.fumActive?.(q)||A.fantomCanPhase(p)||A.fantomCanPhase(q)||p.dead||p.bag||q.bag||p.snGhostUntil>s.t||q.snGhostUntil>s.t||p.snFlightUntil>s.t||q.snFlightUntil>s.t||p.rush||q.rush||q.dead||p.flight||q.flight||p.sinalFlight||q.sinalFlight||p.id>=q.id)continue
   const d=A.dist(p,q),min=p.boss||q.boss?1.48:1.04
   if(d>=min)continue
   const ratio=(min-d)*.48/(d||1),dx=(d?p.x-q.x:1)*ratio,dz=(p.z-q.z)*ratio
   A.move(s,p,dx,dz);A.move(s,q,-dx,-dz)
 }
 if(s.story!=null)A.storyTick(s)
 if(s.evoZones?.length)A.tickEvo(s)
 A.tickRibbons(s)
 A.tickWorld(s,dt)
 s.drops=s.drops.filter(d=>{
   d.life-=dt
   if(d.life>1e-8)return true
   if(d.shock)A.breakWalls(s,d,d.r);
   const p=A.attackActor(s,d);
   if(!d.audioLanded803&&p&&Number.isFinite(d.x)&&Number.isFinite(d.z)&&(!d.cdTerminal||!p.dead&&p.deaths===d.death&&!A.solid(s,d.x,d.z,.48))){
     d.audioLanded803=true;const kind=d.superKind==='snPotion'?'heal':d.waterVal||d.tolGlue?'splash':d.egg?'egg':d.cdTerminal?'terminal':d.shock?'explosion':undefined;
     A.audioEvent803(s,'land',p,{x:d.x,z:d.z,variant:kind});
   }
   if(d.margotMagnet)return A.margotImpact(s,p,d);
   if(d.fumDrop)return A.fumImpact(s,p,d);
   if(d.superKind?.startsWith('sn'))return snImpact(s,p,d);
   if(d.collectorBurst)return A.collectorBurstImpact(s,p,d);
   if(p?.evolved)A.evoImpact701(s,p,d)
   if(d.felixEcho)return A.felixEchoImpact(s,p,d);
   if(d.tolGlue)return A.tolImpact(s,p,d);
   if(d.superKind==='sinalBeat')return A.sinalPulse(s,p,d);
   if(d.superKind)return A.resolveReworked(s,p,d);
   if(d.cdTerminal){
     if(d.shvCloneId!=null&&!A.attackActor(s,d,true))return false;
     if(!p||p.dead||p.deaths!==d.death||A.solid(s,d.x,d.z,.48))return false;
     const own=s.clones.filter(v=>v.terminal&&A.attackSourceKey(v)===A.attackSourceKey(d));if(own.length>=3)s.clones=s.clones.filter(v=>v!==own[0]);
     const q={x:d.x,z:d.z,id:++s.seq,owner:p.id,terminal:true,hp:1800,life:6,skin:d.skin,...A.shvSourceFields(d)};s.clones.push(q);
     for(const v of [...A.targets(s,p),...(s.boxes||[])])if(v.team!==p.team&&!v.dead&&A.dist(q,v)<=d.r&&A.attackClear(s,q,v,.14,p.team)){A.hit(s,v,p,d.damage,d.ticket);v['cdEdge'+A.attackSourceKey(d)]=s.t+1;}
     A.fx(s,q,d.color,2.2);Object.assign(s.fx.at(-1),{dcPhase:3,time:.65});return false;
   }
   if(s.mode===9&&A.dist(d,s.target)<d.r)A.droneHit(s,p)
   for(let v of [...A.targets(s,p),...(s.boxes||[])])if(v.team!==p.team&&A.dist(v,d)<=d.r+(v.vault?1.2:0))A.hit(s,v,p,d.damage+(d.numeral===6&&A.dist(v,d)<d.r*.45?350:0),d.ticket)
   if(d.shock)for(const v of s.players)if(!v.dead&&v.team!==p.team&&!A.brothers(v,p)&&A.dist(v,d)<=d.r){v.stun=Math.max(v.stun||0,1.1);v.slow=Math.max(v.slow||0,2.2);}
   for(const q of s.clones)if((q.cannon||q.terminal||q.genteNode)&&q.life>0&&s.players[q.owner].team!==p.team&&A.dist(q,d)<=d.r){q.hp-=d.damage;if(q.hp<=0)q.life=0;}
   if(d.genteSuper){for(let j=0;j<6;j++){const a=j*Math.PI/3;s.shots.push({id:++s.seq,owner:p.id,x:d.x,z:d.z,vx:Math.cos(a)*5,vz:Math.sin(a)*5,r:.32,life:7,damage:450,gente:true,bounce:true,color:d.color});}}
   if(d.waterVal&&(d.shvCloneId==null||A.attackActor(s,d,true))){
     const own=s.storms.filter(q=>q.valPool&&A.attackSourceKey(q)===A.attackSourceKey(d)),phase=d.valPhase||0;
     if(phase===2&&own.length){const nearest=[...own].sort((a,b)=>A.dist(a,d)-A.dist(b,d))[0];if(A.dist(nearest,d)<=6)valChain(s,p,[nearest],true);}
     const remaining=s.storms.filter(q=>q.valPool&&A.attackSourceKey(q)===A.attackSourceKey(d));if(remaining.length>=4)s.storms=s.storms.filter(q=>q!==remaining[0]);
     s.storms.push({id:++s.seq,owner:p.id,x:d.x,z:d.z,r:phase===1?3:2.2,life:8,duration:8,valPool:true,valPhase:phase,color:d.color,next:0,...A.shvSourceFields(d)});
   }
   if(d.zone&&(d.shvCloneId==null||A.attackActor(s,d,true)))s.storms.push({id:++s.seq,owner:d.owner,x:d.x,z:d.z,r:d.r,life:d.zone,duration:d.zone,numeral:7,color:d.color,trap:!!d.trap,next:.25,...A.shvSourceFields(d)});
   A.fx(s,d,d.color||(d.egg?'#fff2ae':A.impacts[p.effect]?.color||'#ffba1e'),d.r)
   return false
 })
 s.shots=s.shots.filter(b=>{
   if(b.consumed701)return false
   if(b.shvRocket)A.shvSteer(s,b,dt);
   if(b.origamiPlane)A.origamiSteer(b,dt);
   if(b.pixelShot){A.pixelSteer(s,b,dt);if(b.pixelHidden)return A.pixelHiddenTick(s,b,dt);}
   if(b.carretelThread&&A.carretelSteer)A.carretelSteer(s,b,dt);
   if(b.sinalNeedle)return A.sinalNeedleTick(s,b,dt);
   if(b.batuqueNote)return A.batuqueNoteTick(s,b,dt);
   if(b.orbit){const p=A.attackActor(s,b,true);if(!p||p.dead||p.deaths!==b.death)return false;const old=b.age;b.age=Math.min(b.duration,b.age+dt);const steps=Math.max(1,Math.ceil(dt*120));for(let i=1;i<=steps;i++){const t=(old+(b.age-old)*i/steps)/b.duration,phase=t<.5?0:1,reach=(b.reach65||10)*Math.sin(Math.PI*t),side=b.curve*Math.sin(2*Math.PI*t),mix=b.reach65?Math.max(0,2*t-1)**2:t*t;const x=b.ox*(1-mix)+p.x*mix+Math.cos(b.angle)*reach-Math.sin(b.angle)*side,z=b.oz*(1-mix)+p.z*mix+Math.sin(b.angle)*reach+Math.cos(b.angle)*side;const nx=A.clamp(x,-s.W+.2,s.W-.2),nz=A.clamp(z,-s.H+.2,s.H-.2);b.vx=(nx-b.x)/Math.max(dt/steps,.001);b.vz=(nz-b.z)/Math.max(dt/steps,.001);b.x=nx;b.z=nz;if(A.solid(s,b.x,b.z,.25,p.team))continue;for(const v of [...A.targets(s,p),...(s.boxes||[])]){const key=v.id+':'+phase;if(v.team===p.team||v.dead||v.bag||v.flight||v.shield||v.spawnShield||v.dash||b.hits[key]||A.dist(b,v)>b.r+(v.vault?1.4:v.boss?1:.56))continue;b.hits[key]=true;const priorHP=v.hp;A.hit(s,v,p,b.damage,phase?(b.returnTicket??={}):b.ticket);if(p.evolved&&phase&&v.hp<priorHP)A.evoReturn701(s,p,v,b,b.hits[v.id+':0']);}}b.life=b.duration-b.age;return b.age<b.duration;}

   let shotDt=dt;if(b.pulsoDelay>0){shotDt-=b.pulsoDelay;b.pulsoDelay=Math.max(0,b.pulsoDelay-dt);if(shotDt<=0)return true;}
   const travel=Math.min(shotDt,b.life),steps=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vz,b.vy||0)*travel/.17))
   b.life-=travel
   const owner=A.attackActor(s,b);if(!owner)return false;
   for(let i=0;i<steps;i++){
     b.x+=b.vx*travel/steps;b.z+=b.vz*travel/steps;A.sinalProjectile(s,b)
     if(b.alt!=null){
       b.alt+=b.vy*travel/steps
       if(b.alt<.05){A.fx(s,b,b.color||'#ffc979',.38);return false}
     }
     if(b.power&&[0,6].includes(owner.hero))A.breakWalls(s,b,b.r);
     const barrier=s.doors.find(d=>d.snHits>0&&!(d.pulsoBarrier&&d.team===owner.team)&&Math.abs(b.x-d.x)<d.w/2+b.r*.65&&Math.abs(b.z-d.z)<d.h/2+b.r*.65);
     if(barrier){if(barrier.team!==owner.team){barrier.snHits--;if(!barrier.snHits){barrier.life=0;s.doors=s.doors.filter(d=>d!==barrier);}A.fx(s,barrier,barrier.color||'#9b8b78',.8)}return false}
     if(Math.abs(b.x)>s.W||Math.abs(b.z)>s.H||A.solid(s,b.x,b.z,b.r*.65,owner.team)){if(!b.bounce||b.iris611===0)return false;if(b.britoDisc&&!A.britoRebound(s,b))return false;if(b.iris611){if(owner.evolved)b.reflected701=true;b.iris611--;A.fx(s,b,b.color,.44)}b.x-=b.vx*travel/steps;b.z-=b.vz*travel/steps;const dx=b.vx*travel/steps,dz=b.vz*travel/steps;if(Math.abs(b.x+dx)>s.W||A.solid(s,b.x+dx,b.z,b.r*.65,owner.team))b.vx*=-1;else b.vz*=-1;continue;}if(b.bounce){const nodes=s.clones.filter(n=>n.genteNode&&n.owner===owner.id&&n.life>0);if(nodes.length===2&&nodes.some(n=>A.dist(n,b)<.8)&&!(owner.gentePulseAt>s.t)){owner.gentePulseAt=s.t+1;gentePulse(s,owner,nodes,b.color,false);}}
     if(s.mode===9&&!s.droneWait&&(b.alt==null||b.alt<2.35+b.r)&&A.dist(b,s.target)<1+b.r){A.droneHit(s,owner);return false}
     if(A.meyBlock?.(s,b,owner))return false;
     if(A.margotBlock?.(s,b,owner))return false;
     const clone=(b.alt==null||b.alt<=2.25+b.r)&&s.clones.find(q=>q.life>0&&(!A.voidSame||A.voidSame(s.players[q.owner],owner))&&s.players[q.owner].team!==owner.team&&A.dist(q,b)<.78)
     if(clone){if(clone.meyClone){A.hit(s,clone,owner,b.damage,b.ticket);return false;}if(clone.voidShadow){A.hit(s,clone,owner,b.damage,b.ticket);return false;}if(clone.dedeBody909){A.hit(s,clone,owner,b.damage,b.ticket);return false;}if(clone.bitaCannon){A.hit(s,clone,owner,b.damage,b.ticket);return false;}if(clone.shvClone){A.shvCloneHit(s,clone,owner,b.damage,b.ticket);return false;}if(clone.pulsoFarol){A.pulsoFarolHit(s,clone,owner,b.damage,b.ticket);return false;}if(clone.cannon||clone.terminal||clone.genteNode){clone.hp-=b.damage;if(clone.hp<=0)clone.life=0;}else clone.life=0;A.fx(s,clone,'#ff62d1');return false}
     if(b.pulsoSpark)A.pulsoSparkHeal(s,b,owner);
     if(b.carretelThread)A.carretelThreadHeal(s,b,owner);
     if(owner.evolved&&owner.hero===32)A.evoCoral701(s,owner,b)
     // Only Jone's venom attacks have friendly collision. Full-health allies
     // do not block a normal shot; the piercing Super heals each ally once.
     const joneVenom=owner.hero===7&&(b.effect==='toxin'||b.superKind==='venom'||b.evoBolt==='venom');
     let v=(s.boxes?[...A.targets(s,owner),...s.boxes]:A.targets(s,owner)).find(p=>!p.dead&&!p.bag&&!p.flight&&!(p.snGhostUntil>s.t&&p.snGhostUntil>0)&&!(p.snFlightUntil>s.t)&&(p.team!==owner.team||joneVenom&&s.players.includes(p)&&A.joneHealAble(s,owner,p))&&!(b.hits&&b.hits[p.id])&&A.shotAtHeight(s,b,p)&&A.dist(b,p)<b.r+(p.vault?1.4:p.boss?1:.56))
     if(!v)continue
     if(v.team===owner.team){
       if(!joneVenom||!A.joneHealHit(s,owner,v,b.damage))continue;
       if(b.superKind==='venom'){b.hits[v.id]=true;continue;}
       return false;
     }
     if(v.evolved&&v.hero===33&&A.evoReflect701(s,owner,b,v))return false;else if(b.evoBolt){if(A.evoBoltHit(s,b,owner,v))continue;return false}
     if(b.britoDisc){if(A.britoHit(s,b,owner,v))continue;return false;}
     if(b.pulsoJet){A.pulsoJetHit(s,b,owner,v);return false;}
     if(b.sinalWave){b.hits[v.id]=true;A.hit(s,v,owner,b.damage,b.ticket);continue}
     if(b.sortep==='sticky'){
       if(!v.box&&!v.vault&&A.superVulnerable(v,owner)){v.snSticky??=[];if(v.snSticky.length<5)v.snSticky.push({owner:owner.id,damage:b.damage,left:3,next:s.t+.12,death:v.deaths,ticket:b.ticket});}
       else A.hit(s,v,owner,b.damage,b.ticket);return false;
     }
     if(b.sortep==='moon'||b.sortep==='gas'||b.sortep==='mud'||b.sortep==='mudMini'){
       const before=v.hp;A.hit(s,v,owner,b.damage,b.ticket);
       if(v.hp<before&&!v.dead&&!v.box&&!v.vault){
         if(b.sortep==='gas')v.snBlindUntil=s.t+2;
         if(b.sortep==='mud'||b.sortep==='mudMini'){v.snAttackLock=s.t+.5;if(b.sortep==='mud')s.storms.push({id:++s.seq,owner:owner.id,x:v.x,z:v.z,r:1.1,life:1.15,duration:1.15,damage:45,next:.4,superKind:'snMudPool',color:b.color});}
       }return false;
     }
     if(b.sortep==='blackfire'){
       if(v.box&&!v.dead){v.rvmBurnUntil=s.t+5;v.rvmBurner=owner.id;v.rvmBurnDps=b.boost?400:300;}
       if(!v.box&&!v.vault&&A.superVulnerable(v,owner)){v.burn=5;v.rest=Math.max(v.rest,3.5);v.burner=owner.id;v.burnDps=b.boost?400:300;v.snBlackFire=true;A.fx(s,v,'#6136a8',1.25);}
       return false;
     }
     if(b.sortep==='wand'){
       if(A.superVulnerable(v,owner)){A.hit(s,v,owner,b.damage);if(!v.dead&&!v.box&&!v.vault){v.invertUntil=s.t+3;v.poison=3;v.poisoner=owner.id;}}return false;
     }
     if(b.sortep==='flower'){
       A.fx(s,b,b.color,1.65);for(const q of [...A.targets(s,owner),...(s.boxes||[])])if(A.superVulnerable(q,owner)&&A.dist(q,b)<=1.65&&A.attackClear(s,b,q,.14,owner.team))A.hit(s,q,owner,b.damage,b.ticket);return false;
     }
     if(b.sortep==='iceOrb'){
       if(A.superVulnerable(v,owner)){b.hits[v.id]=true;A.hit(s,v,owner,b.damage);effect(s,owner,v,'water',owner.angle);}continue;
     }
     if(b.superKind==='bubble'){
       if(A.superVulnerable(v,owner)&&!v.box&&!v.vault){v.stun=Math.max(v.stun||0,b.boost?2.1:1.65);A.fx(s,v,'#66fafa',1.1)}
       return false
     }
     if(b.superKind==='venom'){
       if(!A.superVulnerable(v,owner))return false
       b.hits[v.id]=true;A.hit(s,v,owner,b.damage);
       if(!v.box&&!v.vault&&!v.dead){effect(s,owner,v,'toxin',owner.angle);if(b.boost)effect(s,owner,v,'water',owner.angle)}
       A.fx(s,v,b.color,.8);continue
     }
     const before=v.hp,damageBefore=owner.damage;A.hit(s,v,owner,b.damage,b.ticket);if(owner.evolved&&v.hp<before)A.evoRicochet701(s,owner,b,v);if(b.ticket?.dose702&&v.hp<before)A.doseHit702(s,owner,v,b);if(b.dedePulse901&&v.hp<before)A.dedeContact902(s,owner,v,b);if(b.zappBolt)A.zappContact(s,owner,v,b,before);if(b.shvMain)A.shvOnHit(s,owner,v,b,before,damageBefore);if(b.felixComet)A.felixOnHit(s,owner,v,b,before,damageBefore);if(b.remote&&!v.box&&!v.vault&&v.hp<before&&!v.dead){owner.remoteTarget=v.id;owner.remoteDeath=v.deaths;}if(!v.vault&&!v.box)effect(s,owner,v,b.effect,Math.atan2(b.vz,b.vx))
     if(v.shield)A.fx(s,b,'#81eaff',.68)
     return false
   }
   return b.life>1e-8
 })
 if(s.shvPending?.length){s.shots.push(...s.shvPending);s.shvPending=[];}
 for(const p of s.players)if(p.hero===26&&!p.dead){const orbit=s.shots.find(b=>b.orbit&&b.owner===p.id&&b.death===p.deaths);p.fix=orbit?0:1;p.reload=orbit?A.clamp(orbit.age/orbit.duration,0,1):0;}
 tickCD(s,dt);
 for(const q of s.clones)if(q.genteNode)q.life-=dt; s.clones=s.clones.filter(q=>!q.genteNode||q.life>0&&q.hp>0);
 A.tickArmor705(s)
 A.fantomWallTick705(s,dt);
 if(s.mode===2)for(const p of s.players)A.keeperConfine904(s,p);
 A.updateBushVision(s);A.pulsoFarolVision(s);
 objectives(s,dt)
 A.dedeSync909(s);A.fantomSync(s);
}

// Shootout: five kicks per side, then sudden death. The host owns the state.
// Only a pair of readiness flags is public while choices are open.
// Received shots live off the replicated game until the reveal is complete.
const penPrivate61=new WeakMap()
A.startPenalties=s=>{
 s.penalties={score:[0,0],taken:[0,0],team:0,turn:s.mode===25?(s.defFootball804?.penaltyTurn804||0):0,history:[[],[]]}
 A.setupPenalty(s)
}
A.setupPenalty=s=>{
 const q=s.penalties,side=q.side804??(q.team===0?1:-1),mode25=s.mode===25,one=mode25&&q.single804;
 const roster=team=>s.players.filter(p=>p.team===team&&!p.bench&&!(s.mode===2&&A.keeper904(p))).sort((a,b)=>Number(a.bot)-Number(b.bot)||a.id-b.id);
 const all=roster(q.team),others=roster(1-q.team),order=mode25?all.filter(p=>p.footballRole804!=='GK'):all;
 const chosen=one?order.find(p=>p.id===q.taker804&&!p.dead&&!p.bag):null;
 const shooter=(one?(chosen||order.find(p=>!p.dead&&!p.bag&&!p.flight)):order[s.penaltyPractice?0:q.taken[q.team]%order.length])||order[0]||all[0];
 const keeper=mode25?(others.find(p=>p.footballRole804==='GK')||others[0]):(s.penaltyPractice?others[0]:others[q.taken[q.team]%others.length]);
 // A real single penalty suspends the match without healing or replacing the
 // outfield roster. In a shootout all participants start the challenge fresh.
 for(const p of s.players){if(!one||(p===keeper||p===shooter)&&p.dead)A.spawn(s,p);if(s.mode===2&&A.keeper904(p)){p.x=(p.team?1:-1)*(s.W-1.35);p.z=0;}else{p.x=-side*8;p.z=(p.id-2.5)*3;}p.hidden=false;p.walk=false;p.vx=p.vz=0;}
 const dist=mode25?11:8;
 Object.assign(shooter,{x:side*(s.W-dist),z:0,angle:side===1?0:Math.PI});
 if(!mode25)order.filter(p=>p!==shooter).forEach((p,i)=>Object.assign(p,{x:side*(s.W-10.67),z:side*(i?2.96:-2.65),angle:shooter.angle}));
 else for(const p of s.players)if(p!==shooter&&p!==keeper)Object.assign(p,{x:-side*5,z:A.clamp((p.id-10.5)*2,-s.H+1,s.H-1)});
 Object.assign(keeper,{x:side*(s.W-.45),z:0,angle:side===1?Math.PI:0});
 Object.assign(q,{turn:q.turn+1,shooter:shooter.id,keeper:keeper.id,elapsed:0,limit:12,phase:'pick',ready:[false,false],result:'',delay:0,flight:0,flying:false,shot:null,dive:null});
 if(mode25&&s.defFootball804)s.defFootball804.penaltyTurn804=q.turn;
 penPrivate61.set(q,[null,null]);
 Object.assign(s.ball,{x:shooter.x,z:0,owner:-1,vx:0,vz:0,sender:-1,y:.51,vy:0,air803:false});
 for(const k of ['shots','drops','doors','storms','clones','ribbons','fx'])s[k]=[];
};
A.penaltyStep=(s,inputs,dt)=>{
 const q=s.penalties,team=q.team,side=q.side804??(team?-1:1),ball=s.ball
 s.t+=dt;q.elapsed+=dt
 function finish(goal,note){
  q.taken[team]++;if(goal){q.score[team]++;A.credit611(s.players[q.shooter])}else if(/defe/i.test(note)){const keeper=s.players[q.keeper];keeper.penSaved611=(keeper.penSaved611||0)+1}
  q.history[team].push(goal);q.result=note;q.phase='result';q.delay=2.1;q.flying=false;
  if(q.single804){A.matchFootballPenalty920?.(s,q,goal,note);q.goal804=!!goal;A.footballPenaltyScore900?.(s,q);}
  ball.vx=ball.vz=0;penPrivate61.delete(q)
 }
 if(q.phase==='result'){
  q.delay-=dt
  if(q.delay>0)return
  if(q.single804){A.footballPenaltyResume900?.(s,q);return;}
  const [a,b]=q.score,[x,y]=q.taken
  if(!s.penaltyPractice&&((Math.min(x,y)<5&&(a>b+5-y||b>a+5-x))||(x===y&&x>=5&&a!==b))){
   s.winner=Number(b>a);return
  }
  if(s.penaltyPractice&&x===y&&x>=5){q.history=[[],[]];q.score=[0,0];q.taken=[0,0]}
  q.team=1-team;A.setupPenalty(s);return
 }
 if(q.phase==='pick'||q.phase==='reveal'){
  let stash=penPrivate61.get(q)
  if(!stash){stash=[null,null];penPrivate61.set(q,stash)}
  const roster=[q.shooter,q.keeper]
  for(let i=0;i<2;i++){
   const id=roster[i],bot=s.players[id].bot,cmd=inputs[id]?.pen61
   if(bot){
    if(!stash[i]){
     stash[i]={x:(Math.random()*2-1)*.98,y:Math.random()*1.85-.93};
     // A CPU também pode errar a colocação; o usuário controla integralmente seu chute.
     if(i===0&&Math.random()<.08){if(Math.random()<.5)stash[i].x=(Math.random()<.5?-1:1)*(1.12+Math.random()*.4);else stash[i].y=1.12+Math.random()*.4}
    }
    if(q.elapsed>=1.05)q.ready[i]=true
   }else if(cmd?.turn===q.turn){
    if(q.phase==='pick')q.ready[i]=true
    else if(q.ready[i]&&!stash[i]&&Number.isFinite(cmd.x)&&Number.isFinite(cmd.y)){
     stash[i]=A.penaltyAim(cmd.x,cmd.y,i===1)
    }
   }
  }
  if(q.phase==='pick'){
   if(!q.ready.every(Boolean)&&q.elapsed<q.limit)return
   if(!q.ready[0]){finish(false,'TEMPO ESGOTADO');return}
   q.phase='reveal';q.deadline=q.elapsed+2;return
  }
  if((!stash[0]||(!stash[1]&&q.ready[1]))&&q.elapsed<q.deadline)return
  if(!stash[0]){finish(false,'TEMPO ESGOTADO');return}
  // X is relative to one's own camera. The keeper looks in the opposite direction.
  q.shot=stash[0];q.dive=stash[1]?{x:-stash[1].x,y:stash[1].y}:{x:0,y:-.12}
  penPrivate61.delete(q)
  q.phase='run';q.flight=0;return
 }
 q.flight+=dt
 if(q.flight<.62)return
 if(!q.flying){const striker=s.players[q.shooter];if(striker)A.audioEvent803(s,'kick',striker,{x:ball.x,z:ball.z,variant:'penalty'});}
 q.phase='flight';q.flying=true
 const t=Math.min(1,(q.flight-.62)/.67)
 const dist=s.mode===25?11:8;ball.x=side*(s.W-dist+t*dist);ball.z=side*q.shot.x*2.8*t;if(s.mode===25)ball.y=.51+(1.57+q.shot.y*1.29-.51)*t
 s.players[q.keeper].z=side*q.dive.x*2.8*Math.min(1,t*1.1)
 if(t>=1){
  if(!A.penaltyOnTarget(q.shot)){finish(false,'FORA!');return}
  const d=Math.hypot((q.shot.x-q.dive.x)*2.8/1.04,(q.shot.y-q.dive.y)*1.32/1.1)
  finish(d>1,d<=1?'DEFESA!':'GOL!')
 }
}
A.footballMove=(s,b,dt)=>{
 const air=!!b.air803;
 if(air){b.y=Math.max(.51,(b.y||.51)+(b.vy||0)*dt);b.vy=(b.vy||0)-18*dt;}
 const x=b.x+b.vx*dt,z=b.z+b.vz*dt,over=air&&b.y>2.7;
 if(Math.abs(z)>s.H-.25)b.vz*=-.65;else if(over||!A.solid(s,b.x,z,.25))b.z=z;else b.vz*=-.65;
 const mouth=Math.abs(b.z)<A.footballGoal904.scoreHalfWidth&&(b.y||.51)+.22<A.footballGoal904.height;
 if(Math.abs(x)>s.W-.25&&!mouth){A.matchFootballOff920?.(s,Math.sign(x));b.x=Math.sign(x)*(s.W-.25);b.vx*=-.65;}
 else if(over||!A.solid(s,x,b.z,.25))b.x=A.clamp(x,-s.W-1.9,s.W+1.9);else b.vx*=-.65;
 if(air&&b.y<=.51&&b.vy<0){
   Object.assign(b,{y:.51,vy:0,air803:false});
   if(A.solid(s,b.x,b.z,.25)){
     const origin={x:b.x,z:b.z};let found=false;
     for(let r=.25;r<=8&&!found;r+=.25)for(let i=0;i<24;i++){
       const x=origin.x+r*Math.cos(i*Math.PI/12),z=origin.z+r*Math.sin(i*Math.PI/12);
       if(Math.abs(x)<s.W-.4&&Math.abs(z)<s.H-.4&&!A.solid(s,x,z,.3)){Object.assign(b,{x,z,vx:0,vz:0});found=true;break}
     }
     if(!found){Object.assign(b,{x:0,z:0,vx:0,vz:0});A.sinalKickoff800?.(s);}
   }
 }
}

// Visibility is individual. A map block spans two world units.
A.bushSight911=2;
A.canSee=(observer,target)=>!!target&&(!target.hidden||!!observer&&(observer.id===target.id||Number.isInteger(observer.team)&&observer.team>=0&&observer.team===target.team||!!observer.dead||(!observer.bench&&!observer.bag&&Math.hypot(observer.x-target.x,observer.z-target.z)<=A.bushSight911)));
A.updateBushVision=s=>{
 const bushes=(s.bushes||A.maps[s.map].features||[]).filter(q=>q.type===3);
 for(const p of s.players){
  const inside=!p.dead&&!p.flight&&!(p.snFlightUntil>s.t)&&!p.bag&&!p.bench&&A.lift(s,p)<.36&&bushes.some(q=>Math.abs(q.x-p.x)<1.35&&A.dist(p,q)<1.35);
  if(!inside){p.bushWitnesses=[];p.bushEntered=null;p.inBush=false;p.hidden=false;continue;}
  if(!p.inBush||p.bushEntered==null)p.bushEntered=s.t;
  p.inBush=p.hidden=true;p.bushWitnesses=s.players.filter(q=>q!==p&&!q.dead&&!q.bench&&!q.bag&&Math.hypot(q.x-p.x,q.z-p.z)<=A.bushSight911).map(q=>q.id);
 }
};

function tickCD(s,dt){
 for(const q of s.clones.filter(q=>q.terminal)){
 const p=A.attackActor(s,q,true);if(!p||p.dead){q.life=0;continue;}if(q.hp<=0){for(const v of A.damageTargets(s,p))if(v.team!==p.team&&A.dist(q,v)<=2.5)A.hit(s,v,p,650,{});A.fx(s,q,'#ffb548',2.5);q.life=0;}else q.life-=dt;
 }
 s.clones=s.clones.filter(q=>!q.terminal||q.life>0);
 const cross=(a,b,v)=>(b.x-a.x)*(v.z-a.z)-(b.z-a.z)*(v.x-a.x);
 const groups=new Map();for(const q of s.clones.filter(q=>q.terminal)){const key=A.attackSourceKey(q);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q)}
 for(const [sourceKey,nodes] of groups){const p=A.attackActor(s,nodes[0],true);if(!p||p.dead)continue;const mult=p.overloadUntil>s.t?1.5:1;
 for(const v of A.damageTargets(s,p)){if(v.dead||v.team===p.team||v.bag||v.flight)continue;let near=nodes.some(q=>A.dist(q,v)<=2.2&&A.clear(s,q,v));for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j],dx=b.x-a.x,dz=b.z-a.z,l=dx*dx+dz*dz;if(l<.25||l>49||!A.clear(s,a,b))continue;const k=A.clamp(((v.x-a.x)*dx+(v.z-a.z)*dz)/l,0,1);if(Math.hypot(v.x-a.x-k*dx,v.z-a.z-k*dz)<.55)near=true;}
 const key='cdEdge'+sourceKey;if(near&&!(v[key]>s.t)){const before=v.hp;A.hit(s,v,p,850*mult,{});if(v.hp<before){v[key]=s.t+1;A.fx(s,v,"#45eaff",.85);}}
 if(!near&&nodes.length===3){const [a,b,c]=nodes;if(![[a,b],[b,c],[c,a]].every(([x,y])=>A.dist(x,y)<=7&&A.clear(s,x,y))||!nodes.every(q=>A.clear(s,q,v)))continue;const signs=[cross(a,b,v),cross(b,c,v),cross(c,a,v)];if(Math.abs(cross(a,b,c))>1&&(signs.every(x=>x>=0)||signs.every(x=>x<=0))){const k='cdArea'+sourceKey;if(!(v[k]>s.t)){A.hit(s,v,p,105*mult);v[k]=s.t+.25;}}}
 }
 }
}

function valChain(s,p,seeds,credit){const queue=[...seeds],seen=new Set(),hits=new Map();while(queue.length){const q=queue.shift();if(seen.has(q.id))continue;seen.add(q.id);for(const b of s.storms)if(b.valPool&&A.attackSourceKey(b)===A.attackSourceKey(q)&&!seen.has(b.id)&&A.dist(b,q)<=6)queue.push(b);for(const v of A.damageTargets(s,p))if(v.team!==p.team&&!v.dead&&A.dist(v,q)<=q.r+.6&&(hits.get(v.id)||0)<2){hits.set(v.id,(hits.get(v.id)||0)+1);A.hit(s,v,p,credit?850:650,{});if(!v.dead)v.slow=Math.max(v.slow||0,1.4);}A.fx(s,q,q.color,q.r+.6);Object.assign(s.fx.at(-1),{dcPhase:3,time:.85});}s.storms=s.storms.filter(q=>!seen.has(q.id));}

function gentePulse(s,p,nodes,color,credit=true){const [a,b]=nodes,dx=b.x-a.x,dz=b.z-a.z,l=dx*dx+dz*dz;for(let j=0;j<=12;j++){const f=j/12;A.fx(s,{x:a.x+dx*f,z:a.z+dz*f},color,.8);}for(const v of [...s.players,...(s.boxes||[])]){if(v.dead)continue;const f=A.clamp(((v.x-a.x)*dx+(v.z-a.z)*dz)/(l||1),0,1);if(Math.hypot(v.x-a.x-dx*f,v.z-a.z-dz*f)>1.35)continue;if(v.team!==p.team)A.hit(s,v,p,credit?1250:550,credit?{}:null);else{const heal=Math.min(credit?800:350,v.max-v.hp);v.hp+=heal;p.healing=(p.healing||0)+heal;if(v.id!==p.id)p.allyHealing920=(p.allyHealing920||0)+heal;}}}

// Sortep Niak: six original borrowed moves, with the shared rotating index used by ZTAAA.
const snPick=(p,id)=>id===28?A.snPower(p):A.snById[id];
function snCast(s,p,id,power,u,boost=false,depth=0){
 if(depth>1)id=27;
 // Mimics retain the original Xunk identity and stats; borrowed effects share the normal battle engine.
 if(id===51){if(!p.snForm)p.snForm=snRandom(p);return snBorrow(s,p,p.snForm,power,u,boost,depth+1);}
 if(id===52){
   if(p.snFormUntil>s.t&&p.snForm)return snBorrow(s,p,p.snForm,power,u,boost,depth+1);
   if(power){p.snForm=snRandom(p);p.snFormUntil=s.t+5;A.heal(p,p.max,p);A.fx(s,p,'#35e08a',2);return;}
   const target=snNearest(s,p,13);if(target){const source=snSafeCopy(target.hero);snBorrow(s,p,source,false,u,false,depth+1);snBorrow(s,p,source,true,u,false,depth+1);}return;
 }
 if(id===31&&p.snFormUntil>s.t&&p.snForm&&depth===0)return snBorrow(s,p,p.snForm,power,u,boost,depth+1);
 const copy=snPick(p,id),name=copy.name,angle=p.angle,dx=Math.cos(angle),dz=Math.sin(angle),ticket=power?null:{};
 if(id===28){p.snLast=name;p.snCycle=((p.snCycle||0)+1)%A.snPowers.length;}
 const powerScale=boost?1.25:1,base=id===28?900:1250,src=A.heroes[copy.id],dmg=src.damage;
 const point=(distance,side=0)=>({x:A.clamp(p.x+dx*distance-dz*side,-s.W+.5,s.W-.5),z:A.clamp(p.z+dz*distance+dx*side,-s.H+.5,s.H-.5)});
 const aimed=range=>A.clamp(Number.isFinite(u.distance)?u.distance:range,0,range);
 const shot=(kind,damage,speed,range,r=.27,effect=null,offset=0)=>s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(angle+offset)*speed,vz:Math.sin(angle+offset)*speed,r,life:range/speed,damage,sortep:kind,color:copy.color,ticket,power,effect,boost});
 const drop=(kind,q,life,r,damage)=>s.drops.push({...q,fromX:q.x,fromZ:q.z,owner:p.id,id:++s.seq,life,duration:life,r,damage,superKind:kind,color:copy.color,boost,ticket,angle});
 const target=()=>snNearest(s,p,copy.superRange),center=(range)=>point(aimed(range));
 const rain=(kind,count,radius,damage,range,delay=.6)=>{const q=center(range);for(let j=0;j<count;j++){const a=angle+j*2*Math.PI/count,off=j===0?0:radius;drop(kind,{x:A.clamp(q.x+Math.cos(a)*off,-s.W+.5,s.W-.5),z:A.clamp(q.z+Math.sin(a)*off,-s.H+.5,s.H-.5)},delay+j*.13,1.25,damage)}};
 const melee=(damage,range)=>{A.fx(s,point(1.2),copy.color,1.5);for(const v of [...A.targets(s,p),...(s.boxes||[])])if(A.superVulnerable(v,p)&&A.dist(p,v)<=range&&Math.cos(Math.atan2(v.z-p.z,v.x-p.x)-angle)>.45&&A.attackClear(s,p,v)){A.hit(s,v,p,damage,ticket);if(!v.dead&&!v.box&&!v.vault)A.push(s,v,angle,2.2)}};
 const field=(kind,q,life,r,damage,extra={})=>s.storms.push({...q,id:++s.seq,owner:p.id,life,duration:life,r,damage,color:copy.color,superKind:kind,next:.15,ticks:0,...extra});
 const dart=type=>{
   if(type===0)shot('wind',800,17,13,.35,'wind');
   if(type===1)snWall(s,p,point(3),angle,6,3,copy.color);
   if(type===2)shot('fireball',1050,19,13,.35,'fire');
   if(type===3){drop('snPotion',{x:p.x,z:p.z},.55,1,Math.min(p.snLastDmg||0,1800));}
 };
 if(!power){
   switch(name){
    case '985':if(id===30&&p.form===1){shot('spear',1050,21,15);break}if(p.snAbsorbReady){const source=snSafeCopy(p.snAbsorbSource);p.snAbsorbReady=false;snBorrow(s,p,source,false,u,false,depth+1);snBorrow(s,p,source,true,u,false,depth+1);}else{p.snAbsorbHits=3;p.snAbsorbUntil=s.t+3;A.fx(s,p,copy.color,1.4)}break;
    case 'UIYE':drop('snStone',center(12),.62,1.4,dmg);break;
    case 'Rtess':case 'Hock':melee(dmg,src.range);break;
    case 'Atizz':shot('sword',dmg,24,16,.25);break;
    case 'Grizz':{const q=point(11);A.fx(s,q,copy.color,1);Object.assign(s.fx.at(-1),{superLink:true,fromX:p.x,fromZ:p.z,time:.2});shot('ray',dmg,35,11,.28);break}
    case 'OUIP':drop('snAcid',center(13),.65,1.5,dmg);break;
    case 'Jetde':p.snRepelUntil=s.t+1;p.snReflectTicket={};A.fx(s,p,copy.color,1.5);break;
    case 'Ytiri':shot('chain',dmg,22,13,.28,'wind');break;
    case 'Lkugh':shot('sticky',dmg,13,12,.34);break;
    case 'Grogh':shot('energy',dmg*(p.snGroghReady?1.3:1),21,14,.32);p.snGroghReady=false;break;
    case 'Dart':dart(Math.floor(Math.random()*4));break;
    case 'Yoi':shot('sand',dmg,16,13,.35);break;
    case 'Perry':for(let j=-1;j<=1;j++)shot('leaf',430,17+j*2,13,.22,null,j*.14);break;
    case 'Verry':shot('mud',620,15,12,.32);shot('mudMini',300,14,12,.24,null,.12);break;
    case 'Vlad':shot('blood',dmg,15,12,.3);break;
    case 'Kl,o':shot('spear',dmg,25,15,.25);break;
    case 'Jimmy':drop('snLightning',center(13),.55,1.4,dmg);break;
    case 'Knunka':{
      const distance=aimed(8),start={x:p.x,z:p.z},advance=Math.max(0,(distance-1.1)*.5);
      for(let left=advance;left>1e-6;left-=.15){const step=Math.min(left,.15),before={x:p.x,z:p.z};A.move(s,p,dx*step,dz*step);if(A.dist(before,p)<step*.8)break;}
      const end={x:p.x,z:p.z};for(let j=0;j<4;j++){const t=j/3;A.fx(s,{x:start.x+(end.x-start.x)*t,z:start.z+(end.z-start.z)*t},copy.color,.55);Object.assign(s.fx.at(-1),{time:.28,dcPhase:3})}
      const hand=point(.95);A.fx(s,hand,'#67baff',1.25);Object.assign(s.fx.at(-1),{superLink:true,fromX:p.x,fromZ:p.z,time:.22});
      for(const v of [...A.targets(s,p),...(s.boxes||[])])if(A.superVulnerable(v,p)&&A.dist(hand,v)<=2.05&&A.dist(p,v)<=3.05&&Math.cos(Math.atan2(v.z-p.z,v.x-p.x)-angle)>.45&&A.attackClear(s,p,v))A.hit(s,v,p,base,ticket);
      if(s.mode===9&&A.dist(hand,s.target)<=2.05&&A.attackClear(s,p,s.target))A.droneHit(s,p);break;
    }
    case 'Rojo':shot('knife',900,22,15,.24);break;
    case 'Xillen':shot('ray',950,23,15,.28);break;
    case 'Thuvaa':shot('ice',850,20,13,.27,'water');break;
    case 'Trefoh':shot('flower',1050,14,11,.38);break;
    case 'Flame':shot('fireball',950,16,12,.35,'fire');break;
   }
 }else{
   switch(name){
    case 'Rojo':{
      const d=aimed(12),center=point(d),a=angle;
      // Five swords rain vertically onto a compact patch; positions stay fixed after casting.
      for(let j=0;j<5;j++){const ang=a+(j-1)*Math.PI/2,offset=j===0?0:1.65;
        const q={x:A.clamp(center.x+Math.cos(ang)*offset,-s.W+.5,s.W-.5),z:A.clamp(center.z+Math.sin(ang)*offset,-s.H+.5,s.H-.5)};
        drop('snSword',q,.65+j*.10,boost?1.65:1.25,650);
      }break;
    }
    case '985':drop('snCrash',center(12),.45,2.25,1900*powerScale);break;
    case 'UIYE':{const v=target();if(v){p.snForm=snSafeCopy(v.hero);p.snFormUntil=s.t+3;A.fx(s,p,copy.color,2)}break}
    case 'Rtess':drop('snMagnet',center(9),.42,3.4,0);break;
    case 'Atizz':for(let j=-1;j<=1;j++)shot('sword',720*powerScale,22+j*2,16,.28,null,j*.12);break;
    case 'Grizz':drop('snWall',center(10),.62,1.8,1450*powerScale);break;
    case 'OUIP':rain('snMeteor',4,2.05,950*powerScale,12);break;
    case 'Jetde':p.snAbsorbBubbleUntil=s.t+3;p.snRepelUntil=0;p.snStored=[];A.fx(s,p,copy.color,2);break;
    case 'Ytiri':p.snGhostUntil=s.t+3;A.fx(s,p,'#d6e4ef',2);break;
    case 'Lkugh':if(id===40&&p.form===1)rain('snStar',7,2.25,420*powerScale,12,.45);else if(id===40&&p.form===2)field('snHole',center(7),2.8,3.3,280*powerScale);else shot('moon',2000*powerScale,10,15,.64);break;
    case 'Grogh':shot('reflect',Math.min(2500,(p.snLastDmg||1050)*1.15)*powerScale,18,14,.35);shot('energy',900,21,14,.3,null,.10);p.snGroghReady=false;break;
    case 'Dart':for(let j=0;j<4;j++)dart(j);break;
    case 'Yoi':shot('gas',500*powerScale,10,10,.65);break;
    case 'Perry':rain('snTree',3,1.8,1100*powerScale,12,.68);break;
    case 'Verry':drop('snMudPool',center(11),.5,4,0);break;
    case 'Hock':p.snFlightUntil=s.t+2.35;rain('snMoonShard',5,2.3,850*powerScale,12,1.12);break;
    case 'Vlad':{const v=target();if(v&&A.attackClear(s,p,v)&&A.superVulnerable(v,p)){const before=v.hp;A.hit(s,v,p,v.max*.03*powerScale);A.heal(p,Math.max(0,before-v.hp),p);if(!v.dead)v.slow=2;A.fx(s,v,copy.color,1.3);Object.assign(s.fx.at(-1),{superLink:true,fromX:p.x,fromZ:p.z,time:.45});}break}
    case 'Kl,o':drop('snLava',point(3.2),.42,2,0);break;
    case 'Jimmy':p.snFlightUntil=s.t+5;p.snJimmyUntil=s.t+5;p.snJimmyNext=s.t+.1;break;
    case 'Knunka':shot('blackfire',0,11,12,.39);break;
    case 'Xillen':drop('snLightning',point(aimed(10)),.48,boost?2.6:2.1,1800*powerScale);break;
    case 'Thuvaa':shot('iceOrb',950*powerScale,9,12,.60,'water');s.shots.at(-1).hits={};break;
    case 'Trefoh':shot('wand',850*powerScale,15,12,.35);break;
    case 'Flame':{
      const q=point(aimed(7)); // wall across the aim, not a circle on the target
      for(let j=-2;j<=2;j++){const v={x:A.clamp(q.x-dz*j*1.3,-s.W+.5,s.W-.5),z:A.clamp(q.z+dx*j*1.3,-s.H+.5,s.H-.5)};drop('snFirewall',v,.5,1.05,450*powerScale);}
      break;
    }
   }
 }
}
function snImpact(s,p,d){
 if(!p)return false;
 if(d.superKind==='snPotion'){if(!p.dead)A.heal(p,d.damage,p);A.fx(s,p,'#68ff92',1);return false;}
 if(d.superKind==='snMagnet'){
   for(const v of s.players)if(A.superVulnerable(v,p)&&A.dist(v,d)<=d.r&&A.attackClear(s,p,v)){const dist=A.dist(p,v);A.push(s,v,Math.atan2(p.z-v.z,p.x-v.x),Math.max(0,Math.min(4,dist-1.2)));v.stun=Math.max(v.stun,1)}
   A.fx(s,d,d.color,d.r);return false;
 }
 if(d.superKind==='snMudPool'||d.superKind==='snLava'){const lava=d.superKind==='snLava';s.storms.push({...d,id:++s.seq,life:lava?8.5:5,duration:lava?8.5:5,next:.15,damage:lava?190:70});return false}
 if(d.superKind==='snFirewall'){
   s.storms.push({...d,id:++s.seq,life:3,duration:3,next:.35,ticks:0});return false;
 }
 A.fx(s,d,d.color,d.r);Object.assign(s.fx.at(-1),{dcPhase:3,time:.45})
 for(const v of [...A.targets(s,p),...(s.boxes||[])])if(A.superVulnerable(v,p)&&A.dist(d,v)<=d.r+(v.vault?1:0)&&A.attackClear(s,d,v,.14,p.team))A.hit(s,v,p,d.damage,d.ticket);
 if(d.superKind==='snWall')snWall(s,p,d,d.angle||p.angle,2,99,d.color);
 if(s.mode===9&&A.dist(d,s.target)<=d.r)A.droneHit(s,p);
 return false;
}

// Shared, JSON-safe crossover state. All timers use the authoritative simulation clock.
const snSafeCopy=id=>Number.isInteger(id)&&A.heroes[id]&&![28,30,31,51,52].includes(id)?id:27;
const snRandom=p=>{const pool=A.snPowers.filter(h=>h.id!==p.snForm&&h.id!==30&&h.id!==31);return pool[Math.floor(Math.random()*pool.length)].id};
const snNearest=(s,p,r)=>s.players.filter(v=>v.team!==p.team&&!v.dead&&!v.bag&&!v.flight&&A.canSee(p,v)&&A.dist(p,v)<=r&&!(v.snFlightUntil>s.t)).sort((a,b)=>A.dist(a,p)-A.dist(b,p))[0];
function snBorrow(s,p,id,power,u,boost=false,depth=0){
 id=snSafeCopy(id);
 if(id===A.proteinId)return A.proteinCast702(s,p,power,boost);
 if(id===A.irisId)return A.irisCast611(s,p,power,boost);
 if(id===A.collectorId)return A.collectorCast(s,p,power,u,boost);
 if(id===A.secretHeroId)return A.felixCast(s,p,power,u,boost);
 if(id===A.shvId)return A.shvCast(s,p,power,u,boost);
 if(id===A.tolId)return A.tolCast(s,p,power,u,boost);
 if(A.pulsoHero(id))return A.pulsoCast(s,p,id,power,u,boost);
 if(A.sinalHero(id))return A.sinalCast(s,p,id,power,u,boost);
 if(id>=27&&id!==A.dedeId)return snCast(s,p,id,power,u,boost,depth);
 // Existing AIRA fighters retain their own genuine cast implementation.
 const saved={gearReady65:p.gearReady65,hero:p.hero,skin:p.skin,form:p.form,shotIndex:p.shotIndex,cd:p.cd,ult:p.ult,armed:p.armed,trigger:p.trigger,queued:p.queued,passBlock:p.passBlock,stolen:p.stolen,casting:p.casting};
 try{
   Object.assign(p,{gearReady65:0,hero:id,skin:0,form:0,shotIndex:p.shotIndex,cd:0,ult:0,armed:boost,trigger:false,queued:null,passBlock:false,stolen:null});
   act(s,p,{a:p.angle,pitch:u.pitch,distance:u.distance,fire:!power,special:power},0);
 }finally{Object.assign(p,saved)}
}
function snWall(s,p,q,a,life,hits,color){
 if(A.solid(s,q.x,q.z,.55))return;
 const horizontal=Math.abs(Math.sin(a))>Math.abs(Math.cos(a));
 s.doors.push({...q,id:++s.seq,owner:p.id,team:p.team,w:horizontal?3:.48,h:horizontal?.48:3,life,duration:life,snHits:hits,color});
 // Do not trap the caster or enemies inside the solid wall.
 for(const v of s.players)if(!v.dead&&Math.abs(v.x-q.x)<(horizontal?1.5:.24)+.5&&Math.abs(v.z-q.z)<(horizontal?.24:1.5)+.5){
  const offset=horizontal?v.z-q.z:v.x-q.x;if(horizontal)v.z=q.z+(offset<0?-1:1)*.85;else v.x=q.x+(offset<0?-1:1)*.85;A.land(s,v);
 }
}
function snReflectShot(s,p,k,damage,ticket=null){
 const a=k?Math.atan2(k.z-p.z,k.x-p.x):p.angle;
 s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(a)*19,vz:Math.sin(a)*19,r:.32,life:.85,damage:Math.min(2600,damage),sortep:'reflect',color:'#67e8f9',ticket});
}
function snIncoming(s,p,k,dmg){
 if(!k||k===p)return false;
 if(p.snAbsorbHits>0&&p.snAbsorbUntil>s.t){
   if(dmg<35)return true;
   p.snAbsorbHits--;p.snAbsorbSource=k.hero;A.fx(s,p,'#ff1744',.8);
   if(!p.snAbsorbHits){p.snAbsorbReady=true;A.credit(s,p,{})}
   return true
 }
 if(p.snAbsorbBubbleUntil>s.t){if(dmg>=35){p.snStored??=[];if(p.snStored.length<8)p.snStored.push({damage:Math.min(2400,dmg),attacker:k.id});}return true}
 if(p.snRepelUntil>s.t){if(dmg>=35){snReflectShot(s,p,k,dmg*1.05,p.snReflectTicket);p.snRepelUntil=0}return true}
 return false
}
function snTickPlayer(s,p,dt){
 if(p.snGhostUntil&&p.snGhostUntil<=s.t)p.snGhostUntil=0;
 if(p.snFormUntil&&p.snFormUntil<=s.t){if(p.hero===52)A.heal(p,p.max,p);p.snFormUntil=0;p.snForm=null;A.fx(s,p,A.heroes[p.hero].color,1.1)}
 if(p.snAbsorbUntil<=s.t)p.snAbsorbHits=0;
 if(p.snAbsorbBubbleUntil&&p.snAbsorbBubbleUntil<=s.t){p.snAbsorbBubbleUntil=0;for(const q of p.snStored||[]){const target=s.players[q.attacker];snReflectShot(s,p,target&&!target.dead?target:snNearest(s,p,18),q.damage*1.12)}p.snStored=[]}
 if(p.snJimmyUntil>s.t&&p.snJimmyNext<=s.t){p.snJimmyNext=s.t+.48;const v=snNearest(s,p,12);if(v)s.drops.push({id:++s.seq,owner:p.id,x:v.x,z:v.z,fromX:v.x,fromZ:v.z,r:1.35,damage:440,life:.55,duration:.55,superKind:'snLightning',color:'#60a5fa'})}
 if(p.snFlightUntil&&p.snFlightUntil<=s.t){p.snFlightUntil=0;A.land(s,p)}
 if(p.snSticky?.length){p.snSticky=p.snSticky.filter(b=>{
   const owner=s.players[b.owner];if(!owner||p.dead||b.death!==p.deaths)return false;
   if(s.t>=b.next){b.next+=.34;b.left--;A.hit(s,p,owner,b.damage,b.ticket);A.fx(s,p,'#c084fc',1.1)}
   return b.left>0&&!p.dead
 })}
}
function snFieldTick(s,b,p,dt){
 const targets=()=>A.damageTargets(s,p).filter(v=>A.superVulnerable(v,p)&&!(v.snGhostUntil>s.t)&&!(v.snFlightUntil>s.t)&&A.dist(b,v)<=b.r&&A.clear(s,b,v));
 if(b.superKind==='snHole'){
   for(const v of targets()){const d=A.dist(v,b);if(d>.6)A.move(s,v,(b.x-v.x)/d*dt*2.8,(b.z-v.z)/d*dt*2.8)}
 }
 if(b.superKind==='snMudPool')for(const v of targets()){v.slow=Math.max(v.slow,.25);v.snNoDodgeUntil=s.t+.25}
 if(b.superKind==='snLava')for(const v of targets())if(!(v.snLavaEscapeUntil>s.t)){v.snTrapUntil=s.t+.22}
 if(b.next>1e-8)return;
 for(const v of targets()){
   if(b.superKind==='snLava'&&v.snLavaEscapeUntil>s.t)continue;
   A.hit(s,v,p,b.damage);
 }
}

// Local and dedicated matches share the same vertical hit volumes.
A.shotAtHeight=(s,b,p)=>{
 const feet=A.lift(s,p)
 if(b.alt==null)return b.power||b.superKind||p.boss||feet<=.78+b.r
 const height=p.box?1.12:p.vault?2.65:p.boss?3.65:2.23
 return b.alt+b.r>=feet&&b.alt-b.r<=feet+height
}

// AIRA 7.0.5: arena power-ups and Sobrecarga removed. These zeroed legacy
// fields keep older snapshot readers safe; no pickup can spawn or be consumed.
// Character abilities, accessories and evolutions may still confer their own armor.
A.initLoot67=s=>{s.loot67=[];s.lootRound67=s.round;};
A.dropLoot67=()=>{};
A.wantsLoot67=()=>false;
A.tickArmor705=s=>{
 if(!s.loot67||s.loot67.length)s.loot67=[];
 for(const p of s.players){
   p.ultra=0;p.charge=0;p.pickup67=null;
   if(p.armor67&&p.armorUntil<=s.t)p.armor67=0;
 }
};
A.tickLoot67=A.tickArmor705;

// FANTOM • a posse troca apenas o corpo de combate do ator, nunca a vaga,
// equipe ou identidade. Durante a posse os PV são os do hospedeiro. O
// controlador recupera seus próprios PV, descontando 15% máximos, ao sair.
A.fantomOriginalHero=p=>p.fantomPossession?.base.hero??p.hero;
A.fantomColor=p=>{const base=p.fantomPossession?.base||p;return A.looks(A.fantomId)[base.hero===A.collectorId?base.collectorEssence?.skin||0:base.skin]?.color||'#b9e7ff';};
A.fantomRange=(p,mod)=>1.1+(mod?.fantomReach||0);
A.fantomDuration=15;
A.fantomValidTarget=(s,p,v)=>!!v&&!v.dedeSpecter909&&v!==p&&v.team!==p.team&&v.hero!==A.fantomId&&!v.fantomPossession&&v.fantomHostBy==null&&!v.dead&&!v.bench&&!v.boss&&!v.horde&&!v.down&&!v.bag&&!v.flight&&!v.shield&&!v.spawnShield&&!v.dash&&!(v.snGhostUntil>s.t)&&!(v.snFlightUntil>s.t)&&!(v.fantomGraceUntil>s.t)&&A.playableHero(v.hero);
A.fantomFX=(s,p,color,size=1)=>{A.fx(s,p,color,size);Object.assign(s.fx.at(-1),{fantom:true,time:.48});};
A.fantomTryContact=(s,p,collector=false)=>{
 if(collector?(p.hero!==A.collectorId||p.collectorEssence?.hero!==A.fantomId):p.hero!==A.fantomId)return false;
 if(p.shvActor||p.collectorEcho||p.fantomPossession||p.dead||p.stun||p.bag||p.cd>0||p.fix<=0)return false;
 const mod=!collector&&p.gearReady65>s.t?A.basicGear65[p.hero]?.[1]:null;
 const range=collector?1.1:A.fantomRange(p,mod);
 const v=s.players.filter(v=>A.fantomValidTarget(s,p,v)&&A.dist(p,v)<=range).sort((a,b)=>A.dist(p,a)-A.dist(p,b)||a.id-b.id)[0];
 if(!v)return false;
 if(mod)p.gearReady65=0;
 p.fix--;p.shotIndex++;p.cd=A.heroes[p.hero].delay;p.spawnShield=0;p.revealUntil=s.t+2;p.hidden=!!p.inBush;
 return A.fantomPossess(s,p,v,collector);
};
A.fantomPossess=(s,p,v,collector=false)=>{
 if((collector?(p.hero!==A.collectorId||p.collectorEssence?.hero!==A.fantomId):p.hero!==A.fantomId)||!A.fantomValidTarget(s,p,v)||p.fantomPossession)return false;
 // Only Fantom has a Super built around four possessions; his copied kit
 // never generates additional charge for Coletor's native Super.
 if(!collector){A.credit(s,p,{});A.credit(s,p,{});}
 const base=JSON.parse(JSON.stringify(p));
 base.brain=null;base.memory=[];base.queued=null;
 const preserve={x:v.x,z:v.z,angle:v.angle};
 p.fantomPossession={target:v.id,targetBot:v.bot,base,started:s.t};
 // Borrow the victim's native kit, not account items/levels or permanent stats.
 Object.assign(p,{...preserve,hp:v.hp,max:v.max,hero:v.hero,skin:v.skin,evolved:!collector&&base.evolved===true&&!!A.evoForms[v.hero],form:v.form||0,shield:0,spawnShield:0,fix:v.hero===26?1:3,reload:0,cd:0,shotIndex:0,ult:0,armed:false,energy:0,wake:0,gearReady65:0,gange:false,hasGear:false,request54:0,queued:null,trigger:false,stolen:null,remoteTarget:null,hidden:false,brain:null,think:0,memory:[],remember:0,trait701:{},fantomPhase:null,flight:0,bag:0,stun:0,dash:0,rush:0,snFlightUntil:0,snGhostUntil:0,snForm:v.snForm??null,snFormUntil:v.snFormUntil||0,snCycle:v.snCycle||0,snStored:[],snAbsorbHits:0,snAbsorbReady:false,snAbsorbUntil:0,snRepelUntil:0,snAbsorbBubbleUntil:0,snJimmyUntil:0,snTrapUntil:0,snNoDodgeUntil:0,snAttackLock:0,collectorEssence:v.collectorEssence?{...v.collectorEssence}:null,shvLast:v.shvLast?{...v.shvLast}:null,batuqueLevel:v.batuqueLevel||0,pulsoDash:null,pulsoArmHits:0,pulsoPlateUntil:0,doses702:0,doseUntil702:0,jeyMonsterUntil:0,passBlock:false});
 // A body's ongoing effects belong to it. Transfer those fields instead
 // of carrying Fantom's own poison/armor into another character.
 for(const field of A.fantomBodyFields)p[field]=v[field];
 // Drop any carried ball before hiding the original body (no forced score).
 if(s.ball.owner===v.id){A.matchFootballReset920?.(s);Object.assign(s.ball,{owner:-1,x:v.x,z:v.z,vx:0,vz:0,lock:.25,sender:v.id});}
 v.fantomHostBy=p.id;v.bag=1;v.eatenBy=p.id;v.hidden=false;v.vx=v.vz=0;v.walk=false;v.queued=null;
 A.fantomFX(s,p,A.fantomColor(p),2.6);
 return true;
};
A.fantomBodyFields=['poison','poisoner','burn','burner','burnDps','snBlackFire','slow','guard','rest','armor67','armorUntil','joneRegen','joneRegenDps','joneHealerId'];
A.fantomCleanupBorrowed=(s,p)=>{
 // Do not leave a borrowed turret, field, trap, projectile or wall acting with
 // the wrong kit after the host is released; retain other players' entities.
 for(const k of ['shots','drops','storms','clones','doors','ribbons','evoZones','traps701','shvPending']){
  if(Array.isArray(s[k]))s[k]=s[k].filter(q=>q.owner!==p.id);
 }
};
A.fantomRelease=(s,p,hit=false)=>{
 const q=p?.fantomPossession;if(!q)return false;
 const v=s.players[q.target],base=q.base;
 const x=p.x,z=p.z,a=p.angle,keep={x,z,angle:a,kills:p.kills,deaths:p.deaths,damage:p.damage,healing:p.healing,allyHealing920:p.allyHealing920,crownHold920:p.crownHold920,matchStats920:p.matchStats920,casts:p.casts,charge:p.charge,cubes:p.cubes,dead:p.dead,down:p.down,revive:p.revive,bot:p.bot,objective611:p.objective611,streak:p.streak,combo:p.combo,chain:p.chain,bounty:p.bounty};
 // Commit the occupied body's remaining PV/effects before restoring the
 // controller snapshot. A disconnected/round-ended body keeps this damage.
 if(v?.fantomHostBy===p.id&&!v.dead){
   v.hp=Math.max(0,Math.min(v.max,p.hp));
   for(const field of A.fantomBodyFields)v[field]=p[field];
   // Give a damaged victim the ordinary post-hit recovery delay; no health
   // is silently recreated in the very frame the possession ends.
   if(v.hp<v.max)v.rest=Math.max(3.5,v.rest||0);
 }
 A.fantomCleanupBorrowed(s,p);
 if(s.ball.owner===p.id)Object.assign(s.ball,{owner:-1,x,z,vx:0,vz:0,lock:.25,sender:p.id});
 for(const k of Object.keys(p))if(!Object.hasOwn(base,k))delete p[k];
 Object.assign(p,base,keep,{fantomPossession:null,fantomPhase:null,fantomWallSince:null,brain:null,think:0,queued:null,trigger:false,walk:false,vx:0,vz:0,spawnShield:0,shield:2,flight:0,bag:0,dash:0,rush:0,stun:0,hidden:false,cd:.55,rest:Math.max(3.5,base.rest||0)});
 // Eject to a free spot, avoiding a re-possession lock or a wall softlock.
 p.x=A.clamp(x-Math.cos(a)*1.45,-s.W+.5,s.W-.5);
 p.z=A.clamp(z-Math.sin(a)*1.45,-s.H+.5,s.H-.5);A.land(s,p);
 if(v?.fantomHostBy===p.id){
  Object.assign(v,{x,z,angle:a,bag:0,eatenBy:null,fantomHostBy:null,fantomGraceUntil:s.t+3,stun:Math.max(v.stun||0,2),hidden:false,vx:0,vz:0,walk:false,queued:null,brain:null,think:0});A.land(s,v);
  A.fantomFX(s,v,'#a8f2ff',1.6);
 }
 A.fantomFX(s,p,A.fantomColor(p),2);
 return true;
};
A.fantomSuper=(s,p,boost=false)=>{
 const r=6+(boost?1.5:0),damage=1200,slow=2+(boost?1:0);
 A.fantomFX(s,p,A.fantomColor(p),r);
 for(const v of A.damageTargets(s,p)){
  if(!A.superVulnerable(v,p)||A.dist(p,v)>r||!A.attackClear(s,p,v))continue;
  A.hit(s,v,p,damage*(A.survival(s.mode)?.56:1));
  if(!v.dead&&!v.box&&!v.vault)v.slow=Math.max(v.slow||0,slow);
 }
};
A.fantomSync=(s)=>{
 for(const p of s.players){
  const q=p.fantomPossession;if(!q)continue;
  const v=s.players[q.target];
  if(!v||v.fantomHostBy!==p.id||v.dead||p.dead||p.bot!==q.base.bot||v.bot!==q.targetBot||s.winner!==null||s.goalPause>0||s.breakTime>0||s.penalties){A.fantomRelease(s,p);continue;}
  if(s.t-(q.started??s.t)>=A.fantomDuration-1e-7){A.fantomRelease(s,p,true);fantomRawHit705(s,p,null,p.max*.15,undefined,true);continue;}
  v.x=p.x;v.z=p.z;v.bag=1;v.hp=Math.max(0,Math.min(v.max,p.hp));
 }
};

// Prevent a spectral actor from camping inside solid geometry. Same shared
// authoritative simulation for human players, bots and the dedicated server.
A.fantomWallTick705=(s,dt=0)=>{
 for(const p of s.players){
  if(p.dead||p.bench||p.bag||!A.fantomCanPhase(p)||!A.solid(s,p.x,p.z,.24)){
   p.fantomWallSince=null;continue;
  }
  if(!Number.isFinite(p.fantomWallSince))p.fantomWallSince=s.t;
  if(s.t-p.fantomWallSince>=4-1e-7){
   p.fantomWallSince=null;
   // Environmental elimination, bypassing temporary shields and applying
   // ordinary death bookkeeping, including the RVM drop and respawn rules.
   A.fantomFX(s,p,'#ff596f',2.3);
   fantomRawHit705(s,p,null,p.hp+1,undefined,true);
  }
 }
};
