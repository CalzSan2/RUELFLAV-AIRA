'use strict';
// Attack quick-aim chooses a real, visible, useful target. Manual aiming and
// contextual football/basketball passes use their original paths.
(()=>{
 A.basicHealsAllies920=p=>p.hero===7||p.hero===31&&A.pulsoHero?.(31)||p.hero===A.carretelId;
 A.quickTarget920=(s,me,groundAim=false)=>{
   if(!s||!me||me.dead)return null;
   const real=p=>p&&p!==me&&p.id!==me.id&&!p.dedeSpecter909&&!p.dead&&!p.flight&&!p.bag&&!p.bench&&!(p.snFlightUntil>s.t)&&!(p.snGhostUntil>s.t)&&A.canSee(me,p);
   const dist=p=>A.dist(me,p),range=A.form(me).range;
   const foes=[...s.players,...(s.clones||[]).filter(p=>p.dedeBody909)].filter(p=>real(p)&&p.team!==me.team&&!A.brothers(me,p));
   const allies=A.basicHealsAllies920(me)?s.players.filter(p=>real(p)&&p.team===me.team&&!p.poison&&p.hp<p.max-1e-8&&dist(p)<=range+.45):[];
   const boxes=A.powerMode(s.mode)?(s.boxes||[]).filter(p=>p&&!p.dead&&p.hp>0&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&(!A.voidSame||A.voidSame(me,p))):[];
   const targets=[...foes,...allies,...boxes].filter(p=>Number.isFinite(dist(p)));
   const order=(a,b)=>dist(a)-dist(b)||Number(a.team===me.team)-Number(b.team===me.team)||a.id-b.id;
   // Direct throws and healing shots should not lock through a wall; lob
   // trajectories can select a ground point just like the normal quick aim.
   const clear=p=>groundAim||A.attackClear(s,me,p,.14,me.team);
   const notProtected=p=>p.team===me.team||p.box||!p.shield&&!p.spawnShield&&!p.dash;
   const useful=targets.filter(p=>notProtected(p)&&clear(p)&&dist(p)<=range+(p.box?.8:.45)).sort(order);
   if(useful.length)return useful[0];
   const accessible=targets.filter(p=>notProtected(p)&&clear(p)).sort(order);
   if(accessible.length)return accessible[0];
   return [...foes,...boxes].sort(order)[0]||null;
 };
})();
