// The two tuning panels flank the system page selector. Aft of them the
// third MCDU lies between the audio panels. All stations share one datum.
const pedestal18={pitch:.217,top:.482,tune:.285,terminal:.505,atc:.625};
function engrave18(){
 const amber='#ffdfaa',dim='#bcb7aa',base='#3f4043',edge='#9a9791';
 function panel(id,x,y,w,h,draw){
  tile(id,x,y+416,w,h,base,()=>{
   const fill=ctx.createLinearGradient(0,0,0,h);
   fill.addColorStop(0,'#525254');fill.addColorStop(.12,base);fill.addColorStop(1,'#333438');
   rect(0,0,w,h,fill);rect(1,1,w-2,2,edge);rect(1,h-3,w-1,3,'#222126');
   for(let i of [10,w-10])for(let j of [10,h-10]){
    circ(i,j,4.5,'#18171a',3);line(i-3,j-2,i+3,j+2,edge,2)
   }
   draw(w,h)
  })
 }
 panel('gear18',0,0,183,360,()=>{
  for(const [x,y,name] of [[92,24,'NOSE'],[40,63,'LEFT'],[92,63,'CTR'],[144,63,'RIGHT']]){
   rect(x-24,y-16,48,32,black);rect(x-21,y-13,42,26,'#172622');txt(name,x,y+4,10,'#6d8673')
  }
  txt('GEAR',91,99,14,amber);rect(73,111,36,146,'#17171b');
  for(let s of [-1,1]){
   let x=91+18*s;line(x,111,x,257,edge,2);
   for(let i=0;i<3;i++)line(x+5*s,118+i*65,x+16*s,118+i*65,amber,2)
  }
  txt('UP',36,122,13,amber);txt('OFF',36,187,13,amber);txt('DN',36,252,13,amber);
  txt('GEAR',149,174,10,amber);txt('WARN',149,186,10,amber);
  txt('HANDLE',146,228,9,amber);txt('REL',146,240,10,amber);
  line(15,277,168,277,dim,1);
  txt('GEAR  LIGHTS',92,296,13,amber);
  txt('NOSE    L    C    R',92,314,13,dim);txt('PUSH TO TEST',92,332,13,dim)
 });
 panel('brake18',184,0,500,169,()=>{
  const x=73,y=86;
  rect(15,16,119,139,'#292928');circ(x,y,55,'#111113',13);circ(x,y,52,'#17171b',100/2);
  rect(x-21,y-24,42,48,'#161617');
  for(let i=-6;i<7;i++){
   const a=i*.35;line(x+sin(a)*49,y-cos(a)*49,x+sin(a)*(i%3?44:40),y-cos(a)*(i%3?44:40),i>4?red:chalk,2)
  }
  txt('BRAKE',x,y+22,11,dim);txt('PRESS',x,y+34,11,dim);line(x-5,y+2,x+33,y-18,white,3);
  txt('ANTI-SKID',189,47,14,amber);txt('AUX HYD',256,101,13,amber);txt('PUMP',256,115,12,amber);
  txt('AUTO BRAKE',390,26,16,amber);
  for(const [i,l] of ['T.O.','OFF','MIN','MED','MAX'].entries()){
    let a=(i-2.5)*.71;txt(l,389+sin(a)*63,110-cos(a)*56,13,amber)
  }
 });
 panel('wx18',184,170,301,158,()=>{
  txt('WX   RADAR',150,25,16,amber);
  for(let [x,n] of [[51,'SYS'],[148,'GAIN'],[249,'TILT']]){
   txt(n,x,49,14,amber);circ(x,97,32,'#222125',6);
   for(let i=-3;i<=3;i++){let a=i*.64;line(x+sin(a)*34,97-cos(a)*34,x+sin(a)*39,97-cos(a)*39,amber,2)}
  }
  txt('TEST       AUTO       UP / DN',150,143,13,dim)
 });
 panel('sd18',486,170,357,158,()=>{
  txt('SYSTEM   DISPLAY',179,22,13,amber);
  for(let x of [42,110,178,246,314])rect(x-30,38,60,100,'#242327');
  for(let j=0;j<3;j++)txt(['BRT','NORM','DIM'][j],109+69*j,71,12,dim)
 });
 panel('limits18',0,361,485,150,()=>{
  txt('MD-11F     /     DISPLAYS',242,27,18,dim);
  for(let j=0;j<4;j++){
   const y=52+j*24;line(19,y+7,466,y+7,'#767674',1);
   txt(['FLIGHT','NAVIGATION','ENGINE / ALERT','SYSTEM'][j],27,y,16,dim,'left');
   txt(['DU 1   /   6','DU 2   /   5','DU 3','DU 4'][j],455,y,16,dim,'right')
  }
 });
 panel('tray18',485,361,342,150,()=>{
  txt('N 6 7 1 F X',171,43,24,dim);line(39,66,303,66,edge,2);
  txt('FLIGHT  DECK  /  03',171,96,15,amber);
  txt('INTERPHONE     •     FLT',171,125,12,dim)
 });
 panel('speedbrake18',845,171,176,185,()=>{
  txt('SPEED',88,24,17,amber);txt('BRAKE',88,42,16,amber);txt('ARM',53,70,14,amber);
  line(93,61,131,61,amber,3);line(131,61,131,155,amber,3);line(80,155,131,155,amber,3);
  txt('FULL',50,160,15,amber);txt('1/2',86,110,13,amber)
 });
 // Inscribed edges of the lavatory bolt and the reflection on the glass.
 tile('lock18',685,416,339,85,'#2d363b',()=>{
  txt('SLIDE  TO  LOCK',170,34,23,'#f1e8c9');line(90,56,246,56,chalk,3);line(244,56,231,48,chalk,3);line(244,56,231,64,chalk,3)
 });
 for(let j of [0,1])tile(j?'occupied18':'vacant18',685+j*168,502,166,72,j?'#7c301e':'#224e44',()=>{
  txt(j?'OCCUPIED':'VACANT',83,46,25,'#fff5da')
 });
 tile('cd3legend18',211,748,171,22,'#514f4c',()=>txt('MCDU  3',85,17,16,chalk));
 tile('lighting18',550,745,175,30,'#222226',()=>{
  txt('PANEL   LIGHTS',87,21,18,chalk)
 });
 tile('safety18',828,778,195,149,'#c6c2b5',()=>{
  txt('CAUTION',97,33,26,'#973c2e');line(12,46,183,46,'#9e4c39',3);
  txt('SEAT MUST BE',97,73,17,'#342e2b');txt('LOCKED FOR',97,97,17,'#342e2b');txt('T/O AND LDG',97,121,17,'#342e2b')
 });
}
function smallDial18(x,y,z,r=.008,h=.013,t=0,ink=0x96948c){
 const p=[x,y,z],top=[x,y+h,z];
 roundRod(p,[x,y+.003,z],r*1.22,0x141419,12);
 roundRod([x,y+.002,z],top,r,ink,12,r*.86);
 bar(add(top,[0,.0006,0]),add(top,[sin(t)*r*.81,.0006,-cos(t)*r*.81]),.0014,.0011,0xffe9c7)
}
function gearPanel18(){
 const z=-.584;
 bezel([0,.901,z],.171,.322,.14,.008,0x454548);
 face([0,.901,z+.001],.167,.318,'gear18',X,Y,.63);
 // Flight configuration: recognisable wheel-shaped handle in the upper detent.
 bar([0,.895,z+.001],[0,.965,-.521],.019,.013,0x878379);
 roundRod([-.026,.964,-.518],[.026,.964,-.518],.024,rubber,24);
 for(let s of [-1,1]){
  roundRod([s*.026,.964,-.518],[s*.028,.964,-.518],.015,alloy,16);
  roundRod([s*.028,.964,-.518],[s*.029,.964,-.518],.006,coal,12);
  for(const y of [.814,1.046])roundRod([.071*s,y,z],[.071*s,y,z+.003],.004,alloy,8)
 }
 bezel([.053,.876,z+.008],.022,.023,.008,.002,0x393638);
 roundRod([.05,.831,z],[.05,.831,z+.017],.009,coal,12);
 for(let s of [-1,1]){
  let x=.906*s;
  bezel([x,.626,-.61],.238,.067,.108,.005,0x333236);
  face([x,.626,-.609],.228,.061,'limits18',X,Y,.58)
 }
}
function brakePanel18(){
 const f=[0,.104,-.99457],n=[0,.99457,.104];
 const pt=(x,u,d=0)=>add([x,.525,-.219],add(mul(f,u),mul(n,d)));
 block(pt(0,0,-.017),[.31,0,0],mul(f,.114),mul(n,.033),0x29292e);
 face(pt(0,0,.001),.306,.109,'brake18',X,f,.71);
 roundRod(pt(-.108,0,.001),pt(-.108,0,.005),.037,0x19191d,32);
 let t=tiles.brake18;
 surface(pt(-.108,0,.006),[.072,0,0],mul(f,.072),glow(0xffffff,.71),[t[0]+17,t[1]+30,112,112]);
 for(const [x,z] of [[-.037,-.003],[.004,-.026]])bezel(pt(x,z,.012),.024,.026,.01,.003,coal,X,f,n);
 knob(pt(.085,-.017,.002),.016,.021,n,X,f,0x777369)
}
function pedestalDeck18(){
 const {pitch,top,tune,terminal,atc}=pedestal18;
 const panel=(x,z,w,d,name,emit=.65)=>{
  bezel([x,top,z],w,d,.019,.005,0x27272a,X,NZ,Y,2);
  if(name)face([x,top+.0009,z],w-.004,d-.004,name,X,NZ,emit)
 };
 const pin=(x,z)=>roundRod([x,top,z],[x,top+.002,z],.003,alloy,7);
 box(0,.24,.599,.661,.451,.774,0x414144);
 box(0,.465,.594,.654,.009,.772,0x17191d);
 panel(0,tune,.212,.119,'sd18');
 const positions=[[0,0],[0,1],[1,1],[2,1],[3,1],[4,1],[4,0]];
 for(const [j,[i,k]] of positions.entries()){
  const x=(i-2)*.04,z=tune-.017+k*.043;
  bezel([x,top+.011,z],.037,.035,.011,.003,0x18191d,X,NZ,Y,2);
  let t=tiles.ctrl;
  surface([x,top+.012,z-.003],[.035,0,0],[0,0,-.011],glow(0xffedc2,.94),[t[0]+101.4*j,2024,101,24]);
  box(x,top+.012,z+.009,.021,.002,.002,0x4f4844);
  group='sd'+j;box(x,top+.013,z+.009,.023,.002,.003,glow(0xffb252,1.04));group='deck';
  button3('sd'+j,'SD  /  '+systems[j],x,top+.012,z,.037,.018,.036,'s'+j)
 }
 for(let j=-1;j<=1;j++)smallDial18(.04*j,top+.001,tune-.019,.009,.014,j*.22);
 hit('sdcp',0,top+.006,tune,.209,.025,.114);
 for(const s of [-1,1]){
  const x=s*pitch;
  // One canvas split into two subrectangles; both VHF windows stay live.
  panel(x,tune,.212,.119);
  surface([x,top+.001,tune],[.208,0,0],[0,0,-.115],glow(0xffffff,.84),[512,6144+(s<0?512:588),412,76]);
  for(let j=0;j<5;j++){
   const a=x-.077+.026*j;
   bezel([a,top+.009,tune+.037],.024,.025,.009,.002,coal,X,NZ,Y,1);
   box(a,top+.0095,tune+.032,.014,.0015,.003,glow(j===(s<0?0:1)?0xffb16a:0x664c3c,.95))
  }
  smallDial18(x+.071,top+.001,tune+.032,.016,.021,-.4,0xd9d3bd);
  smallDial18(x+.071,top+.022,tune+.032,.01,.01,.14,0x262528);
  for(const d of [-1,1])for(const k of [-1,1])pin(x+d*.098,tune+k*.049);
  hit(s<0?'radio':'radioR',x,top+.008,tune,.211,.026,.119);
  panel(x,.414,.212,.13);
  surface([x,top+.001,.414],[.207,0,0],[0,0,-.126],glow(0xffffff,.59),[s<0?0:512,2560,512,326]);
  for(let j=0;j<6;j++){
   const a=x+.207*((63+78*j)/512-.5);
   for(let k=0;k<2;k++)smallDial18(a,top+.001,.394+k*.045,.008,.014,j*.2-.45,k?0x716c65:0xb5afa2);
   box(a,top+.01,.373,.012,.004,.0017,glow(0xf2c279,.77))
  }
  bar([s*.328,top-.005,.224],[s*.328,top-.005,.95],.009,.012,0x23242a);
  panel(x,.531,.212,.096,s<0?'wx18':null);
  if(s>0){
   face([x,top+.001,.502],.128,.02,'lighting18',X,NZ,.84);
   for(let i of [-1,0,1]){
    const px=x+.063*i;
    smallDial18(px,top+.001,.541,.015,.02,.68*i);
    for(let n=-3;n<=3;n++)box(px+.021*sin(n*.52),top+.001,.541-.021*cos(n*.52),.0015,.001,.002,glow(0xe8c994,.68))
   }
  }
  if(s<0){
   for(let j=-1;j<=1;j++)smallDial18(x+j*.068,top+.001,.541,.013,.022,j*.63);
   panel(x,atc,.212,.087,'squawk',.84);
   face([x+.0481,top+.0019,atc-.01975],.0773,.0221,'squawk19',X,NZ,1.04);
   for(let j=0;j<9;j++){
    const dx=x-.063+j%3*.026,dz=atc-.023+Math.floor(j/3)*.022;
    bezel([dx,top+.007,dz],.024,.02,.007,.002,rubber,X,NZ,Y,1);
    surface([dx,top+.008,dz],[.023,0,0],[0,0,-.019],glow(0xffffff,.83),[1024+93+j%3*84,2560+39+Math.floor(j/3)*87,79,81])
   }
   smallDial18(x+.06,top+.001,atc+.023,.012,.017,.8);
   hit('xpdr',x,top+.01,atc,.212,.031,.09)
  }else{
   panel(x,atc,.212,.087);
   for(let dx of [-.094,.094])for(let dz of [-.034,.034])pin(x+dx,atc+dz)
  }
  panel(x,.718,.212,.092,s<0?'trim':null);
  if(s>0)for(let j=0;j<4;j++){
   let px=x-.074+j*.049;
   bezel([px,top+.007,.718],.031,.04,.008,.003,rubber,X,NZ,Y);
   box(px,top+.007,.708,.018,.003,.002,0xcbad7b);
   smallDial18(px,top+.001,.744,.007,.013,j*.15)
  }
  panel(x,.825,.212,.113);
  for(let i=-1;i<=1;i++)for(let d of [-1,1])smallDial18(x+i*.064,top+.001,.824+d*.025,.011,.013,i+d*.18);
  for(let j=0;j<9;j++)box(s*.266,.429,.716+j*.021,.098,.008,.012,0x1a1b21)
 }
 panel(0,terminal,.212,.312);
 const c=[0,top+.001,terminal];
 face(c,.204,.299,'pad0',X,NZ,.75);
 cdu3(0,c,NZ,Y,0);face([0,top+.005,terminal-.079],.146,.096,'cd3',X,NZ,1.09);
 // Cover the MCDU 1 legend printed on the common key bed.
 face([0,top+.003,terminal-.142],.087,.013,'cd3legend18',X,NZ,.86);
 hit('cd3',0,top+.009,terminal,.209,.026,.307);
 panel(0,.718,.212,.095,'tray18');
 panel(0,.825,.212,.113);
 // Textured cap on the aft document light and a protective rim.
 roundRod([0,top,.826],[0,top+.012,.826],.052,0x222325,36);
 roundRod([0,top+.011,.826],[0,top+.031,.826],.042,0x565656,32,.034);
 for(let i=-2;i<=2;i++)box(0,top+.032,.825+i*.01,.05-abs(i)*.005,.002,.005,0x222327);
 panel(0,.923,.642,.069);
 for(let i=-8;i<=8;i++){
  box(i*.035,top+.008,.923,.026,.015,.038,i%6?0x1b1a20:0x59565a);
  box(i*.035,top+.016,.925,.014,.001,.003,0x8d7a5a)
 }
}
