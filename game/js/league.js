'use strict'
A.divisions=['Bronze','Prata','Ouro','Diamante','Mítico','Lendário']
A.division=p=>Math.min(5,Math.floor(p.ladder/200))
A.titles=['Ás do céu','Engrenagem viva','Raiz forte','Chama eterna','Além do espaço','Sol do deserto','Traço perfeito','Mestre do veneno','Quatro forças','Inabalável','Asas livres','Raio vermelho','Contra o tempo','Alta voltagem','Intocável','Fora do ar','Fome sem fim']
A.train=(p,id)=>p.training[id]??={level:1,mastery:0,talent:0,gadget:0}
A.cost=l=>60+35*l
A.upgrade=(p,id)=>{
 if(A.isRetiredHero(id))throw Error('Xunk retirado do jogo');
 const a=A.train(p,id),cost=A.cost(a.level)
 if(!p.items.includes('hero:'+id))throw Error('Desbloqueie o Xunk primeiro')
 if(a.level>=11)throw Error('Nível máximo')
 if(p.coins<cost)throw Error('Moedas insuficientes')
 p.coins-=cost;a.level++
}
A.heal=(p,n,source=p)=>{
 if(p.poison||p.dead)return
 const amount=Math.min(p.max-p.hp,n*(source.collectorEcho?source.collectorScale:1))
 p.hp+=amount;source.healing+=amount;
 if(amount>0&&source!==p&&Number.isInteger(source.id)&&source.id!==p.id&&source.team===p.team)source.allyHealing920=(source.allyHealing920||0)+amount
}
// Crédito de objetivo atribuído pelo motor, independentemente da nota MVP.
A.credit611=(p,n=1)=>{if(p)p.objective611=(p.objective611||0)+n}
// The objective column is still a real native statistic; it is no longer
// the first and decisive MVP comparator. Report numbers and rating separately.
const mvpNumber920=v=>Number.isFinite(v)?Math.min(1e8,Math.max(0,v)):0;
const mvpTrackedHealing920=(s,p)=>{
 if(Number.isFinite(p.allyHealing920))return mvpNumber920(p.allyHealing920);
 // Old snapshots may not have the new ally-only channel. Never credit passive
 // regeneration to a player who simply has zero ally healing in a new match.
 if((s.players||[]).some(q=>Number.isFinite(q.allyHealing920)))return 0;
 return Math.min(2500,mvpNumber920(p.healing))*.30;
};
const mvpGoals920=p=>Number.isFinite(p.matchStats920?.goals)?mvpNumber920(p.matchStats920.goals):mvpNumber920(p.objective611);
A.metric611=(s,p)=>{
 const obj=mvpNumber920(p.objective611);
 if([1,7,8,15,16].includes(s.mode))return ['Sobreviveu',Number.isInteger(s.winner)&&!p.dead&&!p.bench?1:0]
 if(s.mode===11)return p.boss?['Defesa',s.winner===1?1:0]:['Dano ao rei',mvpNumber920(p.damage)]
 if([12,17].includes(s.mode))return ['Dano',mvpNumber920(p.damage)]
 if(s.mode===2||s.mode===25)return ['Gols',mvpGoals920(p)]
 if(s.mode===20&&s.crown920)return ['Coroa (s)',mvpNumber920(p.crownHold920)]
 const label=({0:'Entregas',4:'Casas',5:'Circuitos',6:'Pulsos',9:'Drones',10:'Recompensas',13:'Controle (s)',18:'Dano ao cofre',19:'Escolta (m)',20:'Pontos',21:'Pontos',22:'Pontos',23:'Pontos'})[s.mode]
 return label?[label,obj]:['Abates',mvpNumber920(p.kills)]
};
const mvpFormat920=(v,d=0)=>v.toLocaleString('pt-BR',{maximumFractionDigits:d});
function mvpParts920(s,p){
 const N=mvpNumber920,mode=s.mode,obj=N(p.objective611),kills=N(p.kills),deaths=N(p.deaths),
   damage=Math.max(0,N(p.damage)-(mode===18?obj:0)),heal=mvpTrackedHealing920(s,p),stats=p.matchStats920||{},parts=[];
 const plural=(n,sing,pl=sing+'s')=>mvpFormat920(n)+' '+(n===1?sing:pl);
 const add=(value,label)=>{if(Number.isFinite(value)&&value!==0)parts.push({value,label});};
 // Combat contribution remains meaningful in every mode. Damage and healing
 // count real HP, not attempted actions. One knockout matters without making
 // repeated deaths, passive recovery or uncompleted passes a source of credit.
 const football=mode===2||mode===25,killWeight=mode===25?4.5:mode===2?5.5:mode===20?6:mode===3||mode===24?8:6;
 add(kills*killWeight,plural(kills,'abate'));
 add(damage/(football?1800:1500),'Dano: '+mvpFormat920(damage));
 add(heal/(football?1450:1100),'Cura '+(Number.isFinite(p.allyHealing920)?'a aliados':'registrada')+': '+mvpFormat920(Number.isFinite(p.allyHealing920)?heal:N(p.healing)));
 add(-deaths*(football?1.25:1.65),plural(deaths,'morte'));
 if(football){
   const long=mode===25,goals=mvpGoals920(p),assists=N(stats.assists),shotsOn=Math.max(0,N(stats.shotsOn)-goals),
     misses=N(stats.shotsOff),passes=Math.min(N(stats.passesCompleted),N(stats.passes)||N(stats.passesCompleted)),
     saves=Number.isFinite(stats.saves)?N(stats.saves)+(mode===2?N(p.penSaved611):0):N(p.footballSaves905)+N(p.penSaved611),heads=N(stats.headers),fouls=N(stats.fouls);
   add(goals*(long?18:17),plural(goals,'gol','gols'));
   add(assists*(long?9:8),plural(assists,'assistência'));
   add(shotsOn*(long?2:1.6),plural(shotsOn,'chute no alvo','chutes no alvo'));
   // Completed passes have diminishing returns to prevent repeatedly passing
   // back and forth outscoring goals, assists or sustained defensive impact.
   add((Math.min(passes,12)+Math.min(50,Math.max(0,passes-12))*.30)*(long?1.05:1),plural(passes,'passe certo','passes certos'));
   add(saves*(long?7:6),plural(saves,'defesa'));
   add(heads*.65,plural(heads,'cabeçada'));
   add(-misses*.30,plural(misses,'chute fora','chutes fora'));
   add(-fouls*(long?5.5:4.5),plural(fouls,'falta'));
 }else if(mode===13){
   add(obj*.35,'Tempo na zona: '+mvpFormat920(obj,1)+' s');
 }else if(mode===19){
   add(obj*1.25,'Escolta: '+mvpFormat920(obj,1)+' m');
 }else if(mode===18){
   add(obj/1000,'Dano ao cofre: '+mvpFormat920(obj));
 }else if(mode===5){
   add(obj*14,plural(obj,'circuito'));
 }else if(mode===20&&s.crown920){
   const held=N(p.crownHold920);
   add(held*.34,'Posse da coroa: '+mvpFormat920(held,1)+' s');
   add(Math.min(12,obj)*2,plural(obj,'coleta da coroa','coletas da coroa'));
   if(Number.isInteger(s.winner)&&s.crown920.owner===p.id&&s.winner===p.team&&!p.dead)add(6,'Coroa na decisão');
 }else if([1,7,8,15,16].includes(mode)){
   if(Number.isInteger(s.winner)){
     // A moderate real survival/placement component, not an automatic award
     // to the winner or a team-wide bonus for merely sharing its jersey.
     const alive=!p.dead&&!p.bench,place=N(p.place);
     if(place>0&&mode===16)add(Math.max(0,12*(1-(place-1)/Math.max(1,(s.players?.length||30)-1))),mvpFormat920(place)+'º lugar');
     else if(alive)add(p.team===s.winner?9:5,'Sobreviveu até o fim');
   }
   // Duo/trio cubes are shared, not a player's personal achievement.
   if(mode===1&&N(p.cubes))add(Math.min(10,N(p.cubes))*1.2,plural(N(p.cubes),'RVM','RVMs'));
 }else if(mode===22||mode===23){
   add(obj*(mode===22?4.5:7),plural(obj,'ponto'));
 }else{
   const weight={0:10,4:.9,6:6,9:6,10:4,20:4,21:4}[mode]||0;
   if(weight>0)add(obj*weight,A.metric611(s,p)[0]+': '+mvpFormat920(obj,1));
 }
 return parts;
}
A.mvpRating920=(s,p)=>Math.round(mvpParts920(s,p).reduce((total,q)=>total+q.value,0)*100)/100;
A.mvpReason920=(s,p)=>{
 const parts=mvpParts920(s,p),positive=parts.filter(q=>q.value>0).sort((a,b)=>b.value-a.value).slice(0,3).map(q=>q.label);
 const penalty=parts.filter(q=>q.value<0&&/falta/.test(q.label)).sort((a,b)=>a.value-b.value)[0];
 if(penalty)positive.push(penalty.label+' (penaliza)');
 return positive.join(' • ')||'Sem contribuição registrada';
};
A.starOrder611=(s,a,b)=>A.mvpRating920(s,b)-A.mvpRating920(s,a)||
 mvpNumber920(a.deaths)-mvpNumber920(b.deaths)||mvpNumber920(b.kills)-mvpNumber920(a.kills)||
 mvpNumber920(b.damage)-mvpNumber920(a.damage)||mvpTrackedHealing920(s,b)-mvpTrackedHealing920(s,a)||
 (Number(a.id)||0)-(Number(b.id)||0);
