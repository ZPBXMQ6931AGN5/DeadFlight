function buildAirframe(){
 group='outer';
 wingLights12.length=0;
 let purple=0x421674,alu=0xb1bfca,pearl=0xf5f6f9,charcoal=0x252838,edge=0x868e9e;
 const at=(x,y,z)=>[x,y,z-30.8];
 // All airframe coordinates use stations in metres from the radome.
 const stations=[[8.7,3.009,3.009,-3.009,0],[10,3.009,3.009,-3.009,0],[24,3.009,3.009,-3.009,0],[39,3.009,3.009,-3.009,0],

 [43.34,3.009,3.009,-3.009,0],[44.94,3.001,3.001,-2.985,.003],[46.47,2.954,2.961,-2.869,.025],
 [47.92,2.804,2.857,-2.578,.114],[49.65,2.593,2.635,-2.095,.227],[51.41,2.298,2.401,-1.614,.388],
 [52.65,2.047,2.221,-1.241,.489],[54.3,1.629,2.088,-.778,.637],[55.68,1.224,1.984,-.432,.758],
 [57.01,.831,1.94,-.104,.899],[58.188,.478,1.906,.141,1.007],[58.552,.351,1.876,.2,1.024],[58.63,.306,1.83,.242,1.036]];

 const station=z=>{
   z=clamp(z,8.7,58.63);
   let j=1;while(j<stations.length-1&&stations[j][0]<z)j++;
   const a=stations[j-1],b=stations[j],prev=stations[max(0,j-2)],next=stations[min(stations.length-1,j+1)],len=b[0]-a[0],t=(z-a[0])/len;
   function coord(k){
    let left=(a[k]-prev[k])/(a[0]-prev[0]||1),right=(next[k]-b[k])/(next[0]-b[0]||1),m=(b[k]-a[k])/len;
    let harmonic=(x,y)=>x*y>0?2*x*y/(x+y):0;
    return mix(a[k],b[k],t*t*(3-2*t))+len*t*(1-t)*((1-t)*(j===1?m:harmonic(left,m))-t*(j===stations.length-1?m:harmonic(m,right)))
   }
   return [coord(1),coord(2),coord(3),coord(4)]
 };
 const rings=[];
 for(let j=1;j<stations.length;j++){let a=stations[j-1][0],b=stations[j][0],cnt=(a>7&&b<44)?1:a<.4?4:Math.max(3,Math.ceil((b-a)/(a<6?.134:.37)));for(let k=0;k<cnt;k++)rings.push(mix(a,b,k/cnt))}
 rings.push(58.63);
 const skin=(s,z,theta,p=0,profile=station(z))=>{
  let [w,top,bottom,axis]=profile,st=sin(theta),r=st>=0?top-axis:axis-bottom;
  return at(s*(w+p)*cos(theta),axis+(r+p)*st,z)
 };
 // Waterlines, starting at the keel. Each station pair encodes z and half-breadth.
 // The sill and brow are hard constraints. The skin shares the glazing boundary.
 const R=3.009, joinZ=8.7;
 const foreRows=[
 [0,8.7, 8.7,0, 8.7,0, 8.7,0, 8.7,0, 8.7,0, 8.7,0],
 [4,7.774,7.793,.149,7.851,.283,7.961,.39,8.124,.464,8.342,.502,8.546,.519],
 [8,6.938,7.01,.284,7.165,.534,7.371,.745,7.685,.891,8.041,.975,8.398,1.019],
 [12,5.781,5.874,.397,6.128,.771,6.545,1.077,7.076,1.303,7.603,1.438,8.143,1.492],
 [16,4.278,4.417,.485,4.795,.932,5.42,1.343,6.19,1.62,7.039,1.818,7.869,1.906],
 [20,2.936,3.086,.546,3.568,1.053,4.327,1.473,5.349,1.89,6.413,2.138,7.543,2.27],
 [24,1.635,1.845,.617,2.438,1.126,3.311,1.561,4.483,1.967,5.812,2.342,7.2,2.543],
 [28,.693,.929,.671,1.625,1.193,2.665,1.589,3.98,2.072,5.403,2.45,7.018,2.734],
 [31,.224,.467,.73,1.287,1.257,2.425,1.659,3.735,2.106,5.213,2.502,6.955,2.849],
 [33,.061,.315,.749,1.161,1.285,2.364,1.687,3.696,2.126,5.182,2.531,6.938,2.882],
 [34,.017,.265,.759,1.143,1.302,2.384,1.699,3.721,2.144,5.187,2.546,6.94,2.897],
 [35,0,.244,.77,1.151,1.313,2.409,1.713,3.756,2.155,5.194,2.55,6.943,2.906],
 [36,.013,.251,.783,1.19,1.334,2.458,1.729,3.817,2.167,5.213,2.56,6.953,2.913],
 [38,.132,.437,0.846,1.365,1.37,2.69,1.771,4.031,2.21,5.313,2.58,7.011,2.91],
 [39,.275,.689,0.926,1.661,1.424,2.993,1.825,4.316,2.265,5.487,2.6,7.077,2.895],
 [40,.509,1.081,0.987,2.133,1.469,3.39,1.919,4.644,2.324,5.72,2.639,7.166,2.887],
 [41,.847,1.624,1.008,2.697,1.552,3.836,2.009,4.934,2.349,5.909,2.623,7.223,2.852],
 [42,1.1023,2.1729,.9916,3.0611,1.6172,4.1447,2.0868,5.106,2.328,6.014,2.597,7.249,2.829],
 [48,1.6293,2.4405,.839,3.1486,1.1859,3.9712,1.5169,5.068,2.03,6.064,2.35,7.296,2.52],
 [49,1.814,2.572,.814,3.237,1.164,4.057,1.493,5.132,1.996,6.125,2.306,7.323,2.46],
 [50,2.054,2.699,.781,3.329,1.139,4.156,1.463,5.216,1.94,6.202,2.232,7.369,2.384],
 [52,2.543,2.989,.744,3.546,1.104,4.393,1.396,5.42,1.819,6.373,2.086,7.468,2.236],
 [56,3.382,3.668,.665,4.079,.973,4.827,1.244,5.827,1.575,6.679,1.766,7.621,1.894],
 [60,4.38,4.561,.534,4.909,.801,5.486,1.006,6.281,1.252,7.075,1.387,7.844,1.482],
 [64,5.472,5.587,.398,5.862,.613,6.294,.742,6.896,.881,7.52,.966,8.106,1.014],
 [68,6.786,6.851,.207,7.006,.32,7.295,.387,7.611,.45,8.004,.493,8.346,.517],





































 [72,8.7, 8.7,0, 8.7,0, 8.7,0, 8.7,0, 8.7,0, 8.7,0]
 ];
 const ordinate=j=>R*sin(PI*(j/72-.5));
 const hullGrid=foreRows.map(([j,z,...p])=>{
   const y=ordinate(j),rim=({
    38:[.29,.294,.253,.214],39:[.485,.545,.426,.344],40:[.698,.771,.556,.471],
    41:[.887,.997,.704,.588],42:[1.0017,1.1204,.8133,.7075],
    48:[1.663,1.6448,1.6745,1.6416],49:[1.772,1.747,1.786,1.761],
    50:[1.894,1.86,1.89,1.861],52:[2.078,2.06,2.07,2.044],
    56:[2.349,2.34,2.332,2.322],60:[2.61,2.609,2.605,2.603]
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
 const skinY=(s,z,y,p=.02)=>{if(z<joinZ)return noseSkin(s,z,y,p);let rec=station(z),[w,t,b,h]=rec;return skin(s,z,Math.asin(clamp((y-h)/(y>=h?t-h:h-b),-1,1)),p,rec)};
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
 const panelLine=(fn,steps,r,material)=>{let p=fn(0);for(let i=1;i<=steps;i++){let q=fn(i/steps);roundRod(p,q,r,material,6,r,true);p=q}};
 const N=72,arr=geom.outer||(geom.outer=[]),profiles=rings.map(station);
 // A common closed, tapered section for the wing fences and tail surfaces.
 // Stations progress from root to tip. Chord is normalized from lip to trailing edge.
 const foilCuts=[0,.0009,.0036,.009,.021,.034,.047,.063,.081,.103,.143,.214,.312,.411,.524,.618,.689,.720,.727,.753,.807,.854,.861,.931,.986,1];
 const thickness7=q=>9.88*(.2969*sqrt(max(0,q))-.126*q-.3516*q*q+.2843*q*q*q-.1015*q**4);
 function buildFoil(rows,point,paint,cap,faces=[-1,1]){
  let last=rows.length-1;
  const norm=(i,q,v)=>{
   let across=sub(point(i,min(1,q+.00015),v),point(i,max(0,q-.00015),v));
   let span=sub(point(min(last,i+1),q,v),point(max(0,i-1),q,v));
   return unit(cross(across,span))
  }
  for(let v of faces){
   const vertices=rows.map((a,i)=>foilCuts.map(q=>[point(i,q,v),norm(i,q,v)]));
   for(let i=0;i<last;i++){
    for(let j=1;j<foilCuts.length;j++){
     const a=vertices[i][j-1],b=vertices[i][j],c=vertices[i+1][j],d=vertices[i+1][j-1];
     curved(a[0],b[0],c[0],d[0],[a[1],b[1],c[1],d[1]],paint(i,j,v,foilCuts[j]));
     if(i===last-1&&v===1)quad(d[0],c[0],point(i+1,foilCuts[j],-1),point(i+1,foilCuts[j-1],-1),cap)
    }
    if(v===1)quad(point(i,1,-1),point(i,1,1),point(i+1,1,1),point(i+1,1,-1),cap)
   }
  }
 }
 const metal=material(0xb1b6b9,-.39),darkSeam=material(0x626977,-1.8),wick=material(0x302f33,-1.8);
 function staticWick(p,len=.251){
   let q=add(p,[0,0,.069]);roundRod(p,q,.019,0x666977,6,.013);
   roundRod(q,add(p,[0,-.009,len]),.008,wick,6,.005)
 }
 for(let s of [-1,1]){
  const sections=rings.map((z,i)=>{
    let points=[];
    for(let j=0;j<=N;j++){
     let a=(j/N-.5)*PI,rec=profiles[i],p=skin(s,z,a,0,rec),m=max(0,i-1),k=min(rings.length-1,i+1);
     let du=sub(skin(s,rings[k],a,0,profiles[k]),skin(s,rings[m],a,0,profiles[m])),dv=sub(skin(s,z,a+.001,0,rec),skin(s,z,a-.001,0,rec));
     let n=mul(unit(cross(dv,du)),s);
     points.push([...p,...n,1,1,1,0,.0004+.9992*(s<0?z/59.3:1-z/59.3),((s<0?0:400)+.9+398.2*(1-j/N))/1024])
    }
    return points
  });
  for(let i=1;i<sections.length;i++)for(let j=0;j<N;j++){
   let [a,b,c,d]=[sections[i-1][j],sections[i][j],sections[i][j+1],sections[i-1][j+1]];
   arr.push(...a,...b,...c,...a,...c,...d)
  }
  // Continuous skin joins the cylindrical fuselage at z=8.70. The six panes
  // have real openings and a stepped frame. No glass layer sits on the nose paint.
  const grid=noseCols.map(q=>noseLats.map(j=>{
    const p=noseXYZ(s,q,j),z=p[2]+30.8;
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
     for(let [q,p,m,r] of [[.009,.0014,0xd2d5d1,.02],[.014,.002,0x787e84,.027],[.021,.006,material(0xb4b6b4,-.4),.034],[.031,.007,0x707781,.036],[.038,.005,0x25292d,.031],[.044,-.001,0x0d141c,.029]]){
     let g=border(q/w,q/h,p,r);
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
      let mount=F(.13,-.048,.019),pivot=F(.492,.141,.047);
      ellip(mount,[.044,.031,.035],0x535861,10);
      for(let k of [0,.013])roundRod(add(mount,[0,k,0]),add(pivot,[0,k,0]),.009,0x31363d,8,.006);
      roundRod(F(.177,.095,.029),F(.807,.18,.031),.009,0x151b23,8);
      roundRod(F(.294,.109,.032),F(.685,.167,.035),.007,0x59616b,7);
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

  // Inset service doors and rounded door frames on the pressurized cylinder.
  for(let [z0,y0,w,h] of [[6.123,.773,.838,1.98],...(s<0?[[doorZ+4.022,1.045,doorW,doorH]]:[[16.69,-1.51,2.92,1.62],[39.44,-1.51,2.94,1.64]])]){
   group=w>3?'outerCargoDoor':'outer';let offset=(a,b,p=.018)=>skinY(s,z0+a,y0+b,p);
   
   for(let sign of [-1,1]){
    panelLine(t=>offset((t-.5)*(w-.22),sign*h/2),14,.014,0x737984);
    panelLine(t=>offset(sign*w/2,(t-.5)*(h-.22)),13,.014,0x737984);
    for(let v of [-1,1])panelLine(t=>offset(sign*(w*.5-.11+.11*cos(t*PI/2)),v*(h*.5-.11+.11*sin(t*PI/2))),5,.014,0x737984)
   }
   let large=w>3;
   for(let j=0;j<(large?9:2);j++){
    let a=(large?j/8-.5:j-.5)*(w-.37);
    let pin=offset(a,large?h*.5:-h*.5+.09,.019);
    roundRod(add(pin,[0,0,-.093]),add(pin,[0,0,.093]),.027,0x87919b,8)
   }
   if(w<1){
    let p=offset(-.04,.448,.019);
    const dn=noseNormal(s,5.16,45.32),du=unit(mul(cross(dn,Y),s)),dv=unit(mul(cross(du,dn),s));
    for(let [r,d,m] of [[.142,-.009,0xa5a6a8],[.125,.001,0x414750],[.108,.007,glow(0x152333,.63)]]){
      roundRod(add(p,mul(dn,d-.018)),add(p,mul(dn,d)),r,m,26,r-.004)
    }

    p=offset(.082,-.122,.021);bezel(p,.245,.083,.027,.031,0x576372,du,dv,dn);
    block(add(p,mul(dn,.008)),mul(dn,.016),mul(dv,.022),mul(du,.189),alu)
   }
  }
  group='outerCargoDoor';
  // 06R shares the same waterline, gasket and pane as the three port-side inspection windows.
  for(const z of s>0?[windowZ+4.022]:[25.402,29.234,35.67]){
   const glass=(j,w,h,r,d)=>{
    let [u,v]=portArc12(j,48,w,h,r);
    return skinY(s,z+u,windowY-.281+v,d)
   };
   for(let j=0;j<48;j++){
    let last=[.137,.192,.096,.0015];
    for(let [w,h,r,d,m] of [[.131,.186,.093,.009,0x77828d],[.122,.176,.089,.012,material(0xbac1c6,-.46)],[.1115,.1655,.084,.008,0x242f38]]){
     quad(glass(j,...last),glass(j+1,...last),glass(j+1,w,h,r,d),glass(j,w,h,r,d),m);last=[w,h,r,d]
    }
    const c=glass(0,0,0,0,.006);
    quad(glass(j,...last),glass(j+1,...last),c,c,glow(0x0c1f2e,.62))
   }
  }

















  group=s===1?'outerStar':'outerPort';
// Spliced wing planform with a drooped leading edge, tapered skins and inboard kink.
  const plan=[[1.48,-1.475,22.66,36.712,.871],[3.23,-1.421,24.012,36.921,.722],[5.34,-1.264,25.664,37.123,.597],
    [7.38,-1.066,27.207,37.337,.485],[8.91,-.921,28.397,37.586,.414],[12.76,-.545,31.369,38.92,.338],
    [15.57,-.232,33.514,39.889,.269],[18.248,.097,35.597,40.791,.222],[20.54,.448,37.36,41.557,.179],
    [23.39,1.026,39.566,42.517,.129],[24.8,1.384,40.664,43.032,.094],[25.25,1.51,41.012,43.191,.077]];

  let tip=plan.length-1;
  function foil(i,f,t){
   let [x,y,z,w,a]=plan[i],q=sqrt(max(0,f)),ch=w-z;
   const thickness=a*9.91*(.2969*q-.126*f-.3516*f*f+.2843*f*f*f-.1015*f**4);
   let twist=(.4-f)*(.015-.019*x/25.25)*ch;
   return at(s*x,y+twist+t*thickness+.188*a*sin(PI*f)-.039*a*(1-f),mix(z,w,f))
  }
  const split=[0,.0006,.002,.005,.011,.021,.037,.041,.067,.101,.117,.121,.161,.224,.316,.426,.524,.553,.643,.658,.667,.737,.768,.774,.842,.868,.874,.963,1];
  const normal=(i,f,t)=>{
   let chord=sub(foil(i,min(1,f+.00052),t),foil(i,max(0,f-.00052),t));
   let span=sub(foil(min(tip,i+1),f,t),foil(max(0,i-1),f,t));
   return unit(cross(chord,span))
  };
  function top(i,f,t=1,d=.009){return add(foil(i,f,t),[0,d*t,0])}
  // Intersect the landing-light pocket with this wing's actual swept leading edge.
  {
   const lo=foil(1,0,1),hi=foil(2,0,1),u=unit(sub(hi,lo)),v=unit(cross([s*(hi[2]-lo[2]),0,-abs(hi[0]-lo[0])],mul(u,-s))),n=unit(cross(mul(u,-s),v));
   const anchor=lerp(lo,hi,(5.13-abs(lo[0]))/(abs(hi[0])-abs(lo[0])));
   const mount=(a,b,d)=>add(anchor,add(mul(n,d),add(mul(u,a),mul(v,b))));
   // Full-depth pocket returns into both wing skins. All lens and glow positions are local.
   let contour=(j,w,h,d)=>mount(...portArc12(j,40,w,h,h*.78),d);
   for(let j=0;j<40;j++){
    let last=[.376,.134,-.156];
    for(let [w,h,d,m] of [[.366,.128,-.061,0xb6bfc9],[.348,.111,.009,0x7e8792],[.339,.104,.016,0xc1c8cb],[.326,.094,.018,0x263341],[.319,.089,.008,0x101c29]]){
     quad(contour(j,...last),contour(j+1,...last),contour(j+1,w,h,d),contour(j,w,h,d),m);last=[w,h,d]
    }
    quad(contour(j,...last),contour(j+1,...last),mount(0,0,.008),mount(0,0,.008),0x1b2730)
   }
   for(let a of [-.198,0,.198]){
    roundRod(mount(a,0,-.015),mount(a,0,.018),.086,material(0x777f88,-.37),20,.083);
    roundRod(mount(a,0,.018),mount(a,0,.023),.077,material(0xd4d6d5,-.53),24,.069);
    roundRod(mount(a,0,.023),mount(a,0,.025),.067,0x28333e,24,.064);
    const p=mount(a,0,.033);
    roundRod(mount(a,0,.025),p,.063,glow(a?0xffefce:0xadc3d7,a?1.13:.77),24,.053);
    for(let j=0;j<3;j++){
     let h=j*2*PI/3;
     roundRod(mount(a+.079*cos(h),.079*sin(h),.017),mount(a+.079*cos(h),.079*sin(h),.021),.004,0x36434b,7);
    }
    if(a)wingLights12.push(p)
   }
  }
  const seam=0x50575e;
  for(let i=0;i<tip;i++){
   for(let k=1;k<split.length;k++){
    let a=split[k-1],b=split[k];
    for(let t of [-1,1]){
     let m=k<=6?material(0xbbc3c8,-.39):k===7?0x898e93:k<=10?0xd6d9d7:
      k===11||k===23||k===26&&i<7?0x5d656c:k<=13?0xc3c7c8:k<=19?0x939b9f:
      k<=22?0xb6bcbf:k<26?0xc5cacf:0xadb5b8;
     if(t<0&&k>11&&k<20)m=0xabb5c0;
     curved(foil(i,a,t),foil(i,b,t),foil(i+1,b,t),foil(i+1,a,t),[normal(i,a,t),normal(i,b,t),normal(i+1,b,t),normal(i+1,a,t)],m);
     if(t===1&&i>0&&(a<.12||b>.552))bar(top(i,a),top(i,b),.014,.009,material(0x848e95,-1.82));
    }
    if(i===tip-1)quad(foil(tip,a,1),foil(tip,b,1),foil(tip,b,-1),foil(tip,a,-1),alu);
   }
   quad(foil(i,1,1),foil(i,1,-1),foil(i+1,1,-1),foil(i+1,1,1),0x666c71);
   for(let f of [.145,.533,.656,.742,.955]){
    bar(top(i,f),top(i+1,f),.015,.009,material(f===.533?0x83888a:0x8e9599,-1.82))
   }
   if(i>0){
    let splitP=(f,t=.5)=>lerp(top(i,f),top(i+1,f),t);
    for(let f of [.153,.549,.754])for(let j=0;j<6;j++){
     let h=splitP(f,(j+.5)/6);box(...h,.026,.006,.029,material(0x838b8c,-1.82))
    }
    for(let t of [.128,.853]){
     bar(splitP(.679,t),splitP(.743,t),.096,.027,0x767e80);
     bar(splitP(.774,t),splitP(.816,t),.064,.029,0x919799)
    }
    if(i<7)bar(splitP(.553),splitP(.74),.021,.018,0x687078);
    let h=splitP(.607);ellip(h,[.146,.021,.089],0x929a9f,10,1,4);
    if(i<5)for(let f of [.262,.452]){bar(splitP(f,.29),splitP(f,.7),.028,.029,0x666f76)}
   }
  }
  // Fairings taper aft below each flap track.
  for(let i of [2,4,6,8]){
   let b=foil(i,.777,-1),len=i===2?4.95:i===8?2.94:4.15,scale=i===8?.68:1;
   let outline=[[-.49,.016,.001],[-.42,.105,-.032],[-.21,.207,-.097],[.051,.234,-.134],[.298,.183,-.172],[.475,.079,-.211],[.527,.018,-.219]];
   for(let k=1;k<outline.length;k++){
    const to=([z,r,y])=>add(b,[0,scale*y,z*len]);
    let l=outline[k-1],r=outline[k];
    roundRod(to(l),to(r),l[1]*scale,k===4?0x77838d:0xb4bec2,16,r[1]*scale,true)
   }
  }
  // The lower fence sits at the forward portion of the chord and is
  // substantially smaller than the swept upper winglet.
  const fences=[
    [[25.196,1.433,41.035,43.204,.091],[25.284,1.564,41.149,43.185,.087],
     [25.353,1.756,41.352,43.255,.081],[25.583,2.561,42.157,43.62,.064],
     [25.861,3.57,43.166,44.047,.046],[25.892,3.708,43.313,44.109,.038],
     [25.9,3.737,43.379,44.087,.025]],
    [[25.179,1.54,41.091,42.284,.079],[25.272,1.416,41.20,42.238,.064],
     [25.37,1.162,41.442,42.183,.048],[25.526,.82,41.786,42.115,.026],
     [25.541,.772,41.847,42.102,.023],[25.543,.762,41.879,42.071,.013]]
  ];
  for(let [dir,profiles] of fences.entries()){
    const winglet=(j,q,v,d=0)=>{
     const [x,y,z,w,r]=profiles[j];
     return at(s*(x+v*(r*thickness7(q)+d)+(q-.38)*(.019-.008*j)),y,mix(z,w,q))
    };
    const coat=(i,j,v,q)=>q<=.047?metal:q===.063?0x8f969c:i===0?0xc3c8c8:q>=.986?0xb9bfc4:dir?0xd2d5d4:0xe8eae7;
    buildFoil(profiles,winglet,coat,0xc3c8cb);
    for(let v of [-1,1]){
     let strip=(k,u,d)=>winglet(k,u,v,d);
     for(let k of [1,profiles.length-2]){
      panelLine(t=>strip(k,t,.003),20,.0043,0x878d99);
      for(let j=0;j<6;j++)ellip(strip(k,.17+j*.134,.007),[.004,.007,.007],0x495460,6,1,3)
     }
     if(!dir)for(let k=1;k<profiles.length-1;k++){
      bar(strip(k,.688,.003),strip(k+1,.688,.003),.006,.006,0xabb3b7)
     }
    }
    if(!dir)for(let k of [3,5])staticWick(winglet(k,.986,0),.196)
  }
  // Blended tip shoe, optical cover and navigation lamp.
  const shoe=[[40.995,.018,.023],[41.04,.103,.066],[41.148,.132,.081],[41.322,.159,.095],[41.613,.15,.095],
    [42.266,.128,.079],[42.938,.096,.062],[43.204,.046,.033],[43.273,.02,.019]];
  const tipRing=(i,j)=>{
    let [z,r,b]=shoe[i],a=PI*j/9;
    return at(s*(25.212+cos(a)*r),1.515+sin(a)*b,z)
  };
  for(let i=1;i<shoe.length;i++)for(let j=0;j<18;j++){
   let m=i<3?0x323e44:i===3?metal:i===4?0x949da1:i===7?0x777b84:0xc9cdcf;
   quad(tipRing(i-1,j),tipRing(i-1,j+1),tipRing(i,j+1),tipRing(i,j),m)
  }
  let pos=at(s*25.288,1.527,41.064);
  ellip(pos,[.093,.061,.125],glow(s<0?0xf62216:0x00ffa7),18,1,9);
  ellip(at(s*25.249,1.51,43.241),[.064,.039,.064],0xe2e4e2,12);
  for(let x of [22.73,23.34,23.91,24.49]){
    let i=x<23.39?8:9,f=(x-plan[i][0])/(plan[i+1][0]-plan[i][0]);
    staticWick(lerp(foil(i,1,0),foil(i+1,1,0),f))
  }

  // Pylon spine and aerodynamic cheek panels from the fan case to the front spar.
  const spine=[[23.542,-1.303,-1.462,.038],[23.978,-1.147,-1.571,.19],[24.925,-.973,-1.821,.258],
    [26.59,-.815,-1.939,.287],[27.948,-.664,-1.816,.294],[28.912,-.561,-1.627,.254],[30.903,-.485,-1.28,.147],[32.681,-.647,-.991,.028]];

  function py(i,j){let [z,u,v,r]=spine[i],w=cos(j*PI/8),h=sin(j*PI/8);
   return at(s*8.91+Math.sign(w)*abs(w)**.62*r,(u+v)*.5+Math.sign(h)*abs(h)**.5*(u-v)*.499,z)}
  for(let i=1;i<spine.length;i++)for(let j=0;j<16;j++){
   quad(py(i-1,j),py(i,j),py(i,j+1),py(i-1,j+1),j===0||j===7?0x96a0aa:0xc4c8ca);
   if(i>1&&i<6)bar(py(i,j),py(i,j+1),.011,.011,0x79828e)
  }
  for(let t of [-1,1]){
   let u=at(s*8.91+t*.25,-1.174,25.33);
   box(...u,.016,.186,.386,0x777d83);box(...add(u,[t*.011,0,0]),.015,.145,.341,0xbfc5c8);
   for(let k=0;k<6;k++)box(...add(u,[t*.022,-.035,-.115+.041*k]),.012,.067,.018,0x454d55)
  }
  turbofan(s*8.91,-2.662,23.078,false);
  group='outer';
  // The tailplane pivots on a shaped cuff instead of piercing the aft body.
  const stabilizer=[
   [1.02,.434,49.863,56.224,.335],[1.79,.546,50.454,56.492,.321],
   [2.31,.643,50.853,56.65,.296],[2.846,.751,51.254,56.808,.278],
   [4.349,1.044,52.427,57.273,.225],[5.972,1.37,53.701,57.76,.182],
   [7.523,1.677,54.908,58.222,.139],[8.545,1.887,55.714,58.53,.109],
   [8.878,1.95,55.981,58.623,.098],[8.986,1.97,56.137,58.641,.081],
   [9.01,1.975,56.208,58.598,.046]
  ];
  const stab=(i,q,t,h=0)=>{
    const [x,y,z,w,r]=stabilizer[i];
    return at(s*x,y+t*(r*thickness7(q)+h)+(q-.35)*.022*(w-z),mix(z,w,q))
  };
  buildFoil(stabilizer,stab,(i,j,v,q)=>q<=.047?metal:q===.063?0x999fa6:
    q===.727&&i>0&&i<8?darkSeam:q>.727?0xbdc3c5:q<.215?0xdce1e3:0xc5cccf,0xa6afb6);
  for(let v of [-1,1]){
    const mark=(i,q,p=.003)=>stab(i,q,v,p);
    for(let i=2;i<=8;i++){
     for(let [a,b] of [[0,.11],[.11,.72],[.72,1]]){
      if(a===.11&&i!==8&&i!==2)continue;
      panelLine(t=>mark(i,mix(a,b,t)),a===0?8:11,a>.71&&[2,5,8].includes(i)?.009:.004,a>.71?0x535f66:0x8f999c)
     }
     if(i<8){
      let q=mark(i,.72);
      ellip(q,[.041,.026,.127],0x8f9698,8,1,5);
      bar(mark(i,.216),mark(i+1,.216),.011,.007,0x8e999e)
     }
    }
    for(let i of [4,5,6]){
     let p=mark(i,.83,.006);ellip(p,[.084,.012,.063],0xa0a9b1,9,1,4)
    }
  }
  for(let i of [6,7,8])staticWick(stab(i,.999,0),.219);
  // Sculpt the stabilizer seal to the changing width of the tail.
  const cuff=(a,dist=0)=>{
    let c=cos(a),h=sin(a),z=53.619-3.138*c;
    let y=.646-.041*c+.701*h*(.99+.28*c);
    return skinY(s,z,y,.038+dist)
  }
  const cuffIn=a=>{let z=53.604-2.854*cos(a),y=.655-.048*cos(a)+.379*sin(a)*(1+.225*cos(a));
    let p=skinY(s,z,y,.11);p[0]=s*max(2.117-.097*(z-50.75),abs(p[0]));return p};
  for(let j=0;j<48;j++){
    let a=2*PI*j/48,b=2*PI*(j+1)/48;
    quad(cuff(a,-.109),cuff(b,-.109),cuff(b),cuff(a),0x372457);
    quad(cuff(a),cuff(b),cuffIn(b),cuffIn(a),0x482080);
    quad(cuffIn(a),cuffIn(b),at(1.3*s,.651,53.75),at(1.3*s,.651,53.75),0x939ca3);
    roundRod(cuffIn(a),cuffIn(b),.018,0xb1b7bd,6,.018,true)
  }
 } // wings, left and right

 // Upper fin has two independently lined rudder sections. The trailing edge
 // sweeps aft, above a separate torque-box fairing over the engine nozzle.
 const finSt=[
   [5.787,50.629,57.23,.409],[5.985,51.112,57.40,.382],[6.281,51.492,57.53,.353],
   [6.711,51.931,57.743,.324],[7.667,52.887,58.183,.289],[8.807,54.041,58.719,.253],
   [9.303,54.541,58.956,.236],[10.20,55.44,59.378,.205],[11.472,56.722,59.96,.16],
   [12.189,57.437,60.30,.128],[12.368,57.631,60.388,.119],[12.406,57.729,60.38,.089]
  ];
 const finPt=(i,q,s,d=0)=>{
   const [y,z,w,r]=finSt[i];
   return at(s*(thickness7(q)*r+d+.008*q),y,mix(z,w,q))
 };
 buildFoil(finSt,finPt,(i,j,v,q)=>q<=.021?metal:q===.034?0x6c6f89:q===.727&&i>=2&&i<10?0x151425:
   q>.727?0x42187e:q===.861?0x260e4b:0x45197e,0x46197b);
 // Engine pylon and upper aft fairing. Elliptical section ends flatten into a cutoff.
 const support=[[1.748,48.688,56.223,.607],[2.034,48.872,56.344,.585],[2.359,48.948,56.46,.58],[2.684,49.037,56.356,.562],
   [2.959,49.084,56.369,.554],[3.111,49.07,56.53,.567],[3.194,49.021,56.678,.602],[3.257,48.992,56.711,.604]];
 const mount=(i,q,s)=>{
   let [y,z,w,r]=support[i];
   return at(s*(.031*q+r*thickness7(q)),y,mix(z,w,q))
 };
 buildFoil(support,mount,(i,j,v,q)=>i===2&&q<=.021?0xa7abb2:purple,purple);
 const topCowl=[
   [50.808,5.946,5.792,.036],[51.405,6.069,5.792,.333],[52.65,6.184,5.792,.497],
   [54.47,6.236,5.792,.528],[56.682,6.211,5.792,.481],[57.659,6.165,5.154,.432],
   [58.517,6.074,5.061,.402],[59.969,5.891,4.951,.304],[61.268,5.704,4.814,.185],
   [61.482,5.658,4.821,.154],[61.527,5.627,4.857,.124]
 ];
 const cowl=(i,t)=>{
   const [z,a,b,w]=topCowl[i],h=cos(t),v=sin(t);
   let x=Math.sign(h)*abs(h)**.62*w,y=mix(b,a,.5+.5*Math.sign(v)*abs(v)**.5);
   return at(x,y,z)
 };
 for(let i=1;i<topCowl.length;i++)for(let j=0;j<32;j++){
  const n=(i,a)=>unit(cross(sub(cowl(i,a+.004),cowl(i,a-.004)),sub(cowl(min(i+1,topCowl.length-1),a),cowl(max(i-1,0),a))));
  let a=j*PI/16,b=(j+1)*PI/16;
  curved(cowl(i-1,a),cowl(i-1,b),cowl(i,b),cowl(i,a),[n(i-1,a),n(i-1,b),n(i,b),n(i,a)],j>=16&&i>6?0x2c2542:purple);
  if(i===topCowl.length-1)quad(cowl(i,a),cowl(i,b),at(0,5.211,61.527),at(0,5.211,61.527),0x28163c)
 }
 for(let s of [-1,1]){
  for(let i of [3,4,6,8,9,10]){
    const atQ=q=>finPt(i,q,s,.004);
    panelLine(t=>atQ(.021+.966*t),27,i===6||i===10?.008:.004,0x301658);
    if(i===6||i===10)bar(atQ(.718),atQ(1),.018,.023,0x170d27);
    if(i!==10){
      let p=atQ(.73);ellip(p,[.034,.064,.125],0x341758,10,1,5);
      ellip(add(p,[.027*s,.005,0]),[.014,.022,.048],0x9d9aa7,8,1,4)
    }
    if(s<0&&i!==10)staticWick(finPt(i,.999,0),.203)
  }
  for(let i=3;i<10;i++){
    for(let q of [.052,.272,.685,.846])bar(finPt(i,q,s,.006),finPt(i+1,q,s,.006),.007,.008,0x331256)
  }
  for(let j of [4,5,6,7,8]){
    let a=s>0?0:PI;panelLine(t=>cowl(j,a-.99+1.98*t),14,.009,0x271635)
  }
  for(let j of [.18,.418,.66,.893])bar(mount(2,j,s),mount(6,j,s),.011,.011,0x2e1057);
 }

 // Aft pressure cone ends in a narrow, blunt stern. Exhaust is recessed in
 // the end face and the surrounding rim is aligned to the actual loft.
 const rear=(a,t=1)=>at(.306*cos(a)*t,1.036+.794*sin(a)*t,58.63);
 for(let j=0;j<144;j++){
   let a=j*PI/72,b=(j+1)*PI/72;
   const end=t=>at(0,1.036,58.631);
   quad(rear(a),rear(b),end(0),end(0),purple);
   if(j%3===0)roundRod(rear(a),rear(a+PI/24),.016,0x351757,5,.016,true)
 }
 for(let [z,r,Z1,R1,m] of [[58.61,.219,58.734,.197,0x505263],[58.734,.197,58.752,.163,0xa2abb9],[58.752,.163,58.636,.154,0x262130]])roundRod(at(0,1.195,z),at(0,1.195,Z1),r,m,32,R1,true);
 roundRod(at(0,1.195,58.65),at(0,1.195,58.655),.164,0x090810,28);
 for(let i=-1;i<=1;i++)box(0,.722+.083*i,27.845,.248,.036,.031,0x271b37);
 turbofan(0,4.52,47.74,true);
 // Fillets tangent to the inlet barrel fade out into the fin and pylon.
 for(let s of [-1,1])for(let high of [true,false]){
   let endpoint=high?57.53:56.4,start=high?51.204:49.06;
   function saddle(u,v){
     let z=mix(start,endpoint,u),g=sqrt(max(0,sin(u*PI))),vert=high?1:-1;
     let r=ductRadius(z),w=(high?.345:.571)*thickness7(u)+.012;
     let x=w+(.018+.432*g)*v;
     let y=4.52+vert*(sqrt(max(0,r*r-x*x))+.346*g*(1-v)**2-.008);
     return at(s*x,y,z)
   }
   let normal=(u,v)=>unit(cross(sub(saddle(min(u+.002,1),v),saddle(max(0,u-.002),v)),sub(saddle(u,v+.002),saddle(u,v-.002))));
   for(let j=1;j<=26;j++)for(let k=1;k<=8;k++){
     let a=(j-1)/26,b=j/26,l=(k-1)/8,h=k/8;
     curved(saddle(a,l),saddle(b,l),saddle(b,h),saddle(a,h),[normal(a,l),normal(b,l),normal(b,h),normal(a,h)],purple)
   }
 }
 for(let s of [-1,1]){
   const nac=(a,z,r=.005)=>at(s*(ductRadius(z)+r)*cos(a),4.52+(ductRadius(z)+r)*sin(a),z);
   for(let z of [48.461,49.081,50.882,51.308,56.421,57.137,57.524]){
     panelLine(t=>nac((t-.5)*2.373,z),35,.006,z<49.3?0x9c9fac:0x391761)
   }
   for(let a of [-.665,.661])panelLine(t=>nac(a,50.58+t*6.289),20,.009,0x2f1457);
   for(let j=0;j<6;j++){
     let p=nac(-.675,51.522+j*.887,.008);
     box(...p,.026,.052,.097,0x281936);box(...add(p,[.011*s,.007,0]),.017,.02,.061,0x85868c)
   }
   for(let j=0;j<7;j++){
     let p=nac(-.465+j*.054,56.657,.009);
     bar(p,add(p,[0,.012,.324]),.019,.012,0x221c39)
   }
 }

 finishHull(at);

 for(let [z,y,h] of [[11.917,3,.188],[30.316,3,.414],[43.857,2.994,.253],[41.09,-2.998,-.26]]){
   ellip(at(0,y,z),[.085,.036,.37],0xb6bbc5,10,1,5);
   for(let s of [-1,1]){
     quad(at(s*.023,y,z-.218),at(s*.012,y+h,z+.113),at(s*.012,y+h,z+.193),at(s*.023,y,z+.22),0xe6e9e6);
     quad(at(s*.023,y,z-.218),at(s*.012,y+h,z+.113),at(0,y+h,z+.113),at(0,y,z-.218),alu)
   }
 }
 ellip(at(0,1.692,58.636),[.079,.068,.086],0x332b42,12);
 ellip(at(0,1.692,58.704),[.052,.044,.037],glow(0xffefdd),12);
 group='outerLamps';for(let [y,z] of [[3.084,23],[-3.042,18.2],[12.428,59.94]])ball(at(0,y,z),[.084,.069,.088],glow(0xff3030),6);
 for(let s of [-1,1])ball(at(s*25.249,1.515,43.273),[.056,.046,.07],glow(0xffffff),6);
 group='deck'
}

