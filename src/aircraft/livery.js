// MD-11F. Coordinates measured from nose, in metres.
let hullTex,memoryTex,orbit=null,filmFly=false,flyStart=0;
function paintAirframe(alt=false){
 const page=document.createElement('canvas');page.width=4096;page.height=2048;
 const c=page.getContext('2d'),purple=alt?'#cc0e24':'#481888',orange='#f56615',ice='#f0f1ef';
 c.scale(2,2);c.textBaseline='alphabetic';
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
  c.textAlign=align;c.fillStyle=k;c.font=(b?'600 ':'400 ')+size+'px '+(alt?'Arial,Helvetica,sans-serif':'"Helvetica Neue","Segoe UI",Arial,sans-serif');c.fillText(t,x,y);c.textAlign='left'
 }
 for(let i=0;i<2;i++){
  let w=2048/59.3,y=i*400,x=k=>(i?59.3-k:k)*w;
  c.save();c.beginPath();c.rect(0,y,2048,400);c.clip();
  let g=c.createLinearGradient(0,y,0,y+400);
  for(let [t,m] of [[0,'#e2e7e8'],[.28,'#eeefed'],[.51,'#fbfbf7'],[.65,'#dfdfdc'],[1,'#aeb2b7']])g.addColorStop(t,m);
  box2(0,y,2048,400,g);
  box2(0,y+245,2048,155,alt?'#989ca0':'#a2a5a7');
  box2(0,y+245,2048,1,'#676f7a3c');
  if(!alt){
   logo(x(17.25)-184,y+105,366,118,false);
   c.save();c.translate(x(17.25)+99,y+256);c.scale(1.06,.867);c.fillStyle='#3d1767';c.font='300 43px "Segoe UI Light","Helvetica Neue",Arial,sans-serif';c.fillText('Express',-77,0,158);c.restore();
   c.save();c.translate(x(6.308),y+232);c.transform(1,0,-.11,1,0,0);c.font='400 13.6px "Segoe UI","Helvetica Neue",Arial,sans-serif';c.fillStyle='#525061';c.textAlign='center';c.fillText('The World On Time',0,0,134);c.restore();
   ink('McDonnell Douglas   MD-11F',x(3.198),y+190,3.79,'#565b64',false);
   ink('N671FX',x(43.12),y+171,13,'#24263c',true);
   box2(x(44.76)-13,y+157,26,16,ice);for(let k=0;k<7;k++)box2(x(44.76)-13,y+157+2.3*k,26,1.15,'#b72236');box2(x(44.76)-13,y+157,12,8.1,'#133371');
   c.beginPath();c.moveTo(x(48.53),y);c.lineTo(x(59.3),y);c.lineTo(x(59.3),y+400);c.lineTo(x(42.3),y+400);c.bezierCurveTo(x(43.84),y+299,x(47.44),y+136,x(48.53),y);c.fillStyle=purple;c.fill()
  }else{
   ink('Swissair',x(12.7),y+138,66,'#252b34',true);
   ink('HB – IWF',x(43.62),y+213,15,'#272731',true);
   for(let j=0;j<62;j++){
    let m=7.794+j*.698;if([6.123,21.057,36.442,50.412].some(t=>abs(m-t)<.81))continue;
    for(let [d,m0] of [[0,'#667181'],[1.22,(j+1)%7?'#ebc49a':'#1e2634']]){
     c.beginPath();c.roundRect(x(m)-5+d,y+161+d,10-d*2,17-d*2,4);c.fillStyle=m0;c.fill()
    }
   }
   box2(i?0:x(48.5),y,11*w,400,purple)
  }
  for(let j=0;j<14;j++){
   box2(3,y+15+j*29,2042,.62,'#343c4818');
   for(let k=0;k<520;k++)box2(k*3.95,y+13+j*29,.54,.56,'#4e586739')
  }
  for(let j=1;j<101;j++){
   let q=x(j*.585);
   box2(q,y+4,.4,392,j%5?'#34384920':'#212f484a');
   box2(q+.6,y+4,.4,392,'#ffffff36');
   for(let k=0;k<100;k++)box2(q+1.6,y+4+k*3.92,.47,.49,'#4e56634a')
  }
  for(let j=0;j<310;j++)box2(x(1.94+rand()*49.3),y+234+130*rand(),5+rand()*14,rand()*2.7,'#21272710');
  for(let [sta,ht] of [[4.08,213],[6.68,227],[8.56,229],[10.02,235],[34.32,231],[38.152,224],[46.316,142]]){
   let xx=x(sta);box2(xx-2,y+ht,4,3,'#626675');
   for(let k=0;k<6;k++)box2(xx-4,y+ht+5+k*1.45,6+rand()*3,.66,'#20283a66')
  }
  for(let j=0;j<3;j++){
   box2(x(5.041+j*.163),y+181,2,2,'#242e35');
   box2(x(6.17+j*.23),y+228,6,2,'#20293e9f')
  }
  for(let z of (i?[16.697,39.44]:alt?[]:[doorZ+4.022])){
   let middle=x(z),h=i?266:159;
   let b=i?246:112;
   if(i)for(let j=0;j<7;j++){box2(middle-38+j*12,y+b,5,2.2,'#636975');box2(middle-38+j*12,y+b+3,5,.62,'#d1d6dc')}
   if(i)box2(middle-14,y+h+27,28,6,'#90969c');if(i)box2(middle-12,y+h+28,24,2,'#3a3e4a');
   if(i)ink('PUSH   /   LIFT',middle,y+h+25,4,'#2e3743',true)
  }
  for(let m of alt?[6.123,21.057,36.442,50.412]:[6.123]){
   let q=x(m);
   if(alt&&m>8){
    c.lineWidth=.931;c.strokeStyle='#575963';c.beginPath();c.roundRect(q-17,y+127,34,89,5.6);c.stroke();
    c.beginPath();c.roundRect(q-5.4,y+147,10.8,12.7,3.5);c.fillStyle='#364151';c.fill()
   }
   box2(q-6,y+165,12,1.7,'#ba2d30');box2(q-4,y+176,8,1.3,'#272e35');
   ink('OPEN',q,y+184,2.7,'#34393f',true)
  }
  c.restore()
 }
 box2(0,800,2048,224,purple);
 if(alt){box2(217,880,204,65,ice);box2(286,811,66,201,ice)}else logo(33,829,574,166,true);
 // Inspection decals and the danger stripe on the engine side.
 box2(700,802,512,220,ice);if(!alt){logo(754,831,408,119,false);ink('Express',1041,990,39,purple)}else ink('Swissair',956,943,87,'#232939',true);
 box2(1220,810,512,189,'#dadde0');box2(1225,826,490,16,'#b33939');
 ink('DANGER     ◀      INTAKE',1476,916,42,'#a72326',true);
 ink('KEEP CLEAR OF ENGINE',1476,962,31,'#303543',true);
 box2(1740,807,306,210,'#d9dde0');
 ink(alt?'WF':'671',1893,966,134,'#252833',true);

 let t=texture(0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,page);mipFinish();
 if(alt)memoryTex=t;else hullTex=t;gl.bindTexture(gl.TEXTURE_2D,tex)
}

