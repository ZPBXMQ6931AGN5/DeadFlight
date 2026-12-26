// Cabin-side pressure shell in floor coordinates. The lining follows the same
// arc as the adjacent wall, including the return into the crown above the hinges.
function linerX(y){
 return y<=.37?2.62+(y+.02)*.069/.39:.34+sqrt(max(.001,2.37**2-(y-.39)**2))
}
function cargoStation(){
 group='cargoLeaf13';
 const z=doorZ,w=doorW,h=doorH,b=.042,H=b+h,cy=(b+H)*.5;
 const M=material(0x9fa6aa,-.35),lip=material(0xc2c7c8,-.35),rubber=0x25292a,edge=0x646c70;
 const P=(u,y,d=.052)=>[-linerX(y)+d,y,z-u];
 const T=y=>unit([y<.37?-.177:(y-.39)/max(.22,linerX(y)-.34),1,0]);
 const N=y=>unit(cross(NZ,T(y)));
 function line11(p,q,r,m,n=7){roundRod(p,q,r,m,n,r,true)}
 function rect11(u,y,depth,a,f,t,m){block(P(u,y,depth),mul(NZ,a),mul(T(y),f),mul(N(y),t),m)}
 function plate(u,y,d,w,h,dz,m,r=.021){bezel(P(u,y,d),w,h,dz,r,m,NZ,T(y),N(y),4)}
 function label(u,y,d,w,h,k,emit=.06){face(P(u,y,d),w,h,k,NZ,T(y),emit)}
 function strip(l,r,a,c,d,m,tex=null,cuts=6){
  for(let j=0;j<cuts;j++){
   let y0=mix(a,c,j/cuts),y1=mix(a,c,(j+1)/cuts),t=tex&&tiles[tex];
   let st=t&&[t[0],t[1]+(1-(j+1)/cuts)*t[3],t[2],t[3]/cuts+1.36];
   quad(P(l,y0,d),P(r,y0,d),P(r,y1,d),P(l,y1,d),m,st)
  }
 }
 // Continuous rounded jambs, weather seals, pressure stops and edge trim.
 function loop(inset,d){
  let ra=.186-inset,points=[],hu=w*.5-.186,hv=h*.5-.186;
  for(let i=0;i<4;i++){
    let su=i===0||i===3?1:-1,sv=i<2?1:-1;
    for(let a=0;a<=9;a++){
      let t=(i+a/9)*PI/2;points.push(P(su*hu+cos(t)*ra,cy+sv*hv+sin(t)*ra,d))
    }
    let count=i%2?42:12;
    for(let j=1;j<count;j++)points.push(i%2?P(su*(hu+ra),cy+sv*hv*cos(PI*j/count),d):P(su*hu*cos(PI*j/count),cy+sv*(hv+ra),d))
  }
  return points
 }
 let last=loop(-.019,.004);
 for(let [inset,d,m] of [[-.012,.054,0x646d73],[.013,.067,lip],[.024,.062,M],[.031,.039,edge],[.067,.038,0x141e24],[.076,.071,rubber],[.085,.077,0xb0b6b2],[.107,.073,0x879191],[.114,.058,0x474c51],[.136,.054,lip]]){
   let a=loop(inset,d);
   for(let j=0;j<a.length;j++){let k=(j+1)%a.length;quad(last[j],last[k],a[k],a[j],m)}
   last=a
 }
 const L=w/2-.128;
 strip(-L,L,b+.129,H-.13,.044,0x898e8b,null,38);
 for(let [y0,y1,tint,count] of [[.179,.53,0xa2adb1,6],[.535,1.27,0xffffff,10],[1.275,1.946,0xf7f7f3,10],[1.951,2.313,0xf4f3ef,9],[2.318,2.502,0xe9eae7,8]]){
   strip(-L,L,y0,y1,.057,tint,'cargoliner',count);
   rect11(0,y0,.069,L*2,.019,.012,edge);rect11(0,y0+.005,.078,L*2,.004,.004,lip)
 }
 // Lap plates are built on the shell with quarter-turn fasteners and shadow lips.
 for(let side of [-1,1]){
   let u=side*.956;
   strip(u-.393,u+.393,1.594,1.902,.07,0x696f70,null,9);
   strip(u-.388,u+.388,1.602,1.894,.074,0xc3c8c3,null,9);
   for(let y of [1.63,1.859])for(let h of [-.36,-.122,.122,.36]){
    let p=P(u+h,y,.079);
    roundRod(p,add(p,mul(N(y),.004)),.007,0x525961,7)
   }
   for(let j=-2;j<=2;j++){
    rect11(u,1.746+j*.022,.092,.291,.012,.003,0x555c5f);
    rect11(u,1.75+j*.022,.096,.291,.006,.004,0xe0e1d8)
   }
 }
 // Edge extrusion, cam wells and the sill's roller bridge.
 for(let i=0;i<9;i++){
  let u=(i-4)*.362;
  plate(u,.303,.081,.214,.152,.017,0x657076,.025);
  plate(u,.305,.084,.183,.129,.008,0x31383b,.021);
  line11(P(u-.067,.298,.101),P(u+.067,.298,.101),.029,M,12);
  for(let s of [-1,1])rect11(u+s*.059,.287,.119,.019,.085,.04,edge);
  rect11(u,.349,.113,.041,.022,.006,0xc49d49);
  box(-2.52,.069,z-u,.206,.063,.333,edge);
  box(-2.476,.102,z-u,.131,.024,.276,0x30373d);
  line11([-2.477,.102,z-u-.116],[-2.477,.102,z-u+.116],.036,lip,12);
  for(let s of [-1,1])box(-2.465,.114,z-u+s*.122,.116,.021,.018,M);
  let v=P(u,2.528,.093);
  line11(add(v,[0,0,-.155]),add(v,[0,0,.155]),.036,edge,14);
  for(let s of [-1,1])line11(add(v,[0,0,s*.035]),add(v,[0,0,s*.122]),.042,lip,12)
 }
 box(-2.352,.057,z,.083,.049,w-.168,M);box(-2.308,.077,z,.043,.007,w-.173,0xd79a35);
 for(let side of [-1,1]){
  for(let i=0;i<=14;i++){
    let y=.267+i*.153;let p=P(side*1.679,y,.085);
    roundRod(p,add(p,mul(N(y),.003)),.008,edge,6)
  }
  for(let y of [.721,1.515,2.045]){
    let u=side*1.477;
    plate(u,y,.08,.195,.098,.022,edge,.025);
    plate(u,y,.083,.17,.07,.018,0x2f3536,.018);
    rect11(u,y+.006,.097,.114,.023,.026,lip)
  }
 }
 // Flush grab pocket and red service lever, actual placard and inspection strip.
 plate(-1.112,1.043,.082,.466,.281,.023,edge,.041);
 plate(-1.112,1.043,.089,.409,.226,.016,0x293033,.036);
 rect11(-1.09,1.075,.114,.324,.034,.049,0x892d26);
 rect11(-.927,1.077,.116,.069,.092,.062,lip);
 label(-1.113,1.392,.082,.426,.154,'mdl11',.126);
 plate(1.183,1.222,.098,.502,.312,.052,0x667079,.03);
 label(1.183,1.249,.11,.463,.112,'seal11',.215);
 for(let u of [1.016,1.13]){
   let p=P(u,1.226,.123),n=N(1.226);
   roundRod(p,add(p,mul(n,.016)),.024,0x131b1e,14,.019);
   roundRod(add(p,mul(n,.017)),add(p,mul(n,.022)),.014,glow(0x86ce94,.76),12,.012)
 }
 rect11(1.181,1.157,.109,.313,.029,.017,0x36393a);
 for(let i=0;i<3;i++)rect11(1.098+i*.082,1.157,.121,.053,.012,.013,lip);
 let hook=P(1.456,1.28,.123),tag=P(1.41,1.064,.164);
 line11(hook,tag,.003,0x816644);line11(add(hook,[0,.04,0]),tag,.003,0x604c2a);
 ball(hook,[.019,.017,.016],0x9d3923,7);
 let tv=unit([.078,.996,.13]),tu=unit([0,.13,-.996]),tn=unit(cross(tu,tv)),tc=add(tag,mul(tv,-.072));
 block(tc,mul(tu,.116),mul(tv,.16),mul(tn,.005),0xe5b04b);
 face(add(tc,mul(tn,.004)),.106,.071,'inspection11',tu,tv,.16);
 let hole=add(tag,mul(tn,.004));roundRod(hole,add(hole,mul(tn,.006)),.008,0x5c4731,8);
 hit('freightDoor',-2.361,1.321,z,.613,2.268,w-.104,'hold')
}


























