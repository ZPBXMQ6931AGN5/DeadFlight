const cvr14={axis:60,rows:[189,298,407,516]};
let lastStandby14='';
function paintStandby14(part,altitude,pitch,bank=0,ias=280){
 lastStandby14=[altitude,pitch,bank,ias].join('/');
 for(let i=0;i<2;i++)part('gauge'+i,512+i*256,0,256,256,'#343334',()=>{
  ctx.save();ctx.beginPath();ctx.arc(128,128,109,0,2*PI);ctx.clip();
  rect(0,0,256,256,'#141517');
  if(i){
   ctx.save();ctx.translate(128,128);ctx.rotate(-bank*PI/180);ctx.translate(0,pitch*2.5);
   rect(-135,-212,270,213,'#91c6c6');rect(-135,0,270,212,'#aa6439');
   for(let j=-6;j<=6;j++)if(j){
    const w=j%2?16:32;line(-w,j*16,w,j*16,j>0?white:'#263235',2.8);
    if(!(j%2))for(let s of [-1,1])txt(abs(j)*5,s*47,j*16+5,15,j>0?white:'#263235')
   }
   line(-110,0,110,0,white,3);ctx.restore();
   for(let d of [-1,1]){line(128+d*84,128,128+d*25,128,'#302a20',11);line(128+d*84,126,128+d*25,126,'#fff3ac',7);line(128+d*25,122,128+d*25,136,'#fff3ac',7)}
   line(122,126,134,126,'#fff2af',9);
   for(let j=-4;j<=4;j++){let a=j*PI/12;line(128+sin(a)*107,128-cos(a)*107,128+sin(a)*(j%2?98:92),128-cos(a)*(j%2?98:92),'#17292b',4)}
  }else{
   for(let j=0;j<10;j++)txt(j,128+79*sin(j*.628),135-79*cos(j*.628),19);
   for(let j=0;j<50;j++){let a=j*PI/25;line(128+sin(a)*103,128-cos(a)*103,128+sin(a)*(j%5?97:89),128-cos(a)*(j%5?97:89),white,j%5?1.5:4)}
   rect(84,66,88,32,'#9b9380');rect(86,68,84,28,'#0b0a09');
   txt(String(altitude).padStart(5,'0'),128,89,22,white,'center',gaugeFont);
   txt('ALT',128,112,12);txt('IAS',80,153,11);txt('29.92',166,153,11);
   rect(103,143,50,26,'#827a6a');rect(105,145,46,22,black);txt(ias,128,162,18,white,'center',gaugeFont);
   for(let j=-6;j<=6;j++)line(128+j*6,180,128+j*6,180+(j%3?5:10),chalk,1.5);
   let m=altitude*PI/500;line(128+sin(m)*34,128-cos(m)*34,128+sin(m)*104,128-cos(m)*104,white,3);
   line(113,129,143,129,'#d4d0c7',3);line(128,123,128,134,'#7fdc99',6)
  }
  ctx.restore();circ(128,128,111,'#08090a',5);circ(128,128,116,'#847d70',3);circ(128,128,121,'#141314',6)
 });
}
// Only upload the small changing part of the secondary atlas.
function makeDetails(){
 let saved=ctx;details=document.createElement('canvas');details.width=details.height=2048;ctx=details.getContext('2d');
 const ink='#ffdda3',steel='#49494c',lineC='#868382',char='#24242a';
 function part(k,x,y,w,h,c,paint){tile(k,x,y,w,h,c,paint);tiles[k][1]+=2048}
 function panel(x,y,w,h,base=steel){
  let c=ctx.createLinearGradient(0,y,0,y+h);
  c.addColorStop(0,'#6d6965');c.addColorStop(.17,base);c.addColorStop(.89,'#38383d');c.addColorStop(1,'#242326');
  rect(x,y,w,h,c);rect(x+1,y+1,w-3,2,'#aca499');rect(x+w-3,y,3,h,'#242125');
  for(let a of [x+9,x+w-10])for(let b of [y+9,y+h-10])screw(a,b)
 }
 function screw(x,y){circ(x,y,4,'#222329',3);line(x-3,y-2,x+3,y+2,'#aaa096',1.35)}
 function slot(x,y,w,h,s,col=ink){rect(x,y,w,h,'#110f11');rect(x+1.8,y+1.5,w-4,h-4,'#26272d');txt(s,x+w/2,y+h*.68,min(h*.49,1.45*w/max(s.length,1)),col)}
 part('glass',0,0,512,512,'#19191d',()=>{
  for(let i=0;i<14;i++){let u=1+i*2;ctx.strokeStyle=['#726f6b','#2e3034','#282a30','#22242a','#191b21','#121319','#0f1015'][i%7];ctx.lineWidth=2.2;ctx.strokeRect(u,u,512-u*2,512-u*2)}
  for(let a of [17,494])for(let b of [19,492])screw(a,b);
  txt('PULL OFF',68,500,10,ink);txt('DU   BRIGHT',404,500,10,ink)
 });

 part('badge15',512,256,256,248,'#18191d',()=>{
  txt('McDONNELL DOUGLAS',128,69,14,'#a3a19b');rect(11,96,234,4,'#929699');
  ctx.save();ctx.transform(1,0,-.16,1,22,0);txt('MD-11',128,186,75,'#c3c7c7');ctx.restore()
 });
 part('eng15',768,256,256,248,'#383638',()=>{
  txt('E N G     S T A R T',128,26,16,ink);txt('F U E L',128,151,14,ink);
  for(let i=0;i<3;i++){let x=38+90*i;txt(i+1,x,50,18,ink);txt('ON',x,174,13,ink);circ(x,83,16,'#181517',5)}
 });
 for(let s of [-1,1])part(s<0?'eisp':'eispR',s<0?1024:1536,0,512,342,char,()=>paintEFIS19(s));
 for(let j=0;j<3;j++)part('number'+j,1024+j*100,342,99,90,'#1b1c20',()=>{txt(j+1,49,67,62,ink);line(5,81,95,81,'#a89e90',3)});
 part('flaps',1324,342,182,170,char,()=>{txt('FLAP',91,27,20,ink);for(let i=0;i<6;i++){txt(['UP','10','15','22','35','50'][i],45,48+i*21,17,ink);line(87,43+i*21,148,43+i*21,ink,3)}});
 part('trim',1506,342,542,170,steel,()=>{
  panel(0,0,542,170);txt('S T A B    T R I M',271,30,16,ink);
  for(let j=0;j<3;j++){let x=60+210*j;txt(['LSAS','CG  %  MAC','ALT TRIM'][j],x,150,15,ink)}
  rect(100,44,339,80,black);txt(' 4.1     26.7 ',266,101,34,green)
 });
 // Aft panels
 part('audio',0,512,1024,326,char,()=>{
  for(let i=0;i<2;i++){panel(512*i,0,512,325);for(let j=0;j<6;j++){
   let x=i*512+j*78+63;slot(x-34,23,68,42,['VHF1','VHF2','HF1','HF2','PA','INT'][j]);
   circ(x,111,28,'#17171b',5);txt(['NAV1','NAV2','ADF1','ADF2','MKR','SPKR'][j],x,189,15,ink);circ(x,227,26,'#222229',7);
   txt('VOL',x,284,13,ink)
  }}
 });
 part('squawk',1024,512,688,326,char,()=>{
  panel(0,0,688,326);txt('ATC  1   /   TCAS',504,30,19,ink);
  rect(375,42,256,87,black);
  for(let j=0;j<9;j++)slot(93+84*(j%3),39+87*Math.floor(j/3),79,81,'12345670'.charAt(j)||'CLR');
  txt('IDENT',397,185,17,ink);txt('STBY    TA   TA/RA',513,208,17,ink);
  txt('ALT',48,102,20,ink);txt('RPTG',48,125,18,ink);txt('XPDR',48,220,16,ink);
  rect(388,225,41,38,black);txt('1       2',411,291,17,ink)
 });
 outboardArt(part);
 part('mini',0,838,1024,125,char,()=>{
  panel(0,0,1024,125);
  for(let j=0;j<7;j++){let x=78+142*j;txt(['PFD','ND','EAD','SD','AIR DATA','IRS','DISPLAY'][j],x,32,18,ink);txt(j<4?'DIM    BRT':'1   NORM   2',x,109,14,ink);circ(x,63,23,'#18181a',6)}
 });
 part('note18',1024,838,471,125,'#cbc4ac',()=>{
  rect(0,0,17,125,'#ab6753');rect(23,5,1.8,114,'#ac8b77');
  ctx.save();ctx.translate(247,54);ctx.rotate(-.024);
  txt('CHECK THE MIRROR',0,2,35,'#48494c','center',gaugeFont);
  txt('BEFORE YOU ANSWER',0,42,29,'#49474a','center',gaugeFont);
  ctx.restore()
 });
 part('sign18',1496,838,273,125,'#d9cda9',()=>{
  line(12,37,261,37,'#777469',2);line(12,101,261,101,'#777469',2);
  txt('N671FX      /      SIGN',137,27,15,'#60605c','center',gaugeFont);
  txt('04  OCCUPIED',137,81,32,'#373137','center',gaugeFont)
 });
 part('slip18',1770,838,278,125,'#d9cda9',()=>{
  txt('FX 071   /   00:09',139,32,21,'#36494b','center',gaugeFont);
  line(14,82,263,82,'#596461',2);
  for(let i=0;i<119;i++){
   const x=i*2+19,d=min(abs(i-27),abs(i-73)),v=(4+29*Math.exp(-d*.28))*(.77+.23*sin(i*1.36));
   line(x,81-v,x,81+v,'#353c44',1.6)
  }
 });
 part('roof',0,963,1756,1084,'#25262b',roofArt19);
 part('tag4',1756,963,292,456,'#bbb49f',()=>{
  for(let i=0;i<13;i++)line(0,63+29*i,292,63+29*i,'#6c8495',1);
  line(33,0,33,455,'#934b4c',1.8);txt('M.  REYES',148,50,24,'#403d45');
  ['IF I KNOCK','FROM BOTH','SIDES','OF THE DOOR',' ','TAKE THE','SUGAR','HOME'].forEach((s,i)=>txt(s,159,113+i*32,21,'#162f55'));
  txt('1 1 1',164,417,33,'#8e342f')
 });
 part('witness',1756,1419,292,628,'#191b21',()=>{
  for(const x of [17,275])for(const y of [19,609])screw(x,y);
  txt('C V R',146,87,36,ink);
  line(20,119,272,119,'#635e53',2);
  cvr14.rows.forEach((y,i)=>{
   rect(14,y-46,264,92,'#0b0b0f');rect(16,y-44,260,88,'#282a30');
   for(let k=-4;k<=4;k++){
    const a=k*.55,x=cvr14.axis;
    line(x+sin(a)*30,y-cos(a)*30,x+sin(a)*36,y-cos(a)*36,ink,k?2:4)
   }
   line(106,y-30,106,y+30,'#4f4d4c',2);
   txt('MIC 0'+(i+1),192,y+9,30,i===3?red:green)
  })
 });
 ctx=saved
}
function installDetails(){
 makeDetails();detailTex=texture(2);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,details);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0)
}

