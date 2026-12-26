// The memory cabin uses two aisles. Each seat-row mesh is uploaded just once.
// The memorial is arranged in three cabins. The strip numbers skip from 3 to 7.
const aisleX=1.38;
const seatSections10=[
 {k:'F',ids:[1,2,3],z:[5.988,7.526,9.064]},
 {k:'C',ids:[7,8,9,10,11,12,14],z:[10.932,12.086,14.926,16.08,17.234,18.388,19.542]},
 {k:'',ids:Array.from({length:22},(_,i)=>i+21),z:Array.from({length:22},(_,i)=>i<6?22.072+i*.842:29.298+(i-6)*.934)},
 {k:'T',ids:[43],z:[44.311]}
];
const rowCenters=seatSections10.flatMap(a=>a.z),rowIDs10=seatSections10.flatMap(a=>a.ids);
const seatMesh10=(near,k)=>(near?'seatRow':'seatFar')+k;
function seatBank(near,k){
 group=seatMesh10(near,k);
 const first=k==='F',exec=k==='C',wide=first||exec;
 const plan=first?[[-2.061,1],[0,2],[2.061,1]]:exec?[[-2.012,2],[0,3],[2.012,2]]:[[-2.06,2],[0,5],[2.06,2]];
 const shell=first?0xb4a799:exec?0x828386:0x514f52,fabric=material(first?0x61303a:exec?0x294459:0x414759,-.87),
 velour=material(first?0x673a41:exec?0x2c4253:0x483344,-.85),head=material(0xd9cbb3,-.77);
 for(let [cx,n] of plan){
  let spacing=first?.762:exec?.519:.446,w=n*spacing,frame=0x756f67,arm=first?0x544337:exec?0x344153:0x484951,steel=0xa5a092;

  box(cx,.348,.012,w,.068,.424,0x49494d);
  for(let t of [-1,1]){
   let x=cx+t*(w/2-.154);
   bar([x,.02,.23],[x,.374,.08],.045,.069,frame);bar([x,.02,-.18],[x,.374,.08],.045,.069,frame);
   box(x,.038,.025,.058,.038,.479,arm)
  }
  for(let k=0;k<=n;k++){
   let x=cx+(k-n*.5)*spacing;
   if(near){
    bar([x,.446,.151],[x,.628,.145],.042,.038,frame);
    bezel([x,.633,wide?.234:.246],wide?first?.125:.083:.054,.077,wide?.534:.463,.021,arm,X,Y,Z,3);
    box(x,.67,.014,wide?.086:.051,.015,wide?.492:.36,0x807d76);
    if(k===0||k===n){let s=k===0?-1:1;
     box(x+s*.029,.626,-.096,.009,.041,.127,0x272933);
     for(let i=0;i<3;i++)box(x+s*.036,.625,-.135+i*.041,.009,.016,.015,i===1?0xd9a97b:0x99998e)
    }
   }else box(x,.618,0,.052,.075,.446,arm)
  }
  for(let k=0;k<n;k++){
   let x=cx+(k-(n-1)*.5)*spacing;
   const sw=first?.619:exec?.463:.402,bh=first?.883:exec?.845:.79;
   if(wide){
    box(x,.333,-.069,sw,.22,.573,shell);
    box(x,.194,-.284,sw*.895,.243,.092,arm);
    box(x,.103,-.372,sw*.862,.034,.175,0x363434);
    box(x,.44,-.065,sw,.093,.531,velour);
    if(first){
     box(x,.731,.319,.705,.827,.107,0xa5988b);
     for(let t of [-1,1]){
      box(x+t*.349,.71,.199,.034,.924,.428,0xb5a894);
      box(x+t*.349,1.177,.189,.038,.018,.45,0x684537)
     }
    }
   }
   let v=unit([0,1,wide?.194:.145]),normal=unit([0,wide?-.194:-.145,1]);
   const place=(u,y,d)=>add([x,.421,.177],add([u,0,0],add(mul(v,y),mul(normal,d))));
   const shape=(u,y,d,a,b,t,r,m)=>bezel(place(u,y,d),a,b,t,r,m,X,v,normal,2);
   if(!near){
    block(place(0,.355,0),mul(X,sw),mul(v,bh),mul(normal,.116),fabric);
    block(place(0,bh-.097,0),mul(X,sw*.86),mul(v,.189),mul(normal,.145),head);
    block(place(0,.378,first?.246:.085),mul(X,sw*.873),mul(v,.25),mul(normal,.028),wide?0x202833:0x9e9b92);continue
   }
   ellip([x,.444,-.022],[sw*.487,.079,wide?.277:.238],velour,10,.4,6);
   shape(0,.37,.062,.999*sw,bh,.135,.063,shell);
   shape(0,.392,.036,.973*sw,bh,.157,.069,fabric);
   for(let s of [-1,1])ellip(place(s*sw*.39,.44,-.067),[.046,.291,.076],fabric,8,.68,5);
   ellip(place(0,bh-.104,-.052),[sw*.478,.107,.092],fabric,12,.52,6);
   // Linen headrest cover wraps over the crown of the seat.
   shape(0,bh-.093,.086,sw*.84,.224,.246,.034,head);
   bezel(place(0,bh-.096,-.166),sw*.84,.228,.031,.032,head,X,v,mul(normal,-1),3);
   if(wide){
    const q=first?.277:.164;
    shape(0,.498,q-.044,sw*.871,.281,.079,.033,shell);
    shape(0,.498,q,sw*.766,.225,.032,.022,0x302f31);
    shape(0,.503,q+.018,sw*.612,.169,.011,.011,material(0x12212b,-.53));
    shape(sw*.295,.417,q+.019,.008,.007,.01,.003,glow(0x62ad8c,.75));
    shape(0,.248,q-.007,sw*.814,.153,.073,.014,first?0x6b5446:0x5a6064);
    shape(0,.298,q+.031,.133,.017,.017,.007,steel);
    if(first){
     bezel([x,.435,-.439],.59,.301,.314,.068,0x65595a,X,Y,Z,5);
     ellip([x,.594,-.594],[.293,.048,.155],velour,12,.48,8)
    }
   }else{
    shape(0,.358,.124,.385,.395,.049,.039,0x34343c);
    shape(0,.359,.153,.367,.361,.031,.033,0x999690);
    surface(place(0,.363,.171),mul(X,.335),mul(v,.303),0xffffff,tiles.tray06);
    shape(0,.551,.176,.077,.026,.021,.008,0x56524d);
    shape(0,.103,.135,.347,.162,.05,.026,0x242831);
    surface(place(0,.171,.168),mul(X,.207),mul(v,.141),0xffffff,tiles.pass06);
    shape(0,.106,.18,.361,.129,.033,.027,fabric)
   }

   for(let s of [-1,1]){
    let q=[x+s*sw*.418,.501,.082],p=[x+s*sw*.113,.529,-.097+s*.055];bar(q,p,.036,.009,0x242430);
    box(...p,.062,.015,.043,s<0?arm:steel)
   }
  }
 }
}
function paxWindow(s,z,closed){
 const n=28;
 let levels=[[.247,.34,.128,.009,0xb4aea5],[.193,.272,.126,.045,0xe3ded4],[.158,.218,.105,.074,0xf1e7d8],[.14,.204,.098,.061,0xb8b3aa],[.125,.181,.09,.039,0x55575b],[.113,.167,.083,.026,0x363c47]];
 const p=(u,v,d)=>[s*(linerX(windowY+v)-d),windowY+v,z+u];
 function pt(l,k){return p(...portArc12(k,n,l[0],l[1],l[2]),l[3])}
 for(let i=1;i<levels.length;i++)for(let j=0;j<n;j++){
  let f=levels[i-1],b=levels[i],q=pt(b,j),r=pt(b,j+1);
  quad(pt(f,j),pt(f,j+1),r,q,b[4]);
  if(i===levels.length-1)quad(q,r,p(0,0,.026),p(0,0,.026),closed?0x968e84:material(0x587587,-1.21))
 }
 if(closed)box(...p(0,-.123,.044),.018,.019,.112,0x726c62)
}
function passengerLayout(){
 group='pax';
 for(let s of [-1,1]){
  for(let j=0;j<27;j++)face([s*1.36,.012,3.579+j*1.701],2.72,1.701,'carpet06',X,Z,0);
  for(let x of [1.164,1.596])box(x*s,.019,25.688,.018,.012,45.714,glow(0xeeb581,.48));
  box(s*2.622,.349,25.689,.149,.706,45.776,0xb3aa99);
  for(let {z,closed} of windows13)paxWindow(s,z,closed);
  // Window pelmet and kick rail, luggage bins with a curved aisle lip
  for(let [x,y,w,h,m] of [[2.542,.733,.094,.064,0xbcb8ad],[2.28,1.691,.157,.041,0xa2a097],[2.242,1.665,.091,.023,glow(0xffdbac,.9)],[2.543,.099,.098,.141,0x514c49],[.79,2.302,.043,.034,glow(0xffd89c)],[1.849,2.272,.051,.044,glow(0xffdbb4)]]){
   if(x<1.84)box(s*x,y,25.749,w,h,45.736,m);
   else for(let j=1;j<exits13.length;j++){
    let lo=exits13[j-1]+.586,hi=exits13[j]-.586;
    box(s*x,y,(lo+hi)/2,w,h,hi-lo,m)
   }
  }
  let ceiling=[[0,2.56],[.671,2.535],[.86,2.415],[1.044,2.352],[1.627,2.352],[1.814,2.285],[2.053,2.033],[2.311,1.789],[2.497,1.526]];
  for(let k=1;k<ceiling.length;k++){
   let [x,y]=ceiling[k-1],[X1,Y1]=ceiling[k];
   quad([s*x,y,2.81],[s*X1,Y1,2.81],[s*X1,Y1,48.716],[s*x,y,48.716],0xe0d8c7)
  }
  for(let i=0;i<32;i++){
   let z=3.965+i*1.383;
   const bin=(path,side)=>{
    let len=1.369;
    for(let k=1;k<path.length;k++){
     let [a,b]=path[k-1],[u,v]=path[k];
     quad([s*a,b,z-len/2],[s*a,b,z+len/2],[s*u,v,z+len/2],[s*u,v,z-len/2],k===1?0x615f5f:k===2?0xcfc7b8:k===3?0xe6dfd1:0xb2aea6);
     for(let h of [-1,1])quad([s*a,b,z+h*len/2],[s*u,v,z+h*len/2],[s*path[0][0],path[0][1],z+h*len/2],[s*path[0][0],path[0][1],z+h*len/2],0x686766)
    }
    let [x,y]=path[3];box(s*x,y+.032,z,.073,.052,.227,0x4a4540);box(s*x,y+.016,z,.082,.018,.149,0xa29b8d);
    face([s*(side?2.046:.529),side?1.76:1.924,z],.51,.163,'psu06',Z,X,.043)
   };
   if(!exits13.some(d=>abs(d-z)<1.327))bin([[2.408,1.739],[1.921,1.778],[1.814,1.826],[1.76,1.909],[1.731,2.081],[1.814,2.258],[2.111,2.15],[2.408,1.739]],true);
   bin([[0,1.921],[.703,1.948],[.84,1.98],[.916,2.06],[.929,2.166],[.837,2.302],[0,2.354],[0,1.921]],false);
   box(s*1.342,2.343,z,.622,.026,.017,0x73736f);
   if(i===1)face([s*1.69,2.052,z],.605,.171,'s14',s>0?Z:NZ,Y,.46)
  }
  for(let j=0;j<rowCenters.length;j++){
   let z=rowCenters[j];box(s*1.721,1.989,z,.033,.066,.151,0x4b4643);
   face([s*1.701,1.99,z],.108,.057,'seatNumber'+j,s>0?Z:NZ,Y,.77)
  }
  for(let z of exits13){
   box(s*aisleX,2.196,z,.453,.144,.085,0x343138);
   for(let t of [-1,1])face([s*aisleX,2.196,z+t*.047],.395,.124,'exit06',t>0?X:NX,Y,1.039)
   // Recessed doors and slide covers sit in the clear cross-aisles.
   group='paxExits13';let first=geom[group]?.length||0;
   let U=s>0?Z:NZ,dir=s>0?NX:X;
   // Wide return panels and a deep jamb conceal the gap around the plug.
   for(let t of [-1,1]){
    box(s*2.408,1.033,z+t*.56,.37,2.089,.079,0x918c83);
    box(s*2.214,1.037,z+t*.539,.016,2.038,.022,0x47454a)
   }
   bezel([s*2.282,1.045,z],1.082,2.092,.113,.126,0x7f7871,U,Y,dir,7);
   bezel([s*2.224,1.041,z],1.025,2.021,.077,.109,0xd5cfc0,U,Y,dir,7);
   bezel([s*2.104,.437,z],.925,.711,.171,.072,0x99958c,U,Y,dir,6);
   face([s*2.178,1.151,z],.489,.274,'hatch10',U,Y,.15);
   for(let k=0;k<3;k++)bezel([s*(2.176-.019*k),1.552,z],.232-k*.032,.275-k*.032,.023,.083,[0x555051,0xc4bdad,material(0x486278,-1.21)][k],U,Y,dir,8);
   for(let t of [-1,1]){
    let q=z+.401*t;
    roundRod([s*2.116,1.021,q],[s*2.116,1.505,q],.019,0x6c6b64,8);
    for(let y of [1.021,1.505])roundRod([s*2.116,y,q],[s*2.207,y,q],.022,0x838078,7)
   }
   roundRod([s*2.149,1.111,z+.17],[s*2.149,1.111,z-.135],.024,0x474648,9);
   face([s*2.166,1.815,z],.336,.117,'exit06',U,Y,.78);
   // Align both faces, controls and window with the narrowing wall, independent of aft furniture.
   let arr=geom[group];
   for(let i=first;i<arr.length;i+=12){
    if(z===exits13[0])arr[i+2]=z+(arr[i+2]-z)*hull14.widths[0]/hull14.widths[1];
    let y=arr[i+1],zv=arr[i+2],depth=abs(arr[i])-2.282;
    let u=clamp((zv-40.7)/8.04);
    arr[i]=s*(2.448-.293*y-.22*u*u+depth);
    arr[i+4]+=.293*s*arr[i+3]
   }
   group='pax'
  }
 }
 box(0,1.308,48.593,5.261,2.616,.114,0x999589);
 box(0,1.261,48.485,1.44,2.405,.139,0x6a655e);
 face([0,1.92,48.404],.885,.225,'seat06',NX,Y,.79);
 box(0,1.026,48.207,.811,.053,.458,0x3e4043);
 for(let j=0;j<22;j++){
  const t=j*PI/21,n=(j+1)*PI/21;
  roundRod([.166*cos(t),1.196+sin(t)*.252,48.285],[.166*cos(n),1.196+sin(n)*.252,48.285],.015,0x212025,6,.015,true)
 }
 for(let s of [-1,1]){
  ellip([s*.146,1.154,48.278],[.05,.101,.079],0x292932,10);
  box(s*1.789,1.115,48.445,1.401,2.239,.155,0xacaa9f);
  for(let j=0;j<17;j++)roundRod([s*(1.166+j*.081),.053,48.285],[s*(1.166+j*.081),2.198,48.285],.057,j%3?0x4a3338:0x664048,7,.052,true)
 }
  for(let s of [-1,1])for(let t of [-1,1]){
   let x=1.99*s;
   box(x,1.063,47.825+t*.293,.875,2.09,.581,0xa9a597);
   for(let k=0;k<6;k++){
    let y=.291+.286*k;
    box(1.548*s,y,47.825+t*.291,.043,.271,.555,0x5d5e62);
    box(1.513*s,y,47.825+t*.291,.05,.248,.528,0x888787);
    box(1.478*s,y+.044,47.825+t*.291,.027,.056,.161,0x444347)
   }
  }
 bar([.14,1.111,48.270],[.276,1.039,48.385],.009,.009,0x171819);
 for(let {k} of seatSections10)for(let near of [true,false])seatBank(near,k);
 memoryFittings10()
}
function memoryFittings10(){
 group='pax';
 // Through aisles stay clear across the partitions, crew closets and galleys.
 const bone=0xc8c1b1,edging=0x857b6e,alloy=0x777b80;
 for(let [z,id] of [[5.184,0],[10.087,1],[20.997,2]]){
  box(0,2.185,z,3.557,.195,.082,0xc2b6a6);
  for(let s of [-1,1]){
   const x=2.091*s;
   box(x,.888,z,.739,1.758,.103,bone);
   box(x,.089,z,.743,.146,.127,edging);
   box(s*1.729,.89,z,.048,1.76,.129,edging);
   roundRod([s*1.064,2.068,z],[s*1.784,2.068,z],.013,alloy,8);
   for(let j=0;j<5;j++){
    const x=s*(1.699+.021*j);
    for(let [a,b,ax,bx] of [[.129,1.003,x-.057*s,x],[1.003,2.054,x,x-.064*s]]){
     bar([ax,a,z-.11+.025*(j%2)],[bx,b,z-.11+.025*(j%2)],.051,.034,[0x532330,0x792c39,0x642833][j%3])
    }
   }
   box(1.731*s,1.003,z-.11,.152,.097,.083,0x504038);
   for(let j of [-1,1]){
    face([s*1.394,2.182,z+j*.05],.53,.087,'class10'+(j<0?id:max(id-1,0)),j<0?NX:X,Y,.41);
    box(s*1.392,2.092,z+j*.057,.468,.013,.025,glow(0xffdf9e,.78))
   }
  }
  box(0,.955,z,1.899,1.91,.105,bone);
  box(0,.143,z,1.898,.266,.137,0x8a8177);
  for(let s of [-1,1]){
   box(.937*s,.962,z,.031,1.899,.125,edging);
   for(let j of [-1,1]){
    let p=[s*.467,1.353,z+j*.069];
    box(...p,.751,.534,.037,edging);
    box(p[0],1.353,z+j*.091,.698,.482,.017,0x32323a);
    box(p[0],1.353,z+j*.103,.63,.424,.017,material(0x1b2431,-.61));
    box(p[0]+s*.312,1.115,z+j*.112,.021,.008,.011,glow(0x84d7ca,.57))
   }
  }
 }
 for(let s of [-1,1]){
  for(let [z,d,lav] of [[5.05,.812,false],[10.087,.701,false],[14.294,.374,false],[20.997,1.099,true],[28.731,.373,false]]){
   let x=2.13*s,u=s>0?Z:NZ;
   box(x,.91,z,.717,1.8,d,bone);
   if(lav){
    box(1.758*s,.953,z,.063,1.836,d*.922,edging);
    box(1.731*s,.949,z,.039,1.776,d*.88,bone);
    box(1.71*s,.949,z,.016,1.766,.013,edging);
    box(1.704*s,1.075,z+.148,.043,.193,.055,alloy);
    box(1.696*s,1.596,z-.018,.037,.076,.147,0x222931);
    box(1.672*s,1.606,z-.014,.012,.032,.113,glow(0xff8456,.89));
    face([1.693*s,1.421,z],.449,.079,'class103',u,Y,.32)
   }else{
    for(let k=0;k<4;k++){
     let y=.23+k*.384;
     box(s*1.758,y,z,.044,.372,d*.942,edging);
     box(s*1.723,y,z,.038,.341,d*.887,k%2?0xb2aeaa:0x99999a);
     box(s*1.693,y+.097,z,.023,.045,d*.45,0x483f3c);
     box(s*1.672,y+.124,z,.023,.022,d*.397,0xe0d6c2);
     box(s*1.681,y-.118,z-.141,.028,.027,.124,0xa24831)
    }
    face([1.727*s,1.617,z],.367,.067,'class104',u,Y,.32)
   }
  }
 }
 // The unassigned placard and an open manual share the shelf at the back.
 for(let s of [-1,1]){
  let a=[0,1.096,48.014],b=[.264*s,1.059,48.014],t=[0,0,.345];
  const [x,y,w,h]=tiles.paper10;
  quad(...(s<0?[b,a,add(a,t),add(b,t)]:[a,b,add(b,t),add(a,t)]),0xffffff,[x+(s<0?0:w/2),y,w/2,h]);
  bar([0,1.094,48.008],[.264*s,1.058,48.008],.011,.012,0xddcfac);
  box(.318*s,1.048,48.239,.044,.036,.362,0x473c38)
 }
 box(0,.989,48.207,.785,.107,.441,0x766352);
 box(.367,1.157,48.011,.147,.117,.016,0xf1e1c5);
 let [tx,ty,tw,th]=tiles.loose04;
 surface([.367,1.155,47.998],mul(NX,.117),mul(Y,.073),glow(0xffffff,.39),[tx,ty,tw,th]);
 for(let j=0;j<5;j++)bar([.424,1.176,48.005],[.461+.011*j,1.173-.009*j,48.014],.004,.003,0x8c2e2e)
}
function buildHold(){
 cabinWall();cargoLayout();passengerLayout();
 group='phantom';ball([0,1.72,0],[.115,.175,.12],0x050509);rod([0,.095,0],[0,1.49,0],.29,0x030309,9,.18);
 for(let s of [-1,1])rod([s*.174,1.464,0],[s*.244,.61,0],.06,0x0a090d)
}
