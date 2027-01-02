'use strict';
// Bola Explosiva 3×3 only. Header uses the authoritative ball position and
// the attack input; it never captures the ball, consumes FIX or changes 11×11.
(()=>{
 const radius=1.50,minY=1.12,maxY=3.05,cooldown=.75,chainLock=.16;
 const live=s=>s?.mode===2&&s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&!s.countdown;
 const alive=(s,p)=>p&&s.players.includes(p)&&!p.dead&&!p.bench&&!p.bag&&!p.stun&&!p.dash&&!p.flight&&!p.sinalFlight&&!p.dedeSpecter909&&!p.voidPhase&&!p.footballKnock911&&p.fantomHostBy==null&&!p.fantomPossession&&!(p.snFlightUntil>s.t)&&!(p.snGhostUntil>s.t)&&!(p.snAttackLock>s.t)&&!(p.snTrapUntil>s.t)&&!A.fumActive?.(p)&&!A.keeper904?.(p);
 A.footballHeadCan920=(s,p)=>{
  const b=s?.ball;
  if(!live(s)||!alive(s,p)||!b||b.owner!==-1||!b.air803||!Number.isFinite(b.y)||b.y<minY||b.y>maxY||A.dist(p,b)>radius||p.headerUntil920>s.t)return false;
  // Prevent repeated same-frame contact by overlapping players, and never
  // permit the previous kicker to head his own recent aerial touch.
  if(Number.isFinite(b.headerAt920)&&s.t-b.headerAt920<chainLock-1e-8)return false;
  if(b.sender===p.id&&(b.lock??0)>-.13)return false;
  return A.clear(s,p,b,.10);
 };
 const press=u=>u&&!(u.special||u.pass||u.footballHold)&&((u.fireClicks906!=null)?u.fireClicks906>0:!!u.fire);
 A.footballHeader920=(s,p,u)=>{
  if(!press(u)||!A.footballHeadCan920(s,p))return false;
  const b=s.ball,a=Number.isFinite(u.a)?Math.atan2(Math.sin(u.a),Math.cos(u.a)):p.angle||0,
   speed=29,vy=A.clamp((b.vy||0)*.19,-3.4,.65);
  // Start just into the upward motion, since the contact has occurred at a
  // valid head height already. The native jump arc remains authoritative.
  p.jumpAt=s.t-.13;p.footballHeaderAt920=s.t;p.headerUntil920=s.t+cooldown;p.footballHeaderDir920=a;
  p.footballHeaderContact920={x:b.x,z:b.z,y:b.y};
  p.angle=a;p.cd=Math.max(p.cd||0,.28);p.casting=.22;p.spawnShield=0;p.revealUntil=s.t+2;p.hidden=!!p.inBush;
  p.passBlock=false;p.queued=null;p.footballCharge803=0;
  // Keep exact ball coordinates and altitude; change only its velocity.
  Object.assign(b,{owner:-1,sender:p.id,meyPassReceiver:null,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,vy,air803:true,lock:.20,headerAt920:s.t});
  A.fx(s,b,'#fff1a0',.76);const effect=s.fx.at(-1);if(effect)Object.assign(effect,{footballHeader920:true,y:b.y,time:.30});
  A.matchFootballRelease920?.(s,p,'header');A.audioEvent803?.(s,'kick',p,{x:b.x,z:b.z,variant:'header'});
  return true;
 };
 // Runs before the usual hero attack in act(). The original mode-25 sports
 // handler and all other game modes are called unchanged.
 const sportsAct=A.sportsAct;
 A.sportsAct=(s,p,u,dt)=>A.footballHeader920(s,p,u)||sportsAct(s,p,u,dt);
 // An AI footballer can direct the header toward goal, or forward to a
 // teammate if too far away. This remains a real input and passes the same
 // reach/cooldown/wall checks as a human.
 A.footballHeaderAI920=(s,p,u={})=>{
  if(!p?.bot||!A.footballHeadCan920(s,p))return u;
  const sign=p.team?-1:1,goal={x:sign*(s.W+.15),z:A.clamp(-p.z*.13,-2.45,2.45)};
  const mate=s.players.filter(v=>v!==p&&v.team===p.team&&!v.dead&&!v.bench&&!v.bag&&!v.flight&&!A.keeper904?.(v)&&sign*(v.x-p.x)>1.2&&A.dist(v,p)<19&&A.clear(s,p,v,.14)).sort((a,b)=>sign*(b.x-a.x)||A.dist(a,p)-A.dist(b,p))[0];
  const point=A.dist(s.ball,goal)<20||!mate?goal:mate;
  return {...u,x:0,z:0,dodge:false,fire:true,special:false,pass:false,footballHold:false,a:Math.atan2(point.z-s.ball.z,point.x-s.ball.x)};
 };
 const spawn=A.spawn;
 A.spawn=(s,p)=>{if(s?.mode===2){delete p.footballHeaderAt920;delete p.headerUntil920;delete p.footballHeaderDir920;delete p.footballHeaderContact920;}return spawn(s,p);};
 A.footballHeadHud920=(s,p)=>{
  if(s?.mode!==2||p?.dead)return null;
  if(Number.isFinite(p?.footballHeaderAt920)&&s.t-p.footballHeaderAt920>=0&&s.t-p.footballHeaderAt920<.58)return 'CABEÇADA!';
  return A.footballHeadCan920(s,p)?'CABEÇADA • Ataque para direcionar a bola':null;
 };
 // Render-only pose and impact: short wind-up, forceful forward nod, stretch,
 // sparkling contact and speed dashes. All actual motion is native jump physics.
 A.footballHeaderPose920=(s,p,o,object,t=s.t)=>{
  if(!o||s?.mode!==2)return;
  const at=p.footballHeaderAt920,age=Number.isFinite(at)?t-at:99;
  if(age<0||age>.56){
   if(o.headerPose920){if(o.head&&Math.abs(o.head.rotation.x-o.headerPose920.last)<1e-4)o.head.rotation.x=o.headerPose920.base;delete o.headerPose920;}
   return;
  }
  const k=A.clamp(age/.56,0,1),wind=Math.max(0,1-age/.09),strike=Math.sin(Math.PI*A.clamp((age-.015)/.26,0,1)),settle=Math.sin(Math.PI*A.clamp((age-.22)/.34,0,1));
  o.a.rotation.y=Math.PI/2-(p.footballHeaderDir920??p.angle);
  o.a.rotation.x=-.20*wind+.32*strike-.07*settle;
  o.a.scale.y*=1+.10*strike-.08*settle;o.a.scale.x*=1-.04*strike+.05*settle;
  if(o.head){
   if(!o.headerPose920)o.headerPose920={base:o.head.rotation.x,last:o.head.rotation.x};
   const x=o.headerPose920.base-.28*wind+.46*strike-.09*settle;o.head.rotation.x=x;o.headerPose920.last=x;
  }
  const contact=p.footballHeaderContact920;
  if(!contact||typeof object!=='function'||age>.30)return;
  const a=p.footballHeaderDir920??p.angle,f=A.clamp(age/.30,0,1),grow=.25+1.25*f,fade=Math.max(.05,1-f),n=typeof settings!=='undefined'&&settings.quality==='Baixa'?4:7;
  for(let i=0;i<n;i++){
   const q=i*Math.PI*2/n,side=Math.cos(q),y=contact.y+Math.sin(q)*grow*.68,x=contact.x-Math.sin(a)*side*grow,z=contact.z+Math.cos(a)*side*grow;
   const star=object('header920-star-'+p.id+':'+i,'gem',i%2?'#fffad3':'#ffcf72',x,y,z,.20*fade,true);
   star.rotation.y=t*9+i;star.rotation.z=t*5+i;star.scale.y*=1.45;
  }
  for(let i=0;i<3;i++){
   const back=.16+.50*i+.32*f,side=(i-1)*.12;
   const line=object('header920-dash-'+p.id+':'+i,'box','#fff1ac',contact.x-Math.cos(a)*back+Math.sin(a)*side,contact.y+.07,contact.z-Math.sin(a)*back-Math.cos(a)*side,.17*fade,true);
   line.scale.set(.10*fade,.055*fade,.45*fade);line.rotation.y=Math.PI/2-a;
  }
 };
})();
