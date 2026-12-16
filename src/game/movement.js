function compartmentWalk(x,z,old,dx){
 if(g.pax)return memoryWalk(x,z,old,dx);
  // Side excursions never bypass a pressure bulkhead or pass through a pallet.
 function bounds(t){
  if(t<2.29)return [t<1.36?-.204:-.8,t<1.36?.204:.621];
  if(t<3.115)return [-.304,.304];

  if(t<4.22)return [-1.564,1.563];
  if(t<7.495){
   let l=lavSlide>.88&&t>5.096&&t<5.68?-1.443:-.448,r=t>4.53&&t<7.107?.548:t>7.11?.29:.46;
   return [l,r]
  }
  if(t>41.279)return [-1.228,1.228];
  if(t>doorZ-1.438&&t<doorZ+1.438)return [-1.425,.192];
  if(abs(t-windowZ)<.795)return [-.192,1.845];
  return [-.192,.192]


 }
 let [l,r]=bounds(z);
 if(x<l-.001||x>r+.001){
  let [u,v]=bounds(old);
  if(x>=u-.001&&x<=v+.001){z=old;l=u;r=v}
 }
 return [clamp(x+dx,l,r),z]
}

function standKey(){
 if(g.up&&g.z>2.52){if(movePath){stopGuide();return}walkTo(g.open?1.55:3.9,g.open?'sit':'door');return}
 shiftSeat(!g.up)
}
function walk(dx,dz,dt){
 let old=g.z,ox=g.x,z=clamp(g.z+dz,1.062,48.045);
 if(!g.open||door<.79){if(old<2.71)z=min(z,2.34);else z=max(z,3.074)}
 let oldX=g.x;[g.x,z]=compartmentWalk(oldX,z,old,dx);g.z=z;
 let len=hypot(g.x-ox,z-old);moving=len>.0001;
 if(moving){steps+=len;if(steps-foot>.705){sound('step');foot=steps}
 if([2.79,4.51,5.78,7.4,10.92,21.68,45.47].some(t=>(old>=t)!==(z>=t))||(ox<-.73)!==(g.x<-.73)||(ox>1.15)!==(g.x>1.15)){updateHUD();gain()}
 if(clock-lastSave>1){save();lastSave=clock}}
 let bob=pref.low?0:sin(steps*8.8)*.019;cam.p=[g.x,walkEye12(g.x,z)+bob,z]
}
function travel(dt){
 if(trial){cam.f=mix(cam.f,zoom,min(1,dt*6));return}
 lavSlide+=clamp((g.aux?.lav?1:0)-lavSlide,-dt*1.9,dt*1.9);
 door+=clamp((g.open?1:0)-door,-dt*1.19,dt*1.19);
 if(shift){let s=shift;s.t+=dt*(pref.low?5:1.16);let u=clamp(s.t),t=u*u*(3-2*u);
 cam.p=lerp(s.cam.p,s.end.p,t);cam.p[1]+=.29*sin(PI*t);cam.a=mix(s.cam.a,s.end.a,t);cam.y=s.cam.y+wrap(s.end.y-s.cam.y)*t;cam.f=mix(s.cam.f,s.end.f,t);
 if(u===1){g.up=s.up;g.x=0;g.z=1.55;cam=s.end;shift=null;save();updateHUD();if(s.after)s.after()}return}
 const k=a=>downKeys[a]?1:0;
 let lr=k('KeyD')-k('KeyA')+joy[0],fb=k('KeyW')-k('KeyS')-joy[1],spin=k('ArrowRight')-k('ArrowLeft'),tilt=k('ArrowUp')-k('ArrowDown');
 if(spin||tilt||lr||fb){stopGuide();hover=null}
 cam.y+=spin*dt*1.82;cam.a=clamp(cam.a+tilt*dt*1.46,-1.51,1.51);
 if(!g.up&&(lr||fb)){shiftSeat(true);return}
 if(g.up){
 if(movePath){
 let a=movePath,d=a.z-g.z,dy=d>0?PI:0;
 if(g.pax){memoryRoute(a,dt);return}
  if(a.what==='port'&&abs(d)<.04&&!g.pax){
  // Align in the clear bay first. Step sideways, then aim at the pane.
  let approach=1.707-g.x;cam.y+=wrap(PI/2-cam.y)*min(1,dt*7);cam.a=mix(cam.a,-.085,min(1,dt*6));
  if(abs(approach)>.004){walk(clamp(approach,-dt*1.99,dt*1.99),d,dt);return}
  movePath=null;turnTo(focal('port'),a.inspect?()=>stationPanel('port'):null,1.298);return
 }
 if(abs(g.x)>.105){walk(-Math.sign(g.x)*min(abs(g.x),dt*2.75),0,dt);return}
 cam.y+=wrap(dy-cam.y)*min(1,dt*7);cam.a=mix(cam.a,-.082,min(1,dt*6));
 if(!g.open&&(a.z-2.71)*(g.z-2.71)<0){stopGuide();turnTo(focal('door'));return}
 if(abs(d)<.04){movePath=null;if(a.what==='sit'||a.what==='guidedSeat'){shiftSeat(false,a.what==='guidedSeat'?guide:null);return}turnTo(focal(a.what));return}
 if(abs(wrap(dy-cam.y))<.7)walk(-g.x*min(1,dt*7),clamp(d,-dt*3.65,dt*3.65),dt)
 }else{let s=dt*((k('ShiftLeft')||k('ShiftRight'))?3.5:1.89)/max(1,hypot(lr,fb));
 walk((sin(cam.y)*fb+cos(cam.y)*lr)*s,(-cos(cam.y)*fb+sin(cam.y)*lr)*s,dt)}
 }
 if(look){let l=look,v=wrap(l.yaw-cam.y),a=l.a-cam.a,k=min(1,dt*(pref.low?30:11));cam.y+=v*k;cam.a+=a*k;if(abs(v)+abs(a)<.012){cam.y=l.yaw;cam.a=l.a;look=null;if(l.end)l.end()}}
 cam.f=mix(cam.f,zoom,min(1,dt*8));cam.y=wrap(cam.y)
}