A.mvp=s=>s.players.filter(p=>!p.bench&&(![12,17].includes(s.mode)||p.team===0)).sort((a,b)=>A.starOrder611(s,a,b))[0]
A.value=p=>p.damage+.8*p.healing+p.kills*900-120*p.deaths
A.award=(p,s,v)=>{
 if(s.teamPractice)return {mastery:0,delta:0};
 const a=A.train(p,v.hero),won=s.winner===v.team,draw=s.winner===-1
 const mastery=s.forfeit909?0:(won?40:22)+Math.min(v.kills,8)*3
 const delta=s.ranked?(draw?0:won?32:-Math.min(18,p.ladder)):0
 p.ladder+=delta
 const title=a.mastery<300&&a.mastery+mastery>=300
 a.mastery+=mastery
 return {mastery,delta,title}
}
A.configure=(s,r={})=>{
 s.ranked=!!r.ranked;s.rapid=!s.ranked&&!!r.rapid;s.noSuper=!s.ranked&&!!r.noSuper
 s.power=false
 for(const v of s.players){v.charge=0;v.ultra=0}
 if(s.ranked)for(const p of s.players){
   if(p.boss||p.horde)continue
   p.level=11;p.hp=p.max=Math.round(A.heroes[p.hero].hp*1.35)
 }
 return s
}
A.push=(s,p,a,len)=>{
 for(let i=0;i<Math.ceil(len/.18);i++)A.move(s,p,Math.cos(a)*.18,Math.sin(a)*.18)
}
A.extraSuper=(s,p,id=p.hero,boost=false)=>{
 const foes=s.players.filter(v=>p.team!==v.team&&!v.dead&&!v.flight&&!v.shield&&!v.bag)
 const near=(arr,q)=>arr.sort((a,b)=>A.dist(a,q)-A.dist(b,q))[0]
 switch(id){
 case 11:p.rushBoost=boost;p.rush=boost?7:5;p.rushHits={};break
 case 12:{
   const q=p.memory[0]
   if(q){p.x=q.x;p.z=q.z;A.land(s,p);A.heal(p,Math.max(0,q.hp-p.hp));p.fix=Math.max(p.fix,q.fix)}
   if(boost){p.fix=3;p.cd=0}
   p.shield=boost?2:.55;A.fx(s,p,'#fff385',2);break
 }
 case 13:
   s.storms.push({x:A.clamp(p.x+4*Math.cos(p.angle),-s.W+1,s.W-1),z:A.clamp(p.z+4*Math.sin(p.angle),-s.H+1,s.H-1),owner:p.id,r:boost?5:3.6,life:boost?6:4,next:0,id:++s.seq})
   break
 case 14:
   for(const v of foes)if(A.dist(p,v)<=(boost?7:5)){v.stun=boost?3:2.2;A.fx(s,v,'#66fafa')}
   break
 case 15:
   for(const i of (boost?[-1,0,1]:[-1,1])){
     const q={x:p.x,z:p.z,life:boost?9:8,cd:.12,side:i,owner:p.id,id:++s.seq}
     A.move(s,q,-1.6*i*Math.sin(p.angle),1.6*i*Math.cos(p.angle));A.land(s,q)
     s.clones.push(q)
   }
   break
 case 16:{
   const prey=near(foes.filter(v=>(s.mode!==25||s.ball.owner!==v.id)&&A.dist(p,v)<(boost?6.4:4.8)&&A.attackClear(s,p,v)&&Math.cos(Math.atan2(v.z-p.z,v.x-p.x)-p.angle)>.24),p)
   if(p.hero===16)p.dentBite={at:s.t,target:prey?.id??-1,x:prey?.x??p.x,z:prey?.z??p.z};
   if(prey){
     if(boost)A.heal(p,1400)
     prey.bag=1.2;prey.eatenBy=p.id;prey.vx=prey.vz=0
     if(s.ball.owner===prey.id)s.ball.owner=-1
   }
   break
 }
 }
}
A.actionPower=(s,p,u)=>{
 if(u.gear&&p.hasGear&&!p.gear){
   p.gear=16;p.gearReady65=s.t+8
   A.useGear56(s,p)
   A.audioEvent803?.(s,'gear',p)
 }

}
// Trampolins soltam a bola no ponto de partida, nunca no destino do voo.
A.trampolineDropFootball804=(s,p,x=p.x,z=p.z)=>{
 if(s.mode!==2||s.ball.owner!==p.id)return true;
 const valid=(x,z)=>Number.isFinite(x)&&Number.isFinite(z)&&Math.abs(x)<s.W-.4&&Math.abs(z)<s.H-.4&&!A.solid(s,x,z,.30);
 let drop=valid(x,z)?{x,z}:null;
 for(let r=.25;!drop&&r<=8;r+=.25)for(let i=0;i<24;i++){
  const X=x+r*Math.cos(i*Math.PI/12),Z=z+r*Math.sin(i*Math.PI/12);
  if(valid(X,Z)){drop={x:X,z:Z};break;}
 }
 // Defensive recovery if a dynamic wall now covers a resumed takeoff point.
 if(!drop&&valid(s.ball.x,s.ball.z))drop={x:s.ball.x,z:s.ball.z};
 for(let X=-s.W+1;!drop&&X<s.W-1;X+=1)for(let Z=-s.H+1;Z<s.H-1;Z+=1)if(valid(X,Z)){drop={x:X,z:Z};break;}
 if(!drop)return false;
 Object.assign(s.ball,{owner:-1,x:drop.x,z:drop.z,vx:0,vz:0,sender:-1,lock:.12,y:.51,vy:0,air803:false});return true;
};
A.tickExtra=(s,p,dt)=>{
 p.charge=p.ultra=0
 if((p.hero===12||p.stolen===12)&&(!p.memory.length||s.t>=p.remember)){
   p.remember=s.t+.099
   p.memory.push({x:p.x,z:p.z,hp:p.hp,fix:p.fix,t:s.t})
   while(p.memory.length>1&&p.memory[1].t<=s.t-4)p.memory.shift()
 }
 if(p.bag>0){
   const k=s.players[p.eatenBy]
   p.x=k.x;p.z=k.z;p.bag=Math.max(0,p.bag-dt)
   if(k.dead||!p.bag){
     p.bag=0;A.push(s,p,k.angle,k.dead?1:4.2);A.land(s,p)
     if(!k.dead)A.hit(s,p,k,1650)
   }
   return
 }
 if(p.rush){
   for(const v of A.damageTargets(s,p))if(!v.dead&&!v.bag&&p.team!==v.team&&A.dist(p,v)<1.93&&!(p.rushHits[v.id]>s.t)){
     A.hit(s,v,p,920);if(p.rushBoost&&!v.shield)A.push(s,v,p.angle,1.8);p.rushHits[v.id]=s.t+.68;A.fx(s,v,'#ff8227')
   }
 }
 // Grass visibility is resolved for all players after movement and attacks.
 if(!p.flight)for(const q of s.bushes||A.maps[s.map].features||[]){
   if(Math.abs(q.x-p.x)>1.2||Math.abs(q.z-p.z)>1.2)continue
   const d=A.dist(p,q)
   if(d>1.19)continue
   switch(q.type){
   case 2:p.slow=Math.max(.16,p.slow);break
   case 4:if(!p.padCD&&!p.sinalFlight){
     if(q.device800){
       // No ball moves with a flight, and the fixed target is checked again
       // against dynamically placed doors. Basketball/volleyball stay grounded.
       if(s.mode===22||s.mode===23||p.stun||p.bag||p.down||p.fantomHostBy!=null)break;
       const exit=A.deviceExit800(s,q.tx,q.tz);if(!exit||!A.trampolineDropFootball804(s,p))break;
       p.padCD=3.2;p.sinalFlight={at:s.t,x:p.x,z:p.z,tx:exit.x,tz:exit.z};p.vx=p.vz=0;p.walk=false;A.fx(s,q,'#ffdc49',2);
     }else{p.padCD=1;p.haste=1;A.push(s,p,p.walk?Math.atan2(p.vz,p.vx):p.angle,4);A.fx(s,p,'#ffdc49')}
   }break
   case 5:if(!p.portalCD&&!p.sinalFlight&&!p.bag&&!p.stun&&!p.down&&p.fantomHostBy==null){
     if(q.device800){
       if([22,23].includes(s.mode)||s.mode===2&&s.ball.owner===p.id)break;
       const exit=A.deviceExit800(s,q.tx,q.tz);if(!exit)break;
       p.portalCD=2.6;p.x=exit.x;p.z=exit.z;p.vx=p.vz=0;A.fx(s,q,'#cc7aff',1.8);A.fx(s,p,'#cc7aff',1.8);
     }else{const other=A.maps[s.map].features.find(o=>o.type===5&&o!==q);if(other){p.portalCD=1.5;p.x=other.x;p.z=other.z;A.fx(s,p,'#cc7aff',1.8)}}
   }break
   case 6:if(!p.trapCD){p.trapCD=1.4;A.hit(s,p,null,660);A.fx(s,p,'#ff4361')}break
   }
 }
}
A.tickWorld=(s,dt)=>{
 s.storms=s.storms.filter(b=>{
   const p=A.attackActor(s,b,b.shvCloneId!=null||b.collectorGen!=null);
   if(b.fumCloud)return A.fumCloudTick(s,b);
   if(b.felixField)return A.felixFieldTick(s,b,dt);
   if(b.tolGlue)return A.tolGlueTick(s,b,dt);
   if(!p)return false;
   if(b.pulsoCorridor)return A.pulsoCorridorTick(s,b,dt);
   if(b.superKind)return A.tickReworkedField(s,b,p,dt);
   if(b.valPool){b.life-=dt;b.next=(b.next||0)-dt;const owner=s.players.find(p=>p.id===b.owner);if(owner&&b.next<=0&&b.life>0){b.next=.6;for(const v of s.players)if(!v.dead&&v.team!==owner.team&&A.dist(v,b)<=b.r&&!v.shield&&!v.spawnShield&&!v.dash&&!v.flight&&!v.bag){v.slow=Math.max(v.slow||0,.8);if(b.valPhase===1){const dist=A.dist(v,b);if(dist>.7)A.push(s,v,Math.atan2(b.z-v.z,b.x-v.x),Math.min(.55,dist-.7));}}}return b.life>0;}
   if(b.collapse){const step=Math.min(dt,b.life);b.life-=step;const targets=A.damageTargets(s,p).filter(v=>!v.dead&&!v.bag&&!v.flight&&!v.shield&&v.team!==p.team&&A.dist(v,b)<=b.r&&A.attackClear(s,b,v,.14,p.team));for(const v of targets){const d=A.dist(v,b);if(d>.65){const pull=Math.min(d-.65,step*4.5);A.move(s,v,(b.x-v.x)/d*pull,(b.z-v.z)/d*pull);}}if(b.life>1e-8)return true;for(const v of targets)A.hit(s,v,p,3200);A.fx(s,b,b.color,b.r);return false;}
   if(b.numeral===7){const step=Math.min(dt,b.life);b.life-=step;b.next-=step;while(b.next<=1e-8){b.next+=.25;for(const v of A.damageTargets(s,p))if(!v.dead&&v.team!==p.team&&!A.brothers(v,p)&&A.dist(v,b)<=b.r){A.hit(s,v,p,b.trap?150:100);if(b.trap)v.slow=Math.max(v.slow||0,.45);}}return b.life>1e-8;}
   if(b.foster){
     const step=Math.min(dt,b.life);b.life-=step;
     if(b.boost&&!p.dead&&(!b.trail.length||A.dist(p,b.trail.at(-1))>.8))b.trail.push({x:p.x,z:p.z});
     for(const v of A.damageTargets(s,p))if(!v.dead&&v.team!==p.team&&(A.dist(v,b)<=b.r||b.trail.some(q=>A.dist(q,v)<1.1)))A.hit(s,v,p,650*step);
     return b.life>1e-8;
   }
   if(b.astral){
     const step=Math.min(dt,b.life);b.life-=step;b.next-=step;
     const targets=()=>A.damageTargets(s,p).filter(v=>!v.dead&&!v.bag&&!v.flight&&!v.shield&&!v.dash&&v.team!==p.team&&A.dist(v,b)<=b.r&&A.attackClear(s,b,v,.14,p.team));
     for(const v of targets()){
       const d=A.dist(v,b);v.astralSlowUntil=s.t+.12;
       if(d>.65){const pull=Math.min(d-.65,step*3.8);A.move(s,v,(b.x-v.x)/d*pull,(b.z-v.z)/d*pull);}
     }
     while(b.next<=1e-8&&b.ticks<6){b.next+=.5;b.ticks++;for(const v of targets())A.hit(s,v,p,200);}
     if(b.life>1e-8)return true;
     for(const v of targets()){A.hit(s,v,p,(b.boost?1500:1200)+(b.absorbed701||0)*160);if(!v.dead)A.push(s,v,Math.atan2(v.z-b.z,v.x-b.x),2.5);}
     A.fx(s,b,A.astralColors[b.skin]||A.astralColors[0],b.r);return false;
   }
   if((b.next-=dt)<=0){
     b.next+=.5
     for(const v of A.damageTargets(s,p))if(v.team!==p.team&&A.dist(v,b)<b.r)A.hit(s,v,p,430)
     if(s.mode===9&&A.dist(s.target,b)<b.r)A.droneHit(s,p)
     A.fx(s,b,'#7af6fd',b.r)
   }
   return (b.life-=dt)>1e-6
 })
 s.clones=s.clones.filter(q=>{
   const p=s.players[q.owner]
   if(q.meyClone)return q.hp>0&&q.life>0;
   if(q.voidShadow)return A.voidShadowTick(s,q,dt);
   if(q.bitaCannon)return A.bitaTick(s,q,dt);
   if(q.shvClone)return A.shvCloneTick(s,q,dt);
   if(q.pulsoFarol)return A.pulsoFarolTick(s,q,dt);
   if(q.terminal||q.genteNode)return true;
   if(q.cannon){if(q.life<=0||q.hp<=0)return false;const target=A.damageTargets(s,p).filter(v=>!v.dead&&!v.bag&&!v.flight&&v.team!==p.team&&A.dist(q,v)<=(A.ownerControls?.kitaa?.range??7)*(q.boost?1.2:1)).sort((a,b)=>A.dist(q,a)-A.dist(q,b))[0];q.cd=Math.max(0,q.cd-dt);if(target&&q.cd<=0){q.cd=(A.ownerControls?.kitaa?.interval??1.5)*(q.boost?.85:1);s.drops.push({id:++s.seq,owner:p.id,x:target.x,z:target.z,fromX:q.x,fromZ:q.z,life:.65,duration:.65,r:1.45,damage:A.ownerControls?.kitaa?.damage??800,color:A.looks(22)[q.skin]?.color||'#bd65ff',cannon:true,skin:q.skin});}return true;}
   if(p.dead||(q.life-=dt)<=0)return false
   const target=A.damageTargets(s,p).filter(v=>!v.dead&&!v.bag&&!v.flight&&v.team!==p.team&&A.attackClear(s,q,v,.14,p.team)).sort((a,b)=>A.dist(q,a)-A.dist(q,b))[0]
   const dest=p.angle+(q.side===0?Math.PI:q.side*1.57)
   A.move(s,q,A.clamp(p.x+2*Math.cos(dest)-q.x,-dt*5,dt*5),A.clamp(p.z+2*Math.sin(dest)-q.z,-dt*5,dt*5))
   if((q.cd-=dt)<=0&&target&&A.dist(q,target)<13){
     q.cd=.86;const a=Math.atan2(target.z-q.z,target.x-q.x)
     s.shots.push({id:++s.seq,owner:p.id,x:q.x,z:q.z,vx:16*Math.cos(a),vz:16*Math.sin(a),life:.87,r:.19,damage:255,color:'#ff7be3'})
   }
   return true
 })
}


