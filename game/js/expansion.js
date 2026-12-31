'use strict'
A.modes[24]={name:'Duelo 1x1',icon:'swords',goal:3,info:'Dois Xunks, sem aliados. Faça 3 eliminações ou lidere o placar ao fim de 2 minutos.'}
A.newSpawn=(s,p)=>{
 if(s.mode===24&&!s.practice){p.x=p.team?10:-10;p.z=0}
 Object.assign(p,{dodge:0,dash:0,wake:0,eggBoost:false,rushBoost:false,streak:0,combo:0,chain:0,bounty:1,stolen:null})
 if(s.mode===11||s.mode===12){
   const side=p.team?1:-1
   p.x=side*23;p.z=s.mode===11?(p.id===1?0:[-8,0,-4,0,4,8][p.id]):((p.id%3)-1)*9
   A.land(s,p)
 }
 if(s.mode===15){p.x=[-26,26,-13,13,-13,13][p.id];p.z=[0,0,-13,13,13,-13][p.id];A.land(s,p)}
}
A.initExpansion=s=>{
 if(s.practice)return
 if(s.mode===17){s.wave=1;s.robotNext=30;s.robotPending=2;s.robotSpawn=0;s.robotAttack=5;s.robotTrophies=0;for(const p of s.players.slice(0,5)){p.x=-20;p.z=(p.id-2)*5;p.robotEarned=0;A.land(s,p)}for(const p of s.players.slice(5)){p.name=p.id===5?"MEGA ROBÔ":"Drone "+(p.id-5);p.boss=p.id===5;p.max=p.hp=p.boss?45000:2200;p.storyDamage=p.boss?1:.45;p.dead=p.boss?0:3;p.x=p.boss?20:25;p.z=0;A.land(s,p)}return}
 if(s.mode===11){
   const boss=s.players[1]
   boss.boss=true;boss.max=boss.hp=48000;boss.shield=2
   s.left=90
 }
 if(s.mode===12){s.wave=1;s.left=540;A.wave(s)}
 if(s.mode===13)s.forts=[s.spots[3],s.spots[0],s.spots[4]].map(q=>({...q,owner:-1,control:0}))
 if(s.mode===15){
   s.left=85
   s.floor=[]
   for(let r=0;r<5;r++)for(let c=0;c<7;c++){
     const i=r*7+c,depth=Math.min(r,4-r,c,6-c)
     s.floor.push({x:(c-3)*2*A.W/7,z:(r-2)*2*A.H/5,fall:i===17?79:10+depth*23+(i*17%23)*.89})
   }
 }
}
A.wave=s=>{
 const w=s.wave
 for(const p of s.players){
   if(p.team===0){if(p.dead)A.spawn(s,p);p.hp=Math.min(p.max,p.hp+p.max*.25);p.cd=0;continue}
   p.boss=w%5===0&&p.id===4
   p.max=Math.round((680+125*w)*(p.boss?3.2:1))
   A.spawn(s,p);p.level=1;p.shield=.45;p.ult=7;p.energy=0;p.armed=false
   p.name=(p.boss?'Colosso ':'Fera ')+(p.id-2)
   p.horde=true
 }
 s.shots=[];s.drops=[];s.storms=[];s.clones=[];s.doors=[]
}
A.gone=(s,p,lead=0)=>s.floor?.find(q=>Math.abs(p.x-q.x)<=A.W/7+.001&&Math.abs(p.z-q.z)<=A.H/5+.001)?.fall<=s.t+lead
A.newGoals=(s,dt)=>{
 const m=s.mode
 if(m===24)s.left=Math.max(0,s.left-dt)
 if(m===18){A.vaultGoals(s);return}
 if(m===17){
   const allies=s.players.slice(0,5).filter(p=>!p.dead),boss=s.players[5];
   if(!allies.length){s.winner=1;return}
   const player=allies.reduce((a,b)=>A.dist(a,boss)<A.dist(b,boss)?a:b);
   const ticks=Math.floor((s.t+1e-7)/10);if(ticks>s.robotTrophies){for(const p of allies)p.robotEarned+=ticks-s.robotTrophies;s.robotTrophies=ticks}s.score[0]=s.robotTrophies;
   if(s.t+1e-7>=s.robotNext){s.robotNext+=30;s.wave++;s.robotPending+=s.wave+1;boss.max=45000*s.wave;boss.hp=boss.max;boss.storyDamage=s.wave;boss.ult=0;A.fx(s,boss,'#ff4422',4)}
   if(boss.dead){A.spawn(s,boss);boss.x=20;boss.z=0;A.land(s,boss);boss.storyDamage=s.wave;boss.shield=0}
   if(s.robotPending>0&&s.t>=s.robotSpawn){const p=s.players.slice(6).find(p=>p.dead);if(p){p.max=2200+350*(s.wave-1);A.spawn(s,p);const a=Math.random()*Math.PI*2;p.x=Math.cos(a)*(s.W-3);p.z=Math.sin(a)*(s.H-3);A.land(s,p);p.storyDamage=.45+.12*(s.wave-1);p.shield=0;s.robotPending--;s.robotSpawn=s.t+.65;A.fx(s,p,'#ff8844',2)}}
   if(s.robotWarning&&s.t>=s.robotWarning.at){const q=s.robotWarning;s.robotWarning=null;A.fx(s,q,'#ff4422',5);for(const p of allies)if(A.dist(p,q)<4.5)A.hit(s,p,boss,900*s.wave)}
   if(s.t>=s.robotAttack){s.robotAttack=s.t+Math.max(2.5,6-s.wave*.3);s.robotWarning={x:player.x,z:player.z,at:s.t+1.2};A.fx(s,player,'#ffcc33',3)}
   return
 }
 if(m===11){
   s.score[0]=Math.ceil(100*s.players[1].hp/s.players[1].max)
   if(s.players[1].dead)s.winner=0
   else if(!s.left||s.score[1]>=12)s.winner=1
   return
 }
 if(m===12){
   const alive=s.players.filter(v=>!v.dead)
   if(!s.left||!alive.some(p=>p.team===0))s.winner=1
   else if(!alive.some(p=>p.team===1)){
     s.score[0]=s.wave
     if(s.wave===20)s.winner=0
     else if(!s.nextWave)s.nextWave=s.t+1.3
     else if(s.t>=s.nextWave){s.nextWave=0;s.wave++;A.wave(s)}
   }
   return
 }
 if(m===13)for(const q of s.forts){
   const n=s.players.reduce((n,p)=>n+(!p.dead&&!p.dedeSpecter909&&!p.bag&&!p.flight&&A.dist(q,p)<3?(p.team?1:-1):0),0)
   q.control=A.clamp(q.control+dt*n*.63,-1,1)
   if(q.owner===0&&q.control>=0||q.owner===1&&q.control<=0)q.owner=-1
   if(Math.abs(q.control)>=1)q.owner=q.control>0?1:0
   if(q.owner>=0){s.score[q.owner]+=dt;for(const p of s.players)if(p.team===q.owner&&!p.dead&&!p.dedeSpecter909&&!p.bag&&!p.flight&&A.dist(q,p)<3)A.credit611(p,dt)}
 }
 if(m===15){
   for(const p of s.players)if(!p.dead&&!p.flight&&A.gone(s,p))A.hit(s,p,null,dt*4100)
   const left=s.players.filter(v=>!v.dead)
   if(left.length<=1||!s.left)s.winner=left.sort((a,b)=>b.hp-a.hp)[0]?.id??-1
   return
 }
 if(!s.left||Math.max(...s.score)>=A.modes[m].goal)s.winner=s.score[0]===s.score[1]?-1:+(s.score[1]>s.score[0])
}
A.onDamage=(s,v,p,d)=>{
 if(d>=35){
   p.combo=(p.chain>s.t?p.combo:0)+1;p.chain=s.t+1.65
 }
}
A.onKO=(s,v,p)=>{
 s.lastKO={t:s.t,x:v.x,z:v.z,by:p?.id??-1,id:v.id}
 s.feed59=[s.lastKO,...(s.feed59||[]).slice(0,2)]
 if(!p)return
 p.streak++
 if(s.mode===24&&v.team!==p.team)s.score[p.team]++
 if(s.mode===10){A.credit611(p,v.bounty);s.score[p.team]+=v.bounty;p.bounty=Math.min(6,p.bounty+1)}
 if(s.mode===11&&p.team)s.score[1]++
 if(s.mode===14){p.stolen=v.hero;s.score[p.team]++}
}

