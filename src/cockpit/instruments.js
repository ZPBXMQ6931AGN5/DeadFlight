const chalk='#ffe6b4',green='#72fba5',cya='#75dcff',orange='#ffb762',red='#ff5d45',white='#eef7ff',black='#04080d';
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
const plateFont='"Bahnschrift","DIN Alternate","Arial Narrow",Arial,"Microsoft YaHei",sans-serif';
const gaugeFont='"Consolas","Liberation Mono","Menlo","Microsoft YaHei",monospace';
function txt(s,x,y,size,c=white,align='center',font){
 let family=font||(instrumentLayer?gaugeFont:plateFont);
 ctx.font=(instrumentLayer?'600 ':'bold ')+size+'px '+family;
 ctx.fillStyle=c;ctx.textAlign=align;ctx.fillText(s,x,y)
}
let instrumentLayer=false;
function line(x,y,X,Y,c=white,w=1.8){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
function circ(x,y,r,c,w=2,a=0,b=PI*2){ctx.beginPath();ctx.lineWidth=w;ctx.strokeStyle=c;ctx.arc(x,y,r,a,b);ctx.stroke()}
function tile(k,x,y,w,h,c,paint){tiles[k]=[x,y,w,h];ctx.save();ctx.translate(x,y);rect(0,0,w,h,c);paint(w,h);ctx.restore()}
function key(x,y,w,h,s,on=false){rect(x,y,w,h,'#141418');rect(x+2,y+2,w-4,h-6,'#343338');line(x+2,y+2,x+w-2,y+2,'#979392',1.2);txt(s,x+w/2,y+h*.63,min(h*.43,w*1.35/(s.length||1)),chalk);if(on)rect(x+w*.28,y+h-7,w*.44,3,green)}
function staticArt(){
 engrave18();
 for(let i=0;i<2;i++)tile('pad'+i,1024+256*i,416,256,412,'#514f4c',()=>{
 txt('MCDU  '+(i+1),128,15,12,chalk);for(let j=0;j<6;j++){key(7,26+21*j,20,16,'');key(229,26+21*j,20,16,'')}
 let a='DIR NAV PERF INIT APPR PROG F-PLN PROG FIX SEC REF ENG'.split(' ');
 for(let k=0;k<12;k++)key(7+k%6*41,166+Math.floor(k/6)*24,39,22,a[k]);
 for(let k=0;k<30;k++){let x=111+(k%5)*28,y=223+Math.floor(k/5)*30;key(x,y,26,27,k<26?String.fromCharCode(65+k):['SP','/','DEL','CLR'][k-26])}
 for(let k=0;k<12;k++){let x=24+(k%3)*31,y=249+Math.floor(k/3)*36;circ(x,y,14,'#0c0c0e',4);txt('123456789.0±'[k],x,y+5,15)}
 });
 for(let i=0;i<2;i++)tile(i?'check':'book',1536+256*i,416,256,338,i?'#e4d5b3':'#16324d',()=>{
 let c=i?'#261e15':'#f2e4bd';rect(10,13,5,310,c);txt(i?'FX 071':'MD–11',135,63,41,c);txt(i?'CHECKLIST':'FLIGHT MANUAL',135,99,23,c);line(29,121,231,121,c,4);
 if(i)for(let j=0;j<8;j++){txt(['CREW','DISPATCH','FLT PLAN','FUEL','CARGO','DOORS','SEALS','PAX'][j]+' ....... ✓',129,153+j*22,18,c)}else{txt('F C O M',128,211,30,c);txt('VOL  3    REV 04',128,305,16,c)}
 });
 for(let i=0;i<4;i++)tile(['p14','b27','uld','tape'][i],i*512,928,512,512,i===3?'#262d33':i===2?'#b2b0a5':'#e7d8ae',()=>{
 let c=i===3?chalk:'#151c20';rect(0,0,512,92,i===0?'#bc4d1e':i===1?'#185b6a':'#2b2855');txt(['RESTRICTED','RESTRICTED','FedEx  Express','MD–11 / CAR'][i],256,65,51);
 if(i===3){for(let x of [146,366]){circ(x,236,99,'#050609',17);circ(x,236,65,'#989288',24);circ(x,236,19,'#bab8af',10)}txt('CVR  /  23 : 06',256,405,42,orange);txt('L O N G   B E A C H',256,464,23);return}
 txt(['P–14','B–27','GVA'][i],256,236,126,c);txt(['410 KG   /   23:11','570 KG   /   23:06','AKE   071   FX'][i],256,290,38,c);
 line(20,312,492,312,c,4);txt(i===2?'KJFK   »   LSGG':'BLACK MESA  /  SEALED',256,356,32,c);
 for(let j=0;j<88;j++)rect(38+j*5,385,rand()*4+1,81,c);txt('001  711  0229   04',256,497,24,c)
 });
 for(let i=0;i<14;i++)tile('row'+i,1536+i%5*102,758+Math.floor(i/5)*55,102,53,'#222a2e',()=>{rect(3,3,96,2,'#9aa095');rect(3,48,96,2,'#9aa095');txt(pad(i+1),51,41,40,'#fff4ce')});
 tile('tally',1024,831,338,87,'#2f343c',()=>{txt('9G    /    MAX LOAD',169,30,23,chalk);txt('1   2    3     4    5    6',169,69,19);});
 tile('trace',1362,831,162,87,'#112832',()=>{txt('II   II   IX',81,36,20,cya);txt('M. R.',81,68,25,cya)});
 tile('ctrl',0,2024,710,24,'#373536',()=>{for(let i=0;i<7;i++)txt(systems[i],50+i*101,18,18,chalk)});
 tile('ovsw',740,2024,468,24,'#202026',()=>['LSAS','CAB','REC'].forEach((s,i)=>txt(s,78+i*156,19,19,chalk)));
 let boards=['MAIN DECK  ›','FLIGHT DECK','N671FX    MD-11F','JFK   ▸   GVA','14   /   AFT','EXIT    ‹','CAUTION','CREW    03','DOOR  /  AUTO','EIS    BRIGHT','LONG BEACH','FX    071','FUEL  CONTROL','STA   04','SWISSAIR  111','M. R E Y E S'];
 boards.forEach((s,k)=>tile('s'+k,k%4*512,1440+Math.floor(k/4)*146,512,144,k===6?'#eaad35':k===14?'#8a221c':'#131b23',()=>{
 rect(14,12,484,3,chalk);rect(14,129,484,3,chalk);txt(s,256,92,min(64,692/s.length),k===6?'#160e04':k===1||k===5?green:chalk)
 }));
}
const du=['pfd','nd','ead','sd','ndR','pfdR','cd1','cd2'];
const weather18=new Map();
function paintWx18(rng){
 if(!weather18.has(rng)){
  // Crop the three rain cells to the map arc before rasterizing the tile.
  const img=document.createElement('canvas');img.width=img.height=256;
  const b=img.getContext('2d'),cell=(x,y,w,h)=>1-x*x/(w*w)-y*y/(h*h);
  for(let u=-124;u<124;u+=2)for(let v=2;v<176;v+=2){
   if(abs(u)>v*1.12||u*u+v*v>169*169)continue;
   let x=u*rng/40,y=v*rng/40;
   const wave=sin(x*.158+y*.091)*.144+cos(y*.29-x*.102)*.196+sin(x*1.23-y*1.42)*.094;
   const level=max(cell(x-81+(y-106)*.78,y-106,32,27),cell(x-53,y-83,19,12),cell(x+124+(y-179)*.36,y-179,38,58)*.59)+wave;
   if(level<.13)continue;
   b.fillStyle=level>1.18?'#c75c36':level>.88?'#c0a634':level>.52?'#249055':'#185533';
   b.fillRect(128+u,218-v,2,2)
  }
  if(weather18.size>15)weather18.clear();
  weather18.set(rng,img)
 }
 ctx.drawImage(weather18.get(rng),0,0)
}
function attitude18(bank,pitch){
 // Moving ball and pitch ladder in aircraft coordinates. The marker,
 // lower roll index, and both tapes stay locked to the panel.
 const sky=ctx.createLinearGradient(0,-116,0,0);
 sky.addColorStop(0,'#123385');sky.addColorStop(.7,'#1b67b9');sky.addColorStop(1,'#3989cd');
 const soil=ctx.createLinearGradient(0,0,0,125);
 soil.addColorStop(0,'#a86532');soil.addColorStop(1,'#532d21');
 ctx.save();ctx.translate(128,125);ctx.beginPath();ctx.arc(0,0,80,0,2*PI);ctx.clip();
 ctx.rotate(-bank);ctx.translate(0,clamp(pitch,-90,90)*2.8);
 rect(-100,-345,200,345,sky);rect(-100,0,200,345,soil);
 for(let i=-18;i<=18;i++){
  if(!i||abs(i*14+pitch*2.8)>88)continue;
  let y=i*14,r=i%2?13:28;
  line(-r,y,r,y,white,1.55);
  if(i%2===0)for(let s of [-1,1]){
   txt(abs(i*5),s*38,y+3.5,10.5,white);
   line(s*r,y,s*r,y+(i>0?-3:3),white,1.4)
  }
 }
 line(-86,0,86,0,white,2.15);ctx.restore();
 ctx.save();ctx.translate(128,125);
 for(let s of [-1,1]){
  for(let i of [0,10,20,30,45,60]){
   let a=s*i*PI/180,r=i%30===0?69:74;
   line(79*sin(a),-79*cos(a),r*sin(a),-r*cos(a),white,i%30===0?2.6:1.55)
  }
  for(const [c,w] of [['#14171a',7],['#f7d05c',3.4]]){
   line(s*18,0,s*55,0,c,w);line(s*18,0,s*18,9,c,w)
  }
 }
 rect(-4,-4,8,8,black);rect(-2,-2,4,4,'#ffdf62');
 ctx.rotate(-bank);
 for(const s of [-1,1])line(0,-69,s*5,-61,'#ffdb72',2.25);
 line(-5,-61,5,-61,'#ffdb72',2.25);ctx.restore()
}
function instruments(){
 instrumentLayer=true;
 const ops=g.ops,broken=isX13(),maneuver=ops?.flying||ops?.pio||ops?.settle||ops?.hold||ops?.recover||g.node==='highPull';
 let t=clock,now=g.node,fl=now==='highPull'?43800:g.pax?33000:now==='sink714'?34400:35000,bad=g.san<55&&!onJob(),conflict=now==='speed714',trace=series714(g.roll||0);
 const stamps=displayKeys19(g,ops,broken,maneuver,fl,bad);
 for(let i=0;i<8;i++)liveTile19(du[i],stamps[i],i%4*256,i<4?0:256,256,256,'#020a0d',()=>{
 if(!i||i===5){
 const manual=apOff17(),alert=!!ops?.apAlert17;
 txt(manual?ops?.pio?'LSAS   /   04':'MANUAL':(g.nav?'SPD   NAV':'SPD   TRK')+'   ALT',128,17,16,ops?.pio?orange:green);
 if(alert&&(pref.low||pref.soft||clock%1<.58)){
  rect(91,20,74,18,'#c8201b');txt('AP OFF',128,34,14,white)
 }else txt(manual?'AP OFF':'AP'+g.ap,128,33,13,alert?'#f04535':chalk);
 attitude18((maneuver?ops.bank*PI/180:0)-(broken?.47*sin(t*1.27):0),maneuver?ops.pitch:0);
 rect(2,39,44,173,'#202830');rect(203,39,52,173,'#202830');
 for(let j=-15;j<=15;j++){
  let y=125+j*5.4;
  line(j%5?42:36,y,46,y,'#d7e1e7',1.25);
  line(203,y,j%5?206:210,y,'#d7e1e7',1.25)
 }
 let alt=broken?Math.round(18340+16900*cos(t*2+i)):maneuver?Math.round(ops.alt):bad&&i===0&&!g.pax?33100:fl,ias=broken?Math.round(214+189*sin(t*3.5+i)):conflict?(i===0?trace.a:trace.b):Math.round(ops?.ias??280);
 alt=displayNumber17(alt,99999);ias=displayNumber17(ias,999);
 for(let j=-3;j<=3;j++){
  const speed=ias-10*j,level=alt-100*j;
  if(speed>=0&&speed<=999)txt(speed,19,130+j*27,14);
  if(level>=0&&level<=99999)txt(level,232,130+j*27,13.1)
 }
 for(let [x,w,num]of [[0,48,ias],[199,57,alt]]){rect(x,111,w,29,cya);rect(x+2,113,w-4,25,black);txt(num,x+w/2,132,16)}
 txt(conflict?'IAS    /    '+(i?trace.right:trace.left):now==='sink714'?'ALT    ↓ 600 FT':'M .820     STD',128,241,15,conflict||now==='sink714'?orange:cya);
 if(now==='ra13'||broken){rect(52,38,152,23,broken?'#a92c1b':'#166551');txt(broken?'WINDSHEAR':raUp13()?'↑ CLIMB':'↓ DESCEND',128,56,17,white)}
 else if(warningState(1)){rect(55,38,146,23,'#9a1614');txt('GROUND PROX',128,56,18,'#fff5e9')}
 }else if(i===1||i===4){
 let r=i===1?0:1,rng=g.range[r],m=g.map[r],err=r&&(now==='drift'||bad);
 txt('GS 480',38,19,16,green);txt(err?'TRK 111':'TRK 068',208,19,15,green);
 if(m===1){circ(128,135,95,green);txt('N',128,34,13);line(36,173,222,96,'#f881ff',3);txt('▲',120,142,19);txt('DOVE',93,165,16,cya);txt('LIMBO',186,90,15,cya)}
 else if(m===2){circ(128,132,91,white);circ(128,132,18,cya);txt('✈',128,140,21);txt('2 NM',174,135,14,cya)}
 else{
 if(g.wx)paintWx18(rng);
 for(let k=1;k<=4;k++){circ(128,218,44*k,k===4?'#d8eadf':'#285744',k===4?1.9:1.22,-2.43,-.71);txt(k*rng/4,156,220-k*44,11,green)}
 for(let j=-8;j<9;j++){let a=j*.1;line(128+176*sin(a),218-176*cos(a),128+(j%3?169:162)*sin(a),218-(j%3?169:162)*cos(a),green)}
 line(128,217,err?58:128,49,'#fa69ec',3);txt('△',128,229,25,green);txt(g.pax?'CYHZ':bad?'PAX111':'LIMBO',88,110,16,cya);
 for(let j=-2;j<=2;j++){
  let a=j*.29,hdg=((err?11:7)+j*2+36)%36;
  txt(String(hdg||36).padStart(2,'0'),128+151*sin(a),222-151*cos(a),12,white)
 }
 rect(108,24,40,17,black);txt(err?'111':'068',128,38,14,white);
 line(128,91,133,96,cya,1.6);line(133,96,128,101,cya,1.6);
 line(128,101,123,96,cya,1.6);line(123,96,128,91,cya,1.6);
 }
 txt(['MAP','PLAN','TCAS'][m]+'  '+(m===2?10:rng)+' NM',117,246,14,white);
 if(broken){rect(36,78,184,103,black);txt('GPS 1 2 FAIL',128,105,18,orange);txt('NULL',128,141,26,'#fa69ec');txt('INS  − − −',128,170,15,cya)}
 else if(now==='ra13')txt('◇ SR111  '+(6.8*clamp(1-ops.elapsed/max(.1,ops.limit))).toFixed(1)+' NM',117,157,16,orange);
 else if((bad||warningState(2))&&m!==1)txt('◇ 00  '+(m===2?3:Math.round(.3*rng))+' NM',96,157,16,orange)
 }else if(i===2){
 txt('CRZ     −52°C',128,16,15,cya);
 for(let j=0;j<3;j++)for(let k=0;k<2;k++){let x=44+84*j,y=61+68*k;circ(x,y,31,white,2.5,2.83,6.55);circ(x,y,31,red,5,6.22,6.58);line(x,y,x+14+k*7,y-26+5*k+sin(t+j),white,3);
 txt(ops?.isolated[j]?'—':k?ops?.fire&&j===2?994:Math.round(267+(ops?.engine[j]??72)*6)+j:(19.5+(ops?.engine[j]??72)+.2*sin(t+j)).toFixed(1),x,y+13,15,green);txt(k?'EGT':'N1',x,y+25,11,cya)}
 line(10,165,246,165,green);let a=now==="fireSight"?["ENG 3 FIRE","CHECK RIGHT","K4   CLOSED"]:now==="c2tear"?["CABIN ALT","DOOR   "+doorSlip(g.roll).wrong,"PACKING  04"]:now==="highPull"?["SEL  45000","MAX  43200","SOURCE  04"]:now==="d2echo"||now==="d2check"?["TEST RETURN","LSAS CAB REC","ECHO   04"]:warningState(1)?['GROUND PROX','RADIO ALT   ---','TERRAIN']:warningState(2)?['TCAS / TA','TRAFFIC','CHECK RANGE']:g.pax?[call13()+'   SMOKE','ELEC SYSTEM','HALIFAX']:now==='d8'?['01  FREIGHTER','02  CREW   03','04  __________']:now==='origin'?['ACK 000 / 04','RECEIVED','LOG  /  E6']:bad?['CREW    04','CHECK SOURCE','OPEN DOOR']:['01   CREW ONLY   03','02   TRUST MANUAL','03   CALL PURSER'];
 if(ops?.pio)a=['LSAS   /   04',ops.flying?'AP OFF':'TAKE OVER',ops.loadG.toFixed(2)+' G'];
 else if(broken)a=['NAV INVALID','GPWS FAIL','WINDSHEAR'];
 else if(now==='fireSight'&&!ops.fire)a=['ENG 3 OFF','FIRE OUT',ops.help?'RESCUE ACK':'DISTRESS ?'];
 else if(now==='cargo13'||now==='c2tear')a=['CABIN ALT',now==='cargo13'?'MAIN CARGO DOOR':ops.profile==='right'?'R1 OPEN':'L1 OPEN',ops.oxygen?'OXY ON':'OXYGEN'];
 else if(now==='watch714'||now==='sink714')a=['MD CARGO DOOR','CHECK STATUS','WO 714   /   K4'];
 else if(now==='repeat714')a=['714   REPEAT','K4   CONTACT','NO PARTS ISSUED'];
 else if(conflict)a=['AP OFF','IAS DISAGREE','DATA   /   CHECK'];
 else if(now==='release714')a=['04   /   FILL','TRANSFER   ?','DO NOT SEND'];
 else if(now==='latch714')a=['FD '+(g.open?'OPEN':g.bolt?'LOCKED':'CLOSED'),'CAPT   /   LOCAL','0:09   DELAY'];
 else if((now==='count'||now==='sugar'||now==='ghost')&&past12('intro'))a=['CAPT   /   0012',has('bell')?'RING CABIN':'CREW REPLY ONLY','EFFECTIVE  0012'];
 else if(now==='copy'||now==='proxy')a=['CAPT   /   0012',has('seat')?'RETAIN      04':'DELETE      04','CAPT     ABSENT'];
 else if(now==='carbonDesk')a=['REPRINT   /  3A','BADGE    638',has('proxy12')?'SIGNED    CAPT':'SIGNATURE   --'];
 a.forEach((s,i)=>txt(s,128,189+i*25,17,i===2||g.pax?red:cya))
 }else if(i===3){
 let j=g.sd;txt(systems[j],128,25,20);line(52,31,204,31);
 let values=[['N2 %',98.1,98.2,98.3,'VIB    2    2    9'],['HYD PSI',3010,2980,3020,'PUMPS   AUTO'],['AC GEN',115,115,115,'400 HZ'],['PACK',21,22,21,'CAB  6700 FT'],['TANK',14.2,19.3,14.2,'TAIL 3.4   Σ 51.1 T'],['GEAR','UP','UP','UP','FLAPS   0°'],['FCC','1','2','–','LSAS   INHIBIT']][j];
 if(j===6&&now==='watch714')values=['SOURCE','K4','K4','K4','WO 714    RECHECK'];
 if(j===6&&conflict)values=['K4   TEST',trace.left,trace.right,trace.mirror,'COPY  '+trace.v+' KT'];
 if(j===4&&now==='b5')values=['TANK',9.6,7.7,9.6,'TAIL 1.1   Σ 28.0 T'];
 txt(values[0],128,58,17,cya);line(41,86,215,86,green);for(let k=0;k<3;k++){let x=41+87*k;line(x,70,x,182,green);circ(x,86,9,green);rect(x-35,113,70,48,white);rect(x-33,115,66,44,black);txt(values[k+1],x,144,19,green);txt(k+1,x,199,16,cya)}
 txt(values[4],128,236,18,green)
 }else{
 let a=g.fms===1?['INIT   1/2',g.pax?'KJFK / CYHZ':'KJFK / LSGG','FLT NO  '+(ops?.call||'FX071'),'FL   '+fl/100,'ALTN   BIKF']:g.fms===2?['PROGRESS','GS     480','TRK    068','UTC   '+node().time,'ETA   07:42']:['ACT F-PLN '+(i-5),'KJFK    0018Z','DOVE    FL350',i===6&&(bad||now==='ghost')?'PAX111    0NM':'LIMBO   372NM',g.pax?'CYHZ   DIVERT':'LSGG    0742Z'];
 if(i===7&&['copy','zero','origin','a6'].includes(now)){
 a=now==='origin'?['HISTORY','ACK 000','RECIEVED','04 / CAPT',g.solved?'ONE SOURCE':'COMPARE']:now==='a6'?['GVA  DESK','ARR     02','HOLD    01',g.flags.witness?'WITNESS OK':'NO WITNESS','04 / CAPT']:['ACK  000','PRINT 0017','AIR   0018','ACT   0111',now==='copy'&&!g.solved?'ETA   ----':'ETA   0742']}
 if(i===6&&now==='a1'&&g.fms===1)a=['INIT  1/2','FX071  GVA','01   COLE','02   LIN','03   CARGO'];
 a.forEach((s,j)=>txt(s,14,38+45*j,26,j===0?cya:s.includes('PAX')||s.includes('CARGO')||s.includes('RECIEVED')?orange:green,'left'))
 }
 if(now==='e4'&&[0,1,5].includes(i)&&t>0){rect(0,0,256,256,'#07090e');txt('NO DATA',128,130,16,'#d64032')}
 for(let j=0;j<256;j+=4)rect(0,j,256,1,'rgba(0,0,0,.20)')
 });
 liveTile19('fcp',stamps[8],0,768,1024,256,'#414249',()=>paintFCP19(fl),1024,300);
 liveTile19('radio',stamps[9],512,512,412,152,'#3b3b3e',()=>{
  for(let side=0;side<2;side++){
   const y=side*80;
   line(0,y+1,412,y+1,'#777275',1.3);
   for(let j=0;j<2;j++){
    const ch=side^j,x=94+215*j;
    txt(j?'STANDBY':'ACTIVE',x,y+11,11,chalk);rect(x-70,y+13,140,26,black);
    txt(ops?.vhf[ch]??(ch?'123.900':'128.350'),x,y+34,23,orange)
   }
   txt('↔',202,y+32,22,chalk);
   for(let k=0;k<5;k++)txt(['VHF1','VHF2','VHF3','HF1','HF2'][k],54+51*k,y+53,11,k===side&&g.vhf===side+1?green:chalk);
   txt('VHF '+(side+1),344,y+53,11,g.vhf===side+1?green:chalk)
  }
 },412,160);
 liveTile19('cd3',stamps[10],512,664,350,104,black,()=>{
  let deck={booth:['LGB / ISSUE',g.files?.clip12?'GATE  63_':'GATE    --',g.files?.reel12?'VHF   _38':'VHF     --'],zero:['JFK / SYNC','ACK 000',g.solved?'00:17:03':'--:--:--'],return:['CFDS  1/1','SEAT > HOLD','73 KG'],lineup:['MIC INPUT','01 02 03 04',g.solved?'SEPARATED':'RECORDING'],e6:['FX071','INSERT','PLAYBACK'],c6:['RECALL','FX071','CACHE FULL']}[now]||(has('lavDone18')&&!g.pax&&node().at!=='cd3'?lavTape18():['CFDS  1/1','FCC  1 + 2','N671FX']);
  txt(deck[0],175,39,32);txt(deck[1],175,88,32,green);txt(deck[2],175,133,32,cya) },350,160)
 instrumentLayer=false;
}
let lastTex=-9,dirty=true;
function refreshTex(){
 if(!ready||!dirty&&clock-lastTex<.32)return;
 lastTex=clock;dirty=false;
 instruments();refreshStandby14();flushGlass19()
}
