'use strict'
// Íris • lantern moth with brass telescopes, glass wings and a segmented abdomen.
function irisRig611(a,body,head,skin){
 const royal=skin===1,inky='#181537',eye='#121125',cream='#ffedbf',gold=royal?'#ffe6a0':'#ffb745'
 const shade=royal?'#502191':'#163a69',wing=royal?'#da378c':'#17bfbe',light=royal?'#fface3':'#6bfde3',trim=royal?'#9583ff':'#2782ca'
 const legs=[],arms=[],gun=group(body,.48,.96,.32)
 const O=(g,c,x,y,z,w,h=w,d=w,unlit=false)=>{const q=shape(g,'orb',c,x,y,z,w,h,d,unlit);q.geometry=geometries.mothOrb??=new T.SphereGeometry(.5,22,16);return q}
 const J=(g,c,x,y,z,w,h,d)=>shape(g,'gem',c,x,y,z,w,h,d,true)
 const R=(g,c,x,y,z,r,d=.09)=>{const q=shape(g,'orb',c,x,y,z,r,r,d);q.geometry=geometries.mothRing??=new T.TorusGeometry(.44,.065,8,32);return q}
 head.position.y=1.48
 O(body,shade,0,.78,0,.91,1.06,.82)
 for(let j=0;j<3;j++)O(body,j===1?gold:wing,0,.55+j*.145,.24,.68,.23,.44)
 O(body,cream,0,1.11,0,1.24,.39,1.02)
 O(head,shade,0,.09,0,1.46,1.10,1.06)
 O(head,wing,0,.075,.08,1.38,1.02,1.01)
 O(head,cream,0,-.14,.25,1.17,.65,.72)
 for(const side of [-1,1]){
  const wingPivot=group(body,side*.18,1.02,-.32)
  wingPivot.rotation.y=side*.32
  for(const upper of [true,false]){
   const part=group(wingPivot,side*(upper?.65:.60),upper?.3:-.22,-.06)
   part.rotation.z=side*(upper?-.72:.89)
   const h=upper?1.66:1.16,w=upper?.83:.70
   O(part,inky,0,0,0,w,h,.17);O(part,royal?gold:trim,0,0,.03,w*.90,h*.94,.17)
   O(part,upper?wing:shade,0,0,.06,w*.79,h*.83,.17)
   const y=upper?.31:-.15
   O(part,shade,0,y,.15,.47,.55,.04);O(part,light,0,y,.18,.36,.42,.05,true);J(part,royal?gold:trim,0,y,.22,.19,.29,.05)
   for(let j=-1;j<=1;j++)O(part,cream,j*.152,upper?-.15:-.44,.17,.065,.095,.04)
   if(royal){J(part,gold,0,h*.52,.01,.34,.49,.18);J(part,light,0,h*.50,.09,.16,.3,.09)}
  }
  const ear=group(head,side*.24,.50,0);ear.rotation.z=-side*.58
  O(ear,inky,0,.17,0,.093,.43,.097);O(ear,gold,0,.4,0,.20,.23,.19);O(ear,light,0,.41,.06,.15,.18,.16,true)
  const x=side*.318
  O(head,inky,x,.065,.492,.565,.575,.19);R(head,gold,x,.062,.597,.56,.25)
  O(head,eye,x,.06,.6,.46,.48,.13)
  O(head,light,x-side*.038,.035,.683,.31,.355,.075,true)
  O(head,eye,x-side*.06,.044,.71,.2,.27,.05)
  O(head,'#ffffff',x-.054,.13,.757,.105,.105,.05,true)
  O(head,royal?'#fa679c':'#ff8f72',side*.42,-.188,.546,.18,.066,.043)
  const leg=group(body,side*.235,.46,0),arm=group(body,side*.475,1,0)
  legs.push(leg);arms.push(arm)
  O(leg,inky,0,-.17,0,.25,.41,.26);O(leg,trim,0,-.29,.06,.40,.34,.53);O(leg,gold,0,-.40,.06,.42,.12,.54)
  O(arm,shade,side*.12,-.14,0,.31,.48,.34).rotation.z=side*.4
  O(arm,gold,side*.19,-.21,.025,.35,.14,.36);O(arm,wing,side*.20,-.32,.09,.36,.31,.4)
  if(royal){
   for(let j=0;j<3;j++)J(head,j%2?light:gold,side*(.115+j*.16),.61-j*.045,.17,.27,.53-j*.06,.25).rotation.z=-side*.25*j
   O(body,gold,side*.55,1.07,.13,.46,.28,.48)
   J(body,light,side*.57,1.14,.22,.25,.32,.31)
   J(body,trim,side*.27,.31,-.48,.55,.83,.20)
  }
 }
 O(head,inky,0,-.16,.603,.19,.104,.046);O(head,'#ff8283',0,-.18,.63,.115,.047,.035)
 J(head,gold,0,.395,.46,.20,.24,.16);J(body,light,0,1.03,.52,.20,.27,.19)
 O(gun,inky,0,0,.18,.34,.34,.55);R(gun,gold,0,0,.46,.46,.38);J(gun,light,0,0,.5,.25,.25,.32)
 if(royal){R(head,gold,0,.15,-.51,1.98,.32);for(let i=0;i<8;i++)J(head,light,Math.cos(i*Math.PI/4)*.88,.15+Math.sin(i*Math.PI/4)*.88,-.48,.14,.22,.14)}
 return {a,body,head,legs,arms,gun}
}

