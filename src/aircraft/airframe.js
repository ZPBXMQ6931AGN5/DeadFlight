function buildAirframe(){
 group='outer';
 wingLights12.length=0;
 let purple=0x421674,alu=0xb1bfca,pearl=0xf5f6f9,charcoal=0x252838,edge=0x868e9e;
 const at=(x,y,z)=>[x,y,z-hull14.datum];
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
 const panelLine=(fn,steps,r,material)=>{let p=fn(0);for(let i=1;i<=steps;i++){let q=fn(i/steps);roundRod(p,q,r,material,6,r,true);p=q}};
 const bodyPoint=(s,z,y,p)=>{
   const rec=station(z),[w,t,b,h]=rec;
   return skin(s,z,Math.asin(clamp((y-h)/(y>=h?t-h:h-b),-1,1)),p,rec)
 };
 const nose=blendedNose17(at,bodyPoint,panelLine);
 const {loft,noseXYZ,noseNormal,joinZ,R}=nose;
 // Invert the loft once per station and waterline. Port / starboard and
 // concentric gaskets share the same solution. Use the original bisection near
 // the sloping radome. On the shoulder solve both coordinates simultaneously.
 const noseCache=new Map();
 function projectFitting(s,z,y,pad){
  let id=z.toFixed(6)+'/'+y.toFixed(6),v=noseCache.get(id);
  if(!v){
   let j=clamp(36+Math.asin(clamp(y/R,-1,1))*72/PI,0,72),q=clamp(3.6+(z-4)*.72,0,7);
   let ok=false;
   for(let k=0;k<6;k++){
    let a=loft(q,j),dz=z-a[2],dy=y-a[1];
    if(abs(dz)+abs(dy)<.000008){ok=true;break}
    let e=q>6.99?-.001:.001,b=sub(loft(q+e,j),a),c=sub(loft(q,j+.001),a);
    let det=b[2]*c[1]-b[1]*c[2];
    if(abs(det)<1e-10)break;
    q=clamp(q+e*(dz*c[1]-dy*c[2])/det,0,7);
    j=clamp(j+.001*(dy*b[2]-dz*b[1])/det,0,72)
   }
   if(!ok)for(let k=0;k<4;k++){
    let l=0,r=7;
    for(let i=0;i<16;i++){q=(l+r)*.5;if(loft(q,j)[2]<z)l=q;else r=q}
    let a=0,b=72;
    for(let i=0;i<17;i++){j=(a+b)*.5;if(loft(q,j)[1]<y)a=j;else b=j}
   }
   v=[noseXYZ(1,q,j),noseNormal(1,q,j)];noseCache.set(id,v)
  }
  const p=add(v[0],mul(v[1],pad));p[0]*=s;return p
 }
 const skinY=(s,z,y,p=.02)=>z<joinZ?projectFitting(s,z,y,p):bodyPoint(s,z,y,p);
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
  nose.append(s,sections,arr);
  // Trace every contour on the curved cheek and tapered tail.
  function glazing(z,y,w,h,closed){
    const n=32;
    function ring(r,depth){
     return Array.from({length:n},(_,j)=>{
      let [u,v]=portArc12(j,n,w+r,h+r,w*.78+r);
      return skinY(s,z+u,y+v,depth)
     })
    }
    const outer=ring(.024,.011),trim=ring(.011,.021),lip=ring(0,.017);
    const center=skinY(s,z,y,.016);
    for(let j=0;j<n;j++){
     const k=(j+1)%n;
     quad(outer[j],outer[k],trim[k],trim[j],0x9299a0);
     quad(trim[j],trim[k],lip[k],lip[j],0x252b39);
     quad(lip[j],lip[k],center,center,closed?material(0x99938d,-1.75):material(0x132034,-2.14))
    }
  }
  function frame14(at,w,h,r,thickness,paint){
   for(const sign of [-1,1]){
    panelLine(t=>at((t-.5)*(w-2*r),sign*h/2),16,thickness,paint);
    panelLine(t=>at(sign*w/2,(t-.5)*(h-2*r)),22,thickness,paint);
    for(const v of [-1,1])panelLine(t=>at(sign*(w*.5-r+r*cos(t*PI/2)),v*(h*.5-r+r*sin(t*PI/2))),7,thickness,paint)
   }
  }
  function movable14(z,y,w,h,kind){
   const offset=(u,v,p=.012)=>skinY(s,z+u,y+v,p);
   anchors13[kind]=offset(0,0,0);
   // The leaf carries its patch of the livery during decompression.
   const cols=kind==='cargo'?18:8,rows=20,mesh=geom[group]||(geom[group]=[]);
   function vertexAt(i,j){
    let b=(i/rows-.5)*(h-.02),r=.092;
    let round=r-sqrt(max(0,r*r-max(0,abs(b)-h*.5+.01+r)**2));
    let a=(j/cols-.5)*(w-.02-2*round),p=offset(a,b,.008);
    const v=unit(sub(offset(a,b+.002),offset(a,b-.002))),u=unit(sub(offset(a+.002,b),offset(a-.002,b)));
    const n=mul(unit(cross(v,u)),s);
    return [...p,...n,1,1,1,0,.0004+.9992*(s<0?(z+a)/59.3:1-(z+a)/59.3),((s<0?0:400)+.9+398.2*(.5-Math.asin(clamp((y+b)/R,-1,1))/PI))/1024]
   }
   let last;
   for(let i=0;i<=rows;i++){
    const curr=Array.from({length:cols+1},(_,j)=>vertexAt(i,j));
    if(i)for(let j=1;j<=cols;j++){
     let a=last[j-1],b=last[j],c=curr[j],d=curr[j-1];
     mesh.push(...a,...b,...c,...a,...c,...d)
    }
    last=curr
   }
  }
  function entryDoor14(index,move=false){
   const z=hull14.doors[index],w=hull14.widths[index],h=hull14.height,y=exitY14;
   const at=(u,v,p=.015)=>skinY(s,z+u,v+y,p);
   if(move)movable14(z,y,w,h,s>0?'right':'left');
   frame14(at,w,h,.107,.012,material(0x606571,-1.8));
   glazing(z,y+.486,.081,.101,false);
   panelLine(k=>at(-.113+.226*k,-.054,.022),8,.033,0x414858);
   panelLine(k=>at(-.089+.186*k,-.048,.045),8,.016,0xc2c5c4);
   panelLine(k=>at(-.105+.21*k,.092,.019),7,.011,0xb03739);
   for(const q of [-1,1]){
    const u=q*(w/2-.118);
    panelLine(k=>at(u+.119*(k-.5),-.886,.017),5,.016,0x71777e);
    for(let v of [-.59,.67])panelLine(k=>at(u+.067*(k-.5),v),4,.012,0xa1a6ab)
   }
  }
  group=s<0?'outerLeft13':'outerRight13';
  entryDoor14(0,true);
  if(s<0){
   group='outerLeaf13';
   const offset=(u,v,p=.016)=>skinY(s,hull14.cargo+u,leafY14+v,p);
   movable14(hull14.cargo,leafY14,doorW,doorH,'cargo');
   frame14(offset,doorW,doorH,.119,.013,material(0x737881,-1.8));
   for(let j=0;j<10;j++){
    let u=(j/9-.5)*(doorW-.324);
    panelLine(t=>offset(u+(t-.5)*.171,doorH/2,.015),4,.021,0x8e9399);
    panelLine(t=>offset(u+(t-.5)*.098,-doorH/2+.071,.013),4,.013,0x606571)
   }
   panelLine(t=>offset(-1.628,t*.061-.552,.024),5,.044,0x40434a);
   panelLine(t=>offset(-1.629,t*.061-.552,.06),4,.019,0xa2a4ab)
  }else{
   group='outer';
   for(const z of hull14.lower){
    const offset=(u,v,p=.013)=>skinY(s,z+u,v-1.518,p);
    frame14(offset,2.642,1.676,.106,.011,0x707784);
    for(let j=-3;j<=3;j++)panelLine(t=>offset(.357*j+.139*(t-.5),.83),4,.019,0x888d95)
   }
  }
  group='outerPax13';
  for(const {z,closed} of windows13)glazing(z+cabinStart14,windowLine14,.1115,.1655,closed);
  for(let i=1;i<hull14.doors.length;i++)entryDoor14(i);
  // Freighter. A retained mid-fuselage exit is distinct from the two
  // inspection panes. Both sides share the same stations and waterline.
  group='outerCargoDoor';
  entryDoor14(2);
  for(const z of hull14.ports)glazing(z,windowLine14,.1115,.1655,false);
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

