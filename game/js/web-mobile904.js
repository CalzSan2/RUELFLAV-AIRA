'use strict';
// Touch input for Android/iOS. All actions go through the existing game command path.
(()=>{
 if(document.getElementById('mobile683')||window.mobile683Editor)return;
 if(!(navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches||navigator.userAgent.includes('AIRA-Mobile')))return
 document.body.classList.add('aira-mobile')
 const layer=document.createElement('section')
 layer.id='mobile683';layer.className='m683-controls';layer.hidden=true;layer.setAttribute('aria-label','Controles de toque')
 layer.innerHTML='<div class="m683-stick m683-move" role="group" aria-label="Movimento"><span>ANDAR</span><i></i></div><div class="m683-stick m683-attack" role="group" aria-label="Mira e ataque"><span>ATAQUE</span><i></i></div><div class="m683-stick m683-super" role="group" aria-label="Mira e Super"><span>SUPER</span><i></i></div><div class="m683-left-actions"><button data-mobile="dodge" type="button">ESQUIVA</button></div><div class="m683-right-actions"><button data-mobile="wake" type="button">GANGE</button><button data-mobile="gear" type="button">ACESS.</button><button data-mobile="form" type="button">FORMA</button><button data-mobile="pass" type="button">PASSE</button><button data-mobile="mood" type="button">EMOTE</button></div>'
 el('game').append(layer)
 const state={move:null,attack:null,super:null,aim:null,pass:false,mood:false}
 let editing=false
 const sticks={move:layer.querySelector('.m683-move'),attack:layer.querySelector('.m683-attack'),super:layer.querySelector('.m683-super')}
 function enabled(){return !!(!editing&&activeGame&&!activeGame.penalties&&!paused&&!page&&el('lineup').hidden&&!room?.watch&&!room?.bench&&activeGame.winner==null)}
 function targetPoint(me,kind){
   if(kind==='attack'&&activeGame.ball.owner===me.id)return {angle:Math.atan2(-me.z,(activeGame.mode===25?A.footballDirection804(activeGame,me.team)*activeGame.W:me.team===0?activeGame.W:-activeGame.W)-me.x),distance:A.heroes[me.hero].range}
   const candidates=activeGame.players.filter(p=>p.id!==me.id&&!p.dead&&!p.flight&&!p.bag&&!p.bench&&A.canSee(me,p)&&(kind==='pass'?p.team===me.team:p.team!==me.team)).sort((a,b)=>A.dist(a,me)-A.dist(b,me))
   const p=candidates.find(p=>A.clear(activeGame,me,p))||candidates[0]
   return p?{angle:Math.atan2(p.z-me.z,p.x-me.x),distance:A.dist(p,me)}:{angle:me.angle,distance:A.heroes[me.hero].range}
 }
 function paint(kind,data){
   const node=sticks[kind],knob=node.querySelector('i')
   knob.style.transform=data?'translate('+data.x*node.offsetWidth*.31+'px,'+data.z*node.offsetHeight*.31+'px)':''
   node.classList.toggle('held',!!data)
 }
 function vector(node,e,origin){
   const r=node.getBoundingClientRect(),radius=Math.max(12,r.width*.42)
   let x=(e.clientX-origin.left)/radius,z=(e.clientY-origin.top)/radius
   const raw=Math.hypot(x,z),norm=Math.max(1,raw)
   return {id:e.pointerId,left:origin.left,top:origin.top,x:x/norm,z:z/norm,len:Math.min(1,raw),drag:origin.drag||raw>.16,yaw:Number.isFinite(origin.yaw)?origin.yaw:chase3.yaw}
 }
 function makeAim(kind,data,release){
   const me=activeGame?.players.find(p=>p.id===myId)
   if(!me)return null
   if(!data.drag||data.len<.11){const auto=kind==='super';const q=auto?A.superAutoAim(activeGame,me):targetPoint(me,kind);return {angle:auto?q.a:q.angle,distance:q.distance,kind,held:!release,auto}}
   const h=A.heroes[me.hero],range=(kind==='super'?Math.max(12,h.range):A.form(me).range||h.range)
   const angle=firstPerson902()?(data.yaw??chase3.yaw)+Math.atan2(data.x,-data.z):Math.atan2(data.z,data.x);
     return {angle,distance:Math.max(.3,range*data.len),kind,held:!release,manual:true}
 }
 for(const [kind,node] of Object.entries(sticks)){
   node.addEventListener('pointerdown',e=>{
     if(!enabled()||state[kind]||e.button!==0)return
     if(kind!=='move'&&(state.attack||state.super))return
     e.preventDefault();e.stopPropagation();node.setPointerCapture?.(e.pointerId)
     const r=node.getBoundingClientRect(),origin=kind==='move'?{left:r.left+r.width/2,top:r.top+r.height/2}:{left:e.clientX,top:e.clientY}
     state[kind]=vector(node,e,origin);paint(kind,state[kind])
     if(kind!=='move')state.aim=makeAim(kind,state[kind],false)
   })
   node.addEventListener('pointermove',e=>{
     if(state[kind]?.id!==e.pointerId)return
     e.preventDefault();e.stopPropagation();state[kind]=vector(node,e,state[kind]);paint(kind,state[kind])
     if(kind!=='move')state.aim=makeAim(kind,state[kind],false)
   })
   for(const event of ['pointerup','pointercancel','lostpointercapture'])node.addEventListener(event,e=>{
     if(state[kind]?.id!==e.pointerId)return
     e.stopPropagation();if(e.cancelable)e.preventDefault()
     const data=event==='pointerup'?vector(node,e,state[kind]):state[kind];state[kind]=null;paint(kind,null)
     if(kind!=='move'){
       if(event!=='pointerup'||!enabled()){state.aim=null;return}
       state.aim=makeAim(kind,data,true)
       if(kind==='attack'){clicked=true;markAttack906();}else cast=true
     }
   })
 }
 for(const btn of layer.querySelectorAll('button')){
   btn.addEventListener('pointerdown',e=>{
     if(!enabled())return
     e.stopPropagation();e.preventDefault()
     const cmd=btn.dataset.mobile
     if(cmd==='dodge'){dodgeTap=true;return}
     if(cmd==='pass'){const me=activeGame.players.find(p=>p.id===myId);state.aim={...targetPoint(me,'pass'),kind:'pass',held:[2,25].includes(activeGame.mode)&&activeGame.ball.owner===me.id};if(state.aim.held){state.pass=e.pointerId;btn.setPointerCapture?.(e.pointerId)}else passClick=true;return}
     if(cmd==='mood'){state.mood=performance.now()+150;return}
     triggerControl709(cmd)
   })
   for(const ev of ['pointerup','pointercancel','lostpointercapture','click'])btn.addEventListener(ev,e=>{e.stopPropagation();e.preventDefault();if(btn.dataset.mobile==='pass'&&state.pass===e.pointerId){state.pass=false;if(state.aim?.kind==='pass')state.aim.held=false;if(ev==='pointerup'&&enabled()&&[2,25].includes(activeGame.mode)&&activeGame.ball.owner===myId)passClick=true;else state.aim=null;}})
 }
 const originalInput=input
 input=function(){
   const u=originalInput()
   if(!enabled())return u
   if(state.move){const m=cameraMove902(state.move.x,state.move.z);u.x=m.x;u.z=m.z;}
   const aim=state.aim
   if(aim){
     if(aim.held||(aim.kind==='attack'&&clicked)||(aim.kind==='super'&&cast)||(aim.kind==='pass'&&passClick)){
       u.a=aim.angle;u.distance=aim.distance;
        if(firstPerson902()&&aim.manual){chase3.yaw=aim.angle;const p=activeGame.players.find(p=>p.id===myId);if(p&&A.aimGround(p,aim.kind==='super'))chase3.pitch=Math.min(1.17,Math.atan2(chase3.height||1.58,Math.max(.55,aim.distance)));}
       u.superAuto=aim.kind==='super'&&!!aim.auto&&!aim.held;
       if(aim.held){if([2,25].includes(activeGame.mode)&&activeGame.ball.owner===myId&&['attack','pass'].includes(aim.kind)){u.footballHold=true;u.pass=false;}u.aiming=aim.kind==='attack';u.superAiming=aim.kind==='super';u.fire=false;u.special=false}
     }else state.aim=null
   }
   if(state.mood>performance.now())u.mood=true
   return u
 }
 function resetTouch(){state.move=state.attack=state.super=state.aim=null;state.mood=false;state.pass=false;for(const kind of Object.keys(sticks))paint(kind,null)}
 const originalClear=clearInput
 clearInput=function(){resetTouch();originalClear()}
 function frame(){
   const show=enabled()
   if(layer.hidden===show){layer.hidden=!show;if(!show)resetTouch();else applySavedLayout()}
   if(show){
     const me=activeGame.players.find(p=>p.id===myId)
     const pass=layer.querySelector('[data-mobile=pass]'),form=layer.querySelector('[data-mobile=form]')
     pass.hidden=![2,22,23,25].includes(activeGame.mode);form.hidden=!A.forms[me?.hero]
     sticks.super.classList.toggle('ready',me?.ult<=0)
     layer.querySelector('[data-mobile=wake]').classList.toggle('ready',me?.energy>=12)
   }
   requestAnimationFrame(frame)
 }
 window.addEventListener('pagehide',resetTouch)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)resetTouch()})
 layer.addEventListener('contextmenu',e=>e.preventDefault())
 const layoutKey='aira-mobile-controls-v1'
 const customNames={move:'Movimento',attack:'Ataque',super:'Super',dodge:'Esquiva',wake:'Gange',gear:'Acess├│rio',form:'Forma',pass:'Passe',mood:'Emote',pause:'Pausa'}
 const ids=Object.keys(customNames)
 const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n))
 const clean=(value)=>{
   const result={}
   if(value&&typeof value==='object')for(const id of ids){
     const v=value[id]
     if(v&&Number.isFinite(v.x)&&Number.isFinite(v.y)&&Number.isFinite(v.scale))result[id]={x:clamp(v.x,0,1),y:clamp(v.y,0,1),scale:clamp(v.scale,.65,1.8)}
   }
   return result
 }
 let saved={}
 try{saved=clean(JSON.parse(localStorage.getItem(layoutKey)||'{}'))}catch(_){}
 const copy=value=>JSON.parse(JSON.stringify(value))
 const controls={}
 for(const [id,node] of Object.entries(sticks)){controls[id]=node;node.dataset.controlId=id}
 for(const node of layer.querySelectorAll('button[data-mobile]')){controls[node.dataset.mobile]=node;node.dataset.controlId=node.dataset.mobile}
 controls.pause=el('pause')
 controls.pause.dataset.controlId='pause'
 function saveSlots(nodes){
   const rows={}
   for(const [id,node] of Object.entries(nodes)){
     const marker=document.createComment('mobile-'+id)
     node.before(marker)
     rows[id]={marker,css:node.getAttribute('style')}
   }
   return rows
 }
 const gameSlots=saveSlots(controls)
 function resetPositions(nodes,slots){
   for(const [id,node] of Object.entries(nodes)){
     const {marker,css}=slots[id]
     if(node.previousSibling!==marker)marker.after(node)
     if(css===null)node.removeAttribute('style');else node.setAttribute('style',css)
     node.classList.remove('m683-custom')
   }
 }
 function applyPositions(nodes,slots,holder,layout,preview=false){
   const box=holder.getBoundingClientRect()
   if(box.width<10||box.height<10)return
   // Reset first, so all default layout geometry is measured at the current screen size.
   for(const [id,node] of Object.entries(nodes))if(node.classList.contains('m683-custom')){
     const marker=slots[id].marker
     marker.after(node)
     node.style.cssText=slots[id].css||''
     node.classList.remove('m683-custom')
   }
   const sizes={}
   for(const [id,node] of Object.entries(nodes)){
     const r=node.getBoundingClientRect()
     // Some game abilities aren't visible for every Xunk/mode. Their dimensions are
     // nevertheless needed later. Temporarily measure only the hidden control.
     if(!r.width&&!preview&&node.hidden){
       node.hidden=false
       const measured=node.getBoundingClientRect()
       sizes[id]={w:measured.width,h:measured.height,font:parseFloat(getComputedStyle(node).fontSize)}
       node.hidden=true
     }else sizes[id]={w:r.width,h:r.height,font:parseFloat(getComputedStyle(node).fontSize)}
   }
   for(const [id,v] of Object.entries(layout)){
     const node=nodes[id],size=sizes[id]
     if(!node||!size?.w||!size.h)continue
     const maxScale=Math.min(v.scale,(box.width-12)/size.w,(box.height-12)/size.h)
     const w=size.w*maxScale,h=size.h*maxScale
     const x=clamp(v.x*box.width-w/2,6,Math.max(6,box.width-w-6))
     const y=clamp(v.y*box.height-h/2,6,Math.max(6,box.height-h-6))
     if(id!=='pause')holder.append(node)
     node.classList.add('m683-custom')
     Object.assign(node.style,{position:'absolute',left:x+'px',top:y+'px',bottom:'auto',right:'auto',width:w+'px',height:h+'px',fontSize:(size.font*maxScale)+'px',margin:'0',padding:id==='pause'?'0':node.style.padding})
     // #pause is positioned relative to #game, which has the same bounds as the touch layer.
   }
 }
 function applySavedLayout(){applyPositions(controls,gameSlots,layer,saved)}
 let editor=null,previewLayer=null,previewNodes=null,previewSlots=null,draft=null,selected='move',drag=null,lastFocus=null,inerts=[]
 function setSelection(id){
   if(!ids.includes(id))return
   selected=id
   editor.querySelector('#m683-control-select').value=id
   const size=editor.querySelector('#m683-size')
   size.value=Math.round((draft[id]?.scale||1)*100)
   editor.querySelector('#m683-size-value').textContent=size.value+'%'
   for(const [name,node] of Object.entries(previewNodes))node.classList.toggle('m683-selected',name===selected)
 }
 function currentValue(id){
   const item=previewNodes[id].getBoundingClientRect(),arena=previewLayer.getBoundingClientRect()
   return draft[id]||{x:(item.left+item.width*.5-arena.left)/arena.width,y:(item.top+item.height*.5-arena.top)/arena.height,scale:1}
 }
 function repaintPreview(){
   applyPositions(previewNodes,previewSlots,previewLayer,draft,true)
   setSelection(selected)
 }
 function moveSelected(x,y){
   const old=currentValue(selected)
   draft[selected]={...old,x:clamp(x,0,1),y:clamp(y,0,1)}
   repaintPreview()
 }
 function closeEditor(){
   if(!editing)return
   editing=false;drag=null
   editor.remove();editor=null;previewLayer=null;previewNodes=null;previewSlots=null;draft=null
   for(const [node,before] of inerts)node.inert=before
   inerts=[]
   clearInput()
   if(!layer.hidden)applySavedLayout()
   lastFocus?.focus?.({preventScroll:true});lastFocus=null
 }
 function openEditor(){
   if(editing||activeGame&&!activeGame.practice)return
   editing=true;clearInput();lastFocus=document.activeElement
   resetPositions(controls,gameSlots)
   draft=copy(saved);selected='move';drag=null
   editor=document.createElement('div')
   editor.id='m683-editor';editor.setAttribute('role','dialog');editor.setAttribute('aria-modal','true');editor.setAttribute('aria-label','Personalizar controles do celular')
   editor.innerHTML='<div class="m683-editor-field" aria-hidden="true"><div class="m683-field-center"></div><div class="m683-field-wall a"></div><div class="m683-field-wall b"></div><div class="m683-field-wall c"></div><span>PR├ëVIA DA ARENA</span></div><div class="m683-editor-toolbar"><div class="m683-editor-title"><strong>PERSONALIZAR CONTROLES</strong><small>Arraste qualquer bot├úo para o seu lugar.</small><button type="button" id="m683-dock" aria-label="Mover painel" title="Mover painel">Ôåò</button></div><div class="m683-editor-row"><label>Controle <select id="m683-control-select" aria-label="Controle selecionado"></select></label><label class="m683-range">Tamanho <input type="range" id="m683-size" min="65" max="180" step="5" value="100" aria-label="Tamanho do controle"><output id="m683-size-value">100%</output></label></div><div class="m683-editor-actions"><button type="button" id="m683-reset" class="m683-reset">Restaurar padr├úo</button><button type="button" id="m683-cancel">Cancelar</button><button type="button" id="m683-save" class="m683-save">Salvar</button></div></div>'
   previewLayer=layer.cloneNode(true)
   previewLayer.id='mobile683-editor-layer';previewLayer.hidden=false
   previewLayer.setAttribute('aria-label','├ürea de edi├º├úo dos controles')
   previewNodes={}
   for(const node of previewLayer.querySelectorAll('[data-control-id]')){
     node.hidden=false;node.removeAttribute('style');node.classList.remove('held','ready','m683-custom')
     node.querySelector('i')?.removeAttribute('style')
     previewNodes[node.dataset.controlId]=node
   }
   const pausePreview=controls.pause.cloneNode(true)
   pausePreview.removeAttribute('id');pausePreview.removeAttribute('data-do');pausePreview.removeAttribute('style')
   pausePreview.className='m683-editor-pause';pausePreview.hidden=false
   pausePreview.setAttribute('aria-label','Pausa');pausePreview.textContent='II'
   previewNodes.pause=pausePreview
   previewLayer.append(pausePreview)
   previewSlots=saveSlots(previewNodes)
   editor.insertBefore(previewLayer,editor.querySelector('.m683-editor-toolbar'))
   document.body.append(editor)
   for(const id of ['home','modal','game']){
     const node=el(id)
     if(node){inerts.push([node,node.inert]);node.inert=true}
   }
   const select=editor.querySelector('#m683-control-select')
   for(const [id,name] of Object.entries(customNames)){const option=document.createElement('option');option.value=id;option.textContent=name;select.append(option)}
   select.onchange=()=>setSelection(select.value)
   const size=editor.querySelector('#m683-size')
   size.oninput=()=>{
     const old=currentValue(selected)
     draft[selected]={...old,scale:+size.value/100}
     repaintPreview()
   }
   const panel=editor.querySelector('.m683-editor-toolbar')
   editor.querySelector('#m683-dock').onclick=()=>editor.classList.toggle('m683-dock-bottom')
   editor.querySelector('#m683-reset').onclick=()=>{draft={};resetPositions(previewNodes,previewSlots);repaintPreview()}
   editor.querySelector('#m683-cancel').onclick=closeEditor
   editor.querySelector('#m683-save').onclick=()=>{
     const value=clean(draft)
     try{localStorage.setItem(layoutKey,JSON.stringify(value));saved=value;closeEditor();applySavedLayout();toast('Controles do celular salvos!')}
     catch(_){editor.querySelector('.m683-editor-title small').textContent='N├úo foi poss├¡vel salvar. Tente novamente.'}
   }
   for(const [id,node] of Object.entries(previewNodes)){
     node.tabIndex=0;node.setAttribute('aria-label',customNames[id]+' ÔÇó arrastar ou ajustar tamanho')
     node.addEventListener('focus',()=>setSelection(id))
     node.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();setSelection(id)})
     node.addEventListener('pointerdown',e=>{
       if(drag||e.button!==0)return
       e.preventDefault();e.stopPropagation()
       setSelection(id)
       const box=node.getBoundingClientRect()
       drag={id:e.pointerId,control:id,dx:e.clientX-box.left-box.width*.5,dy:e.clientY-box.top-box.height*.5,startX:e.clientX,startY:e.clientY,moved:false}
       editor.setPointerCapture?.(e.pointerId);editor.classList.add('m683-dragging')
     })
   }
   editor.addEventListener('pointermove',e=>{
     if(drag?.id!==e.pointerId)return
     e.stopPropagation();e.preventDefault()
     if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<4)return
     drag.moved=true
     const box=previewLayer.getBoundingClientRect()
     selected=drag.control
     moveSelected((e.clientX-drag.dx-box.left)/box.width,(e.clientY-drag.dy-box.top)/box.height)
   })
   function stopDrag(e){
     if(drag?.id!==e.pointerId)return
     e.stopPropagation()
     const r=previewNodes[drag.control].getBoundingClientRect(),t=panel.getBoundingClientRect()
     if(drag.moved&&r.left<t.right&&r.right>t.left&&r.top<t.bottom&&r.bottom>t.top)editor.classList.toggle('m683-dock-bottom')
     drag=null;editor.classList.remove('m683-dragging')
   }
   editor.addEventListener('pointerup',stopDrag);editor.addEventListener('pointercancel',stopDrag);editor.addEventListener('lostpointercapture',stopDrag)
   repaintPreview();select.focus({preventScroll:true})
 }
 document.addEventListener('keydown',e=>{
   if(!editing)return
   e.stopImmediatePropagation()
   if(e.key==='Escape'){e.preventDefault();closeEditor();return}
   const id=e.target?.dataset?.controlId
   if(id&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
     e.preventDefault();setSelection(id);const old=currentValue(id),box=previewLayer.getBoundingClientRect()
     moveSelected(old.x+((e.key==='ArrowRight'?1:0)-(e.key==='ArrowLeft'?1:0))*8/box.width,old.y+((e.key==='ArrowDown'?1:0)-(e.key==='ArrowUp'?1:0))*8/box.height)
   }
 },true)
 document.addEventListener('keyup',e=>{if(editing)e.stopImmediatePropagation()},true)
 window.addEventListener('resize',()=>{if(editing)repaintPreview();else if(!layer.hidden)applySavedLayout()})
 window.mobile683Editor={open:openEditor,active:()=>editing}
 frame()
})()
