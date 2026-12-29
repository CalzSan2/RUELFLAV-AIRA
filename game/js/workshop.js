'use strict'
const tileset=['Borracha','Parede','Água','Arbusto','Trampolim','Portal','Armadilha']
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
 if(persist){draft=cells;past=[];undone702=[];A.save('island',{code})}
}
function loadIsland(){
 const saved=A.load('island',{}).code
 if(saved)try{installMap(saved);draft=decodeMap(saved)}catch{}
 else delete A.maps[customSlot]
}
let mirror702=false,undone702=[],lastPaint702=null,held702=null
loadIsland()
const paths702=[
 'M5 15 15 4 21 10 11 20H9Z M9 11 15 16M10 20H21',
 'M3 5H21V19H3ZM3 12H21M12 5V12M7 12V19M17 12V19',
 'M3 8Q5 5 8 8T14 8T21 8M3 13Q5 10 8 13T14 13T21 13M3 18Q5 15 8 18T14 18T21 18',
 'M12 21V14M8 18C2 18 2 10 6 10C5 3 15 1 17 9C23 8 23 18 16 18M8 11 12 15 16 11',
 'M12 16V4M6 10 12 4 18 10M4 16V20H20V16',
 'M12 3C2 3 2 21 12 21C22 21 22 3 12 3ZM12 7C8 7 8 17 12 17C16 17 16 7 12 7Z',
 'M2 19 6 9 9 14 12 4 15 14 18 9 22 19Z'
]
const drawIcon702=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths702[i]+'"/></svg>'
function cellArt702(i,v){
 if(lockedCell(i))return i===104?'<i></i>':[58,96,134,74,112,150].includes(i)?'<b></b>':''
 return v?drawIcon702(v):''
}
function status702(){
 let message='Pronta para jogar'
 try{buildMap(draft)}catch(e){message=e.message}
 const valid=message==='Pronta para jogar'
 const test=el('check702')
 test.className=valid?'valid':'warn';test.textContent=(valid?'✓  ':'!  ')+message
 el('count702').textContent=draft.filter(Boolean).length+' peças    ·    '+draft.filter(v=>v===5).length+'/2 portais'
 for(const k of ['useMap','copyMap'])document.querySelector('[data-do="'+k+'"]').disabled=!valid
 for(const [k,n] of [['undo',past.length],['redo702',undone702.length],['clearMap',draft.some(Boolean)]])document.querySelector('[data-do="'+k+'"]').disabled=!n
 el('maptext').value=encodeMap(draft)
}
function editor(){
 const floor=draft.map((v,i)=>{
  const locked=lockedCell(i),col=i%19
  return '<button data-cell="'+i+'" class="t'+v+(locked?(col<2?' west':col>16?' east':' center'):'')+'" '+(locked?'disabled':'')+' aria-label="Coluna '+(col+1)+', linha '+(1+Math.floor(i/19))+'">'+cellArt702(i,v)+'</button>'
 }).join('')
 const tools=tileset.map((v,i)=>button('brush:'+i,'<b>'+drawIcon702(i)+'</b>'+v,active(i===brush,'paint702 t'+i))).join('')
 panel('editor','Criador de arenas','<div class="lab702"><div class="canvas702"><div class="bar702"><div><small>ILHA PERSONALIZADA</small><strong id="count702"></strong></div>'+button('undo','↶ Desfazer','tab')+button('redo702','↷ Refazer','tab')+button('clearMap','Limpar','tab')+'</div><div id="floor702">'+floor+'</div><div class="foot702"><span id="check702" role="status"></span><small>19 × 11　 •　 Arraste para pintar</small></div></div><aside><small>FERRAMENTAS</small>'+tools+button('mirror702','◧　Espelhar '+(mirror702?'✓':''),active(mirror702,'switch702'))+button('sample702','Abrir modelo','tab')+'</aside><div class="actions702"><input id="maptext" aria-label="Código da arena" placeholder="AIRA-MAP-…">'+button('readMap','Importar')+button('copyMap','Copiar código')+button('useMap','Salvar e usar','btn hot')+'</div></div>')
 status702()
}
function rememberDraft(){
 past.push([...draft]);if(past.length>35)past.shift()
 undone702=[]
}
function paintTile(target){
 const i=Number(target?.closest('[data-cell]')?.dataset.cell)
 if(!Number.isInteger(i)||lockedCell(i)){lastPaint702=null;return}
 const x=i%19,y=Math.floor(i/19),start=lastPaint702||[x,y],dx=x-start[0],dy=y-start[1],steps=Math.max(1,Math.abs(dx),Math.abs(dy))
 let changed=false
 function fill(n){
  if(lockedCell(n)||draft[n]===held702)return
  if(!drawing){rememberDraft();drawing=true}
  draft[n]=held702
  const b=el('floor702').children[n]
  b.className='t'+held702;b.innerHTML=cellArt702(n,held702);changed=true
 }
 for(let j=1;j<=steps;j++){
  const u=Math.round(start[0]+dx*j/steps),r=Math.round(start[1]+dy*j/steps)
  fill(r*19+u);if(mirror702)fill(r*19+18-u)
 }
 lastPaint702=[x,y]
 if(changed)status702()
}
document.addEventListener('pointerdown',e=>{
 if(page!=='editor'||!e.isPrimary||!e.target.closest('[data-cell]'))return
 e.preventDefault();held702=e.button===2?0:brush;lastPaint702=null;paintTile(e.target)
})
document.addEventListener('contextmenu',e=>{if(page==='editor'&&e.target.closest('#floor702'))e.preventDefault()})
document.addEventListener('pointermove',e=>{
 if(page==='editor'&&e.isPrimary&&held702!==null)paintTile(document.elementFromPoint(e.clientX,e.clientY))
})
document.addEventListener('click',e=>{
 if(page==='editor'&&!e.detail&&e.target.hasAttribute('data-cell')){held702=brush;paintTile(e.target);end702()}
})
function end702(){drawing=false;lastPaint702=held702=null}
for(const ev of ['pointerup','pointercancel','blur'])window.addEventListener(ev,end702)
async function doMap(k,v){
 if(k==='brush'){brush=+v;return editor()}
 if(k==='undo'&&past.length){undone702.push(draft);draft=past.pop();return editor()}
 if(k==='redo702'&&undone702.length){past.push(draft);draft=undone702.pop();return editor()}
 if(k==='mirror702'){mirror702=!mirror702;return editor()}
 if(k==='sample702'){
   rememberDraft();draft=blankMap()
   for(const [v,x,y] of [[1,4,2],[1,4,3],[1,5,3],[1,6,7],[1,6,8],[1,5,7],[1,8,2],[1,8,8],[2,4,5],[2,5,5],[2,6,5],[3,3,2],[3,3,3],[3,4,7],[3,4,8],[3,5,8],[3,8,4],[3,8,6],[4,7,1],[5,3,9],[6,7,6]]){
    draft[y*19+x]=draft[y*19+18-x]=v
   }
   return editor()
 }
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

