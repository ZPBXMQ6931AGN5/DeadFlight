// All maps are drawn once. UV band 2..3 is reserved for the main deck.
let liningTex,linerSeed11=-1;
function doorCount11(){let a=sealJob(g.roll||0);return String(a.base+a.cycles).padStart(5,'0')}
function refreshLiner11(){
 if(ready&&linerSeed11!==g.roll){
   gl.deleteTexture(liningTex);newPanelMap();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)
 }
}
function windowDigits11(seed=g.roll||0){let n=1+((seed*7+10)%9);return [n,1+(n+2+(seed+2)%5)%9]}
function newPanelMap(){
 linerSeed11=g.roll;
 const cv=document.createElement('canvas');cv.width=cv.height=2048;
 let c=cv.getContext('2d',{alpha:false}),state=seed;seed=671;
 function r(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
 function stroke(x,y,u,v,k,d=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=d;c.strokeStyle=k;c.stroke()}
 function text(a,x,y,h,k,b=false){c.fillStyle=k;c.font=(b?'700 ':'500 ')+h+'px '+plateFont;c.fillText(a,x,y)}
 function grad(x,y,w,h,a,vertical=false){
  let g=c.createLinearGradient(x,y,vertical?x:x+w,vertical?y+h:y);
  a.forEach((k,i)=>g.addColorStop(i/(a.length-1),k));r(x,y,w,h,g)
 }
 function tile2(id,x,y,w,h,f){
  tiles[id]=[x,y+4096,w,h];c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();f(w,h);c.restore()
 }
 function bolt(x,y,l=2){c.beginPath();c.arc(x,y,l,0,PI*2);c.fillStyle='#17202acc';c.fill();r(x-l/2,y-1,l,1,'#ffffffaa')}
 function wear(w,h,n,horizontal=1){
  for(let i=0;i<n;i++){
   let x=w*rand(),y=h*rand();stroke(x,y,x+(rand()-.5)*horizontal*39,y+(rand()-.5)*20,i%3?'#21232623':'#f4f8ff31',.4+rand()*1.4)
  }
 }
 function label(x,y,no){
  r(x+2,y+3,118,73,'#08091277');r(x,y,118,73,'#ebe5d1');r(x,y,118,15,'#282531');
  text('JFK  /  EXPORT',x+5,y+12,12,'#ffffff',true);text(no,x+5,y+38,21,'#151b21',true);
  for(let i=0;i<101;i+=1+rand()*3)r(x+7+i,y+43,rand()*2.2,17,'#161513');
  text('FX  071     •     00 247  3',x+6,y+69,9,'#1e2a33')
 }
 tile2('shell06',0,0,512,512,(w,h)=>{
  grad(0,0,w,h,['#727d88','#aeb8bc','#c7cecb','#acb3b5','#8c979e','#737e88']);
  for(let i=0;i<650;i++)r(0,rand()*512,512,.3+rand(),i%2?'#1822340c':'#ffffff11');
  for(let x=0;x<512;x+=128){
   r(x,0,2,h,'#303942aa');r(x+2,0,2,h,'#ffffffa0');
   for(let i=9;i<512;i+=22){bolt(x+8,i);bolt(x+122,i)}
   for(let y of [16,454]){r(x+30,y,73,17,'#636d75');r(x+31,y+1,71,15,'#e1e1d4');r(x+37,y+4,59,8,'#565f68')}
  }
  for(let x of [0,499]){r(x,0,13,512,'#909fa5');for(let y=6;y<510;y+=16)bolt(x+6,y)}
  for(let y of [0,492])grad(0,y,w,20,['#555e66','#e6eeee','#a1adb7','#454f5d'],true)
  label(19,357,'AKE  271');text('TARE  114 KG',352,464,15,'#293342',true);wear(w,h,1800)
 });
 tile2('web06',512,0,512,512,(w,h)=>{
  grad(0,0,w,h,['#554d47','#7e7b72','#9c9889','#888777','#545355']);
  // A pallet of irregular cartons under a translucent bonded cover.
  for(let y=0;y<518;y+=108){
   let x=-rand()*125;
   while(x<510){let d=88+rand()*124;r(x,y,d-4,103,['#baa47c','#938873','#7d7265','#ab9072'][Math.floor(rand()*4)]);r(x+d/2,y,15,103,'#d2bf9b8c');
    r(x+13,y+19,42,24,'#dbcfb4');r(x+14,y+20,35,6,'#383d37');text('↑ ↑',x+12,y+91,21,'#383936',true);x+=d}
  }
  grad(0,0,w,h,['#33404caa','#a8b7c14a','#9ba7bb69','#3940499d']);
  for(let i=0;i<720;i++){
   let y=rand()*512;stroke(0,y,520,y+(rand()-.5)*21,i%4?'#ecefff15':'#17273911',rand()*2)
  }
  for(let i=-640;i<1140;i+=91)for(let s of [-1,1]){
    stroke(i+3,0,i+515*s+3,518,'#191c20aa',11);stroke(i,0,i+515*s,518,'#2b3340',7);stroke(i-2,0,i+515*s-2,518,'#b4bdbe',1.5);
    for(let j=1;j<12;j++){let x=i+s*45.5*j; r(x-4,45.5*j-5,9,10,'#121921');r(x-4,45.5*j-4,9,2,'#747879')}
  }
  label(43,372,'PMC  107');wear(w,h,510)
 });
 tile2('floor06',1024,0,512,512,(w,h)=>{
  r(0,0,w,h,'#77818a');
  for(let x=0;x<512;x+=128){
   for(let y=0;y<512;y+=256){
    grad(x+1,y+1,126,255,['#4a535c','#9ca6aa','#7b848b','#87919a','#525a65']);
    r(x+2,y+3,124,2,'#d1d8d8');r(x,y,127,2,'#232933');
    for(let k of [10,116])for(let n of [9,82,164,245])bolt(x+k,y+n,2.4);
    for(let t of [17,214]){r(x+53,y+t,23,11,'#3b4048');r(x+55,y+t+4,19,6,'#767f88');r(x+55,y+t+4,19,2,'#c7d0cf')}
   }
  }
  for(let i=0;i<360;i++)r(rand()*512,rand()*512,rand()*3,rand()*130,i%2?'#20252826':'#e3e4da23');
  wear(w,h,3900,.26);wear(w,h,1150,2.1)
 });
 tile2('liner06',1536,0,512,512,(w,h)=>{
  grad(0,0,w,h,['#a1a8ab','#e3e3d9','#ebebe4','#d8d9d1','#9a9da0']);
  for(let i=0;i<5;i++){
   let x=i*128-6;grad(x,0,12,h,['#666b77','#c5c5bb','#f1f4eb','#797c7e']);
   for(let k=11;k<512;k+=27)bolt(x+6,k,1.8)
  }
  for(let y of [12,255,495]){r(0,y,w,2,'#44475277');r(0,y+3,w,2,'#fcffff88')}
  for(let j=0;j<31;j++)r(176+j*5,34,3,25,'#52565a');wear(w,h,380)
 });
 tile2('tarpaulin06',0,512,512,512,(w,h)=>{
  grad(0,0,w,h,['#535556','#babbaf','#d9d8ce','#a5aaa1','#676b68']);
  for(let k=0;k<1700;k++){
   let x=rand()*w,y=k%2?0:h,f=rand();
   stroke(x,y,x+(rand()-.5)*151,mix(y,h-y,f*f*.65),k%3?'#13212a0e':'#fffcf518',rand()*6);
  }
  for(let x of [29,475]){r(x,0,7,h,'#373e40');for(let y=0;y<h;y+=9)r(x,y,6,2,'#bcc0bb')}
  for(let y of [36,393])r(25,y,460,3,'#32353660');
  label(344,406,'AMJ  714');wear(w,h,1010)
 });
 tile2('carpet06',512,512,512,512,(w,h)=>{
  r(0,0,w,h,'#303542');
  for(let j=0;j<512;j+=4)for(let i=0;i<512;i+=4)r(i,j,2,3,(i+j)%20===0?'#774d43':rand()>.4?'#585761':'#191f29');
  for(let x of [112,394]){r(x,0,4,h,'#bc895d');r(x+7,0,2,h,'#9a7252')}
 });
 tile2('aft06',1024,512,768,512,(w,h)=>{
  r(0,0,w,h,'#a5adae');
  for(let i=0;i<6;i++){
   let x=i*128;grad(x+2,0,125,h,['#757f8a','#aab0ac','#d2d1c4','#a0a4a6','#757e87']);
   for(let y=6;y<511;y+=27)for(let j of [10,118])bolt(x+j,y,2);
   for(let y=0;y<6;y++)r(x+23,411+y*7,81,4,'#41474d')
  }
  for(let j of [0,140,352,487])grad(0,j,w,23,['#313640','#b8bfc1','#777e82','#44454d'],true);
  text('AFT',67,271,63,'#454c55',true);text('14',586,288,98,'#484f57',true);
  text('MAIN DECK',66,304,24,'#5f6666',true);wear(w,h,500)
 });
 tile2('pass06',1792,512,256,256,()=>{
  r(0,0,256,256,'#f1e9d7');r(2,2,252,64,'#9a1e30');text('Swissair',12,47,39,'#fff',true);
  text('SAFETY',14,122,44,'#252434',true);text('MD-11',14,171,37,'#252434');
  for(let i=0;i<4;i++){r(10+60*i,194,51,49,'#243f59');text('➜',13+60*i,231,33,'#efe9df')}
 });
 tile2('exit06',1792,768,256,80,()=>{r(0,0,256,80,'#290e0e');text('◀  EXIT  ▶',11,58,44,'#ff8d64',true)});
 tile2('seat06',1792,848,256,80,()=>{r(0,0,256,80,'#332b2a');text('      •  04  •',14,52,30,'#ffdfb6',true)});
 tile2('shutter06',1792,928,256,96,()=>{r(0,0,256,96,'#202d38');text('LIFT   ↑',44,64,40,'#ffcb82',true)});
 // Service panels, bin inserts and seatback trays
 tile2('tray06',0,1024,512,512,()=>{
  grad(0,0,512,512,['#494b4d','#a9a49a','#a39f95','#8d8983','#525352']);
  for(let i=0;i<4;i++)r(20,414+12*i,252,5,'#444241');
  c.strokeStyle='#65635e';c.lineWidth=7;c.beginPath();c.arc(404,371,69,0,PI*2);c.stroke();c.strokeStyle='#c6bfae';c.lineWidth=4;c.stroke();
  text('FASTEN SEAT BELT WHILE SEATED',80,120,19,'#363537',true);text('LIFE VEST UNDER YOUR SEAT',101,151,19,'#363537');
  wear(512,512,356)
 });
 tile2('psu06',512,1024,512,160,()=>{
  grad(0,0,512,160,['#706d66','#c4bdab','#d2cdc3','#777268'],true);
  for(let x of [60,167,274])for(let [r,k] of [[44,'#6d6c67'],[38,'#d0c9b9'],[30,'#22262d'],[23,'#57544d'],[17,'#171718']]){
   c.beginPath();c.arc(x,79,r,0,2*PI);c.fillStyle=k;c.fill()
  }
  for(let x of [342,409,466]){r(x,49,33,50,'#252729');r(x+5,53,23,39,'#b89a7a')}
 });
 tile2('strap06',1024,1024,512,128,()=>{
  r(0,0,512,128,'#2c3037');for(let i=0;i<64;i++)stroke(i*8,0,i*8+97,128,'#c2a55f',5)
 });
 tile2('freightMark',1536,1024,512,128,()=>{
  r(0,0,512,128,'#303139');text('MAIN DECK     /     AFT   →',40,77,33,'#efe4ce',true)
 });
 for(let j=0;j<rowIDs10.length;j++)tile2('seatNumber'+j,(j%10)*154,1630+Math.floor(j/10)*70,150,66,()=>{
   r(0,0,150,66,'#342f2c');text(pad(rowIDs10[j]),44,52,51,'#f8dfb6',true)
 });
 tile2('lastBay',522,1200,496,135,()=>{
  r(0,0,496,135,'#222932');text('13C    /    14C',36,77,65,'#efce8c',true);
  text('CENTERLINE     •     HOLD  EMPTY',41,115,23,'#dae6ef',true)
 });
 tile2('hatch10',1030,1192,500,290,()=>{
  r(0,0,500,290,'#d8d5c9');text('OPEN',28,65,45,'#392e30',true);text('HOLD HERE',25,260,31,'#5a4b48',true);
  stroke(285,187,374,62,'#af211b',11);stroke(376,61,318,67,'#af211b',12);stroke(376,61,394,118,'#af211b',12)
 });
 tile2('stn10',1542,1160,492,278,()=>{
  r(0,0,492,278,'#dfdcd0');text('N671FX',28,96,79,'#273545',true);text('MD-11F    •    MAIN DECK',29,148,30,'#374456',true);
  for(let j=0;j<47;j++)r(35+j*9,179,1+j*13%6,51,'#23313a')
 });
 for(let [j,name] of ['FIRST','BUSINESS','ECONOMY','LAVATORY','GALLEY'].entries())tile2('class10'+j,1552,1498+78*j,478,74,()=>{
  r(0,0,478,74,'#312831');r(0,0,13,74,'#c01428');r(19,0,3,74,'#f5dfb2');
  text(name,60,55,48,'#f3deb9',true)
 });
 tile2('paper10',525,1360,480,246,()=>{
  r(0,0,480,246,'#ede4c7');r(238,0,3,246,'#af9984');r(70,38,110,8,'#8c3229');
  for(let h=0;h<11;h++){r(30,78+h*12,156-h%3*13,3,'#82796d');r(281,83+h*12,147-h%4*14,3,'#776c60')}
  text('04',314,70,59,'#3a4546',true)
 });
 tile2('loose04',1552,1900,276,131,()=>{r(0,0,276,131,'#34323a');text('04',66,104,106,'#ffecad',true)});
 // New placards occupy the remaining gutter below the seating chart.
 tile2('barrier12',4,1914,455,52,()=>{r(0,0,455,52,'#263039');text('MAIN DECK   /   CARGO',28,40,35,'#e8e7da',true)});
 tile2('belt12',4,1972,290,65,()=>{r(0,0,290,65,'#243240');text('FASTEN SEAT BELT',12,28,25,'#eeebd5',true);text('OXYGEN ABOVE',12,54,20,'#a3bdbd',true)});
 tile2('cmd12',300,1972,159,65,()=>{r(0,0,159,65,'#323638');text('CARGO',11,29,26,'#f5eed9',true);text('CONTROL',11,55,25,'#f5eed9',true)});
 tile2('cargoliner',474,1857,354,178,(w,h)=>{
  grad(0,0,w,h,['#929494','#c3c7c4','#deded4','#d8d9d0','#d3d6d1','#d7dbd7','#c3c7c4','#979d9b']);
  grad(0,0,w,h,['#362f2e54','#65615c09','#fffffc07','#262c3331'],true);
  for(let j=0;j<9;j++){
   let x=10+j*41.7;
   stroke(x,0,x,h,'#5359609c',2);stroke(x+2,0,x+2,h,'#ffffff86',2);
   for(let a=0;a<5;a++)bolt(x+5,12+37*a,1.32)
  }
  for(let a of [7,h-8]){r(0,a,w,1.7,'#5359607c');for(let x=21;x<w;x+=22)bolt(x,a,1)}
  for(let i=0;i<52;i++){let v=127+17*rand();stroke(49+rand()*131,v,245+rand()*98,v-5+9*rand(),'#42383014',.4+rand())}
  wear(w,h,1150,1.55)
 });
 tile2('mdl11',1052,1858,474,174,(w,h)=>{
  r(0,0,w,h,'#e5e2d8');r(4,4,w-8,58,'#383c3e');text('MAIN DECK CARGO DOOR',14,46,30,'#f1efe7',true);
  r(5,67,w-10,4,'#973429');text('KEEP CLEAR',14,116,41,'#972b20',true);
  text('STA    525   −   665',16,151,22,'#252c33',true);
  for(let j=0;j<34;j++)r(321+4*j,88,1+j*7%3,54,'#373c43');
  text('MD-11F',358,162,17,'#35393e',true)
 });
 tile2('seal11',1038,1492,483,114,()=>{
  r(0,0,483,114,'#333a40');r(1,1,6,112,'#cd862a');
  text('LATCH',29,45,29,'#e1e2d7',true);text('LOCK',156,45,29,'#e1e2d7',true);text('CYCLES',320,45,27,'#e1e2d7',true);
  r(270,57,196,47,'#101417');
  for(let j=0;j<5;j++){let x=275+j*38;r(x,59,34,41,j>3?'#e2ddcc':'#2e3234');text(doorCount11()[j],x+7,91,32,j===4?'#332f2c':'#f3f0db',true);r(x,79,34,1,'#00000099')}
 });
 tile2('inspection11',1840,1902,196,125,()=>{
  r(0,0,196,125,'#dfa944');r(0,2,196,26,'#462b20');text('INSPECT',45,23,22,'#fff3d4',true);
  text('714',29,82,62,'#3b2a20',true);text('N671FX  /  04',26,112,21,'#352f29',true)
 });
 tile2('view11',1548,1447,478,43,()=>{r(0,0,478,43,'#27333f');r(0,0,63,43,'#d3a252');text('06',14,33,31,'#1b2530',true);text('RH    WING    INSPECTION',83,32,26,'#f0eee4',true)});
 tile2('rings11',840,1865,197,110,()=>{
   r(0,0,197,110,'#ddd0aa');r(0,0,197,6,'#ad6132');
   const marks=windowDigits11(),ink='#303743';
   for(let j=0;j<2;j++){
     let x=49+99*j;for(let t=0;t<=j;t++){c.beginPath();c.arc(x,47,31+t*5,0,PI*2);c.lineWidth=2;c.strokeStyle=ink;c.stroke()}
     text(marks[j],x-12,61,40,ink,true);text(j?'OUT':'IN',x-(j?19:10),102,16,ink,true)
   }
 });
 seed=state;
 liningTex=texture(5);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);
 mipFinish();gl.activeTexture(gl.TEXTURE0)
}
function mipFinish(){
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 let an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
}
