'use strict'
// A trial borrows a loadout from the catalog. Never grant, equip or save on the real profile.
// A private trial is never a room match: preserve the lobby, and withdraw
// readiness idempotently before beginning. No borrowed loadout is published.
function privateTrialAllowed651(s){
 return !!(s?.party&&s.entered&&!s.watch&&!s.cup&&!s.live&&!s.spinning&&!s.draft611&&!s.matchActive&&!s.dedicatedPending&&!s.resultOpen&&s.members?.some(m=>m.id===s.me)&&(s.host||s.uplink?.open));
}
function beginPrivateTrial651(s){
 if(s!==room||!privateTrialAllowed651(s))return false;
 if(s.privateTrial)return true;
 s.privateTrial=true;
 const mine=s.members.find(m=>m.id===s.me);
 mine.ready=false;
 if(s.host)publish(s);else sendPacket(s.uplink,{type:'practiceIdle'});
 return room===s&&s.privateTrial===true&&!s.live;
}
function endPrivateTrial651(s=room){
 if(s?.privateTrial)delete s.privateTrial;
}
// Authoritative lobby transitions win races with the local readiness packet.
// Exit the practice without replacing the real room or its connection.
function interruptPrivateTrial651(s){
 if(s!==room||!s?.privateTrial)return;
 endPrivateTrial651(s);
 if(activeGame?.privateSoloTrial)resetGame();
}
// A rank reward may be borrowed only for a local non-rewarding trial.
function rankTrial902(id){return A.playableHero(id)&&A.isRankHero901(id)&&Object.values(A.rankSeasonHeroes901).includes(id)}
function canTrial902(id){return A.canUseHero(profile,id)||rankTrial902(id)}
function trialLoan902(id){const loan=A.member(profile,id);if(loan.hero!==id&&rankTrial902(id))return {...loan,hero:id,skin:0,evolved:false,rankEntitlement901:false,secretEntitlement:false,gange:false,hasGear:false,level:1,talent:0,gadget:0};return loan}
function playTrial651(id,skin,arenaId,level,talent,showEvolution,reactive=false){
 const party=room;
 if(party&&!privateTrialAllowed651(party))return toast('Aguarde a partida ou conexão terminar antes de testar.');
 if(!party&&typeof queueRun!=='undefined'&&queueRun)return toast('Cancele a busca antes de testar.');
 if(activeGame&&(!activeGame.practice||activeGame.school60||activeGame.penaltyPractice||!paused))return
 if(A.isRetiredHero(id))return toast('Xunk retirado do jogo');
 if(A.isMaintenanceHero(id))return toast('Xunk em manutenção • temporariamente indisponível');
 if(!canTrial902(id)||!A.looks(id).some(v=>v.i===skin))return
 if(showEvolution===undefined)return trialMenu651({...trialLoan902(id),skin},arenaId)
 const loan=trialLoan902(id)
 loan.skin=skin
 loan.evolved=showEvolution===true&&!!A.traits701[id]
 if(Number.isInteger(level))loan.level=A.clamp(level,1,11)
 if(talent===0||talent===1)loan.talent=talent
 const trial=A.create(3,A.maps[arenaId]&&arenaId!==12?arenaId:0,[loan],true,A.day(),[],{rankTrial902:true});trial.reactive701=reactive;arenaLab6812.setupTraining(trial)
 if(party){if(!beginPrivateTrial651(party))return;trial.privateSoloTrial=true;}
 Object.assign(trial.players[0],{ult:0,energy:12,charge:0})
 startGame(trial,0)
 toast('Treino '+(loan.evolved?'evoluído':'normal')+(party?' • equipe mantida':'')+' • Esc para trocar de forma')
}
function trialMenu651(me,arenaId=activeGame?.map??map){
 const inGame=!!activeGame
 const option=(value,label,chosen)=>'<option value="'+value+'" '+(value===chosen?'selected':'')+'>'+esc25(label)+'</option>'
 const field=(label,id,html)=>'<label>'+label+'<select id="'+id+'">'+html+'</select></label>'
 const heroes=A.heroes.filter(h=>canTrial902(h.id)).map(h=>option(h.id,h.name,me.hero)).join('')
 const levels=Array.from({length:11},(_,i)=>option(i+1,'Nível '+(i+1),me.level)).join('')
 const passive=option(0,'Recarga',me.talent)+option(1,'Fúria',me.talent)
 const picks=field('Xunk','testHero651',heroes)+field('Skin','testSkin651','')+field('Nível','testLevel651',levels)+field('Passiva','testTalent651',passive)
 const forms='<div id="forms701" role="group" aria-label="Forma no treino"><button type="button" id="normal701">Modo normal</button><button type="button" id="evolved701">'+shard701+' Modo evoluído</button></div>'
 const more=inGame?button('arenaLabResetStats','Zerar estatísticas')+button('arenaLabResetDummies','Reposicionar bonecos')+button('exit','Sair do treino','btn red'):''
 const start=button('test651',inGame?'Testar seleção':'Iniciar treino','btn hot')+button('close',inGame?'Continuar':'Cancelar')
 const react='<label class="react701"><input type="checkbox" id="react701" '+(activeGame?.reactive701?'checked':'')+'> Alvos ativos • 2 rivais e 1 aliado ferido</label>'
 panel(inGame?'pause':'previewTrial701','Treino livre','<div class="test651 lab701" data-arena="'+arenaId+'"><div class="trialArt651"><canvas id="testModel651"></canvas><h2 id="testName651"></h2><b id="variant701"></b></div><div><small>TESTE GRÁTIS　 •　 SEM GASTAR FRAGMENTOS</small>'+forms+'<div class="picks651">'+picks+'</div><section id="info701"><b id="specialty701"></b><p id="lesson701"></p></section><p id="testPower651"></p>'+react+'<div class="row651">'+start+'</div>'+(more?'<div class="row651 mini701">'+more+'</div>':'')+(inGame?button('talkSuper','Super instantâneo: '+(me.talkInstantSuper?'LIGADO':'DESLIGADO'),'btn'):'')+'</div></div>')
 const hero=el('testHero651'),skin=el('testSkin651'),keys=Object.fromEntries(Object.entries(settings.keys).map(([a,v])=>[a,typeof keyLabel709==='function'?keyLabel709(v):v]))
 let evolved=me.evolved===true
 function preview(){
  const id=+hero.value,h=A.heroes[id],form=A.evoForms[id],trait=A.traits701[id],canvas=document.createElement('canvas')
  if(!trait)evolved=false
  el('evolved701').disabled=!trait
  el('normal701').setAttribute('aria-pressed',String(!evolved))
  el('evolved701').setAttribute('aria-pressed',String(evolved))
  const lab=hero.closest('.lab701')
  lab.classList.toggle('evo701',evolved)
  lab.style.setProperty('--tint',evolved?form[2]:'#ffd793')
  el('variant701').textContent=evolved?form[0]:'Forma clássica'
  el('specialty701').textContent=evolved?trait[0]:h.attack
  el('lesson701').textContent=evolved?trait[1]:A.basicInfo[id]
  el('testPower651').textContent=keys.gear+' • '+A.gear56[id][0]+'　 '+keys.wake+' • '+A.wakes[id][0]+'　 '+keys.special+' • '+h.superName
  canvas.id='testModel651';el(canvas.id).replaceWith(canvas)
  turntable(canvas,id,+skin.value,null,evolved)
 }
 function selectHero(){
  const id=+hero.value
  skin.innerHTML=A.looks(id).map(l=>option(l.i,l.name,id===me.hero?me.skin:0)).join('')
  el('testName651').textContent=A.heroes[id].name
  preview()
 }
 el('normal701').onclick=()=>{evolved=false;preview()}
 el('evolved701').onclick=()=>{evolved=true;preview()}
 hero.onchange=selectHero;skin.onchange=preview;selectHero()
}
function swapTrial651(){
 const lab=document.querySelector('.lab701')
 if(!lab||(room&&!privateTrialAllowed651(room))||(activeGame?(!activeGame.labTraining||!paused):page!=='previewTrial701'))return
 playTrial651(+el('testHero651').value,+el('testSkin651').value,+lab.dataset.arena,+el('testLevel651').value,+el('testTalent651').value,el('evolved701').getAttribute('aria-pressed')==='true',el('react701').checked)
}
