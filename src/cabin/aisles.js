function inSeatArea(z){return z>4.726&&z<45.241&&!(z>16.52&&z<17.58)&&!(z>31.83&&z<32.95)}
function memoryWalk(x,z,old,dx){
 const wall=t=>t<1.36?[-.204,.204]:t<2.29?[-.8,.621]:t<3.164?[-.3,.3]:t<44.47?[-1.866,1.866]:t<46.88?[-1.567,1.567]:[-1.258,1.258];
 let s=x<0?-1:1;
 if(inSeatArea(z)){
  if(!inSeatArea(old)&&abs(abs(x)-aisleX)>.105)z=old;
  else return [s*clamp(s*(x+dx),aisleX-.105,aisleX+.105),z]
 }
 let [l,r]=wall(z);if(x<l-.001||x>r+.001){z=old;[l,r]=wall(old)}
 return [clamp(x+dx,l,r),z]
}
function memoryRoute(a,dt){
 // Traverse a clear cross-aisle before changing lanes or approaching a door.
 let dir=a.z>g.z?1:-1;
 if(!g.open&&(a.z-2.71)*(g.z-2.71)<0){stopGuide();turnTo(focal('door'));return}
 if(!a.aisle)a.aisle=(g.x<-.02?-1:1)*aisleX;
 let far=a.z>4.725,goalX=far?(g.z<4.028||g.z>=45.455?0:a.aisle):g.z>46.835?0:g.z>4.183?a.aisle:0;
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