// Acessório nativo de cada Xunk. As mesmas regras rodam no cliente e no servidor.
A.gear56=[
 ['Turbina','Avança 2,8 m e acelera os disparos por 1,5 s.',a=>{a.dash(2.8);a.boostShot(1)}],
 ['Rebite','Reduz dano por 2,8 s e limpa lentidão.',a=>{a.guard(2.8);a.p.slow=0}],
 ['Pólen','Cura 850 PV da equipe em 5 m.',a=>a.team(5,v=>a.heal(v,850))],
 ['Fagulha','Queima os rivais a até 4 m com 750 de dano imediato.',a=>a.foes(4,v=>a.hit(v,750))],
 ['Dobra','Recua 3,5 m com 0,5 s de escudo.',a=>{a.shield(.5);a.dash(-3.5)}],
 ['Clarão','Empurra os inimigos em 5 m e causa 350 de dano.',a=>a.foes(5,v=>{a.push(v,2);a.hit(v,350)})],
 ['Apontador','Libera o próximo tiro e acelera os disparos por 3 s.',a=>{a.boostShot(2);a.p.cd=0}],
 ['Peçonha','Bloqueia a cura dos rivais em 5 m por 2 s.',a=>a.foes(5,v=>{v.poison=2;v.poisoner=a.p.id})],
 ['Ciclo','Água cura 950 PV, Terra protege por 2,5 s, Fogo causa 650 em 4 m e Ar avança 4 m.',a=>[()=>a.heal(a.p,950),()=>a.guard(2.5),()=>a.foes(4,v=>a.hit(v,650)),()=>a.dash(4)][a.p.form||0]()],
 ['Tranca','Afasta inimigos próximos 3 m e ganha proteção por 1,6 s.',a=>{a.foes(3,v=>a.push(v,3));a.guard(1.6)}],
 ['Plumagem','Limpa fogo, veneno e lentidão e acelera por 2 s.',a=>{a.clean(a.p);a.speed(2)}],
 ['Arranque','Corre mais rápido por 4 s e zera a recarga da esquiva.',a=>{a.speed(4);a.p.dodge=0}],
 ['Rebobinar','Encerra a espera do ataque, acelera os tiros por 1,5 s e restaura 600 PV.',a=>{a.p.cd=0;a.boostShot(1);a.heal(a.p,600)}],
 ['Curto','Atordoa rivais em 3,5 m por 0,55 s.',a=>a.foes(3.5,v=>a.stun(v,.55))],
 ['Espuma','Escudo de 0,8 s para os aliados em 4 m.',a=>a.team(4,v=>a.buff(v,'shield',.8))],
 ['Estática','Revela e desacelera rivais em 6 m por 1,5 s.',a=>a.foes(6,v=>{a.slow(v,1.5);v.revealUntil=a.s.t+2})],
 ['Mordida','Drena 450 PV de cada rival em 3 m.',a=>a.foes(3,v=>a.drain(v,450))],
 ['Três sabores','Recupera 450 PV e acelera tiros e movimento por 1,5 s.',a=>{a.heal(a.p,450);a.boostShot(1);a.speed(1.5)}],
 ['Instinto','Avança 2 m e causa 550 de dano aos rivais em 2,8 m.',a=>{a.dash(2);a.foes(2.8,v=>a.hit(v,550))}],
 ['Pavio','Afasta rivais em 4 m e acelera os tiros por 1,5 s.',a=>{a.foes(4,v=>a.push(v,2.5));a.boostShot(1)}],
 ['Gravidade','Atrai rivais em 6 m até 2,2 m em sua direção.',a=>a.foes(6,v=>a.push(v,-2.2))],
 ['Sétimo selo','Desacelera rivais em 7 m por 1,7 s.',a=>a.foes(7,v=>a.slow(v,1.7))],
 ['Controle','Revela o rival mais próximo em 12 m e causa 480 de dano.',a=>a.near(12,v=>{v.revealUntil=a.s.t+4;a.hit(v,480)})],
 ['Caos','Abaixo de 50% da vida cura 1200 PV. Acima, acelera os tiros por 3 s.',a=>a.p.hp<a.p.max/2?a.heal(a.p,1200):a.boostShot(2)],
 ['Recarga','Prepara o próximo ataque.',()=>{}],
 ['Ressaca','Recua 2 m e empurra inimigos em 4 m antes de sair.',a=>{a.foes(4,v=>a.push(v,2));a.dash(-2)}],
 ['Satélite','Causa 400 de dano e lentidão por 1 s em 4,5 m.',a=>a.foes(4.5,v=>{a.slow(v,1);a.hit(v,400)})],
 ['Corte duplo','Duas lâminas atingem o rival mais próximo em 5 m por 410 cada.',a=>a.near(5,v=>{a.hit(v,410);a.hit(v,410)})],
 ['Vórtice','Puxa rivais em 4,5 m e desacelera por 1 s.',a=>a.foes(4.5,v=>{a.push(v,-1.7);a.slow(v,1)})],
 ['Passo real','Avança 3,2 m e ganha proteção por 1,2 s.',a=>{a.dash(3.2);a.guard(1.2)}],
 ['Firewall','Limpa efeitos negativos e dá 1 s de escudo.',a=>{a.clean(a.p);a.shield(1)}],
 ['Granito','Proteção de 3,5 s em troca de 1 s de lentidão.',a=>{a.guard(3.5);a.slow(a.p,1)}],
 ['Ímã','Atrai o rival mais próximo em 7 m por até 3 m e causa 300 de dano.',a=>a.near(7,v=>{a.push(v,-3);a.hit(v,300)})],
 ['Falha','Avança 4,3 m e libera a esquiva.',a=>{a.dash(4.3);a.p.dodge=0}],
 ['Rugido','Desacelera rivais em 5 m por 2 s e acelera por 1,5 s.',a=>{a.foes(5,v=>a.slow(v,2));a.speed(1.5)}],
 ['Corrosão','Aplica 300 de dano e bloqueia cura por 1,5 s em 4 m.',a=>a.foes(4,v=>{v.poison=1.5;v.poisoner=a.p.id;a.hit(v,300)})],
 ['Rebote','Empurra inimigos em 4 m e limpa efeitos dos aliados próximos.',a=>{a.foes(4,v=>a.push(v,2));a.team(4,a.clean)}],
 ['Bateria','Acelera os tiros por 1,5 s.',a=>a.boostShot(1)],
 ['Geada','Congela o rival mais próximo em 6 m por 0,7 s.',a=>a.near(6,v=>a.stun(v,.7))],
 ['Cortina','Recua 3 m e desacelera o perseguidor em 5 m por 1,8 s.',a=>{a.near(5,v=>a.slow(v,1.8));a.dash(-3)}],
 ['Lua nova','Limpa efeitos negativos e cura 880 PV.',a=>{a.clean(a.p);a.heal(a.p,880)}],
 ['Núcleo','Arma o próximo disparo e reduz dano por 1,8 s.',a=>{a.p.snGroghReady=true;a.boostShot(1);a.guard(1.8)}],
 ['Bons ventos','Acelera aliados em 5 m por 2,5 s.',a=>a.team(5,v=>a.buff(v,'haste',2.5))],
 ['Raízes','Limpa efeitos e cura aliados em 4 m por 480 PV.',a=>a.team(4,v=>{a.clean(v);a.heal(v,480)})],
 ['Eclipse','Revela rivais em 9 m por 4 s e acelera os tiros por 1,5 s.',a=>{a.foes(9,v=>v.revealUntil=a.s.t+4);a.boostShot(1)}],
 ['Combustão','Causa 600 ao rival mais próximo em 7 m ou 900 se estiver em chamas.',a=>a.near(7,v=>a.hit(v,v.burn?900:600))],
 ['Folhagem','Cura 620 PV e acelera aliados em 3,5 m por 1,4 s.',a=>a.team(3.5,v=>{a.heal(v,620);a.buff(v,'haste',1.4)})],
 ['Lama','Rivais a até 3,8 m sofrem lentidão por 3 s e são empurrados.',a=>a.foes(3.8,v=>{a.push(v,1.3);a.slow(v,3)})],
 ['Marreta','Atordoa em 2,8 m por 0,4 s e causa 490 de dano.',a=>a.foes(2.8,v=>{a.stun(v,.4);a.hit(v,490)})],
 ['Sangria','Drena até 720 PV do inimigo mais próximo em 6 m.',a=>a.near(6,v=>a.drain(v,720))],
 ['Salto quântico','Avança 2,5 m e limpa efeitos dos aliados em 3 m na chegada.',a=>{a.dash(2.5);a.team(3,a.clean)}],
 ['Máscara','Acelera por 2,7 s.',a=>a.speed(2.7)],
 ['Reflexo','Acelera os disparos por 3 s ao detectar um rival em até 8 m.',a=>a.near(8,v=>a.boostShot(2))],
 ['Direto','Avança 1,5 m e empurra o alvo mais próximo em 3 m com 650 de dano.',a=>{a.dash(1.5);a.near(3,v=>{a.push(v,2);a.hit(v,650)})}]
]
A.useGear56=(s,p)=>{
 if(!p.hasGear)return
 const buff=(v,key,t)=>v[key]=Math.max(v[key]||0,t)
 const targets=r=>s.players.filter(v=>!v.bench&&A.superVulnerable(v,p)&&A.dist(p,v)<=r&&A.attackClear(s,p,v))
 const hit=(v,n)=>A.hit(s,v,p,n),heal=(v,n)=>A.heal(v,n,p)
 const act={p,s,buff,hit,heal,clean:v=>{v.poison=v.burn=v.slow=0},guard:t=>buff(p,'guard',t),shield:t=>buff(p,'shield',t),speed:t=>buff(p,'haste',t),slow:(v,t)=>buff(v,'slow',t),stun:(v,t)=>buff(v,'stun',t),
   boostShot:n=>{p.cd=0;p.frenzyUntil=Math.max(p.frenzyUntil||0,s.t+n*1.5)},
   dash:d=>A.push(s,p,p.angle+(d<0?Math.PI:0),Math.abs(d)),
   push:(v,d)=>{if(!v.boss)A.push(s,v,Math.atan2(v.z-p.z,v.x-p.x)+(d<0?Math.PI:0),d<0?Math.max(0,Math.min(-d,A.dist(p,v)-1)):d)},
   drain:(v,n)=>{const hp=v.hp;hit(v,n);heal(p,Math.min(n,Math.max(0,hp-v.hp)))},
   team:(r,f)=>s.players.filter(v=>v.team===p.team&&!v.bench&&!v.dead&&!v.bag&&A.dist(p,v)<=r).forEach(f),
   foes:(r,f)=>targets(r).forEach(f),near:(r,f)=>{const first=targets(r).sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0];if(first)f(first)}
 }
 A.gear56[p.hero][2](act)
 A.fx(s,p,A.heroes[p.hero].color,1.8)
}


