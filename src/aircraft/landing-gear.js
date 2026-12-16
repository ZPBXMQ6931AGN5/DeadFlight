function undercarriage(){
 group='outerGear';let steel=0xb4b5bc,iron=0x656974,dark=0x2f3340;
 for(let [x,z,cnt]of [[0,8.49,2],[0,33.64,2],[-5.42,32.67,4],[5.42,32.67,4]]){
  let front=z<10,R=front?.51:.639,ty=-5.14+R,zc=z-30.8,c=[x,ty,zc],p=(a,b,d)=>add(c,[a,b,d]),l=x?3.11:1.82;
  roundRod(p(0,0,0),p(0,.94,0),.102,0xbac8d5,16);
  roundRod(p(0,.74,0),p(0,l,0),.144,iron,16,.193);
  for(let j=0;j<3;j++)roundRod(p(0,.736+j*.269,0),p(0,.81+j*.269,0),.171,steel,16);
  for(let s of [-1,1]){
   let end=p(s*(x?.93:.43),l,front?1.04:-1.65);
   roundRod(p(0,.74,0),end,.055,steel,10);
   roundRod(p(.094*s,.31,0),p(.219*s,.69,.32),.039,iron,8);roundRod(p(.219*s,.69,.32),p(.116*s,.99,0),.043,iron,8);
   if(front){bezel(p(s*.43,1.145,.2),.98,1.03,.048,.055,0xd4dadf,Z,Y,X);roundRod(p(s*.251,1.23,-.21),p(s*.251,1.23,-.37),.119,dark,12);roundRod(p(s*.251,1.23,-.37),p(s*.251,1.23,-.38),.091,glow(0xfff9ce),12)}
   if(front)roundRod(p(0,1.23,0),p(s*.251,1.23,-.235),.051,iron,10,.058);
   if(front){
    const sign=p(s*.459,1.137,.2);
    surface(sign,mul(Z,-s*.81),mul(Y,.492),0xffffff,[1740,1614,306,419]);
    for(let m of [-.413,.413])bar(add(sign,[0,-.39,m]),add(sign,[0,.39,m]),.014,.009,0x8b9296)
   }

   for(let offset of (cnt===4?[-.746,.746]:[0])){
    let C=p(s*(front?.304:.386),0,offset),w=front?.183:.215;
    let at=(a,b=0,d=0)=>add(C,[a*s,b,d]);
    let tyre=[[-1,.52],[-1,.79],[-.83,.93],[-.65,.984],[-.48,1],[-.36,.97],[-.27,1],[-.07,1],[0,.97],[.08,1],[.28,1],[.36,.97],[.46,1],[.66,.984],[.84,.93],[1,.79],[1.01,.56]];
    for(let i=1;i<tyre.length;i++){let [a,r]=tyre[i-1],[b,t]=tyre[i];roundRod(at(w*a),at(w*b),r*R,i%3?0x181923:0x23242a,20,t*R,true)}
    roundRod(at(-w),at(w+.01),R*.528,steel,20);
    roundRod(at(w+.01),at(w+.018),R*.425,dark,18);
    roundRod(at(w+.015),at(w+.096),R*.235,iron,14,R*.193);
    for(let k=0;k<8;k++){let a=PI*k/4;bar(at(w+.044,.113*cos(a),.113*sin(a)),at(w+.021,.413*R*cos(a),.413*R*sin(a)),.038,.038,steel)}
   }
  }
  if(cnt===4){
   roundRod(p(0,0,-.834),p(0,0,.834),.128,iron);
   for(let t of [-1,1])roundRod(p(-.51,0,t*.742),p(.51,0,t*.742),.117,iron);
   let s=Math.sign(x);
   bezel(p(.583*s,1.747,.17),2.81,1.67,.115,.136,0xc9cdd0,Z,Y,X,3);
   for(let i=-3;i<=3;i++)box(x+.574*s,ty+1.743,zc+.17+i*.385,.184,1.451,.048,0x878892)
  }
 }
 group='outer'
}
function finishHull(at){
 // Reinforced belly and wing-root fairings. Wing lamps are built with the leading edge.
 ellip(at(0,-1.87,30.1),[3.213,1.315,9.178],0xbac1ca,32,.84,20);
 for(let s of [-1,1]){
  ellip(at(s*2.71,-1.407,30.42),[1.414,.75,7.29],0xc2c8d1,20,.87,14);




 }
 undercarriage()
}
