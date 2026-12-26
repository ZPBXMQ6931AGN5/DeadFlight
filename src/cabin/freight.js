// Load plan in metres. The left loading door and right inspection bay remain clear.
const loadZ=[4.22,6.448,doorZ,14.37,18.74,...Array.from({length:7},(_,j)=>windowZ+j*2.78),42.69,45.90];
function cargoPack(j,s,z){
 let cargo=bays.find(a=>a[1]===s&&a[2]===j);
 if(j<2||(s<0&&j===2)||(s>0&&z===windowZ)||j>11)return;
 group='freight';
 let net=!cargo&&[2,5,7,10,12].includes((j+(s<0?2:0))%13);
 let h=cargo?2.305:net?1.51+rand()*.54:2.057+.293*rand(),x0=net?.477:.408,
 label=cargo?cargo[0]:'uld',U=s>0?Z:NZ,paint=cargo?[0x988577,0xcdaf89,0xadaea6,0xab9e8b][bays.indexOf(cargo)]:[0xd7d8d3,0xb5bfc9,0xf1efe3,0xdfd5c8][(j+(s>0?1:0))%4],
 skin=net?'web06':cargo?'tarpaulin06':'shell06',strap=cargo?0xd99033:net?0x37353b:0x42536a;
 function P(x,y,d){return [s*x,y,z+d]}
 box(...P(1.484,.086,0),2.224,.08,3.16,0x474e55);
 box(...P(1.484,.135,0),2.218,.027,3.15,0xabb3b6);
 let path=[[x0,.145],[2.551,.145],[2.552,.94],[2.414,1.44],[2.137,min(1.838,h)],[min(2.043, .34+sqrt(5.31-(h-.39)**2)),h],[x0,h]];
 if(h<=1.838)path.splice(4,1);
 for(let t of [-1,1]){
  let b=path.map(v=>P(...v,1.533*t));
  for(let i=1;i<b.length;i++){
   let a=b[i-1],p=b[i];
   if(t>0)quad(a,p,P(path[i][0],path[i][1],-1.533*t),P(path[i-1][0],path[i-1][1],-1.533*t),t>0?0x8c969b:0xa4a9aa);
   bar(a,p,.049,.053,net?strap:alloy)
  }

  for(let i=0;i<b.length;i++){
   let center=P(1.5,.855,t*1.5335),p=b[i],q=b[(i+1)%b.length];let ar=geom[group],n=[0,0,t],tile=tiles[skin];
   for(let v of [p,q,center])ar.push(...v,...n,...color(paint),(tile[0]+6+495*(.5+(v[0]-s*1.472)*t/2.239))/2048,(tile[1]+6+495*(1-(v[1]-.14)/(h-.14)))/2048)
  }
  for(let y of [.19,h-.054]){let w=y<.3?2.098:path.at(-2)[0]-x0;box(...P(x0+w/2,y,t*1.552),w,.052,.015,strap)}
  if(net)for(let d of [.936,2.139])bar(P(d,.15,t*1.561),P(1.276+(d-1.535)*.54,h,t*1.561),.036,.036,0x80674b)
 }
 let cl=[...color(paint).slice(0,3),-.26];
 surface(P(x0-.003,(h+.147)/2,0),mul(U,3.071),mul(Y,h-.147),cl,tiles[skin]);
 for(let d of [-1,1]){
  box(...P(x0-.006,(h+.122)/2,d*1.534),.056,h-.084,.047,0x8e979e);
  box(...P(x0-.035,(h+.122)/2,d*1.533),.009,h-.1,.017,0xb4babd);
  if(d===1)for(let y of [.157,h-.032])box(...P(x0-.012,y,0),.071,.058,3.115,0x8f9ba5);
  let a=P(x0-.049,.165,d*1.195),b=P(x0-.049,h-.026,d*(net?.57:1.195));
  bar(a,b,.051,.025,strap);
  for(let f of [.09,.66,.894]){
   let p=lerp(a,b,f);box(...p,.039,.139,.079,0x4a4b4f);box(...add(p,[-s*.021,0,0]),.015,.086,.062,0xb4b4a7);
   box(...add(p,[-s*.032,-.02,0]),.016,.012,.052,0x454a4c)
  }
  if(!net&&!cargo)for(let y of [.34,.751,1.463,1.85]){
   box(...P(x0-.022,y,d*1.449),.036,.1,.115,0x484e55);box(...P(x0-.044,y+.022,d*1.449),.012,.026,.085,0xabb4ba)
  }
  if(net)bar(P(.428,.144,d*1.418),P(.428,h-.029,-d*1.481),.027,.023,0xba7b3d);
  for(let y of [.096,h-.064])for(let f of [.96,1.418])box(...P(x0-.047,y,d*f),.041,.056,.113,0x323740)
  box(...P(x0-.061,.284,d*1.081),.029,.127,.369,0x384554);
  face(P(x0-.079,.284,d*1.081),.165,.092,'row'+j,U,Y,.36);
  box(...P(x0-.052,.127,d*1.318),.049,.097,.138,0xd59427)
 }
 if(!net){
  let w=cargo?.513:.395,px=x0-.038;
  box(...P(px+.017,1.253,0),.023,w+.032,w+.032,0x272b31);
  face(P(px-.006,1.253,0),w,w,label==='blank'?'uld':label,U,Y,.24);
  if(cargo){
   group='uv';face(P(px-.015,.813,0),.305,.158,'trace',U,Y,1.25);group='freight';
   face(P(px,1.688,0),.615,.149,label==='blank'?'s13':'s6',U,Y,.54);
   box(...P(px,1.821,0),.029,.021,.638,glow(label==='b27'?0x79ffff:0xffb24c));
   hit(label,s*.382,1.26,z,.165,1.215,1.4,'hold')
  }else face(P(px,.961,0),.371,.092,'tally',U,Y,.26)
 }
}
function cargoLayout(){
 group='freight';
 face([0,1.365,48.644],5.28,2.71,'aft06',NX,Y,0);
 box(0,1.19,48.574,.628,.757,.135,coal);face([0,1.18,48.499],.49,.52,'tape',NX,Y,.61);
 face([0,1.869,48.620],.981,.282,'s4',NX);
 for(let i=0;i<15;i++)box(-.52+i*.074,.057,47.836,.039,.01,1.28,i%2?0x333439:hazard);
 for(let s of [-1,1]){
  for(let j=0;j<19;j++)face([s*1.329,.009,7.39+(j+.5)*2.176],2.658,2.176,'floor06',X,Z,0);
  // Rollers, floor beam tracks, restraint locks and luminous floor path.
  for(let x of [.305,1.416,2.176]){
   box(s*x,.014,28.035,.155,.019,41.27,0x252930);
   for(let a of [-1,1])box(s*x+a*.073,.023,28.035,.015,.033,41.27,0x858e95);
   for(let j=0;j<150;j++){
    let z=7.52+j*.274;
    if(x>.5&&z>7.56&&z<41.08&&(s<0?z>doorZ+doorW/2+.24:abs(z-windowZ)>1.6))continue;
    let t=s*x;roundRod([t-.061,.017,z],[t+.061,.017,z],.032,0xa9b2b9,8,.032,true);
    if(j%4===1)box(t,.027,z+.117,.093,.043,.078,0x656d75)
   }
  }
  for(let x of [.369,2.512])box(x*s,.014,28.019,.022,.009,41.25,0xe5b34d);
  for(let j=0;j<37;j++){
   let z=7.662+j*1.101;
   box(s*.37,.054,z,.101,.061,.155,0x555c65);box(s*.387,.089,z,.078,.024,.106,0xd6a849);
   box(s*.253,.015,z,.023,.003,.184,glow(0xe4c693,.57))
  }
  for(let x of [.273,.659,1.46,2.33]){
   let y=x>2?1.681:x>1.3?2.421:2.684;
   let clear=s<0&&x>=1.46?[doorZ-doorW/2-.045,doorZ+doorW/2+.045]:null;
   for(let [a,b] of (clear?[[2.872,clear[0]],[clear[1],48.626]]:[[2.872,48.626]]))box(s*x,y,(a+b)/2,.05,.062,b-a,0x78828c);
   if(x===.659)box(s*(x+.053),y-.036,25.748,.05,.024,45.762,0x39444e)
  }
  for(let j=0;j<20;j++){
   let z=4.22+j*2.228;
   group='freight';
   box(s*.443,2.683,z,.223,.101,1.276,0x59646b);
   box(s*.443,2.623,z,.181,.035,1.157,0x242e3a);
   let k=j%5===3,dead=j===5||j===10||j===15;
   box(s*.443,2.597,z,.132,.026,1.098,dead?0x6d7479:glow(k?0xff9e63:0xe1f4ff,1.17));
   for(let d of [-1,1])box(s*.443,2.592,z+d*.54,.161,.043,.046,0x727e89);
   for(let d of [-1,1]){
    let x=s*1.726;
    if(s<0&&abs(z-doorZ)<doorW/2+.55)continue;
    roundRod([x,2.244,z+d*.21],[x,2.244,z+d*.552],.024,0x696d76,7);
    box(s*1.511,2.324,z+d*.422,.103,.06,.223,0x353b44)
   }
  }
  for(let j=2;j<loadZ.length;j++){
   let z=loadZ[j],k=j===8||j===13,dead=false;
   group='freight';
   {
    let a=s*.627;box(a,2.495,z-.674,.237,.139,.037,0x333945);
    face([a,2.495,z-.695],.226,.116,'row'+j,NX,Y,.75);face([a,2.495,z-.653],.226,.116,'row'+j,X,Y,.75);
    box(a,2.61,z-.674,.046,.139,.041,0x444955);
    if(!dead&&!(s<0&&j===2||s>0&&z===windowZ))box(s*2.063,1.942,z,.022,.145,.051,glow(k?0xff662c:0x76c4df))
   }
   // Shorter 108 inch positions aft of the viewing bay, including the UV seal.
   const start=geom.freight.length,uvStart=geom.uv?.length||0;
   cargoPack(j,s,z);
   if(j>=5)for(const [a,k] of [[geom.freight,start],[geom.uv,uvStart]]){
    if(a)for(let i=k+2;i<a.length;i+=12){let dz=a[i]-z;if(abs(dz)>.46)a[i]=z+dz*(2.7432/3.16)}
   }
  }
 }
 // Aft tie-down web, staggered rail guides and entry valance.
 group='freight';
 for(let s of [-1,1]){
  for(let j=0;j<5;j++)bar([s*(.48+j*.31),.12,48.451],[s*(.472+j*.294),2.198,48.513],.032,.019,0x383b40);
  for(let y=.3;y<2.1;y+=.31)box(s*1.303,y,48.480,1.699,.029,.024,0x454746);
  box(s*.688,2.361,7.383,.09,.551,.093,0x4c5258);
 }
 box(0,2.303,7.391,1.29,.208,.069,0x41464c);face([0,2.31,7.352],.81,.198,'freightMark',NX,Y,.48)
 // Empty single-position tail bays and cargo restraints.
 for(let s of [-1,1]){
  for(let z of loadZ.slice(12)){
   for(let x of [.883,1.148]){
    box(s*x,.037,z,.099,.044,3.117,0x373f4c);
    for(let i=-5;i<=5;i++)roundRod([s*x-.049,.052,z+.272*i],[s*x+.049,.052,z+.272*i],.034,0xb8c3c8,7)
   }
   for(let j of [-1,0,1])box(s*1.229,.07,z+j*1.203,.118,.078,.19,0xc5853b);
   for(let j=0;j<8;j++)box(s*(.213+j*.127),.029,z-1.563,.095,.008,.039,0xe5bc67)
  }
  for(let i=0;i<3;i++)bar([s*.615,.165+i*.26,7.436],[s*1.527,1.91+i*.126,7.446],.027,.039,0x635447);
  for(let j=0;j<5;j++){
   let z=42.07+j*1.34,w=2.396-.107*j;
   box(s*w,1.038,z,.23,1.769,1.326,0x838b94);
   for(let k of [0,1,2])box(s*(w-.125),.782+.058*k,z,.022,.027,1.179,0x333e4a);
   bar([s*(w-.106),1.82,z-.654],[s*(w-.423),2.25,z-.654],.069,.084,0x7a838a);
   box(s*(w-.125),1.269,z-.651,.08,1.225,.062,0x555e67);
   for(let t of [-1,1])roundRod([s*(w-.21),1.277,z+t*.33],[s*(w-.21),1.643,z+t*.33],.018,0xabaaaa,7)
  }
  face([s*1.6,1.744,48.401],.757,.238,'lastBay',NX,Y,.45)
 }
 face([0,.034,41.46],1.14,.334,'lastBay',NX,Z,.084);
 face([-.996,1.832,7.435],.464,.264,'stn10',X,Y,.18);
}
