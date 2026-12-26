// Camera-only sequences. Never put film roll/pitch into the saved flight state.
const crossing17=()=>mode==='play'&&fx13?.key==='xen';
function ramp17(a,b,t){let x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
function stopCrossing17(){
 if(!crossing17())return;
 fx13=null;clearFX13();stage.innerHTML='';hud.hidden=false;$('shade').hidden=false;
 screen3.style.filter='';resetInput();dirty=true;updateHUD()
}
function crossingShot17(t){
 const low=pref.low||pref.soft;
 if(t<2.65){
  const u=low?.42:ramp17(0,2.65,t);
  return lens13([-.46,1.36,.47],[-.29,1.08+1.25*u,-1.8],1.012,false,-.063*u)
 }
 if(t<6.07){
  const u=low?.62:ramp17(2.45,6.48,t);
  const c=lens13([-46+15*u,8+6*u,-30-21*u],[0,1,-3],1.12,true,low?0:-.23*u);
  c.flight15={pitch:0,bank:low?0:-16*u};return c
 }
 const u=low?.76:ramp17(6.06,8.64,t);
 const c=lens13([-.47,1.399,.46],[-.29,1.58-.875*u,-2.02],1.014,false,low?0:.12*(1-u));
 c.flight15={pitch:0,bank:low?0:31*(1-u)};return c
}
function runCrossing17(dt){
 if(popup)return;
 const f=fx13,t=f.t+=dt;
 clock+=dt;
 if(t>=f.length){stopCrossing17();return}
 const part=t<2.65?0:t<6.07?1:2;
 if(part!==f.part){
  f.part=part;hud.hidden=true;$('shade').hidden=true;
  const lines=['林澈　「接住。水往上掉了。」|LIN　“Catch it. It’s falling up.”',
   '米拉　「云上还有一片海。」|MIRA　“There’s another ocean above the clouds.”',
   '04　「收到了。椅子还给你们。」|04　“Delivery received. You can have your chairs back.”'];
  const cue=['P-14　/　04:11:58','INS 1　2　3　/　—','04:12:00　/　NULL'][part];
  stage.innerHTML='<div class="cine cut17"><div class="bar">'+tag(cue)+row(btn('pause',I('pause'),'ico',e('暂停','Pause'))+btn('skipX17',e('跳过','Skip')+kbd('Space')))+'</div><p aria-live="polite">'+T(lines[part])+'</p></div>';
  if(part===1)sound13('carrier',.59,3.12);
  if(part===2)sound('latch')
 }
 mix13();if(dirty||clock-lastTex>.22)refreshTex();
 const c=crossingShot17(t),scene=lighting();
 scene.flash=0;scene.loss=0;scene.alarm=0;
 screen3.style.filter='brightness('+(1-.44*Math.exp(-10*min(abs(t-2.65),abs(t-6.07))))+')';
 render(c,scene)
}
// Three contact instants and two ballistic arcs in the film's time base.
// Body origin is between the main wheels. Solve clearance at the lowest tyre.
function landing17(t){
 const hits=[2.56,5.31,8.03],u=clamp((t-hits[0])/(hits[1]-hits[0])),v=clamp((t-hits[1])/(hits[2]-hits[1]));
 const third=ramp17(8.03,9.57,t);
 let pitch=4.6-1.3*ramp17(.5,2.56,t)-6.03*ramp17(2.64,5.31,t)+6.05*ramp17(5.31,7.64,t)-2.75*third;
 let bank=-.52+.44*sin(t*2.4)-1.95*ramp17(7,8.03,t)-10*third;
 if(pref.soft||pref.low||quietScene)bank*=.35;
 let gap=max(0,2.56-t)*2.12+4*(1.42*u*(1-u)+2.71*v*(1-v));
 const wheels=[[0,-5.14,-22.31],[0,-5.14,2.84],[-5.42,-5.14,2.64],[5.42,-5.14,2.64]];
 let floor=min(...skyBasis15(wheels,pitch,bank).map(q=>q[1]));
 const age=hits.map(h=>t-h),contact=age.filter(d=>d>=0).length;
 let shock=contact?Math.exp(-age[contact-1]*7):0;
 return {pitch,bank,age,gap,contact,shock,height:gap-floor-.124*shock-.62*third,offset:-8*third}
}
function runwayCam17(t){
 let s=landing17(t),low=pref.soft||pref.low||quietScene;
 const j=low?0:sin(61*t)*s.shock*.052*s.contact;
 // Look across the gear, cut to the nose, then track the second rebound.
 let c=t<3.4?lens13([-27,-2.42+j,13-4.7*t],[-3.3,-3.55,2.1],.523):
       t<6.8?lens13([24,-1.15+j,-37+.9*(t-3.4)],[0,-1.98,-19.25],.551):
       lens13([-58+2*(t-6.8),3.66+j,-32+11*(t-6.8)],[-1,-.23,-1],.836);
 c.flight15={pitch:s.pitch,bank:s.bank};
 const [r,b]=skyBasis15(basis(c.y,c.a),s.pitch,s.bank);
 c.bank=atan2(-r[1],b[1])+j*.174;
 return c
}
function driftCam17(name,x){
 const low=pref.soft||pref.low||quietScene;
 let c;
 if(name==='falseSea'){
  c=lens13([-.467,1.403,.463],[-.162,1.45-.44*x,-2.16],1.04,false);
  c.flight15={pitch:0,bank:low?9:89*ramp17(.07,1,x)}
 }else if(name==='ownLight'){
  c=lens13([-35-8*x,4.6+1.26*x,13+18*x],[-21,1,8],1.025,true,low?0:-.11*x);
  c.flight15={pitch:2,bank:low?16:89+94*x}
 }else{
  let d=34+83*x*x;
  c=lens13([d*.59,9+d*.52,d],[0,2,0],.894,true,low?0:PI*(x-.01));
  c.flight15={pitch:-4,bank:low?19:183+177*x}
 }
 return c
}
