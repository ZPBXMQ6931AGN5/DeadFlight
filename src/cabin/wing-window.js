// The cutout uses the same seven vertices as the liner, including the
// two non-uniform end heights. Close each edge to the actual wall.
const portRibs=Array.from({length:7},(_,i)=>{
 const angle=(i+1)*PI/38;
 return [.34+2.37*cos(angle),.39+2.37*sin(angle)]
});
function portWall(y){
 const i=y>=portRibs[6][1]?6:max(1,portRibs.findIndex(p=>p[1]>=y)),[x0,y0]=portRibs[i-1],[x1,y1]=portRibs[i];
 return mix(x0,x1,(y-y0)/(y1-y0))
}
function portStation(){
 group='freight';
 const z=windowZ,y=windowY,lo=portRibs[0][1],hi=portRibs[6][1];
 const hood=(u,h,d)=>[portWall(h)-d,h,z+u];
 // Give the straight runs their own vertices. Sampling corners alone
 // makes the sides bridge the curve and lets the sky leak around the trim.
 const arc=10,run=18,n=4*(arc+run);
 const outline=(j,w,h,r)=>{
  const q=Math.floor(j/(arc+run))%4,k=j%(arc+run),a=(q+min(1,k/arc))*PI/2;
  const u=(q===0||q===3?1:-1)*(w-r)+r*cos(a),v=(q<2?1:-1)*(h-r)+r*sin(a);
  const f=max(0,k-arc)/run;
  return [u+(q===0?-1:q===2?1:0)*2*(w-r)*f,v+(q===1?-1:q===3?1:0)*2*(h-r)*f]
 };
 const edge=(j,d)=>{
  const [u,t]=outline(j,windowHalf,3,0),k=clamp(t+3,0,6);
  const i=min(5,Math.floor(k));
  return hood(u,mix(portRibs[i][1],portRibs[i+1][1],k-i),d)
 };
 const ring=(j,d,w,h,flat=false)=>{
  const [u,v]=outline(j,w,h,min(.084+max(0,w-.112)*.46,w*.76));
  return flat?[d-portSlope*v,y+v,z+u]:hood(u,y+v,d)
 };
 const rim=[.025,.352,.368],steps=[
  rim,[.032,.333,.35],[.037,.314,.339],[.042,.296,.327],[.061,.279,.307],
  [2.48,.199,.25,true],[2.49,.177,.223,true],[2.506,.151,.202,true],
  [2.517,.141,.192,true],[2.525,.128,.175,true],[2.557,.127,.174,true],
  [portOuter-.059,.118,.168,true],[portOuter-.019,.114,.166,true],[portOuter,.1115,.1655,true]
 ];
 const paint=[0,0x777e81,0xd4d7d1,0x777f80,0xe8e9de,0xc2c7c6,0xefefe7,0x969fa2,0x303739,0x777b7b,0x22272b,0x5f686e,0xb3b8b5,0x181f28];
 // Project the liner grain in wall coordinates (no pinching at the
 // corners). Use one uninterrupted patch clear of ribs and fasteners.
 const [tx,ty]=tiles.liner06;
 const uv=p=>[(tx+192+(p[2]-z)*88)/2048,(ty+351-(p[1]-y)*137)/2048];
 const skin=(a,b,c,d)=>{
  const data=geom[group],base=data.length;
  quad(a,b,c,d,0xf6f6ef);
  for(const [i,p] of [a,b,c,a,c,d].entries()){
   const offset=base+12*i,[u,v]=uv(p);
   data[offset+10]=u;data[offset+11]=v;
   const normal=unit([.34-p[0],.39-p[1],0]);
   for(let k=0;k<3;k++)data[offset+3+k]=normal[k]
  }
 };
 for(let j=0;j<n;j++){
  const k=(j+1)%n,a=edge(j,.016),b=edge(k,.016);
  if(hypot(...sub(a,b))>.00001)quad(edge(j,0),edge(k,0),b,a,0x666d6e);
  // Subdivide the broad surround so its fasteners and handles seat
  // on the skin even at the shoulder of the fuselage.
  const path=(p,q,t)=>hood(mix(p[2],q[2],t)-z,mix(p[1],q[1],t),mix(.016,rim[0],t));
  const c=ring(j,...rim),d=ring(k,...rim);
  for(let i=0;i<4;i++)skin(path(a,c,i/4),path(b,d,i/4),path(b,d,(i+1)/4),path(a,c,(i+1)/4));
  let p=c,q=d;
  for(let i=1;i<steps.length;i++){
   const h=ring(j,...steps[i]),r=ring(k,...steps[i]);
   quad(p,q,r,h,paint[i]);p=h;q=r
  }
  if(j%7===0){
   const bolt=ring(j,.061,.279,.307);
   roundRod(bolt,add(bolt,[-.005,-.001,0]),.0054,0x6d7173,7,.004)
  }
 }
 const trim=0x798285,anodized=material(0xb8bdbb,-.44);
 for(const s of [-1,1]){
  const u=s*windowHalf;
  for(let i=0;i<6;i++){
   const a=portRibs[i][1],b=portRibs[i+1][1];
   bar(hood(u,a,.015),hood(u,b,.015),.027,.038,trim);
   const bolt=hood(u,(a+b)/2,.031);
   roundRod(bolt,add(bolt,[-.004,-.001,0]),.0056,0x4e555b,8)
  }
  // Grab rails return to the moulding, with a collar at either end.
  const h=[.834,.972,1.16,1.342,1.438];
  const grip=h.map(y=>hood(s*.468,y,.111));
  for(let i=0;i<h.length-1;i++)roundRod(grip[i],grip[i+1],.015,anodized,12);
  for(const i of [0,h.length-1]){
   const p=grip[i],q=hood(s*.468,h[i],.011),r=hood(s*.468,h[i],.046);
   roundRod(q,r,.038,trim,16,.03);roundRod(r,p,.019,anodized,12,.015);
   ball(p,[.015,.015,.015],anodized,10)
  }
 }
 for(const h of [lo,hi])box(portWall(h)-.016,h,z,.044,.03,1.265,trim);
 function placard(u,h,w,height,tile,light){
  const v=unit([portWall(h+.02)-portWall(h-.02),.04,0]),n=cross(Z,v);
  const p=hood(u,h,.034);
  bezel(p,w+.012,height+.012,.021,.005,0x343d41,Z,v,n);
  face(add(p,mul(n,.001)),w,height,tile,Z,v,light)
 }
 placard(0,1.578,.554,.05,'view11',.22);
 placard(-.208,.682,.162,.091,'rings11',.37);
 hit('port',2.518,y,z,.197,.929,1.132,'hold')
}

function throughPort(){
 gl.uniform1f(unif.outside,3);gl.uniform1f(unif.flip,0);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,hullTex);gl.uniform1f(unif.deploy,0);
 gl.uniform3fv(unif.off,[0,hull14.floor,offset14]);gl.uniform3fv(unif.hub,[8.91,-2.662,0]);
 for(let id of ['outerStar','outerFan3']){
  gl.uniform1f(unif.spin,id==='outerStar'?0:1+(clock*(pref.low?.31:2.748))%(PI*2));
  gl.bindBuffer(gl.ARRAY_BUFFER,buf[id][0]);for(let i=0;i<4;i++)gl.vertexAttribPointer(i,[3,3,4,2][i],gl.FLOAT,false,48,[0,12,24,40][i]);gl.drawArrays(gl.TRIANGLES,0,buf[id][1])
 }
 gl.uniform1f(unif.spin,0);gl.uniform1f(unif.outside,0);gl.uniform3fv(unif.off,ZERO);gl.bindTexture(gl.TEXTURE_2D,tex)
}