// Cada disparo básico compartilha um bilhete entre todos os projéteis e alvos.
A.credit=(s,p,ticket)=>{
 if(p.collectorEcho||p.shvActor||!ticket||ticket.used||s.noSuper)return
 ticket.used=true
 p.ult=Math.max(0,p.ult-1)
 if(p.gange&&!p.armed)p.energy=Math.min(12,p.energy+1)
}
A.wakePower=(s,p,u)=>{
 if(p.gange&&!s.noSuper&&u.wake&&p.energy===12&&!p.armed){
   p.energy=0;p.armed=true;A.fx(s,p,'#e694ff',1.6)
 }
}
// `until` is the finite end of the original ten-second painting window.
// Persistent paint stays dangerous until its caster is removed or recasts.
A.clearWeyTrail805=(s,p)=>{if(Array.isArray(s.ribbons))s.ribbons=s.ribbons.filter(q=>q.owner!==p.id||!q.wey805)};
A.weyTrailAlive805=(s,q)=>{
 const p=s.players[q.owner];
 return !!p&&!p.dead&&!p.bench&&(!q.wey805||((p.hero===17||p.stolen===17)&&p.deaths===q.deaths805));
};
A.spill=(s,p,boost)=>{
 const q={owner:p.id,id:++s.seq,boost,until:s.t+10,next:s.t,points:[{x:p.x,z:p.z}],wey805:true,deaths805:p.deaths}
 s.ribbons=s.ribbons.filter(t=>t.owner!==p.id)
 s.ribbons.push(q)
}
A.tickRibbons=s=>{
 if(!s.ribbons.length)return
 // Iterate a stable copy: a ribbon might KO another ribbon's caster.
 for(const q of s.ribbons.slice()){
   if(!A.weyTrailAlive805(s,q)||(!q.wey805&&s.t+1e-7>=q.until))continue;
   const p=s.players[q.owner],last=q.points.at(-1)
   if(s.t<q.until&&!p.bag&&!p.flight&&!q.ended&&q.points.length<399&&A.dist(p,last)>.38)q.points.push({x:p.x,z:p.z})
   if(s.t+1e-7>=q.next){
     q.next+=.5
     for(const v of [...s.players,...(s.boxes||[])]){
       if(!A.weyTrailAlive805(s,q))break;
       if(v.dead||v.team===p.team||v.bag||v.flight||v.shield||v.dash)continue
       if(!q.points.some(b=>A.dist(b,v)<(q.boost?1.68:1.08)))continue
       A.hit(s,v,p,q.boost?360:240)
       if(q.boost&&!v.dead&&!v.box)v.slow=Math.max(v.slow,.85)
     }
   }
 }
 s.ribbons=s.ribbons.filter(q=>A.weyTrailAlive805(s,q)&&(q.wey805||s.t+1e-7<q.until));
}


