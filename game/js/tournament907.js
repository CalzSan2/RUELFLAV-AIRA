'use strict';
(()=>{
const teams=['RVM Strike','Falcões de Neon','Trovão Celeste','Bastião Rubro','Vortex City','Aurora FC','Lobos do Eclipse','Titãs de Cristal','Dragões de Bronze','Estrelas do Vale','Fênix Lunar','Raios do Norte','Boreal United','Sombra Azul','Tempestade Real','Vanguarda Solar','Atlético Zenith','Panteras de Jade','Chamas do Deserto','Guardas do Aço','Nexus Relâmpago','Rivais do Abismo','Ciclone Azul','Orbe Dourado','Capivaras Atômicas','Picos do Eco','Bravos do Cosmos','Nova Legião','Imperiais do Além','Corvos Carmesim','Dinastia Verde','Águias do Horizonte'];
const palette=['#16b8f0','#e53959','#8b63ff','#ff7936','#20c56a','#e9ae38','#7954ce','#e94e40','#b69a3e','#ed5757','#935ce5','#f0a42b','#3959bd','#ef427f','#779340','#ff6e22'];
const stages=['Fase de grupos • Rodada 1','Fase de grupos • Rodada 2','Fase de grupos • Rodada 3','Oitavas de final','Quartas de final','Semifinal','Final'];
const copy=x=>JSON.parse(JSON.stringify(x)),int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b,idOK=id=>typeof id==='string'&&/^[a-f0-9]{24,36}$/i.test(id);
const hash=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const random=(id,a,b,round)=>{const q=hash(id+':'+a+':'+b+':'+round);let x=q%4,y=(q>>>9)%4;if(round>=3&&x===y)(q&32)?x++:y++;return {a,b,x,y,w:x===y?-1:x>y?a:b,sim:true}};
const groupPair=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
function derive(run){
 const groups=[],fixtures=[],rounds=[],played=run.results.length;
 const mine=run.club??0;let opponent=null,status='active',stage=played;
 for(let i=0;i<8;i++){
  const ids=[i*4,i*4+1,i*4+2,i*4+3],table=ids.map(id=>({id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0})),games=[];
  for(let j=0;j<3;j++)for(const [u,v] of groupPair[j]){
   const a=ids[u],b=ids[v],record=j<played&&(a===mine||b===mine)?run.results[j]:null;
   let f=j<Math.min(3,played)?record?{a,b,x:a===mine?record.x:record.y,y:a===mine?record.y:record.x,w:record.x===record.y?-1:record.x>record.y?mine:(a===mine?b:a),sim:false}:random(run.id,a,b,j):{a,b,x:null,y:null,w:null,sim:a!==mine&&b!==mine};
   games.push(f);if((a===mine||b===mine)&&j===played)opponent=a===mine?b:a;
   if(f.x!==null){let x=table[u],y=table[v];x.p++;y.p++;x.gf+=f.x;x.ga+=f.y;y.gf+=f.y;y.ga+=f.x;if(f.w===-1){x.d++;y.d++;x.pts++;y.pts++}else if(f.w===a){x.w++;y.l++;x.pts+=3}else{y.w++;x.l++;y.pts+=3}}
  }
  table.sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.id-b.id);groups.push({name:String.fromCharCode(65+i),table,games});
 }
 if(played>=3){
  if(!groups[Math.floor(mine/4)].table.slice(0,2).some(v=>v.id===mine))status='eliminated';
  let pairs=[];for(let i=0;i<8;i+=2){pairs.push([groups[i].table[0].id,groups[i+1].table[1].id],[groups[i+1].table[0].id,groups[i].table[1].id]);}
  // A1/B2 and A2/B1 on opposite halves, mirroring a real World Cup.
  const order=[0,2,4,6,3,1,7,5];pairs=order.map(i=>pairs[i]);
  for(let r=3;r<7&&pairs.length;r++){
   const matches=[];for(const [a,b] of pairs){
    const ours=a===mine||b===mine,other=a===mine?b:a,rec=ours&&r<played?run.results[r]:null;
    if(ours&&r===played)opponent=other;
    if(r<=played&&!ours||ours&&rec){
     if(rec){const x=a===mine?rec.x:rec.y,y=a===mine?rec.y:rec.x;matches.push({a,b,x,y,w:rec.w===0?mine:other,sim:false});if(rec.w!==0)status='eliminated'}
     else matches.push(random(run.id,a,b,r));
    }else matches.push({a,b,x:null,y:null,w:null,sim:!ours});
   }
   rounds.push({name:stages[r],matches});if(r===played||matches.some(m=>m.w==null))break;
   if(matches.length===1){if(matches[0].w===mine&&played===7)status='champion';break}
   pairs=[];for(let i=0;i<matches.length;i+=2)pairs.push([matches[i].w,matches[i+1].w]);
  }
 }
 if(stage>=7&&status!=='champion')status='eliminated';
 if(status!=='active')opponent=null;
 return {groups,rounds,stage,status,opponent,label:status==='champion'?'Campeão':status==='eliminated'?'Eliminado':stages[stage]};
}
function validRun(v){
 if(!v||!idOK(v.id)||!['solo','team'].includes(v.kind)||!Array.isArray(v.results)||v.results.length>7)return null;
 if(v.club!==undefined&&!int(v.club,0,31))return null;const r={id:v.id.toLowerCase(),kind:v.kind,results:[],members:[]};if(v.club!==undefined)r.club=v.club;
 if(Array.isArray(v.members)){if(v.members.length>3||v.members.some(m=>!A.playerIdValid(m))||new Set(v.members).size!==v.members.length)return null;r.members=v.members.slice().sort()}
 if(r.kind==='solo'&&r.members.length)return null;
 for(const x of v.results){
  if(!x||!int(x.x,0,999)||!int(x.y,0,999)||![-1,0,1].includes(x.w)||x.x>x.y&&x.w!==0||x.y>x.x&&x.w!==1||derive(r).status!=='active')return null;
  r.results.push({x:x.x,y:x.y,w:x.w});
 }
 return r;
}
function same(a,b){return !!a&&!!b&&JSON.stringify(a)===JSON.stringify(b)}
function colors(opponent,club=0){if(club===0)return [palette[0],palette[(opponent%15)+1]];const a=palette[club%palette.length],b=palette[opponent%palette.length];return [a,a===b?palette[(opponent+5)%palette.length]:b]}
function tag(run,g){
 const r=validRun(run);if(!r||g.mode!==2||derive(r).status!=='active'||r.kind==='team'&&!r.members.length||g.practice||g.teamPractice||g.ranked)return false;
 const q=derive(r);g.tournament907={run:r,stage:q.stage,opponent:q.opponent,names:[teams[r.club??0],teams[q.opponent]],colors:colors(q.opponent,r.club??0)};return true;
}
function validGame(g,c){if(!g?.tournament907)return !c;const z=g.tournament907,r=validRun(z.run);if(!r||g.mode!==2||g.practice||g.teamPractice||g.ranked||c&&!same(validRun(c),r))return false;const q=derive(r);return q.status==='active'&&q.stage===z.stage&&q.opponent===z.opponent&&JSON.stringify(z.names)===JSON.stringify([teams[r.club??0],teams[q.opponent]])&&JSON.stringify(z.colors)===JSON.stringify(colors(q.opponent,r.club??0))}
const fee=500;function entryState(p,r){const prior=validRun(p.tournament907Run);if(!r||p.tournament908Abandoned?.includes(r.id)||p.tournament907Champions?.some(x=>x.id===r.id))return 'blocked';if(prior?.id===r.id)return 'resume';if(p.tournament908Paid?.includes(r.id)||prior&&derive(prior).status==='active'||r.results.length)return 'blocked';return Number(p.gems)>=fee?'pay':'poor'}
function enroll(p,r){r=validRun(r);const state=entryState(p,r);if(state==='blocked'||state==='poor')return false;if(state==='pay'){p.gems-=fee;p.tournament908Paid??=[];if(!p.tournament908Paid.includes(r.id))p.tournament908Paid.push(r.id);p.tournament907Run=copy(r);p.tournament907Pending=null;}return true}
function abandon(p){const r=validRun(p.tournament907Run);if(!r||derive(r).status!=='active')return false;p.tournament908Abandoned??=[];if(!p.tournament908Abandoned.includes(r.id))p.tournament908Abandoned.push(r.id);p.tournament907Run=null;p.tournament907Pending=null;return true}
function begin(p,g,slot){
 if(g.winner!==null||!validGame(g)||!g.tournament907||![0,2,4].includes(slot)||g.players?.[slot]?.bot||g.players[slot].team!==0)return false;
 const r=validRun(g.tournament907.run),prior=validRun(p.tournament907Run),past=p.tournament907Champions||[];
 if(entryState(p,r)==='blocked'||entryState(p,r)==='poor'||past.some(x=>x.id===r.id)||r.kind==='team'&&!r.members.includes(p.accountId))return false;
 if(prior?.id===r.id){
  const sameInitial=prior.kind===r.kind&&(prior.club??0)===(r.club??0)&&prior.results.length===0&&r.results.length===0&&prior.members.length===0;
  if(!same(prior,r)&&!sameInitial)return false;
 }else if(r.results.length!==0||prior&&derive(prior).status==='active')return false;
 if(!enroll(p,r))return false;p.tournament907Run=copy(r);p.tournament907Pending={id:r.id,stage:r.results.length};return true;
}
function advance(r,g){
 r=validRun(r);if(!r||!validGame(g,r)||g.winner===null||![-1,0,1].includes(g.winner)||!Array.isArray(g.score)||g.score.length!==2||!g.score.every(n=>int(n,0,999)))return null;
 const [x,y]=g.score,stage=r.results.length,w=x>y?0:y>x?1:stage<3?-1:g.winner;if(stage>=3&&w===-1)return null;
 r.results.push({x,y,w});return validRun(r);
}
function record(p,g,v){
 if(!g?.tournament907||!v||g.players?.[v.id]!==v||v.bot||v.bench||v.team!==0)return null;
 const r=validRun(p.tournament907Run),pending=p.tournament907Pending;if(!r||pending?.id!==r.id||pending.stage!==r.results.length)return null;
 const next=advance(r,g);if(!next)return null;
 p.tournament907Run=next;p.tournament907Pending=null;const q=derive(next);
 let award=false;if(q.status==='champion'){
  const list=p.tournament907Champions??=[];if(!list.some(x=>x.id===next.id)){list.unshift({id:next.id,at:Date.now(),team:teams[next.club??0],club:next.club??0,results:copy(next.results),members:next.members.slice()});p.ruinChests=(Number(p.ruinChests)||0)+10;p.trophies=(Number(p.trophies)||0)+500;p.tournament907Title=true;award=true}
 }
 return {run:next,stage:q.stage,status:q.status,award};
}
A.tournament907={teams,stages,validRun,derive,tag,validGame,begin,advance,record,make:(id,kind,club)=>validRun({id,kind,results:[],members:[],club}),same,colors,fee,entryState,enroll,abandon};
const baseFinish=A.finish;
A.finish=(p,g,v)=>{if(!g?.tournament907)return baseFinish(p,g,v);const r=record(p,g,v);if(!r)return {xp:0,coins:0,trophies:0};const loot=baseFinish(p,g,v);loot.tournament907=r;if(r.award){loot.chests=(loot.chests||0)+10;loot.trophies=(loot.trophies||0)+500}if(typeof window!=='undefined')A.save('profile',p);return loot};
if(typeof window==='undefined')return;
const oldBadge=profileBadge;profileBadge=p=>p.tournament907Title&&p.tournament907Champions?.length?'Campeão da Copa AIRA':oldBadge(p);
const e=v=>esc25(String(v??'')),teamName=id=>e(teams[id]||'A definir');
const run=()=>validRun(profile.tournament907Run);
function tournamentTile907(){const r=run(),q=r&&derive(r);return button('tournament907',icon('trophy')+'<span><b>TORNEIO AIRA • COPA 3v3</b><small>'+e(q?.status==='active'?q.label:'32 equipes • 10 baús + 500 troféus')+'</small></span>'+icon('next'),'topoModeTile ecoTile88 tournament907Tile')}
window.tournamentTile907=tournamentTile907;
function trophyRoom907(){
 const cups=(profile.tournament907Champions||[]).filter(x=>idOK(x.id));panel('trophyRoom907','Sala de troféus','<div class="ecoHero88"><div><small>COPA AIRA</small><h2>'+cups.length+' conquistas</h2><p>Relembre suas campanhas de campeão.</p></div>'+icon('trophy')+'</div>'+ (cups.length?cups.map(c=>'<article class="statLine"><b>'+icon('trophy')+' '+e(c.team)+'</b><span>'+new Date(c.at).toLocaleDateString('pt-BR')+'</span><b>CAMPEÃO</b></article>').join('')+button('tournamentTitle907',profile.tournament907Title?'Desativar título':'Equipar título Campeão da Copa AIRA','btn hot'):'<p>Vença a Copa AIRA para colocar seu primeiro troféu na sala.</p>')+button('profile','Voltar ao perfil'))
}
function detail907(r,q){
 const group='<div class="tournamentGrid907">'+q.groups.map(g=>'<section><h3>Grupo '+g.name+'</h3><table><thead><tr><th>Equipe</th><th>J</th><th>SG</th><th>PTS</th></tr></thead><tbody>'+g.table.map((v,i)=>'<tr class="'+(v.id===(r.club??0)?'own907 ':'')+(v.p===3&&i<2?'qual907':'')+'"><td>'+teamName(v.id)+'</td><td>'+v.p+'</td><td>'+(v.gf-v.ga)+'</td><td>'+v.pts+'</td></tr>').join('')+'</tbody></table><small>'+g.games.filter(f=>f.x!==null).map(f=>teamName(f.a)+' '+f.x+' – '+f.y+' '+teamName(f.b)).join('<br>')+'</small></section>').join('')+'</div>';
 const mine=r.club??0;const bracket=q.rounds.length?'<div class="tournamentGrid907">'+q.rounds.map(r=>'<section><h3>'+e(r.name)+'</h3>'+r.matches.map(m=>'<p '+(m.a===mine||m.b===mine?'class="own907"':'')+'>'+teamName(m.a)+' <b>'+ (m.x===null?'×':m.x+' – '+m.y)+'</b> '+teamName(m.b)+(m.w===0||m.w>0?' <small>V '+teamName(m.w)+'</small>':'')+'</p>').join('')+'</section>').join('')+'</div>':'<p>Oitavas: A1 × B2; B1 × A2; C1 × D2; D1 × C2, e assim por diante.</p>';
 return '<h3>Fase de grupos</h3>'+group+'<h3>Chave final</h3>'+bracket;
}
function menu907(){
 const r=run(),q=r&&derive(r),live=!!room;const choosing=q?.status!=='active'&&!room?.cup?.tournament907;
 let btn='';
 if(q?.status==='active')btn=room?.cup?.tournament907?button('tournamentRoom907','Voltar à sala','btn hot'):r.kind==='solo'?button('tournamentSolo907','Jogar próxima partida','btn hot'):button('tournamentTeam907','Recriar sala da equipe','btn hot');
 else btn='<label>Escolha seu clube <select id="club908">'+teams.map((t,i)=>'<option value="'+i+'">'+e(t)+'</option>').join('')+'</select></label>'+button('tournamentSolo907','Jogar solo (500 Vandais)','btn hot',live||profile.gems<fee)+button('tournamentTeam907','Jogar com amigos (500 Vandais por jogador)','btn hot',live||profile.gems<fee);
 if(room?.cup?.tournament907)btn=button('tournamentRoom907','Voltar à sala','btn hot');
 if(q?.status==='active'||room?.cup?.tournament907)btn+=button('tournamentAbandon908','Abandonar campanha','btn red');panel('tournament907','Copa AIRA • Bola Explosiva','<style>.tournamentGrid907{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}.tournamentGrid907 section{padding:12px;border:1px solid #486082;border-radius:14px;background:#182941}.tournamentGrid907 table{width:100%;text-align:left;font-size:.84rem}.tournamentGrid907 td,.tournamentGrid907 th{padding:4px}.tournamentGrid907 .qual907{color:#74ffb2}.tournamentGrid907 .own907{color:#ffda79;font-weight:900}.tournamentGrid907 small{font-size:.73rem}</style><div class="ecoHero88"><div class="ecoFront88"><small>32 EQUIPES • DIFICULDADE INSANA</small><h2>'+e(q?.label||'Copa AIRA')+'</h2><p>'+teamName((room?.cup?.tournament907||r)?.club??0)+' '+(q?.opponent!=null?'× '+teamName(q.opponent):'')+'</p><p>Campeão: 10 baús, +500 troféus, título exclusivo e troféu no perfil.</p></div>'+icon('trophy')+'</div><div class="ecoActions88">'+btn+button('trophyRoom907','Sala de troféus')+'</div><p>Fase de grupos: 3 jogos, 2 melhores avançam. Depois 4 mata-matas. As demais partidas da Copa são simuladas; você e seus amigos disputam seus próprios jogos completos.</p>'+(q?detail907(r,q):detail907({results:[]},derive({id:'000000000000000000000000',results:[]})))+button('modes','Voltar aos eventos'));
}
function newRun(kind,club){
 let r=run();if(r&&derive(r).status==='active')return r.kind===kind?r:null;
 r=A.tournament907.make(Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join(''),kind,club);
 if(!enroll(profile,r))return null;profile.tournament907Run=r;profile.tournament907Pending=null;A.save('profile',profile);return r;
}
function play907(kind){
 if(room||activeGame||queueRun||soloRankSpin)return toast('Saia da partida ou equipe primeiro.');
 if(kind==='team'&&window.localAira)return toast('Entre na conta online para jogar com amigos.');
 const r=newRun(kind,Number(document.getElementById('club908')?.value??0));if(!r&&profile.gems<fee)return toast('Saldo insuficiente: 500 Vandais.');if(!r)return toast('Continue a campanha '+(kind==='solo'?'com amigos':'solo')+' ou termine sua tentativa atual.');
 mode=2;ranked=false;topoMode=false;map=0;
 if(kind==='team'){online=true;return openRoom(true,makeCode(),false,{name:'Copa AIRA',length:3,bracket:false,winners:[],score:[0,0],tournament907:r},false,null)}
 online=false;soloRankSpin=true;const chosen=A.sinalArena(2);
 showRankSpin(null,2,chosen,()=>{soloRankSpin=false;const now=run();if(!same(r,now))return menu907();map=chosen;const g=A.configure(A.create(2,map,[A.member(profile)]),{});if(!tag(r,g))return menu907();startGame(g,0)});
}
window.tournamentRoom907=menu907;
window.tournamentResult907=(r)=>'<div class="ecoResult88"><b>'+e(r.status==='champion'?'CAMPEÃO • +500 TROFÉUS • +10 BAÚS':r.status==='eliminated'?'Eliminado da Copa':stages[r.stage])+'</b><span>'+teamName(r.run?.club??0)+' • '+r.stage+'/7 partidas</span></div>';
window.tournamentCupPanel907=c=>{const q=derive(c.tournament907);return '<div class="line"><h3>Copa AIRA</h3><b>'+e(q.label)+'</b><small>'+teamName(c.tournament907.club??0)+' '+(q.opponent!=null?'× '+teamName(q.opponent):'')+'</small>'+button('tournament907','Ver copa')+'</div>'};
window.tournamentAction907=(k)=>{
 if(k==='tournament907'||k==='tournamentContinue907'){if(room?.cup?.tournament907&&room.resultOpen&&derive(room.cup.tournament907).status==='active'){void click('rematch');return true}if(room?.cup?.tournament907&&room.resultOpen){disconnectRoom();}menu907();return true}
 if(k==='tournamentAbandon908'){if(activeGame||room?.live){toast('Termine a partida primeiro.');return true}if(!confirm('Abandonar esta campanha sem reembolso? Uma nova Copa custa 500 Vandais.'))return true;if(room?.cup?.tournament907)disconnectRoom();if(abandon(profile))A.save('profile',profile);menu907();return true}
 if(k==='tournamentSolo907'||k==='tournamentTeam907'){play907(k==='tournamentSolo907'?'solo':'team');return true}
 if(k==='tournamentRoom907'){if(room&&!room.live){room.resultOpen=false;waiting(room)}else menu907();return true}
 if(k==='trophyRoom907'){trophyRoom907();return true}
 if(k==='tournamentTitle907'){if(profile.tournament907Champions?.length){profile.tournament907Title=!profile.tournament907Title;A.save('profile',profile);trophyRoom907()}return true}
 return false};
})();

