'use strict';
function origamiFold(parent,verts,indices,color,edge='#b69568'){
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3));geo.setIndex(indices);geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,materials['origamiPaper'+color]??=new T.MeshStandardMaterial({color,roughness:.83,side:T.DoubleSide}));mesh.userData.owned88=true;parent.add(mesh);
 const lineGeo=new T.EdgesGeometry(geo,18),line=new T.LineSegments(lineGeo,materials['origamiFoldLine'+edge]??=new T.LineBasicMaterial({color:edge,transparent:true,opacity:.64}));line.userData.owned88=true;parent.add(line);return mesh;
}
function origamiPlaneModel(parent,color='#fff0cf'){
 const a=group(parent);
 origamiFold(a,[[0,.07,.95],[-.72,.02,-.56],[0,.16,-.27],[.72,.02,-.56],[0,-.14,-.60]],[0,1,2,0,2,3],color);
 origamiFold(a,[[0,.07,.95],[0,.16,-.27],[0,-.14,-.60],[0,-.075,.35]],[0,1,3,1,2,3],'#dcad77');return a;
}
function origamiRig(parent,skin=0,evolved=false){
 const a=group(parent),solid=group(a),body=group(solid),head=group(body,0,1.63,0),gun=group(body),arms=[],legs=[],paper=group(a),evoWings=[];
 const cream=evolved?'#fff1bc':'#fff1ce',shade=evolved?'#c97b27':'#dcbf91',red=evolved?'#71284c':'#b73e47',ink='#35283f',gold='#f4b633';
 const O=(g,c,x,y,z,w,h,d)=>shape(g,'orb',c,x,y,z,w,h,d);
 const B=(g,c,x,y,z,w,h,d)=>shape(g,'box',c,x,y,z,w,h,d);
 function diamond(g,x,y,z,w,h,d,c=cream){
   const v=[[0,h/2,0],[-w/2,0,d/4],[0,-h/2,0],[w/2,0,d/4],[0,0,d/2],[0,0,-d/2]].map(q=>[q[0]+x,q[1]+y,q[2]+z]);
   origamiFold(g,v,[0,1,4,1,2,4,2,3,4,3,0,4],c);origamiFold(g,v,[0,5,1,1,5,2,2,5,3,3,5,0],shade);
 }
 diamond(body,0,.92,0,1.06,1.18,.68);
 origamiFold(body,[[-.45,1.30,.21],[0,.82,.40],[.45,1.30,.21],[0,1.40,.33]],[0,1,3,1,2,3],red);
 origamiFold(body,[[-.44,.78,.23],[0,.50,.14],[.44,.78,.23],[0,.65,.37]],[0,1,3,1,2,3],red);
 // Folded crane-inspired head, pointed corners and a raised central forehead fold.
 diamond(head,0,.14,0,1.34,1.22,.88);
 const top=[[0,.79,0],[-.65,.33,-.03],[-.46,.44,.25],[0,.31,.49],[.46,.44,.25],[.65,.33,-.03]];
 origamiFold(head,top,[0,1,2,0,2,3,0,3,4,0,4,5],cream);
 for(const side of [-1,1]){
   origamiFold(head,[[side*.43,.42,-.04],[side*.76,.67,-.24],[side*.69,.04,.12],[side*.42,.12,.36]],[0,1,2,0,2,3],side===1?shade:cream);
   const eye=O(head,ink,side*.25,.17,.405,.30,.27,.10);eye.rotation.z=side*.15;
   const shine=O(head,'#ffffff',side*.23,.21,.456,.105,.105,.03);O(head,gold,side*.29,.12,.448,.10,.08,.03);
   const arm=group(body,side*.54,1.23,0);
   diamond(arm,side*.14,-.23,.01,.43,.65,.36);origamiFold(arm,[[0,-.03,0],[side*.56,-.19,-.05],[side*.61,-.55,.10],[side*.11,-.44,.23]],[0,1,3,1,2,3],cream);
   diamond(arm,side*.16,-.57,.11,.35,.35,.30,red);arms.push(arm);
   const leg=group(solid,side*.23,.48,0);diamond(leg,0,-.17,.01,.33,.47,.34);origamiFold(leg,[[-.24,-.26,-.04],[.24,-.26,-.04],[0,-.37,.47],[0,-.10,.12]],[0,3,2,3,1,2],red);legs.push(leg);
   const wing=group(body,side*.14,1.25,-.19);origamiFold(wing,[[0,.20,0],[side*.84,.66,-.10],[side*.69,-.26,-.19],[side*.23,-.13,-.38]],[0,1,3,1,2,3],evolved?gold:shade);
   if(evolved){
     const fans=group(body,side*.23,1.38,-.30);evoWings.push(fans);
     for(let j=0;j<3;j++){const d=j*.22,h=.72-j*.30,l=.98+j*.22;
       origamiFold(fans,[[0,.08,0],[side*l,h,-.30-d],[side*(l+.13),h-.45,-.45-d],[side*.25,-.26,-.24]],[0,1,3,1,2,3],j===1?'#fff9cf':gold,'#744228');
       origamiFold(fans,[[side*.25,-.26,-.24],[side*l,h,-.30-d],[side*(l+.13),h-.45,-.45-d]],[0,1,2],j===1?'#d3872c':'#b95737','#8a4026');
     }
     // The master paper artisan wears layered folded shoulder guards and cuff origami.
     origamiFold(arm,[[0,.20,.16],[side*.52,.23,.22],[side*.45,-.30,.24],[0,-.23,.25]],[0,1,3,1,2,3],gold,'#8c5427');
     origamiFold(arm,[[side*.02,-.24,.26],[side*.43,-.33,.28],[side*.07,-.66,.29]],[0,1,2],red,'#784252');
     origamiFold(head,[[side*.31,.42,.35],[side*.62,.77,.19],[side*.44,.89,-.08],[side*.10,.68,.31]],[0,1,3,1,2,3],gold,'#985329');
     origamiFold(head,[[side*.48,.29,.36],[side*.68,.06,.06],[side*.33,-.13,.41]],[0,1,2],'#de9c43','#8c5427');
   }
 }
 if(evolved){
   // A tall folded crown and crane chest insignia create a new silhouette.
   origamiFold(head,[[0,1.14,-.02],[-.24,.64,.30],[0,.49,.49],[.24,.64,.30],[0,.73,-.30]],[0,1,2,0,2,3,0,3,4,0,4,1],gold,'#985329');
   origamiFold(body,[[-.45,1.28,.34],[0,1.50,.45],[.45,1.28,.34],[0,.88,.51]],[0,1,3,1,2,3],gold,'#8e4e29');
   const badge=origamiPlaneModel(body,'#fff8d6');badge.position.set(0,1.18,.56);badge.rotation.x=Math.PI/2;badge.scale.setScalar(.26);
   for(const side of [-1,1])origamiFold(body,[[side*.13,.79,.39],[side*.38,.91,.30],[side*.31,.49,.21],[side*.09,.42,.35]],[0,1,3,1,2,3],gold,'#8e4e29');
 }
 const mouth=B(head,red,0,-.16,.345,.23,.055,.09);mouth.rotation.z=-.08;
 const crest=origamiPlaneModel(gun,cream);crest.position.set(0,.99,-.54);crest.scale.setScalar(.62);crest.rotation.x=-Math.PI/2;
 // A wide folded parchment leaf, curled leading edge, visible seal, paper streams.
 const sheet=group(paper),curl=group(sheet,0,.10,.65),tail=group(sheet,0,.09,-.64);
 const border=evolved?'#c68c35':'#b88b61',paperColor=evolved?'#ffe1a1':'#fff3d1';
 const v=[[-.77,.04,-.83],[.77,.04,-.83],[-.77,.07,.71],[.77,.07,.71],[0,.25,0],[0,.10,-.83],[0,.20,.71]];
 origamiFold(sheet,v,[0,5,4,0,4,2,2,4,6,5,1,4,1,3,4,3,6,4],paperColor,border);
 origamiFold(curl,[[-.77,0,0],[.77,0,0],[-.70,.28,.24],[.70,.28,.24],[0,.36,.27]],[0,1,4,0,4,2,1,3,4],cream,border);
 origamiFold(tail,[[-.72,0,0],[.72,0,0],[-.60,.06,-.28],[.60,.06,-.28],[0,.16,-.34]],[0,1,4,0,4,2,1,3,4],shade,border);
 // Decorative red ink border, central folded seal, and asymmetric fine fold markings.
 for(const side of [-1,1])origamiFold(sheet,[[side*.67,.13,-.63],[side*.73,.10,-.63],[side*.73,.12,.58],[side*.67,.15,.58]],[0,1,2,0,2,3],red,border);
 const seal=group(sheet,0,.285,.08);const sealMark=origamiPlaneModel(seal,red);sealMark.scale.setScalar(.38);sealMark.rotation.y=Math.PI/2;
 if(evolved){for(const side of [-1,1])origamiFold(sheet,[[side*.63,.11,-.60],[side*1.13,.12,-.35],[side*.92,.20,.48],[side*.63,.17,.58]],[0,1,3,1,2,3],gold,border);}
 paper.visible=false;
 const pose=(t,p={})=>{
   solid.visible=!p.origamiSheet;paper.visible=!!p.origamiSheet;
   if(paper.visible){const moving=p.walk||Math.hypot(p.vx||0,p.vz||0)>.15;
     paper.position.y=.26+.12*Math.sin(t*(moving?11:3));paper.rotation.z=.13*Math.sin(t*9);paper.rotation.x=(moving?-.13:0)+.07*Math.sin(t*8);
     curl.rotation.x=.18+.21*Math.sin(t*10);tail.rotation.x=-.15+.29*Math.sin(t*8+1);return;
   }
   const walk=p.walk||p.preview800,beat=t*(walk?9:2.4);body.position.y=(walk?.06:.025)*Math.abs(Math.sin(beat));head.rotation.z=.04*Math.sin(t*2);
   legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(walk?.5:.03));
   arms.forEach((arm,i)=>{arm.rotation.x=Math.sin(beat+i*Math.PI)*(walk?.45:.04)-(p.casting?.5:0);arm.rotation.z=(i?1:-1)*.17;});
   evoWings.forEach((wing,i)=>{wing.rotation.y=(i?1:-1)*(.19+.14*Math.sin(t*(walk?7:2.9)));wing.rotation.z=(i?1:-1)*.06*Math.sin(t*4);});
 };
 return {a,body,head,gun,legs,arms,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),origamiRig:true};
}