function flareVisible611(){return A.open611()||A.ready611(profile)}
function flareCaption611(){
 return A.ready611(profile)?'★ Resgate disponível':A.next611(profile)===7?'Coleção completa':A.next611(profile)+' / 7 • Ganhe a Íris'
}
function flareTile611(){
 if(!flareVisible611())return ''
 return button('flare611',glyph610('shield')+'<div><strong>Guardiões da Luz</strong><small>Especial de 7 dias • '+flareCaption611()+'</small></div>'+glyph610('go'),'flareCard611')
}
function claim611(i){
 if(page!=='flare611')return
 const won=A.claim611(profile,i)
 if(!won)return
 A.save('profile',profile);home();tone(450,.45,false,1120);flarePage611(won.skin?1:0,won)
}
function prize611(r){return r.skin?'Aurora Imperial':r.coins?r.coins+' ouro':r.xp?r.xp+' XP':r.gems?r.gems+' Vandais':'Baú RVM'}
function flarePage611(skin=0,win){
 const i=A.next611(profile),count=A.day611(),owned=has('hero:38'),ready=A.ready611(profile),complete=i>=7,open=A.open611(),locked=count<=i
 const state=profile.light611||{claims:[],energy:0}
 const dayname=complete?'Coleção completa':!open&&!ready?'Evento encerrado':locked?'Próximo capítulo às 16h30':'Capítulo '+(i+1)+' de 7'
 const preview=Number(skin===1)
 const cards=A.rewards611.map((r,j)=>{
  const taken=state.claims[j]
  const status=taken?(taken.hero?'✓ Íris':'✓ Recebido'):i===j&&ready?'Resgatar':!owned?Math.round(100*A.light611.chances[j])+'% • Íris':j>=count?'Dia '+(j+1):'Capítulo '+(j+1)
  return button('claim611:'+j,'<small>VOL. 0'+(j+1)+'</small>'+icon(r.skin?'crown':r.coins?'coin':r.gems?'gem':r.chests?'chest':'bolt')+'<b>'+prize611(r)+'</b><span>'+status+'</span>', 'prize611 '+(taken?'claimed611':i===j?'current611':''),!ready||i!==j)
 }).join('')
 const left=Math.max(A.light611.end-Date.now(),0)
 const info=complete?'Íris e Aurora Imperial já estão na sua coleção. '+(open?'Jogue novamente ou ajude amigos sem receber outra recompensa do evento.':''):locked?'Volte para o próximo capítulo. Os anteriores continuam disponíveis até o fim do evento.':'Cada vitória dá 2 pontos de luz. Empates e derrotas dão 1. Jogue qualquer modo casual ou ranqueado. Treino e história ficam fora.'
 const action=ready?button('claim611:'+i,'Resgatar capítulo '+(i+1),'btn hot'):complete?button('wardrobe:38','Ver no vestiário','btn')+(open?button('flareReplay710','Jogar novamente','btn hot')+button('flareInvite710','Convidar amigo','btn'):''):open&&!locked?button('modes','Escolher modo','btn hot'):''
 panel('flare611','Guardiões da Luz','<article class="festival611"><section><div class="illustration611"><b>'+(preview?'MEGA RARA':'XUNK LENDÁRIA')+'</b><canvas id="iris611"></canvas>'+button('show611:'+(1-preview),preview?'‹ Ver Íris':'Ver Aurora Imperial ›','swap611')+'</div><div class="story611"><small>ESPECIAL DE HQ　/　'+(open?Math.floor(left/86400000)+'d '+Math.floor(left/3600000%24)+'h '+Math.floor(left/60000%60)+'min restantes':'ENCERRADO')+'</small><h2>'+(preview?'Aurora Imperial':'Íris')+'</h2><p>'+(preview?'Coroa de cristais, halo dourado e raios rosados. Skin Mega Rara exclusiva do capítulo 7.':'Uma mariposa protege o último farol do céu. Seus raios ricocheteiam nas paredes e o Super abre um leque de luz.')+'</p><div class="progress611"><b>'+dayname+'</b>'+(complete||locked?'':' <span>'+state.energy+' / 3 de luz</span>')+'</div><p>'+info+'</p>'+action+'</div></section><div class="chapters611">'+cards+'</div><small>Um capítulo novo por dia às 16h30 de Brasília. Resgate na ordem. Cada prêmio tem uma chance de liberar Íris. No último, ela e a skin são garantidas.</small>'+(win?'<div class="won611" role="status">★　'+prize611(win)+(win.hero?'　+　Íris desbloqueada!':'　•　Recebido!')+'</div>':'')+'</article>')
 turntable(el('iris611'),38,preview,win?true:null)
}
setInterval(()=>{
 if(page||typeof activeGame!=='undefined'&&activeGame||!el('feature56'))return
 const shouldShow=flareVisible611()
 if(shouldShow!==railLight611)el('feature56').outerHTML=carousel56()
},30000)

