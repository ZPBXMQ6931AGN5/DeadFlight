function inSeatArea(z){return z>4.54&&z<exits13[3]-.72&&!exits13.some(d=>abs(z-d)<.56)}
// Shared doorway and two separate walkable lanes. Slide to the edge of an
// opening at walking speed. Never snap across a seat when the lane changes.
function deckBounds17(t){
 // Ease into the offset doorway and the gap behind the pedestal.
 // Walking directly into a corner no longer consumes several whole frames
 // on lateral movement only.
 const a=clamp((t-1.075)/.45),b=clamp((t-1.951)/.587);
 return [mix(mix(-.204,-.334,a),-.066,b),mix(mix(.204,.621,a),.426,b)]
}
function passage17(x,z,old,dx,bounds){
 let [a,b]=bounds(old),[l,r]=bounds(z);
 x=clamp(x,a,b);
 let nx=clamp(x+dx,a,b);
 if(nx>=l&&nx<=r)return [nx,z];
 let target=clamp(nx,l,r);
 if(z<=3.099&&old<=3.099&&z!==old){
  const stride=hypot(z-old,dx),sx=target-x,sz=z-old;
  if(hypot(sx,sz)<=stride+.000001)return [target,z];
  // Project the requested step onto the taper. Clamp again at the
  // interpolated station so the camera remains within the clear corridor.
  const nz=old+sz*stride/hypot(sx,sz),[left,right]=bounds(nz);
  return [clamp(x+dx,left,right),nz]
 }
 if((target-x)*dx<0){
  if((x<l||x>r)&&abs(dx)>abs(z-old)*.65)return [nx,old];
  target=clamp(x,l,r)
 }
 const step=hypot(z-old,dx),side=target-x;
 if(abs(side)>step)return [clamp(x+Math.sign(side)*step,a,b),old];
 return [target,z]
}
function memoryWalk(x,z,old,dx){
 const side=x<-.01||abs(x)<=.01&&dx<0?-1:1;
 function bounds(t){
  if(t<3.1)return deckBounds17(t);
  if(inSeatArea(t)){
   const width=t<20.68?.155:.131;
   return [side*aisleX-width,side*aisleX+width]
  }
  return t<44.47?[-1.866,1.866]:t<46.88?[-1.567,1.567]:[-1.258,1.258]
 }
 return passage17(x,z,old,dx,bounds)
}
function memoryRoute(a,dt){
 // Traverse a clear cross-aisle before changing lanes or approaching a door.
 let dir=a.z>g.z?1:-1;
 if(!g.open&&(a.z-2.71)*(g.z-2.71)<0){stopGuide();turnTo(focal('door'));return}
 if(!a.aisle)a.aisle=(g.x<-.02?-1:1)*aisleX;
 let far=a.z>4.54,goalX=far?(g.z<4.028||g.z>=exits13[3]-.48?0:a.aisle):g.z>46.835?0:g.z>4.183?a.aisle:0;
 let dx=goalX-g.x,dz=a.z-g.z;

 const lat=abs(dx)>.01;
 if(!lat&&abs(dz)<.04){
  movePath=null;if(a.what==='sit'||a.what==='guidedSeat'){shiftSeat(false,a.what==='guidedSeat'?guide:null);return}
  turnTo(focal(a.what));return
 }
 let yaw=dir===1?PI:0;
 cam.y+=wrap(yaw-cam.y)*min(1,dt*7);cam.a=mix(cam.a,-.078,min(1,dt*5));
 if(lat)walk(clamp(dx,-dt*2.44,dt*2.44),0,dt);
 else if(abs(wrap(yaw-cam.y))<.75)walk(0,clamp(dz,-dt*3.55,dt*3.55),dt)
}