// Cofre: independent stationary objectives, never part of the player roster.
A.initVaults=s=>{
 s.vaults=[0,1].map(team=>{const sign=team?1:-1;let q={x:sign*(s.W-3.5),z:0};for(let i=0;i<20&&A.solid(s,q.x,q.z,1.5);i++)q={x:sign*(s.W-3.5-Math.floor(i/5)*2),z:[0,3,-3,6,-6][i%5]};return {...q,id:100+team,team,vault:true,hp:100000,max:100000,dead:0}});s.left=120;
 for(const q of s.vaults){const sign=q.team?-1:1;const wall={id:10000+q.team,x:q.x+sign*3.9,z:q.z,w:1,h:4.8};s.walls=A.wallList(s).filter(b=>Math.abs(b.x-wall.x)>b.w/2+.5||Math.abs(b.z-wall.z)>b.h/2+2.4);s.walls.push(wall);}
};
A.targets=(s,p)=>s.mode===18&&s.vaults?[...s.players,s.vaults[1-p.team]]:s.players;
A.vaultHit=(s,q,p,damage,ticket)=>{
 if(s.winner!==null||!p||p.team===q.team||q.hp<=0||!Number.isFinite(damage)||damage<=0)return;
 const dealt=Math.min(q.hp,damage*(1+.035*(p.level-1)));q.hp-=dealt;p.damage+=dealt;A.credit(s,p,ticket);A.credit611(p,dealt);s.score[p.team]=100000-q.hp;q.lastHit=s.t;A.fx(s,q,"#ffb34d",1.8);Object.assign(s.fx.at(-1),{damage:Math.round(dealt),target:q.id,source:p.id});
 if(q.hp<=0){q.dead=1;s.winner=p.team;A.fx(s,q,'#ffca43',5)}
};
A.vaultGoals=s=>{if(s.winner!==null)return;for(const q of s.vaults)if(q.hp<=0)s.winner=1-q.team;};
A.vaultPlan=(s,p,foes,allies,f)=>{
 const own=s.vaults[p.team],enemy=s.vaults[1-p.team],team=[p,...allies],sign=p.team?-1:1;
 const danger=foes.filter(e=>A.dist(e,own)<16).sort((a,b)=>A.dist(a,own)-A.dist(b,own));
 const defenders=team.slice().sort((a,b)=>A.dist(a,own)+ (a.hp/a.max<.3?12:0)-A.dist(b,own)-(b.hp/b.max<.3?12:0)||a.id-b.id);
 const need=danger.length?Math.min(team.length,Math.max(1,danger.length+(own.hp<90000?1:0))):0;
 const defend=defenders.indexOf(p)<need;
 if(p.retreat&&!(defend&&own.hp<25000)&&enemy.hp>15000)return null;
 const target=defend?danger.slice().sort((a,b)=>a.hp/a.max*5+A.dist(a,p)*.35-b.hp/b.max*5-A.dist(b,p)*.35)[0]:null;
 if(target){const d=A.dist(p,target),a=Math.atan2(target.z-p.z,target.x-p.x),clear=A.clear(s,p,target)||[6,20,21,24,25].includes(p.hero);const goal=d>f.range*.75?target:{x:p.x+Math.cos(a)*(d-f.range*.6)-Math.sin(a)*1.5,z:p.z+Math.sin(a)*(d-f.range*.6)+Math.cos(a)*1.5};return {goal,attack:target,fire:clear&&d<f.range};}
 // Keep fighting nearby threats rather than exposing the team to free damage.
 if(foes.some(e=>A.dist(e,p)<Math.min(8,f.range+1))&&enemy.hp>18000)return null;
 const thrower=[6,20,21,24,25].includes(p.hero),range=p.hero===26?Math.min(f.range,5):f.range;
 const d=A.dist(p,enemy),clear=thrower||A.clear(s,p,enemy);
 if(d<=range+.7&&clear)return {goal:{x:p.x,z:p.z},attack:enemy,fire:true};
 const spots=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,r=Math.max(1.6,range*.72),q={x:enemy.x+Math.cos(a)*r,z:enemy.z+Math.sin(a)*r};if(Math.abs(q.x)<s.W-1&&Math.abs(q.z)<s.H-1&&!A.solid(s,q.x,q.z,.55)&&(thrower||A.clear(s,q,enemy)))spots.push(q)}
 const cost=q=>A.dist(p,q)+foes.reduce((n,e)=>n+Math.max(0,7-A.dist(e,q))*2,0)+allies.reduce((n,a)=>n+Math.max(0,3-A.dist(a,q))*2,0);
 return {goal:spots.sort((a,b)=>cost(a)-cost(b))[0]||enemy,attack:enemy,fire:false};
};
