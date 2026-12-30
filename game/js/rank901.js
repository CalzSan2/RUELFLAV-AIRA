'use strict';
// Ranked has its own seasonal ledger. Existing ladder is migrated once, with
// no inventory reset. Receipts are persisted in the same account profile.
(()=>{
 const goals=Object.freeze([0,500,1000,2000,3000,4000,5000]);
 A.divisions=Object.freeze(['Bronze','Prata','Ouro','Diamante','Mítico','Lendário','Campeão']);
 A.divisionGoals901=goals;
 const safe=(n,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=0?Math.min(n,max):0;
 A.division=p=>goals.reduce((n,g,i)=>safe(p.ladder,5000)>=g?i:n,0);
 // A new exclusive Xunk is explicitly configured for its release season only.
 // Never recycle a past exclusive or present an unimplemented hero.
 A.rankSeasonHeroes901=Object.freeze({1:41});
 A.isRankHero901=id=>!!A.heroes[id]?.rankOnly901||Object.values(A.rankSeasonHeroes901).includes(id);
 A.rankMilestones901=Object.freeze([
  {id:'prata',name:'Prata',goal:500,xp:500},
  {id:'ouro',name:'Ouro',goal:1000,chests:2},
  {id:'diamante',name:'Diamante',goal:2000,xp:1200},
  {id:'mitico',name:'Mítico',goal:3000,chests:4},
  {id:'lendario',name:'Lendário',goal:4000,gems:200},
  {id:'campeao',name:'Campeão',goal:5000,hero:41,rewardKey:'hero:41'}
 ].map(Object.freeze));
 const own=(p,id)=>Array.isArray(p?.items)&&p.items.includes('hero:'+id);
 const knownReward=season=>{const id=A.rankSeasonHeroes901[season];return Number.isInteger(id)&&A.heroes[id]&&A.isRankHero901(id)?id:null;};
 const rowsFor=season=>A.rankMilestones901.map(m=>{
  if(m.id!=='campeao')return m;
  const hero=knownReward(season);
  return {...m,hero,rewardKey:hero==null?null:'hero:'+hero,unavailable:hero==null};
 });
 const ids=new Set(A.rankMilestones901.map(m=>m.id));
 function normalize(row,points=0){
  row=row&&typeof row==='object'?row:{};
  const claims=Array.isArray(row.claims)?[...new Set(row.claims.filter(id=>ids.has(id)))]:[];
  const resultIds=Array.isArray(row.results)?[...new Set(row.results.filter(id=>typeof id==='string'&&/^[\w-]{12,80}$/.test(id)))].slice(-512):[];
  return {...row,points:safe(points,5000),best:Math.max(safe(row.best,5000),safe(points,5000)),claims,results:resultIds};
 }
 function credit(p,row,m){
  if(row.best<m.goal||row.claims.includes(m.id)||m.unavailable||m.hero!=null&&!A.isRankHero901(m.hero))return false;
  if(m.hero!=null&&!Array.isArray(p.items))return false;
  for(const [f,n] of [['xp',m.xp],['passXP',m.xp],['ruinChests',m.chests],['gems',m.gems]])if(n){
   const value=safe(p[f]);if(!Number.isSafeInteger(value+n))return false;
  }
  for(const [f,n] of [['xp',m.xp],['passXP',m.xp],['ruinChests',m.chests],['gems',m.gems]])if(n)p[f]=safe(p[f])+n;
  if(m.hero!=null&&!own(p,m.hero))p.items.push('hero:'+m.hero);
  row.claims.push(m.id);
  return m;
 }
 A.rankEnsure901=(p,now=Date.now())=>{
  const season=A.calendar(now).period;
  let d=p.rank901;
  if(!d||!Number.isSafeInteger(d.season)||d.season<1||!d.seasons||typeof d.seasons!=='object'){
   const original=safe(p.ladder);
   d=p.rank901={version:1,season,seasons:{},legacyLadder:original};
   p.ladder=Math.min(5000,original);
   d.seasons[season]=normalize(null,p.ladder);
  }
  // A backward clock never reopens archived rewards or resets a newer season.
  if(season>d.season){
   const old=d.seasons[d.season]=normalize(d.seasons[d.season],safe(p.ladder,5000));
   for(const m of rowsFor(d.season))credit(p,old,m);
   old.closed=true;d.season=season;p.ladder=0;
   d.seasons[season]=normalize(d.seasons[season],0);
  }
  p.ladder=safe(p.ladder,5000);
  const row=d.seasons[d.season]=normalize(d.seasons[d.season],p.ladder);
  return {d,row};
 };
 A.rankTrack901=(p,now=Date.now())=>{
  const {d,row}=A.rankEnsure901(p,now);
  const rows=rowsFor(d.season).map(m=>({...m,claimed:row.claims.includes(m.id),available:row.best>=m.goal&&!row.claims.includes(m.id)&&!m.unavailable}));
  return {season:d.season,points:p.ladder,best:row.best,rows,next:rows.find(m=>!m.claimed&&!m.available&&!m.unavailable)||null,rewardAvailable:rows.some(m=>m.available)};
 };
 A.claimRank901=(p,id,now=Date.now())=>{
  if(typeof id!=='string'||!ids.has(id))return false;
  const {d,row}=A.rankEnsure901(p,now),m=rowsFor(d.season).find(x=>x.id===id);
  return m?credit(p,row,m):false;
 };
 const oldRoll=A.roll;
 A.roll=(p,now=Date.now())=>{A.rankEnsure901(p,now);return oldRoll(p,now)};
 A.rankId901=()=>globalThis.crypto?.randomUUID?.()||('rank-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2));
 const oldAward=A.award,seen=new WeakMap();
 A.award=(p,s,v)=>{
  if(!s?.ranked)return oldAward(p,s,v);
  const score=s.series?.score;
  if(s.practice||s.teamPractice||!v||v.bot||v.bench||!A.activeRankedMode(s.mode)||![0,1].includes(s.winner)||!Array.isArray(score)||score.length!==2||score[s.winner]!==2||!Number.isInteger(score[1-s.winner])||score[1-s.winner]<0||score[1-s.winner]>1)return {mastery:0,delta:0};
  const {row}=A.rankEnsure901(p),id=s.series.rankId901;
  const set=seen.get(s)||new WeakSet();seen.set(s,set);
  if(set.has(p)||typeof id==='string'&&row.results.includes(id))return {mastery:0,delta:0};
  set.add(p);
  if(typeof id==='string'&&/^[\w-]{12,80}$/.test(id)){row.results.push(id);if(row.results.length>512)row.results.shift();}
  const before=p.ladder,result=oldAward(p,s,v);
  p.ladder=safe(p.ladder,5000);row.points=p.ladder;row.best=Math.max(row.best,p.ladder);
  return {...result,delta:p.ladder-before};
 };
 const oldCanUse=A.canUseHero,oldJoin=A.canJoinHero,oldBot=A.botHero;
 A.canUseHero=(p,id)=>oldCanUse(p,id)&&(!A.isRankHero901(id)||own(p,id));
 A.canJoinHero=(m,id=m?.hero)=>oldJoin(m,id)&&(!A.isRankHero901(id)||m?.rankEntitlement901===true);
 A.botHero=id=>oldBot(id)&&!A.isRankHero901(id);
 const oldGive=A.give;
 A.give=(p,key)=>/^hero:\d+$/.test(String(key))&&A.isRankHero901(+String(key).split(':')[1])?false:oldGive(p,key);
 const oldPack=A.sortepPack;
 A.sortepPack=(p,id)=>A.isRankHero901(id)?null:oldPack(p,id);
})();
