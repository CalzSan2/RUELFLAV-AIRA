'use strict'
// Silhuetas, roupas e adereços dos Xunks. Todas as peças seguem o esqueleto do modelo.
function heroicRig(id,skin,body,head,gun,legs,a){
 const jone=id===7,ink='#19152b',hair='#211325',gold='#ffb22a',ivory='#fffaff'
 const cloth=skin>=4?'#'+textiles[id][skin-4].split(':')[0]:skin?(jone?'#1a4e77':'#17345c'):(jone?'#241736':'#bd1228')
 const trim=skin>=4?'#'+textiles[id][skin-4].split(':')[1]:skin?'#38ecfb':jone?'#9c37f7':'#ff6915',face=jone?'#d98957':'#bc6034'
 const piece=shape
 head.position.y=1.53
 piece(head,'orb',face,0,.07,.02,1.35,1.29,1.18)
 piece(head,'orb',hair,0,.29,-.13,1.36,1.18,1.1)
 for(let side of [-1,1]){
   piece(head,'orb',face,.638*side,.036,-.01,.25,.345,.235)
   piece(head,'orb',ivory,.238*side,.08,.538,.315,.325,.132)
   piece(head,'orb',ink,.209*side,.087,.608,.169,.25,.079)
   piece(head,'orb',ivory,.179*side,.126,.652,.06,.066,.032,true)
   piece(head,'box',ink,.243*side,.249,.601,.404,.079,.069).rotation.z=.33*side
   if(jone){
     for(let k of [-1,1]){
       piece(head,'box',ink,side*.251,.097+k*.209,.635,.502,.06,.055)
       piece(head,'box',ink,side*.251+k*.223,.097,.635,.057,.416,.055)
     }
     piece(head,'box',ink,side*.545,.214,.361,.073,.082,.63).rotation.y=-side*.36
   }
   const leg=group(a,.267*side,.53,0);legs.push(leg)
   piece(leg,'orb',ink,0,-.15,0,.49,.65,.53)
   piece(leg,'orb',cloth,0,-.359,.095,.54,.38,.73)
   piece(leg,'orb',trim,0,-.465,.095,.56,.16,.77)
   piece(leg,'cyl',gold,0,-.224,0,.477,.066,.486)
   piece(body,'orb',cloth,side*.488,.875,.02,.41,.59,.47).rotation.z=side*.32
   piece(body,'cyl',gold,side*.526,.743,.166,.382,.1,.382)
   piece(body,'orb',face,side*.558,.722,.346,.389,.402,.414)
   piece(body,'box',cloth,side*.32,.79,-.385,.48,1.23,.145).rotation.z=side*.25
   piece(body,'orb',trim,side*.17,1.007,.321,.093,.532,.095).rotation.z=-side*.43
 }
 piece(head,'box',ink,0,-.214,.568,.186,.038,.041).rotation.z=.08
 if(jone){
   for(let j=0;j<3;j++)for(let i=0;i<12;i++){
     const t=i*Math.PI/6+j*.35,r=.57-j*.158
     piece(head,'orb',i%3===1?'#321d40':hair,Math.sin(t)*r,.482+j*.193+.045*Math.cos(i*4),Math.cos(t)*r-.034,.386,.397,.375)
   }
   piece(head,'orb',hair,0,.843,0,.502,.46,.5)
 }else if(!skin){
   piece(head,'orb',ivory,0,.501,-.01,1.55,1,1.46)
   piece(head,'orb',ivory,0,.438,.599,1.48,.127,1.15).rotation.x=.082
   piece(head,'orb',ivory,0,.988,0,.149,.09,.15)
   piece(head,'box',ink,0,.65,.692,.194,.167,.055).rotation.z=.785
   piece(head,'box',trim,0,.65,.728,.089,.078,.03).rotation.z=.785
 }
 piece(body,'orb',cloth,0,.827,0,.929,.973,.73)
 piece(body,'cyl',ink,0,.55,0,.921,.18,.784)
 piece(body,'orb',gold,0,.85,.409,.222,.227,.096)
 piece(body,'gem',trim,0,.85,.464,.137,.133,.053,true)
 for(let i=0;i<8;i++)piece(body,'orb',gold,(i-3.5)*.062,.925+Math.abs(i-3.5)*.055,.377,.063,.066,.061)
 const energy=piece(gun,'orb',trim,0,.01,.198,.41,.41,.41,true)
 for(let i=0;i<5;i++)piece(gun,'gem',gold,.24*Math.cos(i*1.257),.24*Math.sin(i*1.257),.215,.095,.194,.105)
 return energy
}
function outfit(id,skin,head,body,gun){
 if(!skin)return
 if(skin>=4)return collection(id,skin,head,body,gun)
 const gold='#ffd143',ice='#8dfff9',coal='#241d3b',white='#fffbed'
 const mat=skin===2?'#622de2':skin===3?'#d92e68':['#1954bb','#9f4e30','#29c591','#3888de','#fd7632','#211739','#2746c6','#192d57','#b81325','#49678d'][id]
 const edge=skin===2?gold:skin===3?white:[ice,gold,white,ice,gold,'#c499ff','#f95466',ice,gold,ice][id]
 const hatY=id===6?.38:.19
 const hat=group(head,0,hatY,0)
 function disk(y,w,h,c){shape(hat,'cyl',c,0,y,0,w,h,w)}
 shape(body,'cyl',mat,0,.758,0,1,.52,.803)
 shape(body,'cyl',edge,0,.555,0,1.065,.099,.844)
 shape(body,'gem',edge,0,.839,.445,.292,.292,.15,true)
 for(let side of [-1,1]){
   shape(body,'orb',mat,.468*side,1,.022,.51,.371,.49)
   shape(body,'cyl',edge,.51*side,.932,.072,.522,.077,.52)
   if(skin===2||[0,4,7].includes(id)){
     for(let k=0;k<3;k++){
       const wing=shape(body,'orb',id===7?coal:k===0?edge:white,side*(.75+.1*k),.94-k*.216,-.385,1.29-k*.21,.296,.245)
       wing.rotation.z=side*(.57-k*.18)
     }
   }
 }
 if(skin===2||id===4){
   const halo=ring(hat,.79,gold,1,.079);halo.position.y=id===4?1.22:.881
   for(let i=0;i<5;i++)shape(hat,'gem',edge,(i-2)*.235,.63,.48,.245,.39,.252)
 }else if(skin===3||id===3||id===5||id===7){
   for(let s of [-1,1]){
     shape(hat,'cone',edge,s*.54,.66,0,.398,.918,.427).rotation.z=-s*.51
     shape(hat,'box',mat,s*.49,.035,.458,.332,.313,.203).rotation.z=s*.25
     shape(body,'gem',edge,.64*s,1.212,0,.56,.735,.459)
   }
   shape(hat,'gem',edge,0,.522,.49,.347,.513,.237,true)
 }else if(id===8){
   shape(hat,'cone',mat,0,.645,0,2.135,.73,2.135)
   disk(.279,2.15,.072,gold)
   shape(head,'orb',coal,0,-.209,.433,1.081,.481,.456)
   for(let s of [-1,1])shape(body,'cyl',gold,.654*s,1,-.462,.124,1.824,.124).rotation.z=-s*.53
 }else if(id===6){
   shape(hat,'orb',mat,-.063,.53,0,1.771,.593,1.39).rotation.z=-.203
   shape(hat,'orb',edge,0,.881,0,.24,.234,.244)
   const palette=group(body,-.85,.884,.461);palette.rotation.z=-.38
   shape(palette,'orb','#fac98a',0,0,0,.745,.936,.18)
   for(let i=0;i<4;i++)shape(palette,'orb',['#ff1950',ice,gold,'#45dc45'][i],Math.cos(i*1.64)*.21,Math.sin(i*1.64)*.259,.087,.159,.158,.078)
 }else{
   disk(.642,1.697,.108,edge);disk(.844,1.199,id===1?.77:.4,mat)
   disk(.764,1.239,.132,edge)
   if(id===2)shape(hat,'cone',mat,0,1.084,0,1.29,.788,1.29)
   if(id===0)shape(hat,'gem',gold,0,.858,.608,.309,.333,.221)
 }
}

