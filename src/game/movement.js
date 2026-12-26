// Use the same stations and missing pallet positions as the load plan.
function holdBounds17(t){
 if(t<3.1)return deckBounds17(t);
 if(t<4.39)return [-1.69,1.69];
 if(t<7.16)return [lavSlide>.88&&t>5.054&&t<5.727?-1.50:-.49,.519];
 if(t<7.62)return [-.30,.30];
 const room=t<41?1.854:max(1.208,1.95-(t-41)*.11);
 let l=-room,r=room;
 for(let j=2;j<=11;j++){
  const d=loadZ[j];
  if(abs(t-d)>(j>=5?1.371:1.58)+.16)continue;
  if(j!==2)l=-.237;
  if(d!==windowZ)r=.237
 }
 return [l,r]
}
function compartmentWalk(x,z,old,dx){
 return g.pax?memoryWalk(x,z,old,dx):passage17(x,z,old,dx,holdBounds17)
}

function standKey(){
 if(g.up&&g.z>2.52){if(movePath){stopGuide();return}walkTo(g.open?1.55:3.9,g.open?'sit':'door');return}
 shiftSeat(!g.up)
}
function walk(dx,dz,dt){
 let old=g.z,ox=g.x,z=clamp(g.z+dz,1.062,48.045);
 if(!g.open||door<.79){if(old<2.71)z=min(z,2.285);else z=max(z,3.143)}
 const n=max(1,Math.ceil(hypot(dx,z-old)/.055)),step=(z-old)/n;
 for(let i=0;i<n;i++)[g.x,g.z]=compartmentWalk(g.x,g.z+step,g.z,dx/n);
 z=g.z;
 let len=hypot(g.x-ox,z-old);moving=len>.0001;
 if(moving){steps+=len;if(steps-foot>.705){sound('step');foot=steps}
 if([2.79,4.51,5.49,7.4,10.087,20.997,45.457].some(t=>(old>=t)!==(z>=t))||(ox<-.73)!==(g.x<-.73)||(ox>1.15)!==(g.x>1.15)){updateHUD();gain()}
 if(clock-lastSave>1){save();lastSave=clock}}
 let bob=pref.low?0:sin(steps*8.8)*.019;cam.p=[g.x,walkEye12(g.x,z)+bob,z]
}
function travel(dt){
 const walking=!!shift||!!(g.up&&moving);
 walkBudget19(dt,walking&&pref.hd&&!trial&&!orbit&&!drill15&&!popup&&cam.p[2]<4.3);
 if(trial){cam.f=mix(cam.f,zoom,min(1,dt*6));return}
 lavSlide+=clamp((g.aux?.lav?1:0)-lavSlide,-dt*1.9,dt*1.9);
 door+=clamp((g.open?1:0)-door,-dt*1.19,dt*1.19);
 if(shift){let s=shift;s.t+=dt*(pref.low?5:1.16);let u=clamp(s.t),t=u*u*(3-2*u);
 cam.p=lerp(s.cam.p,s.end.p,t);cam.p[1]+=.29*sin(PI*t);cam.a=mix(s.cam.a,s.end.a,t);cam.y=s.cam.y+wrap(s.end.y-s.cam.y)*t;cam.f=mix(s.cam.f,s.end.f,t);
 if(u===1){g.up=s.up;g.x=0;g.z=1.55;cam=s.end;shift=null;moving=false;save();updateHUD();if(s.after)s.after()}return}
 const k=a=>downKeys[a]?1:0;
 let lr=k('KeyD')-k('KeyA')+joy[0],fb=k('KeyW')-k('KeyS')-joy[1],spin=k('ArrowRight')-k('ArrowLeft'),tilt=k('ArrowUp')-k('ArrowDown');
 if(spin||tilt||lr||fb){stopGuide();hover=null}
 cam.y+=spin*dt*1.82;cam.a=clamp(cam.a+tilt*dt*1.46,-1.51,1.51);
 if(g.ops.flying||g.ops.pio||drill15){lr=fb=0}
 if(!g.up&&(lr||fb)){
  // A held movement key must survive the get-up animation. A real keyup,
  // blur or dialog still clears it during the transition.
  const keys=downKeys;shiftSeat(true);
  for(let code of ['KeyW','KeyS','KeyA','KeyD','ShiftLeft','ShiftRight'])if(keys[code])downKeys[code]=1;
  return
 }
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
 if(!moving&&!shift)walkCost19=0;
 if(look){let l=look,v=wrap(l.yaw-cam.y),a=l.a-cam.a,k=min(1,dt*(pref.low?30:11));cam.y+=v*k;cam.a+=a*k;if(abs(v)+abs(a)<.012){cam.y=l.yaw;cam.a=l.a;look=null;if(l.end)l.end()}}
 cam.f=mix(cam.f,zoom,min(1,dt*8));cam.y=wrap(cam.y)
}
