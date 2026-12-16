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
 for(let i=0;i<2;i++)part('gauge'+i,512+i*256,0,256,256,'#17191c',()=>{
  ctx.save();ctx.beginPath();ctx.arc(128,128,109,0,2*PI);ctx.clip();
  rect(0,0,256,256,black);
  if(!i){
   ctx.translate(128,128);ctx.rotate(-.06);rect(-130,-130,260,133,'#3264a1');rect(-130,3,260,122,'#8b4a2a');
   for(let j=-4;j<=4;j++)line(j%2?-18:-31,j*17,j%2?18:31,j*17,white,2);line(-105,3,105,3,white,3);line(-65,0,-17,0,'#ffe189',7);line(17,0,65,0,'#ffe189',7);line(-6,-1,6,-1,'#ffe189',8)
  }else{
   for(let j=0;j<10;j++)txt(j,128+79*sin(j*.628),136-79*cos(j*.628),21);
   txt('ALT',128,85,18);txt('35 0 0 0',128,163,17,green);line(128,128,126,36,white,5);line(128,128,148,176,white,9)
  }ctx.restore();
  for(let j=0;j<50;j++){let a=j*PI/25;line(128+sin(a)*103,128-cos(a)*103,128+sin(a)*(j%5?97:89),128-cos(a)*(j%5?97:89),white,j%5?1.5:4)}
  circ(128,128,111,'#5e5d61',5);circ(128,128,118,'#05060b',6);circ(128,128,124,'#949490',2)
 });
 part('eisp',1024,0,512,342,char,()=>{
  panel(0,0,511,341);
  txt('EFIS   CONTROL',256,30,18,ink);
  for(let j=0;j<5;j++)slot(29+j*92,43,83,54,['WXR','STA','WPT','ARPT','DATA'][j],j?'#f2d8a0':green);
  for(let j=0;j<2;j++){let x=134+j*237;txt(['BARO SET','MAP RANGE'][j],x,129,17,ink);
   for(let k=-4;k<5;k++){let a=k*.55;line(x+61*sin(a),212-61*cos(a),x+54*sin(a),212-54*cos(a),ink,4)}
   circ(x,212,44,'#151417',12);txt(j?'−   NM   +':'IN  /  HPA',x,307,20,ink)
  }
 });
 part('sidepod',1536,0,512,342,char,()=>{
  panel(0,0,512,342);
  for(let j=0;j<3;j++)slot(25+j*158,28,146,43,['MASTER WARN','MASTER CAUT','AUTO PILOT'][j],j===0?'#ff8c76':ink);
  for(let j=0;j<3;j++){let x=94+j*159;txt(['PFD','ND','LIGHTS'][j],x,114,18,ink);circ(x,181,41,'#202226',9);
   for(let k=-4;k<=4;k++){let a=k*.58;line(x+53*sin(a),181-53*cos(a),x+48*sin(a),181-48*cos(a),ink,3)}
   slot(x-55,257,110,50,['OFF','NORM','BRT'][j])
  }
 });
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
  panel(0,0,688,326);txt('A T C   /   T C A S',344,30,19,ink);rect(215,59,256,82,black);txt('4 7 2 1',343,121,54,orange);
  for(let j=0;j<2;j++){let x=119+j*449;txt(j?'TA / RA':'ATC  1  2',x,69,18,ink);circ(x,147,47,black,8)}
  for(let j=0;j<8;j++)slot(28+80*j,219,68,72,String(j))
 });
 part('timer',1712,512,336,326,char,()=>{
  panel(0,0,336,326);circ(168,163,135,black,19);circ(168,163,149,'#817a75',3);rect(72,124,192,75,black);
  for(let j=0;j<60;j++){let a=j*PI/30;line(168+123*sin(a),163-123*cos(a),168+sin(a)*(j%5?118:108),163-cos(a)*(j%5?118:108),ink,j%5?1:4)}
  txt('UTC',168,101,27,ink);txt('01:11',168,180,54,green);txt('CHR   ET',168,239,18,ink)
 });
 part('mini',0,838,1024,125,char,()=>{
  panel(0,0,1024,125);
  for(let j=0;j<7;j++){let x=78+142*j;txt(['PFD','ND','EAD','SD','AIR DATA','IRS','DISPLAY'][j],x,32,18,ink);txt(j<4?'DIM    BRT':'1   NORM   2',x,109,14,ink);circ(x,63,23,'#18181a',6)}
 });
 part('sill',1024,838,1024,125,char,()=>{panel(0,0,1024,125);for(let i=0;i<10;i++)slot(17+99*i,35,94,50,['LSAS','YAW','FLAP','SPLR','GEAR','STAB','WING','DOOR','FUEL','APU'][i],i===7?orange:ink)});
 part('roof',0,963,1756,1084,'#222327',()=>{
  const heads=['HYDRAULIC','ELECTRICAL','AIR','CABIN PRESS','FUEL','APU','ICE PROT','ENGINE START','FIRE TEST','LSAS   /   YAW DAMPER','EXTERIOR LIGHTS','SIGNS & LIGHTS'];
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   let x=i*439,y=j*361,k=i+4*j;panel(x+2,y+1,435,357,k%2?'#47474a':'#535155');
   txt(heads[k],x+219,y+31,21,ink);line(x+29,y+44,x+409,y+44,ink,1.7);
   for(let b=0;b<4;b++){let X=x+62+105*b;
    let main=[['SYS 1','SYS 2','SYS 3','AUX'],['GEN 1','GEN 2','GEN 3','EXT'],['PACK 1','PACK 2','PACK 3','RAM'],['AUTO','RATE','LDG','MAN'],['TANK 1','TANK 2','TANK 3','TAIL'],['PWR','START','AIR','GEN'],['WING','ENG 1','ENG 2','ENG 3'],['START 1','START 2','START 3','IGN'],['TEST','LOOP A','LOOP B','RESET'],['LSAS 1','LSAS 2','YAW 1','YAW 2'],['NAV','BEACON','STROBE','LOGO'],['SEAT','CABIN','PANEL','DOME']][k][b];
    txt(main,X,y+78,16,ink);line(X,y+147,X,y+232,ink,2);line(x+62,y+185,X,y+185,ink,2);
    if(k%3===1)line(X,y+176,X+9,y+190,ink,4);
    slot(X-34,y+95,68,57,'');slot(X-32,y+224,64,60,'');
    txt(['AUTO','ON','NORM','OFF'][(k+b)%4],X,y+319,15,ink)
   }
  }
 });
 part('tag4',1756,963,292,456,'#bbb49f',()=>{
  for(let i=0;i<13;i++)line(0,63+29*i,292,63+29*i,'#6c8495',1);
  line(33,0,33,455,'#934b4c',1.8);txt('M.  REYES',148,50,24,'#403d45');
  ['IF I KNOCK','FROM BOTH','SIDES','OF THE DOOR',' ','TAKE THE','SUGAR','HOME'].forEach((s,i)=>txt(s,159,113+i*32,21,'#162f55'));
  txt('1 1 1',164,417,33,'#8e342f')
 });
 part('witness',1756,1419,292,628,'#181a21',()=>{txt('C V R',146,92,35,ink);for(let i=0;i<4;i++){slot(34,143+i*109,225,92,'MIC  0'+(i+1),i===3?red:green)}});
 ctx=saved
}
function installDetails(){
 makeDetails();detailTex=texture(2);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,details);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0)
}