// Bonus applies to exactly one accepted basic attack. No attack is generated by
// pressing the accessory key alone. Supports the dedicated and local engine.
A.basicGear65=[
 ['Tiros 35% mais rápidos e 20% mais longos.',{speed:1.35,range:1.2}],
 ['Rebites maiores com 20% a mais de dano.',{size:1.6,damage:1.2}],
 ['Dois grãos de pólen acompanham o ataque.',{pair:135,color:'#8bf594'}],
 ['Acrescenta uma brasa incendiária de 180 de dano.',{bolt:180,element:'fire'}],
 ['Orbe maior com 30% mais alcance.',{size:1.65,range:1.3}],
 ['Leque mais largo com duas faíscas extras.',{pair:160,spread:.33}],
 ['Lápis cai 30% antes e cobre uma área 35% mais larga.',{size:1.35,time:.7}],
 ['Lança uma agulha venenosa junto do golpe de qualquer forma.',{bolt:235,element:'toxin',color:'#cc73ff'}],
 ['Disparo elemental 25% maior e 30% mais rápido.',{size:1.25,speed:1.3}],
 ['A porta atinge 1,6 m mais longe e causa 20% a mais de dano.',{reach:1.6,damage:1.2}],
 ['Dois ovos menores voam ao lado do principal.',{pair:175,egg:true}],
 ['Ataca de novo em metade do tempo e solta um raio de 215 de dano.',{delay:.5,bolt:215}],
 ['Acelera os projéteis em 45% e reduz o intervalo em 30%.',{speed:1.45,delay:.7}],
 ['Choque com 30% mais alcance e 15% mais dano.',{range:1.3,damage:1.15}],
 ['Bolha com o dobro do raio e 15% mais alcance.',{size:2,range:1.15}],
 ['Dois sinais de interferência que causam lentidão.',{pair:75,element:'water'}],
 ['Mordida 1,3 m mais longa com novo ataque 35% antes.',{reach:1.3,delay:.65}],
 ['Cinco jatos em vez de três. Os dois extras causam 145 de dano.',{pair:145,spread:.34,color:'#ff8ad8'}],
 ['Lança uma garra sombria de 260 de dano, inclusive na forma monstruosa.',{bolt:260,color:'#c370ff'}],
 ['Projétil 40% mais rápido e 22% mais forte.',{speed:1.4,damage:1.22}],
 ['O 6 cai 25% antes com raio 40% maior.',{time:.75,size:1.4}],
 ['O 7 tem raio 30% maior e 18% mais dano.',{size:1.3,damage:1.18}],
 ['Marcador com alcance 35% maior e velocidade 25% maior.',{range:1.35,speed:1.25}],
 ['Amplia o raio do golpe em 1,5 m e aumenta o dano em 15%.',{reach:1.5,damage:1.15}],
 ['Terminal chega em metade do tempo e tem impacto 25% maior.',{time:.5,size:1.25}],
 ['Maré com raio 45% maior e queda 20% mais rápida.',{size:1.45,time:.8}],
 ['Os três bumerangues convergem no ponto da mira, até 10 m, e voltam.',{orbit:true}],
 ['Duas facas extras de 200 de dano nas laterais.',{pair:200,spread:.19}],
 ['Adiciona um pulso de 280 de dano ao poder sorteado.',{bolt:280,color:'#8263ff'}],
 ['Dois raios curtos acompanham a investida.',{pair:170,reachBolt:6}],
 ['A lança ou absorção também dispara uma centelha de 240 de dano.',{bolt:240,element:'fire'}],
 ['Rocha com raio 50% maior e impacto 30% mais rápido.',{size:1.5,time:.7,bolt:100}],
 ['O soco lança uma onda de 260 de dano a até 7 m.',{bolt:260,reachBolt:7,sizeBolt:.51}],
 ['Lâmina 40% maior e 40% mais rápida.',{size:1.4,speed:1.4}],
 ['O raio viaja 4 m a mais e causa 15% mais dano.',{range:15/11,damage:1.15}],
 ['Ácido cai 40% antes e cobre raio 25% maior.',{size:1.25,time:.6}],
 ['A reflexão também dispara dois pulsos laterais.',{pair:150,color:'#acffff'}],
 ['O raio recarrega 40% antes e tem 25% mais alcance.',{delay:.6,range:1.25}],
 ['Dois estilhaços de gelo reduzem a velocidade dos alvos.',{pair:140,element:'water',color:'#a1f4ff'}],
 ['Corrente maior e 25% mais rápida.',{size:1.55,speed:1.25}],
 ['A carga adesiva viaja 50% mais rápido e 20% mais longe.',{speed:1.5,range:1.2}],
 ['Um pulso de 300 de dano acompanha a descarga de energia.',{bolt:300}],
 ['O efeito sorteado vem com duas rajadas de vento.',{pair:145,element:'wind'}],
 ['Flor 25% maior que voa 45% mais rápido.',{speed:1.45,size:1.25}],
 ['Tempestade com 25% mais alcance e raio 35% maior.',{size:1.35,range:1.25}],
 ['A bola de fogo ganha dois fragmentos incendiários.',{pair:110,element:'fire',color:'#ff950c'}],
 ['Rajada de cinco folhas com duas folhas externas adicionais.',{pair:140,spread:.28,color:'#7dd055'}],
 ['Projéteis de lama 40% maiores e 20% mais fortes.',{size:1.4,damage:1.2}],
 ['Uma onda sísmica de 340 de dano segue a marretada.',{bolt:340,reachBolt:5.8,sizeBolt:.62}],
 ['Sangria com 20% mais dano e recarga 25% mais curta.',{damage:1.2,delay:.75}],
 ['Lança 35% mais rápida e 30% mais longa.',{speed:1.35,range:1.3}],
 ['A forma sorteada também lança uma carta de 245 de dano.',{bolt:245,color:'#ffeec6'}],
 ['O reflexo dispara dois projéteis mesmo sem rival para copiar.',{pair:165,spread:.12}],
 ['O raio desce em metade do tempo e cobre raio 40% maior.',{time:.5,size:1.4}]
]
A.basicGear65.forEach(([text],i)=>A.gear56[i][1]+=' Próximo básico em até 8 s • '+text)
A.orbitDistance65=d=>A.clamp(Number.isFinite(d)?d:10,.3,10)
A.modifyBasic65=(s,p,u,firstShot,firstDrop,mod)=>{
 const hs=A.heroes[p.hero],speed=mod.speed||1
 for(let i=firstShot;i<s.shots.length;i++){
  const b=s.shots[i]
  if(b.owner!==p.id||b.power)continue
  if(b.orbit){
    const distance=b.reach65=A.orbitDistance65(u.distance)
    b.angle=p.angle;b.curve=(i-firstShot-1)*distance*.23
    b.duration=b.life=.63+.093*distance
  }else{
    b.vx*=speed;b.vz*=speed;b.life*=(mod.range||1)/speed
    b.r*=mod.size||1;b.damage*=mod.damage||1;
    if(b.sinalNeedle&&mod.needle){b.remaining*=mod.needle;b.life*=mod.needle;}
    if(b.pulsoSpark&&mod.sparkHeal)b.pulsoHeal*=mod.sparkHeal;
    if(b.shvMain&&mod.shvRocket)b.shvRocketBoost=mod.shvRocket;
    if(b.felixComet){b.echoDamage*=mod.felixEcho||1;b.echoRadius*=mod.felixRadius||1;}
  }
  b.gear65=true
 }
 for(let i=firstDrop;i<s.drops.length;i++){
  const d=s.drops[i]
  if(d.owner!==p.id)continue
  d.gear65=true;d.r*=mod.size||1
  if(d.damage)d.damage*=mod.damage||1
  if(mod.time)d.duration=d.life=d.life*mod.time
 }
 if(mod.pair||mod.bolt){
  for(const side of mod.pair?[-1,1]:[0]){
   const a=p.angle+side*(mod.spread||.22),v=19
   s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:v*Math.cos(a),vz:v*Math.sin(a),r:mod.sizeBolt||.24,life:(mod.reachBolt||Math.min(15,Math.max(8,hs.range)))/v,damage:(mod.pair||mod.bolt)*(A.survival(s.mode)?.56:1),color:mod.color||hs.superColor,gear65:true,ticket:null,effect:mod.element,egg:!!mod.egg})
  }
 }
 p.gearFired65=s.t
 A.fx(s,p,hs.superColor,1.08)
}

A.gear56.length=A.basicGear65.length=27

A.banAllowed611=id=>Number.isInteger(id)&&id>0&&A.botHero(id)
