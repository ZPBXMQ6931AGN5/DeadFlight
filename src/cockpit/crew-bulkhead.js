function fitTail10(){
 // Narrow the pressure lining at the aft stations. Retain two unscaled aisles.
 for(let key of ['hold','freight','pax']){
  let a=geom[key];
  for(let i=0;i<a.length;i+=12){
   let z=a[i+2],u=clamp((z-40.7)/8.04),x=a[i];
   if(u<=0)continue;
   let f=u*u;
   if(key!=='pax'||abs(x)>1.59&&z>44.19){
    if(key==='pax'){
     let w=clamp((z-44.19)/4.458);
     a[i]=Math.sign(x)*(1.59+(abs(x)-1.59)*(1-.435*w*w));
    }else a[i]*=1-.193*f;
    if(a[i+1]>1.91)a[i+1]-=.18*f*clamp((a[i+1]-1.91)/.85)
   }
  }
 }
}
function pilot(x,z){
 let shirt=0xa3a7aa,skin=0x9a7363;
 ball([x,.941,z],[.222,.31,.148],shirt);box(x,.64,z,.384,.275,.271,0x253247);
 bar([x,1.103,z-.121],[x,.82,z-.117],.041,.017,0x1e273b);
 for(let s of [-1,1]){let h=[x+s*.105,.647,z-.042],k=[x+s*.116,.55,z-.368],f=[x+s*.098,.16,z-.432];
 rod(h,k,.095,0x2c3444,9,.086);rod(k,f,.086,0x20283c,9,.067);ball([f[0],.123,f[2]-.049],[.082,.06,.145],rubber,9)}
 
 for(let s of [-1,1]){let arm=[x+s*.222,1.075,z],b=[x+s*.225,.779,z-.044];
 rod(arm,b,.071,shirt,10,.055);rod(b,[x+s*.14,.746,z-.269],.055,skin,10,.033);box(x+s*.157,1.143,z,.086,.017,.125,rubber);
 for(let j=0;j<3;j++)box(x+s*.157,1.153,z-.013+j*.022,.068,.004,.009,0xf8bd4f);
 rod([x+s*.121,1.361,z],[x+s*.158,1.361,z],.076,coal,14)}
 rod([x,1.097,z],[x,1.273,z],.077,skin);
 ellip([x,1.333,z-.038],[.115,.151,.121],skin,20,.89,14);ellip([x,1.404,z+.002],[.124,.111,.137],z>1?coal:0x5a5855,20,.86);ball([x,1.335,z-.163],[.022,.031,.027],skin,7);
 for(let s of [-1,1]){ball([x+.047*s,1.372,z-.151],[.043,.024,.012],0x1a252e,10)}
 bar([x-.119,1.382,z-.118],[x+.115,1.382,z-.118],.025,.025,coal);
 for(let i=0;i<14;i++){let a=i*PI/14,b=a+PI/14;roundRod([x+.145*cos(a),1.365+.176*sin(a),z],[x+.145*cos(b),1.365+.176*sin(b),z],.012,rubber,7)}
 for(let s of [-1,1]){roundRod([x+s*.151,1.361,z],[x+s*.178,1.361,z],.059,0x262835,17,.055);ellip([x+s*.136,.74,z-.281],[.037,.029,.059],skin,9);bar([x+s*.079,1.146,z-.119],[x+s*.063,.695,z-.129],.04,.013,0x353a44)}
 ellip([x-.07,1.294,z-.174],[.022,.012,.014],coal,8);
 bar([x-.131,1.35,z-.03],[x-.067,1.295,z-.175],.006,.006,rubber)
}

function bulkhead(){
 group='wall';
 for(let s of [-1,1]){box(s*1.73,1.29,2.72,2.39,2.65,.211,0x697078);box(s*.563,1.04,2.72,.079,2.16,.297,rim);
 box(s*.61,1.023,2.565,.035,2.05,.016,alloy);
 for(let i=0;i<13;i++)box(s*.615,.117+i*.147,2.553,.024,.026,.012,coal)}
 box(0,2.292,2.72,1.24,.486,.24,0x464950);face([0,2.13,2.593],.534,.123,'s0',NX);
 face([0,2.185,2.848],.616,.145,'s1');face([-.9,1.733,2.603],.51,.131,'s3',NX);face([-.934,1.302,2.59],.322,.42,'check',NX);hit('manifest',-.934,1.302,2.586,.37,.47,.116);
 for(let s of [-1,1]){let z=2.707+s*.157;box(-.715,1.072,z,.137,.292,.06,coal);box(-.715,1.109,z+s*.041,.089,.069,.034,glow(0x8cd7ba));face([-.715,1.006,z+s*.036],.125,.031,'s8',s===1?X:NX)}
 for(let side of [-1,1]){
  let z=2.714+.186*side;
  box(-.706,1.28,z,.194,.078,.024,coal);
  face([-.706,1.28,z+side*.016],.174,.035,'svc4',side>0?X:NX);
  group='lockLED';box(-.706,1.108,z+side*.031,.092,.073,.025,glow(0xff713d));group='wall';
 }
 hit('latch',-.718,1.079,2.714,.165,.327,.5,'latch');group='door';box(0,1.024,2.714,1.055,2.049,.09,0x444951);
 for(let s of [-1,1]){box(0,1.04,2.714+s*.053,.926,1.91,.026,0x59616a);face([0,1.535,2.714+s*.069],.525,.144,s===-1?'s0':'s1',s===-1?NX:X);
 box(.36,1.09,2.714+s*.091,.094,.298,.067,coal);box(.36,1.172,2.714+s*.13,.058,.022,.023,glow(0x63fdb0));bar([.34,1.074,2.714+s*.138],[.179,1.074,2.714+s*.138],.024,.033,beige)}
 hit('door',0,1.232,2.704,1.066,1.86,.284,'gate');
 const map=x=>abs(x)<=.56?.18+.78*x:x+(.18-.1232*Math.sign(x))*clamp((2.88-abs(x))/2.32);
 for(let k of ['wall','door','lockLED']){
  let a=geom[k];for(let i=0;i<a.length;i+=12)a[i]=map(a[i])
 }
 for(let h of hits)if(['door','manifest','latch'].includes(h.id)){
   let x=h.p[0],w=h.r[0];h.r[0]=(map(x+w)-map(x-w))*.5;h.p[0]=map(x)
 }
 // Flush kick grille, viewer lens, escutcheon and restraint hinges.
 for(let side of [-1,1]){
  let z=2.714+side*.073;
  box(.18,.361,z,.519,.318,.016,0x333942);
  for(let k=0;k<13;k++)box(.18,.221+k*.023,z+side*.014,.48,.01,.012,0x697079);
  roundRod([.18,1.655,z],[.18,1.655,z+side*.013],.024,0x909797,16,.021);
  roundRod([.18,1.655,z+side*.013],[.18,1.655,z+side*.016],.013,0x10191c,12)
 }
 group='deck';
 box(-1.061,1.517,2.55,.208,.741,.057,0x303a44);
 bar([-1.086,1.228,2.493],[-1.065,1.76,2.493],.043,.043,0xa8281c);
 box(-1.064,1.766,2.49,.191,.114,.075,0x596572);
 for(let y of [1.331,1.656])box(-1.072,y,2.465,.129,.03,.022,0x222429);
 hit('axe13',-1.067,1.507,2.47,.222,.715,.168)
}
const bays=[['p14',1,2],['b27',-1,5],['tape',-1,9],['blank',1,11]];

