'use strict'
const tileset=['Borracha','Parede','Água','Arbusto','Trampolim','Portal','Armadilha']
const tileGlyph=['','▣','≈','♣','↑','◎','✹']
const customSlot=9
const blankMap=()=>Array(209).fill(0)
let brush=1,draft=blankMap(),past=[],drawing=false
function lockedCell(i){
 const x=i%19,z=Math.floor(i/19)
 return x<=1||x>=17||z===5&&Math.abs(x-9)<2
}
function encodeMap(cells){
 let data=''
 for(let i=0;i<cells.length;i+=2)data+=String.fromCharCode(cells[i]*8+(cells[i+1]||0))
 return 'AIRA-MAP-'+btoa(data).replaceAll('+','-').replaceAll('/','_')
}
function decodeMap(code){
 if(typeof code!=='string'||!/^AIRA-MAP-[A-Za-z0-9_-]{140}$/.test(code))throw Error('Código de arena inválido')
 const raw=atob(code.slice(9).replaceAll('-','+').replaceAll('_','/'))
 const data=Array.from(raw,c=>[c.charCodeAt(0)>>3,c.charCodeAt(0)&7]).flat().slice(0,209)
 if(data.some((t,i)=>t>6||t&&lockedCell(i)))throw Error('Blocos inválidos na arena')
 return data
}
function buildMap(data){
 const blocks=[],features=[]
 data.forEach((type,i)=>{
   const x=(i%19*2-18)*A.scaleX,z=(Math.floor(i/19)*2-10)*A.scaleZ
   if(type===1)blocks.push({x,z,w:1.96*A.scaleX,h:1.96*A.scaleZ})
   if(type>1)features.push({x,z,type})
 })
 const n=features.filter(v=>v.type===5).length
 if(n!==0&&n!==2)throw Error('Use dois portais para formar um par.')
 const open=new Set([0]),queue=[0]
 for(const i of queue)for(const j of [i-1,i+1,i+19,i-19]){
   if(j<0||j>=209||open.has(j)||data[j]===1||Math.abs(i%19-j%19)>1)continue
   queue.push(j);open.add(j)
 }
 if(open.size+blocks.length!==209)throw Error('Deixe um caminho entre todas as áreas da arena.')
 return {...A.maps[1],name:'Ilha personalizada',ground:'#35668c',cap:'#61e6fa',blocks,features,code:encodeMap(data)}
}
function installMap(code,persist=false){
 const cells=decodeMap(code)
 A.maps[customSlot]=buildMap(cells);A.resetRoutes(customSlot)
 if(persist){draft=cells;past=[];A.save('island',{code})}
}
function loadIsland(){
 const saved=A.load('island',{}).code
 if(saved)try{installMap(saved);draft=decodeMap(saved)}catch{}
 else delete A.maps[customSlot]
}
loadIsland()
function editor(){
 panel('editor','Criar arena','<div class="work"><section><div id="mesh">'+draft.map((v,i)=>'<button data-cell="'+i+'" class="t'+v+'" '+(lockedCell(i)?'disabled':'')+'>'+tileGlyph[v]+'</button>').join('')+'</div><small>Arraste para pintar. As zonas marcadas ficam livres para a bola e os jogadores.</small></section><aside>'+tileset.map((v,i)=>button('brush:'+i,'<b class="t'+i+'">'+(tileGlyph[i]||'×')+'</b>'+v,active(i===brush,'brush'))).join('')+button('undo','Desfazer','tab',!past.length)+button('clearMap','Limpar','tab')+'</aside></div><div class="line codeTools"><input id="maptext" aria-label="Código da arena" placeholder="Cole o código AIRA-MAP-…" value="'+encodeMap(draft)+'">'+button('readMap','Importar')+button('copyMap','Copiar código')+button('useMap','Salvar e usar','btn hot')+'</div>')
}
function rememberDraft(){
 past.push([...draft]);if(past.length>35)past.shift()
}
function paintTile(target){
 const i=Number(target?.dataset?.cell)
 if(!Number.isInteger(i)||lockedCell(i)||draft[i]===brush)return
 draft[i]=brush;target.className='t'+brush;target.textContent=tileGlyph[brush]
 el('maptext').value=encodeMap(draft)
 document.querySelector('[data-do="undo"]').disabled=false
}
document.addEventListener('pointerdown',e=>{
 if(page==='editor'&&e.target.hasAttribute('data-cell')){rememberDraft();drawing=true;paintTile(e.target)}
})
document.addEventListener('pointermove',e=>{
 if(page==='editor'&&drawing)paintTile(document.elementFromPoint(e.clientX,e.clientY))
})
for(const ev of ['pointerup','pointercancel','blur'])window.addEventListener(ev,()=>drawing=false)
async function doMap(k,v){
 if(k==='brush'){brush=+v;return editor()}
 if(k==='undo'){draft=past.pop()||draft;return editor()}
 if(k==='clearMap'){rememberDraft();draft=blankMap();return editor()}
 if(k==='readMap'){
   const data=decodeMap(el('maptext').value.trim());buildMap(data)
   rememberDraft();draft=data;editor();toast('Arena importada. Salve para jogar.');return
 }
 const code=buildMap(draft).code
 if(k==='copyMap'){
   el('maptext').value=code
   try{await navigator.clipboard.writeText(code);toast('Código da arena copiado')}
   catch{el('maptext').select();toast('Pressione Ctrl+C para copiar')}
   return
 }
 installMap(code,true);if(mode===16)mode=2;map=customSlot;ranked=false;closePanel();home();toast('Arena selecionada • pronta para jogar')
}

