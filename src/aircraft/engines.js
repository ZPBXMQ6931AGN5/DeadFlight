// Long #2 intake fairing. The color break follows the curved lip of the intake.
// Cylindrical lettering uses the same vertices and normals as the nacelle.
function ductRadius(z){
 const p=clamp((z-48.135)/8.562);
 return 1.43+.019*p+.058*sin(PI*p)**2+.027*sin(PI*p)
}
function longDuct(c,h0,h1){
  const ar=geom[group];
  function ductPoint(s,a,k,white=false){
   let w=49.997+1.198*sin(a),length=[47.74+h0,48.495,w,51.531,56.62,47.74+h1];
   let idx=min(4,Math.floor(k)),z=mix(length[idx],length[idx+1],k-idx);
   let r=ductRadius(z),ds=(ductRadius(z-.01)-ductRadius(z+.01))/.02;
   let p=add(c,[s*r*cos(a),r*sin(a),z-47.74]),n=unit([s*cos(a),sin(a),ds]);
   let f=clamp((z-51.531)/5.089),v=clamp(.5-sin(a)*.899);
   return [...p,...n,...(white?color(0xf1f3f4):[1,1,1,0]),white?-1:(4+(s<0?f:1-f)*633)/2048,white?-1:(805+210*v)/1024]
  }
  for(let s of [-1,1])for(let j=0;j<48;j++){
   let a=(j/48-.5)*PI,b=((j+1)/48-.5)*PI;
   for(let i=0;i<5;i++){
     let count=[1,4,4,8,2][i];
     for(let k=0;k<count;k++){
       let u=i+k/count,v=i+(k+1)/count;
       let A=ductPoint(s,a,u,i<2),B=ductPoint(s,a,v,i<2),C=ductPoint(s,b,v,i<2),D=ductPoint(s,b,u,i<2);
       ar.push(...A,...B,...C,...A,...C,...D)
     }
   }
  }
}
function turbofan(x,y,z,tail=false){
 let c=[x,y,z-30.8],d=tail?7.827:0,at=(a,r,h)=>add(c,[r*cos(a),r*sin(a),h]);
 let ring=(r,h,R,H,mat)=>roundRod(at(0,0,h),at(0,0,H),r,mat,tail?96:72,R,true);
 let chrome=0xb6c3cf,dark=0x303341,skin=tail?0x431879:0xf5f6f8;
 let profile=[
  [1.185,.87+d,dark],[1.197,.32,0x2b3040],[1.208,.27,0x171e29],[1.222,.058,0x757e89],
  [1.25,.001,chrome],[1.30,-.016,0xf6f5f3],[1.344,.002,chrome],[1.381,.06,0x989fa5],[1.409,.176,chrome],[1.413,.194,dark],
  [1.43,.395,tail?0xf1f3f4:skin],[1.449,1.13+d,skin],[1.449,1.155+d,tail?0x32145d:0x535663],[1.446,1.194+d,tail?0x471a80:0x9998a4],[1.45,1.54+d,skin],[1.454,1.57+d,tail?0x311357:0x777885],
  [1.45,1.87+d,skin],[1.396,2.84+d,skin],[1.394,2.87+d,tail?0x301259:0xaab0b7],[1.33,3.48+d,skin],
  [1.305,3.56+d,chrome],[1.27,3.57+d,0x777a85],[1.228,3.13+d,0x20222b],[.991,3.131+d,0x111219],
  [.968,3.73+d,0x575865],[.941,3.79+d,0xa9a69d],[.938,3.88+d,0x363747],[.894,4.22+d,0x696878],
  [.883,4.256+d,0x3a3a45],[.825,4.678+d,0x989599],[.826,4.736+d,0x53535f],
  [.731,5.11+d,0x9d9ba2],[.704,5.129+d,0x4e4d4e],[.652,4.67+d,0x16161b],[.5,4.68+d,0x08090f],
  [.46,5.01+d,0x44444c],[.395,5.27+d,0x605d62],[.382,5.29+d,0x373744],[.155,5.925+d,0x636168],[.05,6.032+d,0x31303a],[.01,6.033+d,0x21232a]];
// Smooth barrel joins and separate brushed alloy, ceramic and acoustic surfaces.
  const normal=(j,t)=>{
   let a=profile[max(0,j-1)],b=profile[min(profile.length-1,j+1)];
   return unit([(b[1]-a[1])*cos(t),(b[1]-a[1])*sin(t),a[0]-b[0]])
  };
  let n=tail?96:72;
  for(let j=1;j<profile.length;j++){
   let [r,h]=profile[j-1],[R,H,m]=profile[j];
   let coat=(m===chrome||j===5||j>21&&m!==dark)?material(m,-.39):m;
   if(tail&&j===11){longDuct(c,h,H);continue}
   if(j>=19||j===2||j===9||j===12||j===15){ring(r,h,R,H,coat);continue}
   for(let l=0;l<n;l++){
    let t=l*PI*2/n,u=(l+1)*PI*2/n;
    curved(at(t,r,h),at(u,r,h),at(u,R,H),at(t,R,H),[normal(j-1,t),normal(j-1,u),normal(j,u),normal(j,t)],coat)
   }
  }
  if(!tail){
   for(let side of [-1,1]){
    function decal(j,x0,x1,a0,a1,rect){
     const [x,y,w,h]=rect,N=16,K=8;
     const pt=(k,i)=>{
      let f=i/K,t=(a0+(a1-a0)*f),l=mix(x0,x1,side<0?k/N:1-k/N);
      let a=side>0?t:PI-t;
      let rad=(j?mix(1.451,1.403,clamp((l-1.87)/.97)):l<1.13?mix(1.43,1.449,clamp((l-.395)/.735)):l<1.87?1.455:mix(1.451,1.398,clamp((l-1.87)/.97)))+.009;
      return [...at(a,rad,l),cos(a),sin(a),j?.058:-.014,1,1,1,0,(x+w*k/N)/4096,(y+h*(1-f))/2048]
     };
     let ar=geom[group];for(let k=0;k<N;k++)for(let i=0;i<K;i++){
      let a=pt(k,i),b=pt(k+1,i),d=pt(k,i+1),e=pt(k+1,i+1);ar.push(...a,...b,...e,...a,...e,...d)
     }
    }
    decal(0,1.187,2.978,-.276,.251,[1404,1608,1011,426]);
    decal(1,2.281,2.614,-.448,-.357,[2445,1626,1012,362]);
    for(let j=0;j<5;j++){
     let a=side>0?-.711:PI+.711;
     let C=at(a,1.45,.5+j*.202);
     box(...C,.048,.065,.109,0x636e7a);box(...add(C,[side*.025,0,0]),.017,.034,.083,0xb7bec0)
    }
    for(let i=0;i<4;i++){
     let a=side>0?-.96:PI+.96,p=at(a,1.414,2.054+i*.133);
     box(...p,.073,.069,.055,0x505760)
    }
   }
   ring(1.438,.41,1.44,.432,0xad343e);ring(1.449,1.134,1.451,1.153,0x373e4a)
  }
  for(let k=0;k<48;k++){
   let a=k*PI/24;
   bar(at(a,1.198,.292),at(a,1.191,.764),.007,.007,0x484f56);
   for(let h of [3.862,4.248]){let l=h+d,rad=h<4?.942:.882;
    bar(at(a,rad,l-.054),at(a,rad-.004,l+.022),.016,.018,0x373c43)}
  }
 for(let k=0;k<12;k++){
  let a=k*PI/6;
  bar(at(a,1.43,.405+d),at(a,1.454,1.565+d),.012,.012,tail?0x35165e:0x9395a6);
  bar(at(a,1.45,1.874+d),at(a,1.393,2.843+d),.012,.012,tail?0x301354:0x898893);
  for(let j=0;j<4;j++)bar(at(a+j*.029,1.451,1.59+d),at(a+j*.029,1.452,1.75+d),.013,.017,tail?0x1d122e:0x50535a)
 }
 if(!tail)for(let s of [-1,1]){
  let a=s===1?0:PI;
  bar(at(a,1.44,.558),at(a,1.44,1.46),.011,.011,0x6a7680);
  for(let k=0;k<5;k++){let h=2.0+k*.083;bar(at(a+s*.375,1.466-.055*(h-1.87),h),at(a+s*.433,1.466-.055*(h-1.87),h+.01),.016,.024,0x272a36)}
  box(x+1.435*s,y+.05,z-29.73,.039,.131,.133,0x777b88);
  box(x+1.457*s,y+.05,z-29.73,.009,.087,.094,0xc95e39)
 }
 if(tail){
   for(let j=0;j<9;j++)ring(1.195-j*.001,.84+j*.855,1.195-j*.001,.867+j*.855,0x454854);
   c[2]+=d;
  }
  roundRod(at(0,0,.99),at(0,0,1.002),1.25,0x060810,48);
 group=tail?'outerFan2':x<0?'outerFan1':'outerFan3';
 for(let k=0;k<38;k++){
  let t=k*PI/19;
  let pt=(i,j)=>{let f=i/5;return at(t+.37*f*f-.12*f+j*.135,.238+f*.94,.67+.09*f+j*(.12-.084*f))};
  for(let h=0;h<5;h++){
   quad(pt(h,0),pt(h,1),pt(h+1,1),pt(h+1,0),material(0x31373d,-.39));
   quad(pt(h,-.096),pt(h,.022),pt(h+1,.022),pt(h+1,-.096),material(0x8f979d,-.4))
  }
 }
const spinner=[[.315,.824],[.323,.61],[.305,.516],[.278,.433],[.236,.339],[.192,.259],[.132,.196],[.078,.157],[.012,.129]];
 for(let i=1;i<spinner.length;i++){
   const [r,h]=spinner[i-1],[q,j]=spinner[i];ring(r,h,q,j,i<=2?0x444c53:0x282c33)
 }
 const nose=(r)=>{
   let i=1;while(i<spinner.length-1&&spinner[i][0]>r)i++;
   let [a,b]=spinner[i-1],[u,v]=spinner[i];return mix(b,v,(r-a)/(u-a))-.004
 };
 function spiral(k,edge){
  let f=k/68,r=.016+f*.237+edge*(.034-.012*f);return at(f*8.93,r,nose(r))
 }
 for(let i=0;i<68;i++)quad(spiral(i,0),spiral(i+1,0),spiral(i+1,1),spiral(i,1),0xe8dfcc);
 roundRod(at(0,0,.132),at(0,0,.124),.023,0xc4c1b3,16);

 group='outer'
}
