'use strict'
// Bola Explosiva keeps six player slots plus two server-controlled keepers.
A.footballGoal904=Object.freeze({halfWidth:3.9,height:3.25,scoreHalfWidth:3.68,areaDepth:6.5,areaHalfWidth:7.5});
A.matchCapacity904=mode=>A.capacity(mode)+(mode===2?2:0);
A.keeper904=p=>p?.goalkeeper904===true;
A.keeperBounds904=(s,p)=>({sign:p.team?1:-1,min:s.W-A.footballGoal904.areaDepth+.48,max:s.W-.48,z:Math.min(s.H-.48,A.footballGoal904.areaHalfWidth-.48)});
A.keeperConfine904=(s,p)=>{if(s.mode!==2||!A.keeper904(p)||s.penalties)return;const q=A.keeperBounds904(s,p);p.x=q.sign*A.clamp(q.sign*p.x,q.min,q.max);p.z=A.clamp(p.z,-q.z,q.z);};
A.keeperRoster904=g=>g?.mode!==2||!!(Array.isArray(g.players)&&g.players.length===8&&g.players.slice(0,6).every(p=>!A.keeper904(p))&&g.players.slice(6).every((p,i)=>p.id===6+i&&p.team===i&&p.bot===true&&A.keeper904(p)&&!g.players.slice(0,6).some(q=>q.team===p.team&&(q.fantomPossession?.base.hero??q.hero)===(p.fantomPossession?.base.hero??p.hero))));
A.spawn=(s,p)=>{
 p.down=0;p.revive=0;p.respawnAt917=0;p.respawnAnchor917=null;
 delete p.footballKnock911;delete p.footballDribble911;delete p.dribbleCD911;delete p.footballBotShot911;delete p.dribbleHeld911;
 if(p.dedeSpecter909&&s.players?.[p.id]===p)A.dedeReturn909?.(s,p,false);else delete p.dedeSpecter909;
 A.clearWeyTrail805?.(s,p);
 if(p.fantomPossession&&s.players?.[p.id]===p)A.fantomRelease?.(s,p);
 p.footballCharge803=0;p.footballBotCross803=null;p.fantomPhase=p.fantomPossession=p.fantomHostBy=null;p.fantomGraceUntil=0;p.fantomWallSince=null;
 p.doses702=p.doseUntil702=0;p.jumpAt=null;p.jumpHeld=false;p.rapid701=0;if(p.evolved)p.trait701={}
 p.remoteTarget=null;p.charging=false;p.snCycle=0;p.snLast=null;p.snBlackFire=false;Object.assign(p,{snForm:null,snFormUntil:0,snRepelUntil:0,snAbsorbBubbleUntil:0,snStored:[],snAbsorbHits:0,snAbsorbUntil:0,snAbsorbReady:false,snGhostUntil:0,snFlightUntil:0,snJimmyUntil:0,snSticky:[],snTrapUntil:0,snLavaEscapeUntil:0,snAttackLock:0,snNoDodgeUntil:0,snBlindUntil:0,snLastDmg:0,snGroghReady:false});
 let x=p.team?12.4:-12.4,z=[0,-5.8,5.8][p.id>>1]||0
 if(s.mode===1){x=[-12.5,12.5,-8,8,-8,8][p.id];z=[0,0,7,7,-7,-7][p.id]}
 if(s.mode===7){
   const i=(p.team+s.rotation)%3+(p.id>=3?3:0)
   x=[-12.4,5.6,5.6,-12.4,8,8][i];z=[-1.6,6.9,-6.9,1.6,6.9,-6.9][i]
 }
 if(s.duel)z=0
 if(s.mode===8)z=[0,-2,2][p.id>>1]

 if(!s.practice){
   x*=s.mode===2?1.72:1.36*A.scaleX;z*=1.34*A.scaleZ
 }
 if(s.practice){x=p.id?3.5:-3.5;z=0}
 Object.assign(p,{x,z,brain:null,memory:[],retreat:false,retreatGoal:null,retreatUntil:0,dodgeUntil:0,ultra:0,charge:0,stun:0,bag:0,rush:0,haste:0,padCD:0,trapCD:0,portalCD:0,hidden:false,inBush:false,bushEntered:null,bushWitnesses:[],revealUntil:0,jeyBoost:0,jeyMonsterUntil:0,flight:0,eggs:0,carrying:false,passBlock:false,trigger:false,queued:null,angle:x>0?Math.PI:0,hp:p.max,fix:p.hero===26?1:3,reload:0,shotIndex:0,armor67:0,armorUntil:0,frenzyUntil:0,pickup67:null,form:p.form||0,slow:0,poison:0,joneRegen:0,joneRegenDps:0,joneHealerId:null,burn:0,guard:0,vx:0,vz:0,casting:0,dead:0,shield:0,spawnShield:s.practice?0:2,cd:0,rest:0,flash:0,walk:false})
 if(A.large(s.mode)&&!s.practice){
   const spot=A.powerMode(s.mode)?A.survivalSeats800(s.mode)[p.id]:A.ruinSpawns[(p.id+s.rotation)%30]
   p.x=spot.x;p.z=spot.z;p.angle=Math.atan2(-p.z,-p.x)
 }
 A.newSpawn(s,p)
 A.land(s,p)
 if(s.mode===2&&A.keeper904(p)){p.keeperShot910=null;const q=A.keeperBounds904(s,p);const choices=[0,-1.4,1.4,-3,3,-5,5].map(z=>({x:q.sign*(s.W-1.35),z}));const at=choices.find(v=>!A.solid(s,v.x,v.z,.52))||choices[0];Object.assign(p,at,{angle:p.team?Math.PI:0,footballCharge803:0});A.keeperConfine904(s,p)}
}
// Each team's selected Xunks are unique; opposing teams need not differ.
A.teamHeroTaken=(mode,rows,slot,hero)=>rows.some((q,i)=>q&&Number.isInteger(q.hero)&&(q.fantomPossession?.base.hero??q.hero)===hero&&(q.id??i)!==slot&&(q.id??i)<A.capacity(mode)&&A.team(mode,q.id??i)===A.team(mode,slot));
A.teamHeroConflicts=(mode,rows)=>rows.filter((q,i)=>q&&(q.id??i)<A.capacity(mode)&&A.teamHeroTaken(mode,rows,q.id??i,q.fantomPossession?.base.hero??q.hero));
A.teamBotPool=(bans=[])=>A.heroes.map(h=>h.id).filter(id=>A.botHero(id)&&!bans.includes(id));
A.teamFallback=(mode,rows,slot,bans=[])=>{
 const legal=A.teamBotPool(bans).filter(id=>!A.teamHeroTaken(mode,rows,slot,id));
 return legal.find(id=>!A.ownerControls?.blocked?.includes(id))??legal[0];
};
A.teamLoan=(h,hero)=>({...h,hero,skin:0,evolved:false,trial701:null,level:1,gange:false,hasGear:false,talent:0,gadget:0,secretEntitlement:false,rankEntitlement901:false});
// Balance the generated bot roster once per actual match. Match-only levels
// and one possible evolution; inventory, training and the human records stay
// untouched. Existing ranked equalization and scripted/practice rules remain.
A.balanceBots803=(s,options={},random=Math.random)=>{
 if(s.practice||options.teamPractice||options.story||options.practiceMatch||s.mode===17)return null;
 const humans=s.players.filter(p=>!p.bot),bots=s.players.filter(p=>p.bot);
 if(!humans.length||!bots.length)return null;
 const levels=humans.map(p=>Number.isInteger(p.level)?A.clamp(p.level,1,11):1);
 const shuffle=list=>{const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 // Use a full shuffled human-level multiset for every full opponent group.
 // Smaller groups share a shuffled remainder bag, maintaining the overall
 // distribution across solo/duo/trio survival without clustering high levels.
 const groups=new Map();for(const p of bots){if(!groups.has(p.team))groups.set(p.team,[]);groups.get(p.team).push(p)}
 let remainder=[];const take=()=>{if(!remainder.length)remainder=shuffle(levels);return remainder.pop()};
 for(const group of groups.values()){
   const assigned=[];
   while(assigned.length+levels.length<=group.length)assigned.push(...shuffle(levels));
   while(assigned.length<group.length)assigned.push(take());
   shuffle(assigned).forEach((level,i)=>{const p=group[i];p.level=level;p.max=p.hp=Math.round(A.heroes[p.hero].hp*(1+(level-1)*.035));p.evolved=false;delete p.trait701});
 }
 // One roll per match, not per NPC. Prefer a purely AI opponent team;
 // in mixed human-vs-human rooms, the lowest human seat defines the opposing
 // side. A low-level character can evolve: the real restriction is six
 // fragments and an eligible Xunk, not level eleven; bots borrow the form.
 const lead=humans[0],humanTeams=new Set(humans.map(p=>p.team));
 const opponents=bots.filter(p=>!A.keeper904(p)&&p.team!==lead.team&&A.botHero(p.hero)&&!!A.evoForms?.[p.hero]);
 const pure=opponents.filter(p=>!humanTeams.has(p.team)),eligible=pure.length?pure:opponents;
 if(!eligible.length)return null;
 if(random()>=.20)return null;
 const chosen=eligible[Math.floor(random()*eligible.length)];chosen.evolved=true;chosen.trait701={};
 return chosen.id;
};
A.create=(mode=0,map=0,humans=[],practice=false,day=A.day(),bans=[],options={})=>{
 if(mode===16)map=12
 else if(map===12)map=0
 const s={...A.bounds(mode),ribbons:[],mode,rotation:mode===16?Math.floor(Math.random()*30):mode===7?Math.floor(Math.random()*3):0,map,day,practice,t:0,left:practice?999:A.survival(mode)?90:mode===3?55:120,players:[],storms:[],clones:[],shots:[],drops:[],doors:[],round:1,breakTime:0,score:[0,0],hold:[0,0],tileTime:4,ball:{x:0,z:0,vx:0,vz:0,owner:-1,y:.51,vy:0,air803:false},radius:38,fx:[],winner:null,seq:0}
 if(A.large(mode)){s.left=155;s.radius=116}
 if(A.powerMode(mode)&&!practice){
   const plan=A.largeLayout800(s.map,mode);s.walls=plan.walls;s.bushes=plan.bushes;s.boxes=[];s.cubes=[];
   // RVM boxes remain randomized, and use the actual new spawn positions.
   const spawns=A.survivalSeats800(mode),point=()=>({x:(Math.random()*2-1)*85,z:(Math.random()*2-1)*58});
   const free=q=>!spawns.some(v=>A.dist(v,q)<5)&&!A.solid(s,q.x,q.z,2);
   for(let i=0;i<65;i++){const q=point();if(free(q)&&!s.boxes.some(v=>A.dist(v,q)<2))s.boxes.push({...q,id:1000000+(++s.seq),hp:4500,max:4500,team:-1,box:true});}
 }

 const count=practice?2:A.matchCapacity904(mode)
 const legal=A.teamBotPool(bans),roster=legal.filter(id=>!A.ownerControls?.blocked?.includes(id))
 // Reserve valid human picks for each team before any bot is appointed. Preserve
 // the earliest selection; repair only impossible/legacy duplicated rosters.
 const assigned=Array(count).fill(null),humanRoster=Array(count).fill(null)
 for(let id=0;id<count;id++){
   let h=humans[id];if(!h||mode===17&&id>=5||mode===2&&id>=6)continue
   const localRankTrial=practice===true&&id===0&&mode===3&&options.rankTrial902===true&&typeof rankTrial902==='function'&&rankTrial902(h.hero);
   if((!A.canJoinHero(h)&&!localRankTrial)||bans.includes(h.hero)||A.teamHeroTaken(mode,assigned,id,h.hero))continue;
   humanRoster[id]=h;assigned[id]={id,hero:h.hero}
 }
 for(let id=0;id<count;id++){
   if(humanRoster[id]||!humans[id]||mode===17&&id>=5||mode===2&&id>=6)continue;
   const h=A.teamLoan(humans[id],A.teamFallback(mode,assigned,id,bans));humanRoster[id]=h;assigned[id]={id,hero:h.hero};
 }
 const previous=A.previousBotHeroes||new Set(),current=new Set()
 const pick=(id,preferred)=>{
   const available=legal.filter(hero=>!A.teamHeroTaken(mode,assigned,id,hero))
   const allowed=available.filter(hero=>roster.includes(hero))
   const choices=allowed.length?allowed:available
   if(choices.includes(preferred))return preferred
   const varied=choices.filter(hero=>!previous.has(hero))
   // deterministic fallback if the owner's allowed pool cannot fill the team.
   if(!allowed.length)return choices[0]
   const candidates=varied.length?varied:choices
   return candidates[Math.floor(Math.random()*candidates.length)]
 }

 for(let id=0;id<count;id++){
   let h=humanRoster[id],hero=h?.hero
   if(mode===17&&id>=5){h=null;hero=id===5?1:[1,13,3][id%3]}
   if(!h&&mode===12&&id>=3)hero=[16,14,3][id-3]
   if(!h){
     hero=mode===2&&id>=6?([1,30,0,3,5,13,19,24].find(n=>roster.includes(n)&&!A.teamHeroTaken(mode,assigned,id,n))??pick(id,hero)):pick(id,hero);assigned[id]={id,hero};current.add(hero)
   }
   let p={id,entry:h?.entry||0,team:A.team(mode,id),revive:0,down:0,name:h?.name||(mode===16&&A.ruinNames[id])||(['Nina','Leo','Zig','Milo','Jade','Bento'][id]||'Bot '+(id+1)),bot:!h||options.botSeats?.includes(id)===true,rankEntitlement901:A.isRankHero901(hero)&&h?.rankEntitlement901===true,secretEntitlement:A.isSecretHero(hero)&&h?.secretEntitlement===true,evolved:h?.evolved===true&&!!A.evoForms[hero],gange:practice||h?.gange===true,hasGear:practice||h?.hasGear===true,hero,skin:h?.skin||0,emote:h?.emote||'star',effect:h?.effect||0,kills:0,deaths:0,max:A.heroes[hero].hp,ult:7,energy:0,armed:false,casts:0,mood:0}
   p.level=A.clamp(h?.level||1,1,11);p.max=Math.round(p.max*(1+(p.level-1)*.035))
   Object.assign(p,{talent:h?.talent||0,gadget:h?.gadget||0,gear:0,charge:0,damage:0,healing:0})
   if(mode===2&&!practice&&id>=6){p.goalkeeper904=true;p.name=p.team?'Goleiro Vermelho':'Goleiro Azul';p.bot=true;p.evolved=false;p.gange=false;p.hasGear=false;}
   A.spawn(s,p);s.players.push(p)
 }
 if(!practice)A.previousBotHeroes=current
 A.balanceBots803(s,options)
 A.prepareMode(s);A.initExpansion(s);s.left=mode===17?0:mode===2?300:120;s.footballPhase="regular";if(mode===18)A.initVaults(s)
 A.initLoot67(s)
 return s
}
A.fantomCanPhase=p=>p.hero===A.fantomId||p.hero===A.collectorId&&p.collectorEssence?.hero===A.fantomId&&!p.fantomPossession;
A.move=(s,p,dx,dz,r=.48)=>{
 if(p.vault||p.box||p.pulsoFarol||p.dedeBody909||p.footballKnock911||s.mode===25&&s.defFootball804?.setPiece?.type==='throwIn'&&s.defFootball804.setPiece.taker===p.id&&s.ball.owner===p.id)return;
 let x=A.clamp(p.x+dx,-s.W+r,s.W-r),z=A.clamp(p.z+dz,-s.H+r,s.H-r)
 if(A.fantomCanPhase(p)||p.flight||!A.solid(s,x,p.z,r))p.x=x
 if(A.fantomCanPhase(p)||p.flight||!A.solid(s,p.x,z,r))p.z=z
 A.keeperConfine904(s,p);
}
A.prepareMode=s=>{
 const point=(x,z)=>{
   for(let r=0;r<=4;r+=.5)for(let i=0;i<12;i++){
     const a=x+Math.cos(i*Math.PI/6)*r,b=z+Math.sin(i*Math.PI/6)*r
     if(Math.abs(b)<s.H-.7&&Math.abs(a)<s.W-.7&&!A.blocked(s.map,a,b,.7))return {x:a,z:b}
   }
   return {x:0,z:0}
 }
 s.spots=[[0,0],[-6,6],[7,-6],[0,8.5],[-8,-5],[8,5],[0,-8.5],[-9,0],[9,0]].map(([x,z])=>point(x*A.scaleX,z*A.scaleZ))
 s.target=s.spots[0];s.nextPulse=9
 s.bases=[{x:-28,z:0},{x:28,z:0}]
 s.pair=[s.spots[1],s.spots[2]]
 if(s.mode===4){
   s.tiles=[]
   for(let x of [-15,-9,-3,3,9,15])for(let z of [-8,-2.3,2.3,8])s.tiles.push({...point(x*A.scaleX,z*A.scaleZ),owner:-1})
 }
}
A.buildDoors=(s,p,boost=false)=>{
 const span=boost?2:1,extent=2*span+1
 const across=Math.abs(Math.cos(p.angle))>=Math.abs(Math.sin(p.angle))
 const direction=Math.sign(across?Math.cos(p.angle):Math.sin(p.angle))
 const x=A.clamp(p.x+(across?2.25*direction:0),-s.W+(across?.28:extent),s.W-(across?.28:extent))
 const z=A.clamp(p.z+(across?0:2.25*direction),-s.H+(across?extent:.28),s.H-(across?extent:.28))
 for(let i=-span;i<=span;i++){
   const b={id:++s.seq,owner:p.id,team:p.team,center:i===0,life:boost?8:5,duration:boost?8:5,x:x+(across?0:i*2),z:z+(across?i*2:0),w:across?.48:2,h:across?2:.48}
   s.doors.push(b);A.fx(s,b,'#4bffff')
 }
 // Move anyone caught in the new barrier onto the nearest walkable side.
 for(const v of [...s.players,...(s.mode===2?[s.ball]:[])]){
   const r=v===s.ball?.25:.48
   if(v.dead||v.flight||!A.solid(s,v.x,v.z,r))continue
   search:for(let d=.25;d<=5;d+=.25)for(let j=0;j<16;j++){
     let a=v.x+d*Math.cos(j*Math.PI/8),b=v.z+d*Math.sin(j*Math.PI/8)
     if(Math.abs(a)<s.W-r&&Math.abs(b)<s.H-r&&!A.solid(s,a,b,r)){v.x=a;v.z=b;break search}
   }
 }
}
A.passTarget=(s,p,angle)=>{
 const rank=v=>Math.cos(Math.atan2(v.z-p.z,v.x-p.x)-angle)*4-A.dist(v,p)*.06+(A.clear(s,p,v,.26)?2:0)
 return s.players.filter(v=>v.team===p.team&&v.id!==p.id&&!v.dedeSpecter909&&!v.bench&&!v.dead&&!v.flight&&!v.bag&&!(v.snFlightUntil>s.t)).sort((a,b)=>rank(b)-rank(a))[0]
}
// Estimate the intercept with a moving teammate under the ball's drag.
A.passPoint=(s,p,mate)=>{
 const d=A.dist(p,mate),speed=Math.min(38,10+1.65*d)
 const t=Math.min(.65,-Math.log(Math.max(.1,1-1.26*d/speed))/1.26)
 const point={x:A.clamp(mate.x+(mate.vx||0)*t,-s.W+.5,s.W-.5),z:A.clamp(mate.z+(mate.vz||0)*t,-s.H+.5,s.H-.5)}
 const q=A.clear(s,p,point,.26)&&!A.solid(s,point.x,point.z,.26)?point:mate
 return {x:q.x,z:q.z,speed}
}
A.droneHit=(s,p)=>{
 if(s.mode!==9||s.droneWait>0)return
 A.credit611(p);s.score[p.team]++;A.fx(s,s.target,'#ffce45',2)
 s.droneWait=.65
 const n=s.score[0]+s.score[1]
 s.target=s.spots[(n*4)%s.spots.length]
}

A.land=(s,p)=>{
 if(A.fantomCanPhase(p))return;
 if(!A.solid(s,p.x,p.z,.48))return
 for(let d=.16;d<12;d+=.16)for(let i=0;i<32;i++){
   const x=p.x+d*Math.cos(i*Math.PI/16),z=p.z+d*Math.sin(i*Math.PI/16)
   if(Math.abs(x)<s.W-.48&&Math.abs(z)<s.H-.48&&!A.solid(s,x,z,.48)){
     p.x=x;p.z=z;return
   }
 }
}

