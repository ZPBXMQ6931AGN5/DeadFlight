// MD-11F. Coordinates measured from nose, in metres.
let hullTex,memoryTex,orbit=null,filmFly=false,flyStart=0;
function paintAirframe(alt=false){
 const page=document.createElement('canvas');const scale=pref.hd?2:1;page.width=2048*scale;page.height=1024*scale;
 const c=page.getContext('2d'),purple=alt?'#cc0e24':'#481888',orange='#f56615',ice='#f0f1ef';
 c.scale(scale,scale);c.textBaseline='alphabetic';
function logo(x,y,w,h,invert){
  c.save();c.translate(x,y);c.scale(w/276,h/82);
  const main=invert?ice:purple;
  c.fillStyle=main;
  c.fill(new Path2D('M1 1H55V17H19V33H51V48H19V80H1Z'));
  c.fill(new Path2D('M95 55H55C56 70 74 73 79 63H95C90 75 81 82 67 82C49 82 37 70 37 53C37 35 50 24 67 24C86 24 96 37 95 55Z M55 45H78C76 33 58 33 55 45Z'),'evenodd');
  c.fill(new Path2D('M134 1H151V80H134V74C130 80 124 82 117 82C101 82 91 69 91 53C91 36 102 24 118 24C125 24 131 27 134 32Z M134 53C134 34 108 34 108 53C108 72 134 72 134 53Z'),'evenodd');
  c.fillStyle=orange;
  c.fill(new Path2D('M151 1H209V17H169V33H204V48H169V64H209V80H151Z M208 25H229L241 41L253 25H274L251 52L275 80H253L240 64L227 80H206L230 52Z'));
  c.restore()
 }
 function box2(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
 function ink(t,x,y,size,k,b=false,align='center'){
  c.textAlign=align;c.fillStyle=k;c.font=(b?'600 ':'400 ')+size+'px '+(alt?'Arial,Helvetica,"Nimbus Sans","Liberation Sans",sans-serif':'"Helvetica Neue","Segoe UI",Arial,"Nimbus Sans","Liberation Sans",sans-serif');c.fillText(t,x,y);c.textAlign='left'
 }
 for(let i=0;i<2;i++){
  let w=2048/59.3,y=i*400,x=k=>(i?59.3-k:k)*w;
  c.save();c.beginPath();c.rect(0,y,2048,400);c.clip();
  let g=c.createLinearGradient(0,y,0,y+400);
  for(let [t,m] of [[0,'#e2e7e8'],[.28,'#eeefed'],[.51,'#fbfbf7'],[.65,'#dfdfdc'],[1,'#aeb2b7']])g.addColorStop(t,m);
  box2(0,y,2048,400,g);
  box2(0,y+245,2048,155,alt?'#49484b':'#b1b2b1');
  if(alt)box2(0,y+311,2048,89,'#66666a');
  box2(0,y+245,2048,1,'#676f7a3c');
  if(!alt){
   logo(x(15.39)-178,y+101,356,117,false);
   c.save();c.translate(x(15.39)+94,y+252);c.scale(1.06,.867);c.fillStyle='#3d1767';c.font='300 43px "Segoe UI Light","Helvetica Neue",Arial,"Nimbus Sans","Liberation Sans",sans-serif';c.textAlign='center';c.scale(148/c.measureText('Express').width,1.04);c.fillText('Express',0,0);c.restore();
   c.save();c.translate(x(4.94),y+235);c.transform(1,0,-.11,1,0,0);c.font='400 11px "Segoe UI","Helvetica Neue",Arial,"Nimbus Sans","Liberation Sans",sans-serif';c.fillStyle='#525061';c.textAlign='center';c.scale(127/c.measureText('The World On Time').width,1);c.fillText('The World On Time',0,0);c.restore();
   ink('McDonnell Douglas   MD-11F',x(2.899),y+189,3.36,'#565b64',false);
   ink('N671FX',x(43.12),y+171,13,'#24263c',true);
   box2(x(44.76)-13,y+157,26,16,ice);for(let k=0;k<7;k++)box2(x(44.76)-13,y+157+2.3*k,26,1.15,'#b72236');box2(x(44.76)-13,y+157,12,8.1,'#133371');
   c.beginPath();c.moveTo(x(48.53),y);c.lineTo(x(59.3),y);c.lineTo(x(59.3),y+400);c.lineTo(x(42.3),y+400);c.bezierCurveTo(x(43.84),y+299,x(47.44),y+136,x(48.53),y);c.fillStyle=purple;c.fill()
  }else{
   // Circa-1998 titles above door 2. Measure before stretching so a local
   // fallback font cannot increase the width or cover the window belt.
   c.save();c.translate(x(12.82),y+150);c.transform(1,0,-.11,1,0,0);
   c.fillStyle='#ba1921';c.textAlign='center';c.font='900 78px Arial,Helvetica,"Nimbus Sans","Liberation Sans",sans-serif';
   const title=c.measureText('swissair');
   c.scale(10.72*w/title.width,57/(title.actualBoundingBoxAscent||57));c.fillText('swissair',0,0);c.restore();
   ink('HB-IWF',x(44.96),y+218,17,'#272731',true);
   box2(i?0:x(50.33),y,8.97*w,400,purple)
  }
  for(let j=0;j<14;j++){
   box2(3,y+15+j*29,2042,.62,'#343c4818');
   for(let k=0;k<520;k++)box2(k*3.95,y+13+j*29,.54,.56,'#4e586739')
  }
  for(let j=1;j<117;j++){
   let q=x(j*hull14.pitch);
   box2(q,y+4,.4,392,j%5?'#34384920':'#212f484a');
   box2(q+.6,y+4,.4,392,'#ffffff36');
   for(let k=0;k<100;k++)box2(q+1.6,y+4+k*3.92,.47,.49,'#4e56634a')
  }
  for(let j=0;j<310;j++)box2(x(1.94+rand()*49.3),y+234+130*rand(),5+rand()*14,rand()*2.7,'#21272710');
  for(let [sta,ht] of [[3.37,202],[7.189,223],[8.56,229],[10.02,235],[34.32,231],[38.152,224],[46.316,142]]){
   let xx=x(sta);box2(xx-2,y+ht,4,3,'#626675');
   for(let k=0;k<6;k++)box2(xx-4,y+ht+5+k*1.45,6+rand()*3,.66,'#20283a66')
  }
  for(let j=0;j<3;j++){
   box2(x(3.917+j*.135),y+177,2,2,'#242e35');
   box2(x(7.43+j*.23),y+212,6,2,'#20293e9f')
  }
  if(i)for(let z of hull14.lower){
   let middle=x(z);
   box2(middle-14,y+293,28,6,'#90969c');box2(middle-12,y+294,24,2,'#3a3e4a');
   ink('PUSH   /   LIFT',middle,y+291,4,'#2e3743',true)
  }
  function seal(z,cy,width,height,r=.108){
   const axis=z>46?.057:0,rad=z>46?2.878:3.009;
   const lineY=level=>y+200-398.2*Math.asin(clamp((level-axis)/rad,-1,1))/PI;
   const top=lineY(cy+height/2),bottom=lineY(cy-height/2);
   const left=x(z)-width*w/2,right=x(z)+width*w/2,R=r*w;
   c.beginPath();c.moveTo(left+R,top);c.lineTo(right-R,top);
   c.quadraticCurveTo(right,top,right,top+R);c.lineTo(right,bottom-R);
   c.quadraticCurveTo(right,bottom,right-R,bottom);c.lineTo(left+R,bottom);
   c.quadraticCurveTo(left,bottom,left,bottom-R);c.lineTo(left,top+R);
   c.quadraticCurveTo(left,top,left+R,top);c.closePath();
   c.strokeStyle='#2528329a';c.lineWidth=1.32;c.stroke()
  }
  for(const k of alt?[0,1,2,3]:[0,2])seal(hull14.doors[k],exitY14,hull14.widths[k],hull14.height);
  if(!alt&&!i)seal(hull14.cargo,leafY14,doorW,doorH,.12);
  const q=x(hull14.doors[0]);
  box2(q-3.4,y+187,6.8,1.2,'#272e35');
  ink('OPEN',q,y+192,2.7,'#34393f',true)
  c.restore()
 }
 box2(0,800,2048,224,purple);
 if(alt){box2(217,880,204,65,ice);box2(286,811,66,201,ice)}else logo(33,829,574,166,true);
 // Inspection decals and the danger stripe on the engine side.
 box2(700,802,512,220,ice);if(!alt){logo(754,831,408,119,false);ink('Express',1041,990,39,purple)}else ink('swissair',956,943,86,'#bb2027',true);
 box2(1220,810,512,189,'#dadde0');box2(1225,826,490,16,'#b33939');
 ink('DANGER     ◀      INTAKE',1476,916,42,'#a72326',true);
 ink('KEEP CLEAR OF ENGINE',1476,962,31,'#303543',true);
 box2(1740,807,306,210,'#d9dde0');
 ink(alt?'WF':'671',1893,966,134,'#252833',true);

 let t=texture(0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,page);mipFinish();
 page.width=page.height=1;
 if(alt)memoryTex=t;else hullTex=t;gl.bindTexture(gl.TEXTURE_2D,tex)
}

