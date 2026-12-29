'use strict'
// A trial borrows a loadout from the catalog. Never grant, equip or save on the real profile.
function playTrial651(id,skin,arenaId,level,talent){
 if(room?.party&&!room.live)return selectTeamPractice();
 if(room)return toast('Aguarde a partida terminar antes de treinar')
 if(activeGame&&(!activeGame.practice||activeGame.school60||activeGame.penaltyPractice||!paused))return
 if(A.isRetiredHero(id))return toast('Xunk retirado do jogo');
 if(A.isMaintenanceHero(id))return toast('Xunk em manutenção • temporariamente indisponível');
 if(!A.canUseHero(profile,id)||!A.looks(id).some(v=>v.i===skin))return
 const loan=A.member(profile,id)
 loan.skin=skin
 if(Number.isInteger(level))loan.level=A.clamp(level,1,11)
 if(talent===0||talent===1)loan.talent=talent
 const trial=A.create(3,arenaId,[loan],true);arenaLab6812.setupTraining(trial)
 Object.assign(trial.players[0],{ult:0,energy:12,charge:100})
 startGame(trial,0)
 toast('Treino livre • Esc para trocar de Xunk ou recarregar')
}
function trialMenu651(me){
 const option=(value,label,chosen)=>'<option value="'+value+'" '+(value===chosen?'selected':'')+'>'+esc25(label)+'</option>'
 const field=(label,id,html)=>'<label>'+label+'<select id="'+id+'">'+html+'</select></label>'
 const heroes=A.heroes.filter(h=>A.canUseHero(profile,h.id)).map(h=>option(h.id,h.name,me.hero)).join('')
 const levels=Array.from({length:11},(_,i)=>option(i+1,'Nível '+(i+1),me.level)).join('')
 const passive=option(0,'Recarga',me.talent)+option(1,'Fúria',me.talent)
 const picks=field('Xunk','testHero651',heroes)+field('Skin','testSkin651','')+field('Evolução','testLevel651',levels)+field('Passiva','testTalent651',passive)
 panel('pause','Treino livre','<div class="test651"><div class="trialArt651"><canvas id="testModel651"></canvas></div><div><small>ACESSO TOTAL　 /　 SEM CUSTO</small><h2 id="testName651"></h2><div class="picks651">'+picks+'</div><p id="testPower651"></p><p>O teste começa com Super, Gange e Sobrecarga carregados. A seleção vale só para o treino.</p><div class="row651">'+button('test651','Testar seleção','btn hot')+button('arenaLabResetStats','Zerar estatísticas')+button('arenaLabResetDummies','Reposicionar bonecos')+button('close','Continuar')+button('exit','Sair do treino','btn red')+'</div></div></div>')
 const hero=el('testHero651'),skin=el('testSkin651'),keys=settings.keys
 function preview(){
  const canvas=document.createElement('canvas')
  canvas.id='testModel651';el(canvas.id).replaceWith(canvas)
  turntable(canvas,+hero.value,+skin.value)
 }
 function selectHero(){
  const id=+hero.value
  skin.innerHTML=A.looks(id).map(l=>option(l.i,l.name,id===me.hero?me.skin:0)).join('')
  el('testName651').textContent=A.heroes[id].name
  el('testPower651').textContent=keys.gear+' • '+A.gear56[id][0]+'　 /　 '+keys.wake+' • '+A.wakes[id][0]+'　 /　 '+keys.special+' • '+A.heroes[id].superName+'　 /　 '+keys.ultra+' • Sobrecarga'
  preview()
 }
 hero.onchange=selectHero;skin.onchange=preview;selectHero()
}
function swapTrial651(){
 if(!activeGame?.practice||!paused||!el('testHero651'))return
 playTrial651(+el('testHero651').value,+el('testSkin651').value,activeGame.map,+el('testLevel651').value,+el('testTalent651').value)
}
