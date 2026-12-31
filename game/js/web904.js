'use strict';
// Public website only; never register a second mobile controller in the Windows/Android shells.
(()=>{
 const publicPage=location.protocol==='https:'&&/\.github\.io$/i.test(location.hostname);
 const testPage=(location.hostname==='localhost'||location.hostname==='127.0.0.1')&&new URLSearchParams(location.search).get('web904')==='1';
 if(!publicPage&&!testPage)return;
 if(!Array.isArray(window.airaScripts))throw Error('AIRA web: lista de scripts indisponível');
 if(window.airaScripts.some(src=>/(?:^|\/)mobile-683\.js(?:\?|$)/.test(src)))return;
 document.documentElement.classList.add('aira-web904');
 const isTouch=(navigator.maxTouchPoints||0)>0||matchMedia('(pointer: coarse)').matches||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
 const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
 const links=[['manifest','manifest904.json'],['apple-touch-icon','assets/web904-icon512.png']];
 for(const [rel,href] of links){const l=document.createElement('link');l.rel=rel;l.href=href;document.head.append(l);}
 const meta=document.querySelector('meta[name=viewport]');
 if(meta)meta.content='width=device-width,initial-scale=1,viewport-fit=cover';
 for(const [name,content] of [['theme-color','#10142b'],['apple-mobile-web-app-capable','yes'],['apple-mobile-web-app-status-bar-style','black-translucent'],['apple-mobile-web-app-title','AIRA']]){
   const old=document.querySelector('meta[name="'+name+'"]')||document.createElement('meta');old.name=name;old.content=content;if(!old.parentNode)document.head.append(old);
 }
 const button=document.getElementById('localPlay');if(button)button.textContent='Jogar neste dispositivo';
 const cloud=document.getElementById('cloudStatus');
 if(cloud)new MutationObserver(()=>{if(cloud.textContent==='Neste PC')cloud.textContent='Neste dispositivo';}).observe(cloud,{subtree:true,childList:true,characterData:true});
 if(!isTouch)return;
 document.documentElement.classList.add('aira-touch904');
 document.body.classList.add('aira-mobile');
 const css=document.createElement('link');css.rel='stylesheet';css.href='web-mobile904.css?v=904';document.head.append(css);
 window.airaScripts.push('js/web-mobile904.js?v=906');
 const form=document.getElementById('accountForm');
 if(form){const hint=document.createElement('p');hint.id='web904Hint';hint.textContent=apple?'No iPhone: use o Safari, gire o aparelho para a horizontal e, se quiser, toque em Compartilhar > Adicionar à Tela de Início.':'No celular: gire o aparelho para a horizontal. Os controles de toque aparecem na partida.';form.append(hint);}
})();
