function knob(p,r,d,n=Z,u=X,v=Y,m=0xaaa69e){
 let f=add(p,mul(n,d));roundRod(p,add(p,mul(n,d*.37)),r*1.22,0x16171b,16,r*1.15);
 roundRod(add(p,mul(n,d*.32)),f,r,m,20,r*.87);
 for(let j=0;j<12;j++){
 let t=j*PI/6,o=add(mul(u,cos(t)*r),mul(v,sin(t)*r));
 bar(add(add(p,mul(n,d*.42)),mul(o,.986)),add(f,mul(o,.89)),r*.116,r*.09,0x6a6663)}
 bar(add(f,mul(n,.0007)),add(add(f,mul(v,r*.77)),mul(n,.0007)),r*.117,r*.1,0xf1e1c4)
}
function cdu3(x,front,u,w,side){
 let at=(i,j,d=.003)=>add(add(front,mul(w,d)),add([.204*(i/256-.5),0,0],mul(u,.299*(.5-j/412))));
 let a=at(128,85,.0007);
 bezel(a,.158,.103,.005,.006,0x14141a,X,u,w);
 for(let j=0;j<6;j++)for(let s of [-1,1]){
 let b=at(128+111*s,34+21*j,.006);block(b,[.016,0,0],mul(u,.011),mul(w,.008),0x2b2a2e);block(add(b,mul(w,.0042)),[.009,0,0],mul(u,.001),mul(w,.0007),0xf4e6be)}
 const press=(px,py,width,height,round=false)=>{
  let center=at(px,py,.005);
  if(round)roundRod(at(px,py,.0006),center,.0098,0x202025,10,.0095);else block(at(px,py,.0025),[width,0,0],mul(u,height),mul(w,.005),0x141416);
  let b=tiles['pad'+side],tw=width*256/.204,th=height*412/.299;
  surface(at(px,py,.0057),[width*.956,0,0],mul(u,height*.947),glow(0xffffff,.78),[b[0]+px-tw/2,b[1]+py-th/2,tw,th])
 };
 for(let j=0;j<12;j++){press(26+j%6*41,177+Math.floor(j/6)*24,.03,.015);press(24+j%3*31,249+Math.floor(j/3)*36,.014,.015,true)}
 for(let j=0;j<30;j++)press(124+j%5*28,236+Math.floor(j/5)*30,.0205,.019);
}
const throttleTravel14=power=>(72-power)*.00115;
const standby14={cdu:.27,axis:.079,height:.601,z:-.531};
const wheel15={axis:.724,y:.764,z:-.179};
function yoke15(x){
 const {y,z}=wheel15;
 rod([x,.07,-.104],[x,y-.068,z-.08],.044,coal);
 roundRod([x,y-.069,z-.08],[x,y,z-.037],.056,0x161a1d,16);
 group=x<0?'wheelL':'wheelR';
 const pt=(a,b,c=0)=>[x+a,y+b,z+c];
 roundRod(pt(0,0,-.146),pt(0,0,.004),.037,0x16191b,16);
 roundRod(pt(0,0,-.021),pt(0,0,-.003),.055,0x343437,16);
 bezel(pt(0,0,.041),.181,.142,.094,.017,0x17181c,X,Y,Z,5);
 bezel(pt(0,0,.047),.155,.122,.011,.014,0x29292b);
 for(let j=-2;j<=2;j++)box(x-.079,y+j*.019,z+.05,.013,.01,.007,0x5a5956);
 bar(pt(-.06,.061,.05),pt(.055,.061,.05),.004,.004,0x746e62);
 box(x,y+.072,z+.034,.048,.012,.035,0x343537);
 face(pt(0,0,.049),.139,.091,'badge15',X,Y,.61);
 for(let d of [-1,1]){
  const path=[[0,-.064,.006],[.105,-.064,.006],[.142,-.061,.005],[.165,-.049,0],[.181,-.025,-.006],[.186,.011,-.013],[.187,.064,-.019],[.178,.103,-.023],[.171,.121,-.021]];
  for(let i=1;i<path.length;i++){
   let [a,b,c]=path[i-1],[l,m,n]=path[i],end=pt(d*l,m,n),r=i>5?.025:.021;
   roundRod(pt(d*a,b,c),end,r,0x1d1c1f,12,r,true);
   ellip(end,[r,r,r],0x1d1c1f,9)
  }
  bezel(pt(.171*d,.126,.011),.061,.052,.063,.012,0x242426);
  roundRod(pt(d*.182,.127,.011),pt(d*.182,.127,.021),.008,d<0?0xae3025:0xaba79a,12);
  for(let q of [-1,1])box(x+d*.146,y+.146,z+q*.009,.024,.022,.012,0x383739);
  roundRod(pt(d*.073,.055,.041),pt(d*.073,.055,.044),.003,alloy,8)
 }
 hit('yoke',x,y+.031,z,.421,.265,.127);
 group='deck'
}
// Profiles across the grip give each of the three handles a raised rim and
// a shallow finger recess. The stem and reverse latch follow engine travel.
function thrustHandle14(index,x){
 group='thr13'+index;
 bar([x,.483,.092],[x,.639,.012],.025,.025,0x38383b);
 bar([x,.516,.088],[x,.608,.04],.019,.021,0x202022);
 let xs=[-.032,-.030,-.026,-.020,-.014,.014,.020,.026,.030,.032],rs=[.024,.029,.031,.03,.027,.027,.03,.031,.029,.024];
 for(let k=1;k<xs.length;k++)roundRod([x+xs[k-1],.639,.012],[x+xs[k],.639,.012],rs[k-1],k===1||k===9?0xaaa296:0x1a1b1e,24,rs[k]);
 bar([x,.612,.025],[x,.607,.046],.018,.019,0x2c2d2e);
 roundRod([x-.012,.607,.046],[x+.012,.607,.046],.009,0x6f6d69,14);
 bar([x,.607,.046],[x,.638,.082],.013,.013,0x777371);
 roundRod([x-.025,.638,.082],[x+.025,.638,.082],.009,0x222124,14);
 face([x,.606,.057],.017,.016,'number'+index,X,Y,.72);
 group='deck'
}
function quadrant15(){
 const shell=(x,w,r,mat,start=-1.38,end=1.365)=>{
  let p=t=>[x,.431+r*cos(t),.034+r*sin(t)];
  for(let j=0;j<26;j++){
   const a=p(mix(start,end,j/26)),b=p(mix(start,end,(j+1)/26));
   const edge=(q,s)=>add(q,[s*w/2,0,0]);
   quad(edge(a,-1),edge(b,-1),edge(b,1),edge(a,1),mat);
   for(let s of [-1,1])quad(edge(a,s),edge(b,s),edge([x,.431,b[2]],s),edge([x,.431,a[2]],s),mat)
  }
 };
 shell(0,.557,.14,0x202023);
 for(let s of [-1,1]){
  shell(s*.13,.044,.174,0x323135);shell(s*.201,.067,.17,0x3e3c40);
  shell(s*.26,.037,.178,0x1b1a1e);
  for(let j=-10;j<=10;j++){
   let a=j*.128;
   bar([s*.243,.431+.179*cos(a),.034+.179*sin(a)],[s*.277,.431+.179*cos(a),.034+.179*sin(a)],.009,.009,j%5?0x25252a:0xe8dcc4);
  }
  // Wrap legends over the cylindrical stabilizer covers in 15 narrow strips.
  const [u,v,width,height]=tiles[s<0?'speedbrake18':'flaps'];
  for(let j=0;j<15;j++){
   const pt=(side,j)=>[s*.201+.032*side,.431+.1715*cos(-.85+j*.107),.034+.1715*sin(-.85+j*.107)];
   quad(pt(-1,j+1),pt(1,j+1),pt(1,j),pt(-1,j),glow(0xffffff,.61),[u,v+height*j/15,width,height/15])
  }
  const x=s*.161;
  bar([x,.525,.026],[x,.703,-.075],.014,.019,alloy);
  bezel([x,.701,-.049],.072,.04,.05,.012,s<0?0x252428:0xe4dac2,X,Y,Z,4);
  if(s>0){
   bezel([x,.7,-.047],.074,.041,.006,.009,0x87272c);
   bezel([x,.704,-.044],.071,.034,.005,.009,0xebe0cc)
  }
  shell(s*.0325,.035,.169,0x29282a);
  shell(s*.091,.022,.169,0x302f32)
 }
 for(let i=0;i<3;i++){
  const x=(i-1)*.065;
  thrustHandle14(i,x);
 }
 // Recessed start lamps and fuel switches mounted on the same sloping panel.
 const u=[0,.889,-.458],n=[0,.458,.889];
 const at=(x,h,d=0)=>add([x,.522,.183],add(mul(u,h),mul(n,d)));
 block(at(0,0,-.025),[.198,0,0],mul(u,.109),mul(n,.05),0x343339);
 face(at(0,0,.001),.196,.107,'eng15',X,u,.76);
 for(let i=-1;i<=1;i++){
  let x=i*.069;
  roundRod(at(x,.018,.002),at(x,.018,.007),.011,0x1b1814,14);
  ellip(at(x,.018,.008),[.008,.008,.008],material(0xad501e,-.4),12);
  roundRod(at(x,-.033,.001),at(x,-.033,.01),.014,0x181719,14);
  roundRod(at(x,-.033,.009),at(x,-.033,.012),.01,alloy,14);
  roundRod(at(x,-.033,.01),at(x,-.024,.029),.008,0x1a1819,12,.007)
 }
 hit('lever',0,.612,.004,.403,.19,.251)
}
function deckTrim(){
 group='deck';
 const metal=material(0x716e6b,-.45);
 for(let s of [-1,1]){
  let cx=.682*s;
  face([cx,.697,-.624],.693,.077,'mini',X,Y,.57);
  for(let j=-3;j<=3;j++)knob([cx+.096*j,.697,-.622],.012,.023,Z,X,Y,0x666366);
  for(let h of [.46,.694,.941])roundRod([s*1.515,h,.1],[s*1.515,h,.582],.014,0x403d42,10);
  // Hinges, side-window handle and trim grooves
  let a=[s*1.58,1.208,.468],b=[s*1.58,1.505,.48];
  roundRod(a,b,.019,0x39373c,14);for(let pt of [a,b])roundRod(pt,add(pt,[s*.118,0,0]),.02,metal,10);
  for(let k=0;k<19;k++)bar([s*(.09+k*.059),1.242,-.938],[s*(.09+k*.059),1.242,-.824],.034,.006,0x14151c);
  // Audio control and oxygen stowage on the outboard console, clear of the manual.
  box(s*1.307,.812,.876,.412,.044,.494,0x393940);
  face([s*1.307,.837,.911],.343,.184,'audio',X,NZ,.59);
  for(let k=0;k<6;k++){
   const x=s*(1.165+.056*k);
   roundRod([x,.835,.755],[x,.862,.755],.016,rubber,12,.014);
   box(x,.864,.755,.003,.004,.014,0xebdfbf);
   box(x,.846,1.045,.035,.025,.025,coal)
  }
  const x=s*1.272;
  box(x,.795,.54,.301,.086,.187,0x47474b);
  bezel([x,.841,.542],.24,.162,.015,.016,0x25282e,X,NZ,Y,4);
  for(let t of [-1,1])bezel([x+s*.052*t,.856,.542],.04,.087,.019,.012,0xb2392b,X,NZ,Y,4);
  for(let t of [-1,1])box(x+.095*t,.847,.542,.009,.011,.106,0xa5a49f);
  // Anti-glare hoods and outboard rails tied into the instrument brow.
  for(let j=0;j<3;j++){
   let xc=s*(.247+j*.315);
   box(xc,1.051,-.594,.302,.012,.066,0x16181d);
   for(let t of [-1,1])box(xc+t*.143,.901,-.585,.008,.287,.019,0x1b1b20)
  }
 }

 // Center post molding
 for(let s of [-1,1])bar([s*.024,1.242,-1.88],[s*.024,1.883,-1.062],.012,.014,0x857b70);
 for(let j=0;j<8;j++){
  let p=lerp([0,1.244,-1.887],[0,1.887,-1.057],(j+.5)/8);
  roundRod(p,add(p,[0,-.008,.019]),.006,metal,8)
 }

  box(-1.368,.962,.377,.186,.254,.03,0x414147);
  for(let x of [-1.426,-1.31])roundRod([x,.815,.356],[x,.871,.382],.012,metal,9);
 const rack=[-1.368,.974,.406];bezel(rack,.173,.256,.018,.009,0x171922,X,Y,Z);
 face([-1.368,.974,.41],.147,.23,'tag4',X,Y,.49);
 // Small folded slip above the checklist
 face([-1.293,.853,.318],.082,.134,'tag4',X,NZ,.63);
 // Standby magnetic compass in a hood hung on the centre windshield post.
 bar([0,1.828,-1.1],[0,1.764,-1.013],.059,.071,0x4a494a);
 bezel([0,1.741,-.984],.165,.124,.121,.018,0x303034);
 bezel([0,1.745,-.978],.13,.066,.011,.009,0x10161a);
 for(let j=-6;j<=6;j++)box(j*.0096,1.756,-.976,.0018,j%3?.011:.021,.002,glow(0xddcfaa,.64));
 box(0,1.738,-.975,.002,.044,.002,0xf4c47a);
 for(let s of [-1,1]){
  roundRod([s*.061,1.711,-.985],[s*.061,1.711,-.972],.006,metal,8);
  for(let a of [-1,1]){
   let x=.649*s+a*.19;
   bar([x,.499,.47],[x,.696,.559],.035,.022,0x45454b);
   bezel([x,.586,.502],.044,.064,.011,.006,metal)
  }
 }
}
