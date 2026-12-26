// A single raked carrier, in plate coordinates (X right, top edge aft).
// The shapes in the texture planes double as masks for raised cap artwork.
const ceiling19={
 x:1756,y:1084,w:1.391,h:.859,
 origin:[0,2.012,-.096],up:[0,sin(.205),cos(.205)],normal:[0,-cos(.205),sin(.205)]
};
const roofParts19=[],roofCaps19=[],roofSpots19=[];
function roofPoint19(x,y,d=0){
 const t=ceiling19;
 return add([t.w*(x/t.x-.5),t.origin[1],t.origin[2]],add(mul(t.up,t.h*(.5-y/t.y)),mul(t.normal,d)))
}
function roofArt19(){
 const main='#4e4e53',side='#44454b',mild='#ddd2bd',lit='#ffe4b4',trace='#efe1c5',green='#9ecfb3';
 roofParts19.length=roofCaps19.length=roofSpots19.length=0;
 const plate=(x,y,w,h,tone=main)=>{
  plate19(x+1,y+1,w-2,h-2,tone);
  roofParts19.push([x,y,w,h])
 };
 const label=(s,x,y,size=13,ink=lit)=>txt(s,x,y,size,ink,'center',plateFont);
 const wire=(...coords)=>{for(let i=2;i<coords.length;i+=2)line(...coords.slice(i-2,i+2),trace,2.95)};
 const cap=(x,y,title='',status='',w=44,h=42,id=-1)=>{
  const c=status==='ON'||status==='ARM'||status==='AVAIL'?green:status==='OFF'?'#ffb974':mild;
  rect(x-w/2-3,y-h/2-3,w+6,h+6,'#242428');rect(x-w/2,y-h/2,w,h,'#101117');
  line(x-w/2+2,y-h/2+2,x+w/2-2,y-h/2+2,'#535051',1.5);
  if(title)label(title,x,y-h/2-8,min(13,82/(title.length*.62)));
  if(status)label(status,x,y+4,min(12,w*1.48/status.length),c);
  roofCaps19.push({x,y,w,h,id})
 };
 const dial=(x,y,title,angle=0,r=23,kind='lever')=>{
  circ(x,y,r,'#26252a',6);circ(x,y,r*.77,'#68666a',5);
  for(let j=-3;j<=3;j++){
   let a=j*.633;
   line(x+(r+4)*sin(a),y-(r+4)*cos(a),x+(r+9)*sin(a),y-(r+9)*cos(a),mild,j?1.8:3)
  }
  if(title)label(title,x,y-r-17,13);
  line(x-r*.7*sin(angle),y+r*.7*cos(angle),x+r*.92*sin(angle),y-r*.92*cos(angle),lit,5);
  roofSpots19.push({x,y,angle,r,kind})
 };
 const read=(x,y,w,s)=>{
  rect(x-w/2-2,y-16,w+4,32,'#69666a');rect(x-w/2,y-14,w,28,'#101114');txt(s,x,y+7,20,'#dfdbbf','center',gaugeFont)
 };
 const ring=(x,y,r,t)=>{
  rect(x-r-4,y-r-4,2*r+8,2*r+8,'#222126');
  ctx.fillStyle='#0e0f13';ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fill();
  circ(x,y,r,'#767677',4);
  for(let j=0;j<40;j++){
   let a=-2.45+j*.125;
   line(x+sin(a)*(r-4),y-cos(a)*(r-4),x+sin(a)*(r-(j%4?9:16)),y-cos(a)*(r-(j%4?9:16)),mild,j%4?1.2:2.6);
   if(!(j%8))label(String(j/4),x+sin(a)*(r-24),y-cos(a)*(r-24)+4,11)
  }
  line(x,y,x-r*.51,y-r*.53,white,3);label(t,x,y+r*.52,11);
  circ(x,y,6,'#a29b8f',3)
 };
 // Hydraulic pumps and the two reversible motor pumps.
 plate(462,1,832,152);
 label('H Y D',509,86,15);
 
 for(let j=0;j<3;j++){
  let x=625+196*j;
  wire(x-33,108,x-33,86,x+33,86,x+33,108);wire(x,86,x,56);
  cap(x,49,'SYS  '+(j+1),'',47,34);
  cap(x-33,121,'','',43,36);cap(x+33,121,'','',43,36)
 }
 for(let x of [723,919]){
  wire(x-69,73,x-36,73,x-36,95,x,95);wire(x+69,73,x+36,73,x+36,95,x,95);
  cap(x,98,x===723?'1–3 RMP':'2–3 RMP','',41,40)
 }
 label('AUX PUMP',1123,22);cap(1123,54,'','',40,36);cap(1123,113,'','',40,36);
 cap(1225,54,'SYSTEM','',42,38);cap(1225,119,'TEST','',38,32);
 // Electrical. Three parallel DC and AC paths join the buses.
 plate(462,153,832,291);
 label('E L E C',520,298,14);cap(509,216,'BAT','',50,45);
 wire(538,217,578,217,578,166,1084,166,1084,216,1103,216);
 wire(555,241,1120,241);wire(578,215,1106,215);
 for(let j=0;j<3;j++){
  const x=651+j*183;
  wire(x,215,x,240);wire(x,274,x,352);wire(x+69,312,x+69,352);
  wire(x+21,281,x+33,281,x+33,318,x+49,318);
  cap(x,216,'DC TIE '+(j+1),'',47,38);cap(x,282,'AC TIE '+(j+1),'ARM',44,38);
  cap(x+69,318,j===2?'APU PWR':'EXT PWR','',44,39);
  cap(x,399,'GEN '+(j+1),'ARM',44,44);cap(x+69,398,'DRIVE','',42,42)
 }
 cap(1128,216,'ADG','',37,38);cap(1230,216,'SYSTEM','',44,38);
 dial(534,386,'EMER PWR',-.41,25);dial(1224,356,'SMOKE ELEC/AIR',.1,28);
 label('CAB BUS',1225,422);label('NORM',1225,292,12);label('OFF',487,353,11);label('ARM',566,353,11);
 // Air distribution, three packs, four temperature selectors.
 plate(462,444,832,219,'#535356');
 label('A I R',498,560,13);read(544,610,93,'400');
 for(let i=0;i<4;i++){
  const x=548+176*i;
  dial(x,516,['COCKPIT','FWD CAB','MID CAB','AFT CAB'][i],[-.37,.24,0,.31][i],24);
  label('C',x-40,535,11);label('H',x+40,535,11)
 }
 wire(638,573,1090,573);
 for(let i=0;i<3;i++){
  let x=636+176*i;wire(x,519,x,581);
  cap(x,518,'PACK '+(i+1),'',42,44);cap(x,625,'BLEED '+(i+1),'',44,36)
 }
 cap(723,580,'','',39,33);cap(900,580,'','',39,33);
 cap(1060,622,'APU','',41,40);cap(1145,622,'AVNCS','',41,40);
 cap(1230,501,'SYSTEM','',45,44);cap(1230,564,'','',43,35);
 cap(1230,623,'MASKS','',43,38,-2);
 // Fuel schematic and protected jettison switches.
 plate(462,663,832,212);
 label('F U E L',498,709,12);wire(517,768,517,722,1155,722,1155,813,1228,813);
 wire(611,769,611,811,1080,811,1080,769);
 for(let j=0;j<3;j++){
  let x=609+j*187;
  wire(x,722,x,771);cap(x-33,718,(j+1)+' PUMP','',41,37);
  cap(x+35,718,'XFEED','',41,37);read(x,770,115,['14200','19300','14200'][j]);
  cap(x+93,768,'TRANS','',39,35)
 }
 read(792,836,95,'  0');read(987,836,95,'3400');
 label('AUX',696,839,13);label('TAIL',896,839,13);cap(510,834,'DUMP','',41,45,-2);
 cap(1230,834,'MAN','',41,45,-2);cap(1230,718,'SYSTEM','',45,39);dial(1144,745,'QTY TEST',.1,16,'button');
 // Left and right narrow bays. Additional 04 circuits occupy a blank plate.
 plate(59,1,403,152,side);
 for(let j=0;j<3;j++){
  const x=136+122*j;cap(x,45,['1','AUX','2'][j],'NAV',41,31);
  dial(x,111,'',[-.12,.22,.11][j],23)
 }
 plate(59,153,403,141,side);
 label('HEADSET    /    GND CALL',252,182,15);
 dial(130,243,'VOL',.31,15,'button');
 cap(219,242,'CALL','',41,38);cap(300,242,'RESET','',42,39);
 for(let i=0;i<4;i++)for(let j=0;j<6;j++)circ(379+j*8,215+i*8,1.8,'#19191b',2.7);
 label('TEST',398,266,11);
 plate(59,294,403,103,side);
 for(let j=0;j<5;j++)cap(119+j*70,359,['EXT','GALLEY','UTIL','IFE','BUS'][j],'',46,36);
 plate(59,397,403,139,side);label('CARGO TEMP',260,422,13);
 dial(152,486,'FWD',-.09,23);dial(364,486,'AFT',.75,23);
 plate(59,536,403,131,'#37373b');label('04      /      TEST RETURN',260,561,14);
 for(let i=0;i<3;i++)cap(146+i*114,626,['LSAS','CAB','REC'][i],'',68,46,i);
 plate(59,667,403,208,side);
 label('FADEC    MODE',245,713,15);label('ENGINE    IGNITION',246,866,13);
 for(let i=0;i<3;i++)cap(138+i*86,782,'ENG '+(i+1),'',53,52);
 cap(395,782,'IGN','',44,46);line(131,829,397,829,trace,2);
 // Yaw damper, LSAS, cabin pressure, anti-ice, system tests.
 plate(1294,1,402,245,side);
 dial(1359,105,'FLAP LIMIT',.02,21);dial(1628,105,'ELEV FEEL',0,21);
 for(let j=0;j<2;j++){
  const x=1469+59*j;
  cap(x,69,j?'YAW B':'YAW A','',41,36);cap(x,135,'','',41,35)
 }
 label('LEFT          LSAS          RIGHT',1495,175,13);
 for(let i=0;i<4;i++)cap(1362+86*i,207,'','',47,38);
 plate(1294,246,402,198,side);
 ring(1417,343,72,'PSI');label('CABIN    DIFF',1590,292,15);
 for(let j=0;j<4;j++){line(1543,316+22*j,1635,316+22*j,mild,1.3);label(['9.1','8.4','7.7','6.1'][j],1589,331+j*22,12)}
 plate(1294,444,402,159,side);
 ring(1365,520,45,'V/S');dial(1471,536,'CABIN PRESS',1.62,23);cap(1561,531,'SYSTEM','',44,42);
 dial(1637,536,'MAN',.51,17);
 plate(1294,603,402,147,side);
 label('A N T I  –  I C E',1496,628,14);
 for(let j=0;j<5;j++)cap(1352+71*j,683,['ENG 1','ENG 2','ENG 3','WING','TAIL'][j],'',41,41);
 label('WINDSHIELD      HEAT',1494,733,12);
 plate(1294,750,402,125,side);
 for(let i=0;i<4;i++)dial(1363+86*i,826,['BRIGHT','TEST','CARGO','PROBE'][i],-.27,17,'button');
 // Forward lighting, wiper switches and call panel.
 plate(241,875,221,152,side);dial(306,966,'WIPER',0,26);cap(404,946,'FUEL','',40,40,-2);
 plate(1294,875,221,152,side);dial(1407,966,'WIPER',0,26);
 plate(462,875,832,206,side);
 for(let j=0;j<7;j++)dial(519+j*65,951,['DOME','FLOOD','BRT','EMER','NAV','BCN','STROBE'][j],j%2?.3:-.32,14,j<2?'lever':'pin');
 for(let j=0;j<5;j++)cap(1015+54*j,953,['FWD','MID','AFT','ALL','EXT'][j],'',40,36);
 for(let j=0;j<5;j++)dial(565+j*78,1036,['NOSE','L WING','R WING','TAXI','LOGO'][j],.18,12,'pin');
 for(let j=0;j<4;j++)cap(1042+57*j,1032,['1','2','3','RESET'][j],'',39,33);
 label('ATTENDANT   CALL',1122,899,13);
 // Side closures stop short of the lower windscreen posts.
 for(let s of [-1,1])for(let j=0;j<6;j++){
  const x=s<0?31:1725,y=65+j*147;
  circ(x,y,12,'#14161c',3);line(x-7,y-3,x+7,y+3,'#8c8271',3)
 }
}
function overhead19(){
 const b=ceiling19,u=b.up,n=b.normal,at=roofPoint19,dx=b.w/b.x,dy=b.h/b.y;
 group='deckOH19';
 // Shared casing runs all the way into the headliner. No separate hovering
 // wings, no long lamp strip in front of the text, no intersecting boxes.
 const shape=(x,y,w,h,d,t,m)=>block(at(x,y,d),[dx*w,0,0],mul(u,dy*h),mul(n,t),m);
 const skin=(x,y,w,h,d,emit)=>surface(at(x,y,d),[dx*w,0,0],mul(u,dy*h),glow(0xffffff,emit),[x-w/2,3011+y-h/2,w,h]);
 bezel(at(878,542,-.005),1.434,.898,.123,.021,0x33353a,X,u,n,4);
 skin(878,542,1756,1084,-.0039,.34);
 // Non-reflective side fillets and exposed Dzus heads inside the rail.
 for(let x of [31,1725])for(let i=0;i<6;i++){
  let y=65+i*147;
  roundRod(at(x,y,-.004),at(x,y,.0007),.0071,0x5b5b5b,10,.0065);
  bar(at(x-6,y-2,.0012),at(x+6,y+2,.0012),.0016,.0014,0x1a191d)
 }
 for(let [x,y,w,h] of roofParts19){
  shape(x+w/2,y+h/2,w-2,h-2,-.003,.006,0x26252a);
  skin(x+w/2,y+h/2,w-3,h-3,.0009,.62)
 }
 for(let {x,y,w,h,id} of roofCaps19){
  const guard=id===-2,button=id>=0,z=guard?.017:button?.012:.008;
  shape(x,y,w+4,h+4,.002,.005,0x16151b);
  bezel(at(x,y,z),dx*w,dy*h,z-.003,.002,guard?0x762420:0x19191d,X,u,n,1);
  if(guard){
   shape(x,y-1,w-6,h-8,z+.001,.002,0xa2271b);
   shape(x,y-h*.37,w+1,5,z+.003,.004,0x54221d)
  }else skin(x,y,w-2,h-2,z+.00086,.77);
  if(button){
   shape(x,y,39,6,z+.0015,.0011,0x3b3e3c);
   group='iso'+id;shape(x,y,39,6,z+.0024,.0011,glow(0x8eecc4,1.09));group='deckOH19';
   button3('iso'+id,['LSAS','CAB','REC'][id],...at(x,y,z+.002),w*dx+.008,h*dy+.003,.014,'i'+id);
   hits.at(-1).basis19=[X,u,n]
  }
 }
 for(const {x,y,r,angle,kind} of roofSpots19){
  const p=at(x,y,.001),scale=dx*r;
  roundRod(p,at(x,y,.005),scale*1.13,0x232329,14,scale);
  if(kind==='pin'){
   roundRod(at(x,y,.004),at(x,y+7,.024),.003,0xcfcaba,8,.0045);
   roundRod(at(x,y+7,.021),at(x,y+10,.034),.0053,0x262328,8)
  }else if(kind==='button')roundRod(at(x,y,.005),at(x,y,.016),scale*.88,0x26262a,12,scale*.79);
  else{
   let longAxis=add(mul(X,sin(angle)),mul(u,cos(angle))),across=cross(longAxis,n);
   roundRod(at(x,y,.005),at(x,y,.018),scale,0xc4bfb0,16,scale*.895);
   bezel(at(x,y,.029),scale*.85,scale*1.85,.014,.003,0xc7c1ae,across,longAxis,n,2);
   block(add(at(x,y,.0297),mul(longAxis,scale*.34)),mul(across,.002),mul(longAxis,scale*.98),mul(n,.0014),0x242328)
  }
 }
 // Recessed side recorder (the anomalous fourth channel is a story clue).
 for(let s of [-1,1]){
  const x=878+s*1002;
  shape(x,472,243,594,-.07,.126,0x444247);
  shape(878+s*886,472,55,568,-.069,.09,0x333235);
  const local=(xp,y,d=0)=>at(x+xp,472+y,d);
  bezel(local(0,0,-.003),.184,.437,.012,.01,0x252529,X,u,n);
  if(s<0){
   face(local(0,0,-.002),.18,.428,'witness',X,u,.72);
   for(let row of cvr14.rows)knob(local(.18*(cvr14.axis/292-.5)/dx,.428*(row/628-.5)/dy,-.001),.011,.017,n,X,u,0x9c917c)
  }else{
   for(let j=0;j<2;j++){
    let z=-120+j*240;
    roundRod(local(0,z,-.003),local(0,z,.003),.069,0x474749,22,.061);
    roundRod(local(0,z,.003),local(0,z,.006),.055,0x151418,22);
    if(j===0){
     for(let k=-4;k<=4;k++)shape(x,472+z+k*13,2*sqrt(62*62-k*k*169),5,.007,.004,0x575353)
    }else{
     roundRod(local(0,z,.006),local(0,z,.014),.05,0xaba392,20,.041);
     roundRod(local(0,z,.014),local(0,z,.017),.036,0x3d3830,20,.034);
     roundRod(local(0,z,.017),local(0,z,.018),.025,glow(0xfed298,.67),16)
    }
   }
  }
 }
 // The fire handle crossbeam sits aft of the raked carrier; the nearest
 // part of a handle clears its trailing lip even in the oblique seat view.
 bezel([0,2.097,.547],1.318,.408,.127,.028,0x393b40,X,Z,[0,-1,0]);
 bezel([0,2.089,.547],.712,.362,.012,.012,0x24252c,X,Z,[0,-1,0]);
 for(let i=0;i<3;i++){
  let x=(i-1)*.211;
  bezel([x,2.078,.548],.193,.309,.016,.012,0x4b4946,X,Z,[0,-1,0]);
  box(x,2.074,.551,.145,.012,.192,0x17171a);
  for(let d of [-1,1])roundRod([x+d*.055,2.07,.553],[x+d*.055,2.012,.553],.011,alloy,10);
  bezel([x,1.995,.553],.159,.068,.032,.011,0x80221a,X,Z,[0,-1,0]);
  for(let d of [-1,1])box(x,1.994,.553+d*.026,.133,.002,.003,0xda623b);
  face([x,1.993,.553],.038,.031,'number'+i,X,Z,.78);
  for(let d of [-1,1])box(x,2.069,.553+d*.119,.046,.02,.017,coal)
 }
 for(let s of [-1,1]){
  for(let j=0;j<3;j++){
   box(s*.508,2.086,.418+j*.125,.23,.03,.116,0x464549);
   for(let i=0;i<3;i++)box(s*(.448+i*.061),2.06,.418+j*.125,.034,.022,.037,i===1&&j===0?0x882720:0x242425)
  }
 }
 const oh=at(878,544,-.001);
 hit('oh',...oh,b.w,b.h,.008);
 hits.at(-1).basis19=[X,u,n];group='deck'
}
