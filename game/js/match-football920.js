'use strict';
// Match-local, authoritative football statistics. Never inspect hidden input,
// simulate a future command or conflate combat damage/objectives with football.
(()=>{
 const keys=['goals','assists','shots','shotsOn','shotsOff','shotsBlocked','passes','passesCompleted','fouls','saves','headers'],data=new WeakMap();
 const mode=s=>s?.mode===2||s?.mode===25;
 A.matchFootballStats920=p=>{const v=p.matchStats920??={};for(const k of keys)if(!Number.isFinite(v[k]))v[k]=0;return v;};
 const state=s=>{let v=data.get(s);if(!v){v={action:null,assist:null};data.set(s,v)}return v;};
 const dir=(s,team)=>s.mode===25?A.footballDirection804(s,team):team?-1:1;
 const add=(p,k)=>{if(p)A.matchFootballStats920(p)[k]++;};
 const player=(s,id)=>s.players.find(p=>p.id===id);
 function outcome(s,a,value){
   if(!a?.countedShot||a.result===value)return;
   const p=player(s,a.id);if(!p)return;
   if(a.result==='off'&&value==='on'){const v=A.matchFootballStats920(p);v.shotsOff=Math.max(0,v.shotsOff-1);}
   else if(a.result)return;
   add(p,value==='on'?'shotsOn':value==='blocked'?'shotsBlocked':'shotsOff');a.result=value;
 }
 // Use already observed ball motion at the interception, including actual
 // drag/height and current end of the pitch; no future player input.
 function towardMouth(s,a,b=s.ball){
   const x=a.dir*s.W,delta=(x-b.x)*a.dir,v=b.vx*a.dir;
   if(!Number.isFinite(v)||v<=.01||delta<-.30)return false;
   const drag=s.mode===25?(b.air803?.45:1.03):(b.air803?.48:1.26);
   if(delta>0&&v<=drag*delta)return false;
   const t=delta<=0?0:-Math.log(Math.max(.001,1-drag*delta/v))/drag;
   const z=b.z+(b.vz||0)*(delta/v);
   const y=b.air803?Math.max(.51,(b.y||.51)+(b.vy||0)*t-9*t*t):.51;
   const mouth=s.mode===25?A.footballGoal804:A.footballGoal904,half=s.mode===25?mouth.halfWidth-.22:mouth.scoreHalfWidth;
   return Math.abs(z)<half&&y+.22<mouth.height;
 }
 A.matchFootballRelease920=(s,p,kind,mate=null)=>{
   if(!mode(s)||!p)return;
   const q=state(s),old=q.action;
   // Redirecting a shot by a different player ends the previous unresolved
   // attempt without guessing whether a defender's block was on target.
   if(old?.id!==p.id&&q.assist?.receiver!==p.id)q.assist=null;
   const a={id:p.id,team:p.team,kind,receiver:mate?.id??null,dir:dir(s,p.team),at:s.t,countedShot:false,result:null};
   if(kind==='pass'){add(p,'passes');q.assist=null;}
   else if(kind==='header'){if(old?.kind==='pass'&&old.team===p.team&&old.id!==p.id){add(player(s,old.id),'passesCompleted');q.assist={passer:old.id,receiver:p.id,team:p.team};}else if(old?.countedShot&&old.team!==p.team)outcome(s,old,'blocked');add(p,'headers');if(towardMouth(s,a)){add(p,'shots');a.countedShot=true;}}
   else if(kind==='shot'){add(p,'shots');a.countedShot=true;}
   q.action=a;
 };
 A.matchFootballTouch920=(s,p,keeper=false,at=null)=>{
   if(!mode(s)||!p)return;const q=state(s),a=q.action;
   if(a?.kind==='pass'&&a.id!==p.id&&a.team===p.team){
     add(player(s,a.id),'passesCompleted');q.assist={passer:a.id,receiver:p.id,team:p.team};
   }else if(a?.countedShot&&a.id!==p.id&&a.team!==p.team&&keeper&&towardMouth(s,a,at?{...s.ball,...at}:s.ball)){
     outcome(s,a,'on');add(p,'saves');q.assist=null;
   }else if(a?.countedShot&&a.id!==p.id&&a.team!==p.team&&!keeper&&Math.hypot(s.ball.vx||0,s.ball.vz||0)>1){outcome(s,a,'blocked');q.assist=null;}else if(q.assist?.receiver!==p.id||!a||a.kind!=='shot')q.assist=null;
   q.action=null;
 };
 A.matchFootballGoal920=(s,p,team)=>{
   if(!mode(s))return;const q=state(s),a=q.action,assist=q.assist;
   if(p&&p.team===team){add(p,'goals');if(a?.id===p.id){if(!a.countedShot){add(p,'shots');a.countedShot=true;}outcome(s,a,'on');}
     // A completed pass must be the possession that produced the goal.
     if(assist&&assist.team===team&&assist.receiver===p.id&&assist.passer!==p.id)add(player(s,assist.passer),'assists');
   }
   q.action=null;q.assist=null;
 };
 A.matchFootballOff920=(s,side=null)=>{if(!mode(s))return;const a=state(s).action;if(a?.countedShot&&(side==null||side===a.dir))outcome(s,a,'off');};
 A.matchFootballReset920=s=>{if(mode(s)){const q=state(s);q.action=null;q.assist=null;}};
 A.matchFootballFoul920=(s,attacker)=>{if(s?.mode===25&&attacker)add(attacker,'fouls');};
 A.matchFootballPenalty920=(s,q,goal,note)=>{
   if(s?.mode!==25||!q.single804||/TEMPO/i.test(note))return;
   const p=player(s,q.shooter);add(p,'shots');
   if(goal){add(p,'goals');add(p,'shotsOn');}else if(/defe/i.test(note)){add(p,'shotsOn');add(player(s,q.keeper),'saves');}else if(/fora/i.test(note))add(p,'shotsOff');
   A.matchFootballReset920(s);
 };
 const create=A.create;
 A.create=(...args)=>{const s=create(...args);if(mode(s))for(const p of s.players)A.matchFootballStats920(p);return s;};
 const step=A.step;
 A.step=(s,inputs,dt)=>{
   const result=step(s,inputs,dt);
   if(mode(s)&&s.ball.owner<0){const a=state(s).action,b=s.ball;if(a?.countedShot&&s.t-a.at>.8&&!b.air803&&Math.hypot(b.vx||0,b.vz||0)<.25)outcome(s,a,'off');}
   return result;
 };
})();
