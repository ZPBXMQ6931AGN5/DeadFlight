// Forward service compartment, between the flight-deck bulkhead and pallet 03.
let lavSlide=0;
const stationStops=['latch','entryL','entryR','lavatory','rest','galley','freightDoor','port'];
const serviceItems=[...stationStops,'mirror'];
function serviceNames(){Object.assign(names,{
 entryL:'L1 · 左前登机门|L1 · Entry door',entryR:'R1 · 右前勤务门|R1 · Service door',latch:'驾驶舱门锁与通话器|Flight deck door & interphone',
 lavatory:'盥洗室移门|Lavatory door',mirror:'洗手台与镜子|Basin & mirror',rest:'随行员座席 · 轮班簿|Courier seats · Watch log',galley:'配餐台 · 机务袋|Galley · Crew pouch',
 freightDoor:'左侧主货舱门|Main cargo door',port:'右机翼观察窗|Right wing observation window'
})}
function serviceSigns(){
 serviceNames();
 for(let [i,label] of ['LAVATORY','COURIER','GALLEY','VIEW PORT','FD  LOCK'].entries())tile('svc'+i,1213+166*i,2024,165,24,'#162933',()=>txt(label,82,18,17,'#f5e9cb'));

}
function forwardCabin(){
 let vinyl=0xced2ce,plastic=0xe1dfd9,metallic=0x8b979e,rail=0x606d77,seal=0x222c37,padBlue=material(0x27415b,-.66),cream=0xe7d4ae,burg=0x955137;
 const edge=(x,y,z,w,h,m,d=.047,r=.047)=>bezel([x,y,z],w,h,d,r,m,Z,Y,x<0?X:NX,5);
 const railZ=(x,y,start,end,r=.014,m=metallic)=>roundRod([x,y,start],[x,y,end],r,m,10);
 const handle=(x,y,z,w=.29)=>{
  let s=Math.sign(x);railZ(x,y,z-w/2,z+w/2,.018);
  for(let t of [-1,1])roundRod([x,y,z+w*.5*t],[x+s*.056,y,z+w*.5*t],.02,rail,8)
 };
 group='service';
 box(0,.047,5.14,5.27,.036,4.61,material(0x344353,-.74));
 for(let s of [-1,1]){
  let U=s>0?Z:NZ;
  for(let x of [.56,2.28])railZ(s*x,.067,2.86,7.39,.007,0xdcad68);
  // Paired pressure doors, seal bands, assist handles, view ports and slide pack.
  let z=exits13[0];group=s>0?'doorR13':'doorL13';
  box(2.258*s,1.072,z,.147,2.106,1.67,vinyl);
  edge(2.172*s,1.044,z,1.157,2.005,seal,.033,.139);
  edge(2.153*s,1.044,z,1.124,1.962,0x8b9699,.031,.13);
  edge(2.124*s,1.044,z,1.08,1.927,plastic,.043,.114);
  edge(2.097*s,1.519,z,.304,.376,metallic,.047,.132);
  edge(2.069*s,1.519,z,.236,.307,seal,.052,.117);
  edge(2.055*s,1.519,z,.195,.267,glow(0x344b65,.29),.028,.088);
  for(let j=0;j<4;j++)railZ(2.07*s,1.781+j*.016,z-.091,z+.091,.004,rail);
  for(let j of [-1,1]){
   let zz=z+j*.449;
   rod([2.019*s,1.11,zz],[2.019*s,1.63,zz],.022,metallic,12);
   for(let y of [1.11,1.63])rod([2.019*s,y,zz],[2.126*s,y,zz],.025,rail,8);
   for(let i=0;i<11;i++)box(2.148*s,.25+i*.166,z+j*.598,.038,.041,.058,metallic)
  }
  edge(2.077*s,1.002,z+.19,.319,.279,rail,.061);
  rod([s*2.014,1.013,z+.212],[s*2.102,1.013,z+.212],.076,seal,24);
  railZ(2.003*s,1.013,z-.166,z+.23,.031,0xc76133);
  edge(1.908*s,.417,z,.854,.568,0xb5c1bf,.23,.093);
  edge(1.9*s,.45,z,.626,.156,0x797f83,.026);
  face([1.894*s,.451,z],.501,.111,'s6',U);
  face([2.091*s,1.907,z],.44,.118,'s5',U);
  for(let k=0;k<15;k++)box(s*2.071,.115,3.302+.055*k,.182,.02,.027,k%2?0xffbd58:0x2d2f35);
  hit(s===1?'entryR':'entryL',s*2.017,1.19,z,.33,1.54,1.174,'hold');group='service';
  box(s*1.43,2.097,3.7,1.63,.176,1.666,vinyl);
  box(s*1.441,2.003,3.68,.716,.026,.12,glow(0xffdea9,1.03));
  // Forward and aft liners, cove lights and floor tracks.
  for(let z1 of [4.516,7.38]){
   if(s>0&&z1<5)continue;
   box(s*1.529,1.112,z1,1.606,2.127,.071,vinyl);
   box(s*.733,1.119,z1,.061,2.086,.099,metallic);
   for(let j=0;j<9;j++)box(.731*s,.172+j*.224,z1-.056,.041,.046,.022,0x454c51)
  }
  box(1.534*s,2.12,5.96,1.68,.158,2.883,vinyl);
  box(.769*s,2.039,5.95,.097,.054,2.793,rail);
  railZ(.741*s,2.007,4.56,7.315,.014,glow(0xffe4b8,1.05));
  box(s*.938,2.276,5.181,.636,.216,4.63,0xa1a9ab);
  for(let j=0;j<6;j++)box(s*.613,2.25,3.389+j*.683,.024,.09,.387,0x566572)
 }
 // Lavatory partition with a genuine sliding leaf, not a painted panel.
 box(-2.255,1.024,5.404,.136,1.994,1.776,vinyl);
 box(-1.505,1.088,6.224,1.555,2.068,.081,vinyl);
 for(let z of [4.706,6.025]){
  box(-.799,1.072,z,.102,2.011,.384,plastic);
  box(-.724,1.03,z+(z<5?.17:-.17),.049,1.91,.038,rail)
 }
 box(-.802,1.977,5.369,.136,.182,1.743,metallic);
 face([-.72,1.968,5.379],.578,.094,'svc0',NZ);
 box(-.753,.092,5.369,.118,.036,.95,metallic);
 box(-.712,1.403,4.679,.08,.193,.144,seal);
 group='lavDoor';
 box(-.762,1.008,5.37,.052,1.847,.976,0xb5bdbc);
 for(let x of [-.792,-.73]){
  let front=x>-.75?NZ:Z;
  face([x,1.489,5.37],.547,.089,'svc0',front);
  box(x,1.029,5.071,.037,.278,.096,rail);
  const sign=x>-.75?1:-1;
  box(x+sign*.007,1.377,5.37,.021,.102,.234,rail);
  face([x+sign*.019,1.377,5.37],.207,.078,'vacant18',front,Y,.71);
  for(const dz of [-.106,.106])rod([x+sign*.016,1.377,5.37+dz],[x+sign*.021,1.377,5.37+dz],.004,metallic,8)
  rod([x+sign*.043,.977,5.079],[x+sign*.043,1.119,5.079],.018,seal,12);
  for(let y of [.977,1.119])rod([x,y,5.079],[x+sign*.043,y,5.079],.014,rail,10)
 }
 for(let i=0;i<6;i++)box(-.73,.232+.027*i,5.38,.023,.012,.536,rail);
 // Sliding bolt, recess and detents on the inboard face.
 box(-.797,1.217,5.37,.023,.171,.299,rail);
 face([-.81,1.257,5.37],.269,.066,'lock18',Z,Y,.67);
 box(-.815,1.177,5.37,.018,.052,.249,seal);
 for(let y of [1.149,1.204])box(-.823,y,5.37,.009,.006,.251,metallic);
 for(let z of [4.955,5.782])box(-.791,.761,z,.009,1.174,.013,0x899697);
 for(let j=0;j<6;j++)box(-.793,.232+.027*j,5.38,.021,.012,.536,rail);
 face([-.794,1.045,5.39],.274,.074,'note18',Z,Y,.42);
 box(-.8,1.081,5.39,.004,.013,.094,0xada389);
 // The paper reaches the floor at the free edge, then bends up to the sill.
 for(let copy of [false,true]){
  group=copy?'lavCopy18':'lavSlip18';
  const tile=tiles[copy?'sign18':'slip18'];
  const curve=[[-1.238,.070],[-1.065,.068],[-.956,.071],[-.896,.085],[-.852,.109]];
  const flat=(x,z)=>[x,.0665,z];
  quad(flat(-1.25,5.21),flat(-1.25,5.60),flat(-.849,5.60),flat(-.849,5.21),0x1c2430);
  for(let j=1;j<curve.length;j++){
   const [x,y]=curve[j-1],[u,v]=curve[j],h=tile[3],row=b=>(-.852-b)/.386;
   quad([x,y,5.222],[x,y,5.58],[u,v,5.58],[u,v,5.222],glow(0xffffff,.4),
        [tile[0],tile[1]+row(u)*h,tile[2],(row(x)-row(u))*h])
  }
 }
 for(let locked of [0,1]){
  group=locked?'lavLocked18':'lavFree18';
  if(locked)for(let side of [-1,1])face([side===1?-.705:-.816,1.377,5.37],.209,.079,'occupied18',side===1?NZ:Z,Y,.76);
  let z=locked?5.453:5.287;
  box(-.833,1.177,z,.04,.046,.068,0xa7a197);
  for(let j=-2;j<=2;j++)box(-.854,1.177,z+j*.011,.007,.039,.004,rail)
 }
 hit('lavatory',-.745,1.164,5.356,.204,1.72,1.237,'hold');
 group='service';
 // Vanity, steel bowl, tap, mirror, soap and towels.
 box(-2.004,.562,5.072,.403,1.008,.879,0xaeb9be);
 box(-1.949,1.037,5.083,.512,.089,.922,plastic);
 ellip([-1.956,1.07,5.082],[.207,.044,.304],metallic,20);
 ellip([-1.941,1.081,5.085],[.164,.037,.267],0x576773,20);
 ellip([-1.943,1.098,5.084],[.124,.027,.191],0xb5c5c8,18);
 rod([-2.041,1.083,4.854],[-2.041,1.268,4.854],.027,rail,14);
 roundRod([-2.041,1.268,4.854],[-1.933,1.267,4.987],.022,metallic,12);
 edge(-2.153,1.58,5.138,.832,.764,rail,.045);
 edge(-2.132,1.58,5.138,.779,.73,glow(0x6b8692,.27),.026);
 railZ(-2.111,1.94,4.742,5.536,.017,glow(0xfff3db,1.05));
 group='lavLocked18';
 // Only the glass uses this material. The shader traces the door behind the viewer.
 surface([-2.116,1.58,5.138],[0,0,-.746],[0,.689,0],glow(0xffffff,-3.626));
 group='service';
 hit('mirror',-2.087,1.495,5.13,.146,.938,.902,'hold');
 box(-2.106,1.371,5.816,.188,.405,.253,0xe0dbd4);box(-1.984,1.179,5.806,.065,.066,.127,0xa4b3bf);
 ellip([-1.817,.344,5.864],[.333,.365,.26],vinyl,18,.65);
 ellip([-1.789,.63,5.864],[.387,.063,.289],plastic,20,.77);
 ellip([-1.775,.673,5.864],[.278,.038,.207],0x34404c,16,.8);
 box(-1.92,.925,6.081,.463,.496,.138,plastic);handle(-1.978,1.225,5.909,.21);
 // Tea galley, cart latches, coffee carafes and the pouch.
 box(-1.666,1.036,6.802,1.319,1.948,1.096,rail);
 edge(-.77,1.78,6.785,1.049,.511,metallic,.069);
  // Stainless galley insert, two trolley bays and an illuminated work surface.
  box(-.919,1.779,6.795,.284,.508,1.086,metallic);
  box(-.922,.573,6.79,.309,.952,1.088,seal);
  box(-.928,1.505,6.783,.293,.033,1.077,rail);
  box(-.863,1.483,6.748,.024,.015,.87,glow(0xffe2a2,.95));
  for(let i=0;i<3;i++){
   const z=6.437+i*.343;
   edge(-.724,1.651,z,.317,.148,0x2b3943,.026,.01);
   box(-.702,1.649,z,.03,.035,.13,0x78848c);
   box(-.684,1.649,z,.011,.025,.087,0xd2b881)
  }
  for(let i=0;i<2;i++){
   const z=6.445+i*.4;
   roundRod([-.919,1.084,z],[-.919,1.32,z],.074,material(0x979c9c,-.42),18,.062);
   roundRod([-.919,1.314,z],[-.919,1.338,z],.069,seal,16,.051);
   for(let y of [1.128,1.278])box(-.919,y,z+.091,.018,.021,.073,seal);
   railZ(-.913,1.341,z-.055,z+.052,.009,seal);
   roundRod([-.919,1.126,z+.125],[-.919,1.28,z+.125],.013,seal,8)
  }
 face([-.737,1.821,6.775],.61,.092,'svc2',NZ);
 for(let j=0;j<2;j++){
  let z=6.529+j*.503;
  edge(-.757,.572,z,.469,.873,0x4e5d66,.076);
  handle(-.683,.923,z);
  for(let i=0;i<5;i++)box(-.732,.299+i*.105,z,.041,.012,.392,metallic);
  for(let y of [.207,.816])box(-.706,y,z+.09,.045,.11,.044,0xb9532e)
 }
 box(-1.014,1.056,6.791,.802,.057,1.115,vinyl);
 for(let j=0;j<3;j++){
  let z=6.415+j*.189;roundRod([-.712,1.078,z],[-.712,1.211,z],.049,cream,14,.069);
  roundRod([-.712,1.21,z],[-.712,1.214,z],.056,0x492f22,14)
 }
 edge(-.692,1.334,7.079,.329,.391,burg,.147);
 face([-.688,1.325,7.069],.239,.289,'check',NZ);
 hit('galley',-.731,1.19,6.805,.266,1.321,1.037,'hold');
 // Two pairs of forward-facing courier recliners, along the starboard service aisle.
 const fabric=material(0x35435e,-.79),welt=0x8393a5,web=0x38404b,alloy=material(0x9fa7ad,-.42);
 box(2.3,1.034,5.936,.14,1.96,2.851,vinyl);
 box(2.208,.615,5.936,.054,1.102,2.822,0x929c9e);
 railZ(2.172,1.174,4.536,7.372,.019,metallic);
 for(let x of [.955,1.451,1.956]){
  box(x,.072,5.91,.061,.015,2.802,metallic);
  box(x,.081,5.91,.015,.006,2.788,seal);
  for(let i=0;i<19;i++)box(x,.085,4.598+i*.146,.029,.005,.036,seal)
 }
 for(let j=0;j<2;j++){
  const z=5.289+j*1.29;
  for(let x of [.955,1.451,1.956]){
   for(let t of [-1,1]){
    let a=[x,.107,z+.233*t],b=[x,.411,z+.124*t];
    box(x,.11,a[2],.079,.052,.103,rail);
    bar(a,b,.056,.061,metallic)
   }
  }
  for(let d of [-.178,.179])roundRod([.8,.409,z+d],[2.087,.409,z+d],.036,rail,10);
  for(let i=0;i<2;i++){
   const x=1.128+.661*i;
   const c=(a,b,d)=>[x+a,b,z+d];
   bezel(c(0,.462,.235),.564,.134,.537,.05,rail,X,Y,Z,4);
   ellip(c(0,.541,-.055),[.282,.071,.292],fabric,16,.33,10);
   const back=unit([0,1,.193]),fwd=unit([0,.193,-1]);
   bezel(c(0,.918,.224),.584,.957,.114,.078,0x667180,X,back,fwd,6);
   bezel(c(0,.933,.186),.538,.893,.072,.08,padBlue,X,back,fwd,6);
   for(let t of [-1,1]){
    const side=t*.221;
    ellip(c(side,.902,.151),[.05,.278,.066],fabric,12,.6,9);
    bar(c(.17*t,1.27,.208),c(.17*t,.811,.122),.008,.009,welt);
    bar(c(.213*t,.611,.127),c(.071*t,.623,-.098),.044,.011,web);
    box(x+.079*t,.628,z-.102,.068,.013,.045,t<0?alloy:seal)
   }
   ellip(c(0,1.287,.212),[.252,.151,.078],fabric,18,.38,11);
   bezel(c(0,1.326,.129),.351,.19,.012,.02,0xb3b5ad,X,back,fwd,4);
   bezel(c(0,.952,.359),.458,.32,.041,.035,0x9ea4a2,X,back,mul(fwd,-1),5);
   box(x,1.129,z+.407,.088,.029,.025,seal);
   bezel(c(0,.69,.317),.434,.137,.048,.019,web,X,back,mul(fwd,-1),3);
   bezel(c(0,.278,-.278),.432,.162,.063,.031,rail,X,Y,NZ,4);
   // Individual overhead service units mounted to the underside of the liner.
   bezel(c(0,2.012,-.131),.565,.563,.037,.035,plastic,X,NZ,[0,-1,0],4);
   for(let t of [-1,1]){
    let a=c(t*.114,2.012,-.201);
    roundRod(a,add(a,[0,-.025,0]),.067,rail,14,.061);
    roundRod(add(a,[0,-.024,0]),add(a,[0,-.033,0]),.05,t<0?seal:i===0?glow(0xffd3a7,1.08):0xb9bab3,16,.041)
   }
   for(let h=0;h<6;h++)box(x,2.008,z-.05+h*.017,.24,.009,.006,0x626e71);
  }
  for(let x of [.803,1.458,2.117]){
   box(x,.638,z+.07,.081,.469,.311,rail);
   bezel([x,.792,z+.248],.099,.09,.573,.032,0x262f40,X,Y,Z,4);
   box(x,.837,z-.076,.071,.007,.208,0x485464);
   for(let d of [-.121,-.08])roundRod([x-.049,.745,z+d],[x-.056,.745,z+d],.014,alloy,8)
  }
  // Individual belt and oxygen labels on the side console.
  edge(2.173,1.45,z,.512,.262,rail,.073);
  face([2.17,1.49,z],.394,.082,'belt12',Z,Y,.37);
  for(let d of [-1,0,1])roundRod([2.173,1.391,z+d*.1],[2.148,1.391,z+d*.1],.023,d?0x303a42:0x7e684a,10)
 }
 // The 714 watch log sits under a folded blanket on the inboard cushion.
 box(1.101,.638,5.197,.291,.037,.351,0x692f32);
 face([1.101,.658,5.197],.274,.335,'book',X,NZ,.36);
 for(let k=0;k<3;k++)ellip([1.15,.678+.032*k,5.295],[.208,.024,.106],k===1?0x9f9d94:0x838a89,16,.34);
 for(let i=0;i<15;i++){
  let p=k=>[1.148+.126*cos(k*PI/15),.628,6.492-.149*sin(k*PI/15)];
  roundRod(p(i),p(i+1),.012,web,7,.012,true)
 }
 for(let t of [-1,1])ellip([1.148+t*.116,.648,6.505],[.041,.034,.065],seal,10,.6);
 box(.765,1.912,5.942,.104,.224,1.005,rail);
 face([.709,1.919,5.942],.77,.118,'svc1',Z,Y,.42);
 hit('rest',.985,1.051,5.943,.516,1.184,2.32,'hold');
 // Rigid cargo barrier, lined access opening, load-side doublers and rub plates.
 box(0,2.211,5.114,1.369,.12,4.61,vinyl);
 for(let z of [3.65,5.316,6.672]){
  box(0,2.135,z,.39,.046,.657,rail);
  box(0,2.108,z,.287,.014,.577,glow(0xffeccd,.84))
 }
 box(0,2.35,7.383,3.93,.671,.102,vinyl);
 for(let s of [-1,1]){
  box(s*.634,1.01,7.386,.266,2.026,.123,vinyl);
  box(s*.499,1.01,7.386,.053,2.029,.168,rail);
  box(s*2.47,.76,7.384,.322,1.521,.086,vinyl);
  box(s*1.424,.329,7.326,1.799,.501,.025,metallic);
  for(let k=0;k<5;k++){
   let x=s*(.562+k*.397);
   box(x,1.003,7.445,.044,1.966,.05,rail);
   for(let y of [.168,.781,1.426,1.944])roundRod([x,y,7.468],[x,y,7.488],.011,alloy,8)
  }
 }
 box(0,2.014,7.385,1.04,.044,.152,rail);
 box(0,.042,7.382,1.041,.054,.187,alloy);
 face([0,2.083,7.319],.609,.07,'barrier12',NX,Y,.53);
 face([0,2.083,7.446],.609,.07,'barrier12',X,Y,.53);
 box(.608,1.236,7.26,.162,.424,.137,rail);
 face([.608,1.379,7.188],.147,.065,'cmd12',NX,Y,.39);
 for(let j=0;j<3;j++){
  let y=1.294-j*.084;
  roundRod([.609,y,7.196],[.609,y,7.175],.031,seal,12);
  roundRod([.609,y,7.173],[.609,y,7.164],.019,j?0xbdb5a4:0x9b3529,12)
 }





























 cargoStation();portStation();group='deck'
}

