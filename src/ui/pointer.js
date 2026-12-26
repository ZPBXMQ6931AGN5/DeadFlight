function pointXY(ev){return [ev.clientX/innerWidth,ev.clientY/innerHeight]}
function rotate(dx,dy){if(shift)return;if(orbit){if(orbit.auto){orbit.auto=false;updateHUD()}orbit.auto=false;let sign=orbit.window?-1:1;orbit.y-=sign*dx*pref.sens*.015/innerHeight;orbit.a=clamp(orbit.a+sign*dy*pref.sens*.014/innerHeight,-1.39,1.39);return}stopGuide();let k=cam.f*.011*pref.sens/innerHeight;cam.y+=dx*k;cam.a=clamp(cam.a-dy*k,-1.51,1.51);hover=null}
screen3.addEventListener('pointerdown',ev=>{
 if(crossing17())return;
 if(!['play','tour'].includes(mode)||popup||shift||trial)return;
 if(ev.button!==0||ev.isPrimary===false&&ev.pointerType!=='touch')return;
 if(locked){if(inLav18())lavInput18('turn');else actNear();return}
 screen3.setPointerCapture(ev.pointerId);pointer={x:ev.clientX,y:ev.clientY,id:ev.pointerId,moved:0}
});
screen3.addEventListener('pointermove',ev=>{
 if(crossing17()||trial||popup||!['play','tour'].includes(mode))return;
 if(locked){rotate(ev.movementX,ev.movementY);return}
 if(!pointer){if(ev.pointerType==='mouse')hover=pointXY(ev);return}
 if(pointer.id!==ev.pointerId)return;
 let dx=ev.clientX-pointer.x,dy=ev.clientY-pointer.y;pointer.x=ev.clientX;pointer.y=ev.clientY;pointer.moved+=hypot(dx,dy);if(pointer.moved>4)rotate(dx,dy)
});
screen3.addEventListener('pointercancel',()=>pointer=null);
screen3.addEventListener('pointerup',ev=>{
 if(!pointer||!axes||ev.pointerId!==pointer.id)return;let tap=pointer.moved+hypot(ev.clientX-pointer.x,ev.clientY-pointer.y)<=4;pointer=null;
 if(mode==='tour'){if(drill15&&tap&&!popup&&rayPick(...pointXY(ev))?.id==='yoke'){toggleYoke15();return}if(tap&&hiddenUI)tourCommand('tourClean');return}
 if(inLav18()){if(tap)lavInput18('turn');return}
 if(tap&&!orbit){let [x,y]=pointXY(ev),h=rayPick(x,y),o=goalHit(),p=project(o.p);
 if(!g.ops.flying&&!g.ops.pio&&!directHit15(h)&&p[2]>0&&hypot((x-p[0])*innerWidth,(y-p[1])*innerHeight)<29){if(!available(o)){stopGuide();guide();return}if(!directActions[h?.id])h=o}
 if(h)useObject(h);else if(g.up&&ev.pointerType==='touch')notice(e('用摇杆走近物件','Use the stick to approach'))}
});
screen3.addEventListener('wheel',ev=>{ev.preventDefault();if(orbit){orbit.range=clamp(orbit.range+ev.deltaY*.00091,.36,1.85);return}zoom=clamp(zoom+ev.deltaY*.00093,mode==='tour'&&tourStop===1?.19:.43,1.59)},{passive:false});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===screen3;pointer=null});
const stick=$('joy');
function joystick(ev){let r=stick.getBoundingClientRect(),x=ev.clientX-r.left-r.width/2,y=ev.clientY-r.top-r.height/2,m=max(hypot(x,y),r.width*.31);joy=[x/m,y/m];stick.firstElementChild.style.transform='translate('+joy[0]*28+'px,'+joy[1]*28+'px)'}
stick.onpointerdown=ev=>{stick.setPointerCapture(ev.pointerId);joystick(ev)};stick.onpointermove=ev=>{if(stick.hasPointerCapture(ev.pointerId))joystick(ev)};stick.onlostpointercapture=()=>{joy=[0,0];stick.firstElementChild.style.transform=''};