// Guardiões da Luz usa qualquer modo casual; acompanhantes concluídos não
// ganham novas luzes, enquanto o progresso dos demais permanece independente.
function flareReplayMenu710(invite=false){
 if(!A.open611()||A.next611(profile)<7)return flarePage611();
 const choices=A.modes.map((m,id)=>({m,id})).filter(({id})=>A.activeMode(id)&&(!invite||A.teamMode(id)));
 panel('flare611','Guardiões da Luz • '+(invite?'Convidar amigo':'Jogar novamente'),'<div class="ecoActions88">'+choices.map(({m,id})=>button((invite?'flareInviteMode710':'flareReplayMode710')+':'+id,m.name,'btn hot')).join('')+'</div>'+button('flare611','Voltar'));
}
function flareReplayPlay710(id,invite){
 if(!A.open611()||A.next611(profile)<7||!A.activeMode(id)||invite&&!A.teamMode(id))return toast('Evento indisponível.');
 if(invite&&room?.party&&room.host&&!room.live&&!room.spinning&&!room.resultOpen&&!room.matchActive&&!room.dedicatedPending&&!room.privateTrial){
  if(room.ecos&&!leaveEcosSelection(room))return;ranked=false;topoMode=false;mode=id;map=0;room.flareReplay916=true;syncPartyMode();if(room.mode===id)friendsMenu();else toast('Escolha um modo compatível com sua equipe.');return;
 }
 if(room||activeGame||queueRun||soloRankSpin)return toast('Saia da partida ou equipe antes de continuar.');
 ranked=false;topoMode=false;mode=id;map=0;
 if(invite){if(window.localAira)return toast('Entre na conta online para convidar amigos.');openRoom(true,makeCode(),false,null,false,null,null,true);if(room)room.eventInviteOnOpen=true;return}
 online=false;launchOffline(true);
}
