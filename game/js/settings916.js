'use strict';
// Reorganizes the native settings controls. Their values, handlers and actions are unchanged.
(()=>{
 const original=options;
 const tabs=[
   ['Vídeo','Imagem, resolução e tela','gear','Configuração de vídeo'],
   ['Som','Música, efeitos e rádio','bolt','Configuração de áudio'],
   ['Controles','Teclado, mouse e mira','swords','Personalize os comandos'],
   ['Ajuda','Como jogar e créditos','missions','Conheça o AIRA']
 ];
 const info={
   res:'Limite de resolução usado pelo jogo.',quality:'Ajuste a qualidade dos gráficos.',lang:'Idioma da interface do jogo.',
   camera902:'Escolha a visão durante as partidas.',music:'Volume da trilha sonora.',sfx:'Volume dos efeitos e ações.',sensitivity:'Velocidade de resposta da mira.'
 };
 function decorate(){
   const root=document.querySelector('#modal .content > .page58');
   if(page!=='settings'||!root||root.classList.contains('settings916'))return;
   const [banner,nav,...controls]=Array.from(root.children);
   if(!banner?.classList.contains('banner58')||!nav?.classList.contains('tabs58'))return;
   const index=filters58.settings,meta=tabs[index]||tabs[0];
   root.classList.add('settings916');
   banner.classList.add('settings916-banner');
   banner.querySelector('small').textContent='PREFERÊNCIAS • AIRA';
   nav.classList.add('settings916-nav');
   Array.from(nav.children).forEach((btn,i)=>{
     const t=tabs[i];if(!t)return;
     btn.innerHTML='<i aria-hidden="true">'+icon(t[2])+'</i><span><b>'+t[0]+'</b><small>'+t[1]+'</small></span><em aria-hidden="true">›</em>';
     btn.setAttribute('aria-pressed',String(index===i));
   });
   const rail=document.createElement('aside');rail.className='settings916-rail';
   rail.innerHTML='<div class="settings916-brand"><i>'+icon('gear')+'</i><div><small>OPÇÕES DO JOGO</small><h2>Configurações</h2></div></div>';
   rail.append(nav);
   const status=document.createElement('div');status.className='settings916-save';
   status.innerHTML='<span>✓</span><div><b>Salvamento automático</b><small>Suas preferências ficam salvas.</small></div>';
   rail.append(status);
   const content=document.createElement('div');content.className='settings916-content';
   content.append(banner);
   const head=document.createElement('h3');head.className='settings916-section-head';head.innerHTML=icon(meta[2])+' <span>'+meta[3]+'</span>';content.append(head);
   controls.forEach(node=>content.append(node));
   root.replaceChildren(rail,content);
   root.querySelectorAll('label').forEach(label=>{
     const input=label.querySelector('[data-set]');if(!input)return;
     const title=Array.from(label.childNodes).find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
     const wrap=document.createElement('span');wrap.className='settings916-label';const b=document.createElement('b');b.textContent=title?.textContent.trim()||input.dataset.set;wrap.append(b);
     const note=info[input.dataset.set];if(note){const small=document.createElement('small');small.textContent=note;wrap.append(small)}
     if(title)title.replaceWith(wrap);else label.prepend(wrap);
     if(input.tagName==='SELECT')label.classList.add('settings916-select');
     if(input.type==='range'){
       label.classList.add('settings916-slider');
       const meter=document.createElement('span');meter.className='settings916-rangebox';
       const output=input.nextElementSibling;if(output?.tagName==='OUTPUT'){label.append(meter);meter.append(input,output)}
       const sync=()=>input.style.setProperty('--fill916',((Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min))*100)+'%');
       sync();input.addEventListener('input',sync);
     }
   });
   content.querySelectorAll('p').forEach(p=>p.classList.add('settings916-tip'));
 }
 options=function(...args){const r=original(...args);decorate();return r};
 pages.settings=options;
})();
