// Forward shell shared by the freighter and passenger models.
// The deeper v15 keel blends into the v16 shoulders. Stations 42 and 48
// define the six panes, the centre post and the break under the sliding light.
// The ring at 8.70 m is shared with both fuselages.
function blendedNose17(at,bodyPoint,panelLine){
 // Waterlines, starting at the keel. Each station pair encodes z and half-breadth.
 // The sill and brow are hard constraints. The skin shares the glazing boundary.
 const R=3.009, joinZ=8.7;
 const foreRows=[
 [0,8.7,8.7,0,8.7,0,8.7,0,8.7,0,8.7,0,8.7,0],
 [4,7.774,7.793,.149,7.851,.283,7.961,.39,8.124,.464,8.342,.502,8.546,.519],
 [8,6.938,7.01,.284,7.165,.534,7.371,.745,7.685,.891,8.041,.975,8.398,1.019],
 [12,5.6236,5.7262,.4183,5.9723,.7783,6.419,1.1011,6.9914,1.3153,7.5772,1.4425,8.1365,1.4928],
 [16,4.0126,4.1499,.5108,4.529,.9768,5.1624,1.3727,6.0164,1.6609,7.0006,1.8348,7.849,1.9121],
 [20,2.5742,2.7186,.5886,3.2163,1.118,4.0319,1.5542,5.12,1.9348,6.3361,2.1564,7.5254,2.2769],
 [24,1.3365,1.5398,.682,2.1535,1.2458,3.0864,1.6876,4.31,2.0661,5.7699,2.3649,7.1918,2.5483],
 [28,.5032,.7369,.7494,1.4408,1.3352,2.4864,1.7592,3.8327,2.1661,5.3695,2.4868,6.9771,2.736],
 [31,.1456,.3903,.791,1.1588,1.3875,2.2688,1.8147,3.6129,2.2068,5.1852,2.5351,6.9133,2.8474],
 [33,.027,.2909,.8061,1.0731,1.4076,2.2134,1.8309,3.5678,2.2195,5.1526,2.5576,6.8906,2.8791],
 [34,.003,.2633,.8122,1.064,1.4162,2.2227,1.8345,3.5821,2.2274,5.1551,2.5668,6.8926,2.8925],
 [35,0,.2625,.8176,1.0765,1.42,2.2494,1.8384,3.6182,2.2306,5.1662,2.5688,6.9021,2.9019],
 [36,.018,.2801,.8244,1.1144,1.427,2.3023,1.846,3.6792,2.2348,5.1889,2.5723,6.9133,2.9073],
 [38,.1349,.4404,.8556,1.2925,1.4305,2.535,1.844,3.8961,2.2412,5.2906,2.5733,6.9851,2.8995],
 [39,.2578,.6502,.9084,1.5626,1.4504,2.817,1.8638,4.1552,2.267,5.4464,2.5845,7.0496,2.8868],
 [40,.4724,1.0072,.9637,2.0056,1.4805,3.209,1.9199,4.4794,2.3026,5.6659,2.6137,7.1339,2.8768],
 [41,.7887,1.5328,.9931,2.5492,1.5417,3.6586,1.9864,4.7881,2.3221,5.8589,2.6007,7.2006,2.8446],
 [42,1.051,2.083,1.016,2.922,1.621,3.981,2.056,4.9827,2.3055,5.9703,2.5769,7.2328,2.8198],
 [48,1.577,2.338,.882,3.013,1.234,3.78,1.547,4.9132,2.0191,6.0008,2.3374,7.2693,2.5168],
 [49,1.7384,2.4316,.8185,3.0687,1.1822,3.8565,1.509,4.954,1.9838,6.0521,2.293,7.2952,2.4564],
 [50,1.9446,2.53,.7863,3.1363,1.1556,3.921,1.4781,5.0149,1.9282,6.1193,2.2196,7.3376,2.3798],
 [52,2.3596,2.7605,.7468,3.2904,1.1127,4.0791,1.4064,5.1596,1.8075,6.2718,2.0741,7.4296,2.2323],
 [56,3.121,3.3793,.668,3.7675,.9803,4.4617,1.2424,5.5109,1.5628,6.5513,1.7619,7.5764,1.8906],
 [60,4.1153,4.2858,.5432,4.615,.8086,5.1837,1.0136,6.0328,1.2428,6.9654,1.3827,7.7997,1.4779],
 [64,5.2848,5.3998,.4042,5.6794,.6192,6.1241,.7504,6.7776,.8807,7.4589,.9646,8.0782,1.0142],
 [68,6.786,6.851,.207,7.006,.32,7.295,.387,7.611,.45,8.004,.493,8.346,.517],
 [72,8.7,8.7,0,8.7,0,8.7,0,8.7,0,8.7,0,8.7,0]
 ];
 const ordinate=j=>R*sin(PI*(j/72-.5));
 const hullGrid=foreRows.map(([j,z,...p])=>{
   const y=ordinate(j),rim=({
    38:[.2818,.2914,.2507,.2173],
    39:[.4707,.5249,.4087,.3402],
    40:[.674,.744,.5384,.4646],
    41:[.8561,.9618,.681,.5791],
    42:[.972,1.09,.788,.692],
    48:[1.641,1.626,1.644,1.624],
    49:[1.7434,1.7223,1.7592,1.7378],
    50:[1.8644,1.8355,1.8642,1.8403],
    52:[2.0568,2.0414,2.0506,2.0272],
    56:[2.3513,2.3431,2.3366,2.3258],
    60:[2.612,2.6108,2.606,2.6035]
   })[j];
   return Array.from({length:8},(_,n)=>[n===0?0:n===7?R*cos(PI*(j/72-.5)):p[2*n-1],rim&&n<4?rim[n]:y,n===0?z:n===7?joinZ:p[2*n-2]])
 });
 const curve=(p,a,b,n,t)=>a.map((x,i)=>mix(x,b[i],t*t*(3-2*t))+t*(1-t)*.5*((1-t)*(b[i]-p[i])-t*(n[i]-x)));
 const atWaterline=(row,q,flat)=>{
   let i=clamp(Math.floor(q),0,6),a=row[i],b=row[i+1],f=q-i;
   if(flat&&i<3)return lerp(a,b,f);
   let prev=i?row[i-1]:[-b[0],b[1],b[2]],next=i<6?row[i+2]:[b[0],b[1],2*b[2]-a[2]];
   return curve(prev,a,b,next,f)
 };
 const rowPoint=(h,q)=>atWaterline(hullGrid[h],q,[42,48].includes(foreRows[h][0]));
 function loft(q,j){
  q=clamp(q,0,7);j=clamp(j,0,72);
  let h=1;while(h<foreRows.length-1&&foreRows[h][0]<j)h++;
  let lo=foreRows[h-1][0],hi=foreRows[h][0],a=rowPoint(h-1,q),b=rowPoint(h,q),t=(j-lo)/(hi-lo);
  if(t===0||t===1||lo===42&&q<=3)return lerp(a,b,t);
  let p=h>1?rowPoint(h-2,q):a,n=h+1<foreRows.length?rowPoint(h+1,q):b;
  // Shape-preserving Hermite interpolation with the measured spacing of each line.
  let dp=lo-(foreRows[h-2]?.[0]??lo-1),dn=(foreRows[h+1]?.[0]??hi+1)-hi,w=hi-lo;
  function slope(a,b,h,k){return a*b<=0?0:3*(h+k)/((2*k+h)/a+(k+2*h)/b)}
  let v=a.map((v,i)=>{
    let m=(b[i]-v)/w,m0=slope((v-p[i])/dp,m,dp,w),m1=slope(m,(n[i]-b[i])/dn,w,dn);
    return mix(v,b[i],t*t*(3-2*t))+w*t*(1-t)*((1-t)*m0-t*m1)
  });
  if(q===7){v[0]=R*cos(PI*(j/72-.5));v[1]=ordinate(j)}

  return v
 }
 function noseXYZ(s,q,j){let [x,y,z]=loft(q,j);return at(s*x,y,z)}
 const noseNormal=(s,q,j)=>{
   if(j<=0)return [0,-1,0];if(j>=72)return Y;
   if(q>=7)return [s*cos(PI*(j/72-.5)),sin(PI*(j/72-.5)),0];
   let u=sub(noseXYZ(s,q+.008,j),noseXYZ(s,q-.008,j)),v=sub(noseXYZ(s,q,j+.008),noseXYZ(s,q,j-.008));
   if(q===0){u[1]=0;u[2]=0}
   return unit(mul(cross(v,u),s))
 };
 const noseCols=Array.from({length:85},(_,k)=>k/12);
 const noseLats=Array.from({length:73},(_,k)=>k);
 for(let j of [18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,48,49,50,51]){
   const idx=noseLats.indexOf(j);noseLats.splice(idx+1,0,j+.5)
 }
 function noseSkin(s,z,y,pad){
  let j=clamp(36+Math.asin(clamp(y/R,-1,1))*72/PI,0,72);
  let q=4;
  for(let k=0;k<4;k++){
    let l=0,r=7;
    for(let i=0;i<14;i++){q=(l+r)/2;if(loft(q,j)[2]<z)l=q;else r=q}
    let a=0,b=72;
    for(let i=0;i<14;i++){j=(a+b)/2;if(loft(q,j)[1]<y)a=j;else b=j}
  }
  return add(noseXYZ(s,q,j),mul(noseNormal(s,q,j),pad))

 }

 const skinY=(s,z,y,p=.02)=>z<joinZ?noseSkin(s,z,y,p):bodyPoint(s,z,y,p);

 function append(s,sections,arr){
  // Continuous skin joins the cylindrical fuselage at z=8.70. The six panes
  // have real openings and a stepped frame. No glass layer sits on the nose paint.
  const grid=noseCols.map(q=>noseLats.map(j=>{
    const p=noseXYZ(s,q,j),z=p[2]+hull14.datum;
    let n=noseNormal(s,q,j);
    if(q===7){n=sections[0][Math.round(j)].slice(3,6);if(j%1)return lerp(sections[0][Math.floor(j)],sections[0][Math.ceil(j)],.5)}
    return [...p,...n,1,1,1,0,.0004+.9992*(s<0?z/59.3:1-z/59.3),((s<0?0:400)+.9+398.2*(1-(.5+Math.asin(clamp(p[1]/R,-1,1))/PI)))/1024]
  }));
  // Average the smooth skin normals in the waterline grid. The glazing is
  // meshed separately so a broad specular highlight cannot round off the posts.
  for(let pass=0;pass<5;pass++){
   let src=grid.map(row=>row.map(a=>a.slice(3,6)));
   for(let k=0;k<grid.length-1;k++)for(let b=1;b<noseLats.length-1;b++){
     let j=noseLats[b],q=noseCols[k];
     if(q<=3&&j>42&&j<48)continue;
     let p=src[k][b],sum=mul(p,1.85);
     for(let [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]]){
       let col=abs(k+dx),yy=noseLats[b+dy];
       if(noseCols[col]<=3&&yy>42&&yy<48)continue;
       let v=src[col][b+dy];if(k+dx<0)v=[-v[0],v[1],v[2]];
       sum=add(sum,mul(v,dx&&dy ? .54 : 1))
     }
     grid[k][b].splice(3,3,...unit(sum))
   }
  }
  for(let k=1;k<grid.length;k++)for(let j=1;j<noseLats.length;j++){
   if(noseCols[k]<=3&&noseLats[j]>42&&noseLats[j]<=48)continue;
   let a=grid[k-1][j-1],b=grid[k][j-1],c=grid[k][j],d=grid[k-1][j];
   arr.push(...a,...b,...c,...a,...c,...d)
  }
  for(let i=0;i<3;i++){
    const a=noseXYZ(s,i,42),b=noseXYZ(s,i+1,42),c=noseXYZ(s,i+1,48),d=noseXYZ(s,i,48);
    const n=unit(mul(cross(sub(d,a),sub(b,a)),s));
    const F=(u,v,p=0)=>add(lerp(lerp(a,b,u),lerp(d,c,u),v),mul(n,p));
    const w=hypot(...sub(b,a)),h=hypot(...sub(a,d));
    // A rounded seal returns to exact square corners at the skin edge.
    const border=(u,v,p,rr=0)=>{
     let out=[];
     for(let k=0;k<4;k++)for(let m=0;m<=4;m++){
       let t=PI*(1+(k+m/4)/2),r=rr/w,f=rr/h;
       out.push(F((k===0||k===3?u+r:1-u-r)+r*cos(t),(k<2?v+f:1-v-f)+f*sin(t),p))
     }
     return out
    };
    let old=border(0,0,0);
     // Thinner central spine and anodised side posts. The rubber return is nearly flush.
     for(let [q,p,m,r] of [[.009,.0014,0xd2d5d1,.02],[.014,.002,0x787e84,.027],[.021,.006,material(0xb4b6b4,-.4),.034],[.030,.008,material(0xc3c5c6,-.25),.039],[.038,.007,0x555c63,.038],[.046,.004,0x1c2027,.036],[.051,-.001,0x0d141c,.032]]){
     let g=border(q/w,(q*.88)/h,p,r);
     for(let j=0;j<20;j++){let k=(j+1)%20;quad(old[j],old[k],g[k],g[j],m)}
     old=g
    }
    const mid=F(.5,.5,-.003);
    for(let k=0;k<20;k++)curved(old[k],old[(k+1)%20],mid,mid,[n,n,n,n],glow(0x132236,.636));
    for(let k=0;k<4;k++){
     for(let h0=0;h0<9;h0++){
       let t=.1+.8*h0/8,pt=k%2?F(k===1?1-.025/w:.025/w,t,.0073):F(t,k===0?.025/h:1-.025/h,.0073);
       roundRod(pt,add(pt,mul(n,.0022)),.003,0x565c63,6)

     }
    }
    if(!i){
      let mount=F(.107,-.052,.026),pivot=F(.492,.141,.047);
      ellip(mount,[.048,.030,.042],0x535861,12);
      roundRod(mount,add(mount,mul(n,.045)),.024,material(0x777f86,-.29),10,.018);
      let cap=add(mount,mul(n,.045));
      roundRod(cap,add(cap,mul(n,.004)),.014,0x262934,8);
      for(let k of [0,.013])roundRod(add(cap,[0,k,0]),add(pivot,[0,k,0]),.009,0x31363d,8,.006);
      roundRod(F(.15,.093,.029),F(.826,.181,.031),.012,0x151b23,8);
      roundRod(F(.265,.111,.032),F(.700,.165,.035),.007,0x59616b,7);
      ellip(pivot,[.022,.015,.022],0x343842,8);
      for(let t of [.272,.68])roundRod(F(t,.112+t*.064,.033),F(.488,.147,.046),.0045,0x171c22,6)

    }
  }
  const alongNose=(q,j,off)=>add(noseXYZ(s,q,j),mul(noseNormal(s,q,j),off));
  // Radome pressure joint, diverter strips, static ports, angle-of-attack vane and probes.
  // Intersect the loft with the inclined circumferential radome seam.
  const seamZ=(q,j)=>{let p=loft(q,j);return p[2]+.114*p[1]-1.343};
  function root10(f,a,b){let sign=f(a)<0;for(let i=0;i<18;i++){let t=(a+b)/2;if((f(t)<0)===sign)a=t;else b=t}return (a+b)/2}
  let bottom=root10(j=>seamZ(0,j),14,35),seamTop=root10(j=>seamZ(0,j),35,42),endQ=j=>root10(q=>seamZ(q,j),0,4);
  const joint=(t,off=.005)=>{let j=mix(bottom,seamTop,.5-.5*cos(PI*t));return alongNose(t<=0||t>=1?0:endQ(j),j,off)};
  // The actual seam and bonded strips are shaded on the hull to avoid distant stippling.
  for(let t of [.127,.37,.646,.866]){
    let v=joint(t,.002);ellip(v,[.008,.009,.009],0x9ba1a5,6)
  }

  for(let j=0;j<2;j++){
    let p=alongNose(2.51+.409*j,34.9-.61*j,.006),q=add(p,[s*.161,-.041,-.122]);
    ellip(p,[.034,.05,.079],0x8f9398,10);
    roundRod(p,q,.026,material(0x798082,-.38),9,.018);
    roundRod(q,add(q,[s*.021,.012,-.228]),.017,material(0xc9c7bf,-.52),9,.010)
  }
  let plate=alongNose(1.82,38.51,.017);
  ellip(plate,[.06,.059,.042],0x979799,10);
  roundRod(plate,add(plate,[s*.087,.009,-.056]),.031,0x303441,10,.019);
  let vane=add(plate,[s*.079,.006,-.042]);
  quad(vane,add(vane,[.121*s,-.015,.102]),add(vane,[.125*s,-.021,.147]),add(vane,[0,-.016,.107]),0xa5a8a6);
  panelLine(t=>skinY(s,8.702,-2.51+4.94*t,.006),62,.0021,0xb7babb);
  // Recessed intake lips on the lower cheek, static orifice and access surround.
  for(let [z,y,w,h] of [[4.603,-1.618,.81,.111],[4.66,-1.846,.555,.088]]){
    let f=(u,v,o)=>skinY(s,z+w*u,y+h*v-.081*u,o);
    let a=f(-.5,0,.008),b=f(.49,.52,.011),c=f(.48,-.5,.01),d=f(-.39,-.21,.009);
    quad(a,b,c,d,0x373e47);quad(c,d,f(-.39,-.24,.016),f(.49,-.66,.028),0x969aa0);
    roundRod(b,c,.012,0x282f34,6)
  }
  let sp=skinY(s,4.175,-.292,.003),sn=unit([s,-.061,-.287]);
  roundRod(sp,add(sp,mul(sn,.009)),.082,0x9b9fa0,14,.074);
  roundRod(add(sp,mul(sn,.009)),add(sp,mul(sn,.013)),.052,0x3a3c41,16);
  for(let k of [0,1]){
    let z=5.52+k*.62;
    for(let a of [-1,1]){
      panelLine(t=>skinY(s,z+.226*a,-1.5+.563*t,.004),7,.003,0xb1b7b8);
      panelLine(t=>skinY(s,z-.226+.452*t,-1.218+.282*a,.004),6,.003,0xb1b7b8)
    }
    panelLine(t=>skinY(s,z-.138,-1.436+.159*t,.005),5,.012,0x676b70)
  }

 }
 return {append,loft,noseXYZ,noseNormal,joinZ,R}
}
