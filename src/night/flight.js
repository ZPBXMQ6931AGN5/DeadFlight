// Body axes: x starboard, y up, -z nose. Transform the outside world, never
// the ray used to pick switches. Angles in the flight state are degrees.
function skyBasis15(local,pitch,bank){
 const p=pitch*PI/180,b=bank*PI/180,cp=cos(p),sp=sin(p),cb=cos(b),sb=sin(b);
 return local.map(([x,y,z])=>{
  const up=cb*y-sb*x;
  return [cb*x+sb*y,cp*up-sp*z,sp*up+cp*z]
 })
}
function outsideBasis15(local,shot){
 if(shot)return skyBasis15(local,shot.pitch,shot.bank);
 if((mode!=='play'&&!drill15)||!g?.ops)return local;
 const a=g.ops;
 return skyBasis15(local,a.pitch,a.bank)
}
function axesState15(){
 return {flying:false,bank:0,elevator:0,aileron:0,pitchRate:0,rollRate:0,loadG:1,stick:0,settle:0,excess:0,pio:null}
}
function clearAxes15(a){
 Object.assign(a,axesState15(),{pitch:0,stickAlarm:false})
}
function forwardView15(){
 stopGuide();cam.y=.18;cam.a=-.202;zoom=viewHeight();hover=null
}
// A short tap can begin and end between two display frames. Guarantee
// a small pulse only on a real press, never on OS repeats or after blur.
let taps15={};
function press15(code){
 downKeys[code]=1;
 if(g.ops?.flying&&['KeyW','KeyS','KeyA','KeyD'].includes(code))taps15[code]=.058
}
function axisKey15(code,dt){
 const tap=taps15[code]||0;
 if(tap)taps15[code]=max(0,tap-dt);
 return downKeys[code]||tap>0?1:0
}
function yokeKey15(ev){
 const key=ev.code;
 if(g.up||shift||orbit||popup||trial||ev.isComposing||!['KeyX','Enter','NumpadEnter'].includes(key))return false;
 ev.preventDefault();
 // X can acquire the controls, never surrender them on a second tap.
 if(!ev.repeat&&!(key==='KeyX'&&g.ops.flying))toggleYoke15();
 return true
}
function toggleYoke15(){
 if((mode!=='play'&&!drill15)||popup||shift||trial||orbit||g.up)return;
 const a=g.ops;
 if(!a.flying&&a.seat==='capt'){notice(e('左座已被占用，按 B 核对机组。','Left seat occupied. B for crew.'));return}
 if(!a.flying&&(a.limit||a.recover||a.hold||isX13())){
  notice(e('当前交接被锁定，请先处置告警。','Resolve the active event before taking control.'));return
 }
 if(!drill15&&!a.flying&&!a.pio&&!a.settle)remember13('左座接管|Captain takes control');
 resetInput();a.flying=!a.flying;hiddenUI=false;
 if(a.flying){
  if(!a.pio&&!a.settle){a.alt=g.pax?33000:g.node==='sink714'?34400:35000;a.levelTarget=a.alt}
  a.settle=0;if(!a.pio&&g.node!=='speed714')disconnect17(false);else acknowledge17();
  if(a.pio&&!a.pio.started){
   a.pio.started=true;
   note13('04:04　LSAS 04　/　MANUAL');
   sound13('wind',.36,1.1)
  }
 }else{
  a.stick=0;
  if(!a.pio){
   notice(e('已交还操纵，正在恢复平飞。','Controls returned. Levelling off.'));
   stopAP17();a.apAlert17=null;a.settle=1;a.excess=0;a.stickAlarm=false;stopVoice();sound('press')}
  else notice(e('右座没有接手。按回车重新握杆。','No relief on the right. Enter to retake.'))
 }
 dirty=true;if(drill15){flightHud15();return}
 save();updateHUD()
}
function startUpset15(a){
 clearAxes15(a);
 Object.assign(a,{alt:35000,ias:281,hold:false,recover:false,levelTarget:35000,
  pio:{started:false,wait:0,seconds:0,phase:0,copy:has('echoPitch'),reversals:0,lastSign:0,lastTime:0,
   echo:0,gain:0,bias:has('echoPitch')?-1:1,record:[],steady:0,peak:1,trough:1,low:35000,alarm:false,delay:[],trace:[],tick:0}});
}
// Fixed substeps make keyboard and touch response independent of draw rate.
// A lagged rate response and a delayed trace form a fictional, damped mode.
// One g is trimmed flight. This is a gameplay model, not a training model.
function flyStep15(a,dt){
 const m=a.pio,hand=a.flying;
 let demand=hand?clamp(axisKey15('KeyS',dt)-axisKey15('KeyW',dt)+joy[1],-1,1):0;
 let lateral=hand?clamp(axisKey15('KeyD',dt)-axisKey15('KeyA',dt)+joy[0],-1,1):0;
 a.elevator+=(demand-a.elevator)*(1-Math.exp(-dt*6.1));
 a.aileron+=(lateral-a.aileron)*(1-Math.exp(-dt*7.4));
 a.stick=demand;
 let torque=0,rollBias=0;
 if(m){
  // The recorder has a second output wired back into LSAS. Each cycle
  // raises its gain until someone breaks the loop at the captain's seat.
  const t=m.started?(m.seconds+=dt):0;
  if(!hand){
   m.wait+=dt;
   m.echo=0;
   if(m.delay.length)m.delay=[];
   let phase=m.wait*1.96,amp=(m.copy?2.65:2.1)*Math.exp(.108*m.wait/level13());
   torque=amp*4.52*cos(phase)-3.85*a.pitch-.66*a.pitchRate;
   if(m.wait>9&&!m.warned){m.warned=true;playList(['Level3Tritone']);note13('04　「我可以再替你写一遍。」|04　“I could write that again for you.”')}
  }else{
  if(t>=1.55&&m.phase===0){
   m.phase=1;playList(['StabMotion']);sound13('wind',.39,1.5)
  }
  if(t>=4.1&&m.phase===1){
   m.phase=2;note13('马丁　「我没碰杆。是谁在替你回杆？」|MARTIN　“I never touched the column. Who is moving it back?”');
   sound13('static',.64,.5)
  }
  if(t>=9.5&&m.phase===2){
   m.phase=3;note13('第三道笔尖落在你的影子上。|The third pen touches the shadow of your hand.')
  }
  // Only sizable alternating commands feed the replay. Holding neutral
  // or making a single small correction lets the replay die away.
  let sign=abs(a.elevator)>.42?Math.sign(a.elevator):0;
  if(sign&&sign!==m.lastSign){
   if(m.lastSign&&t-m.lastTime<2.45){
    m.reversals++;m.gain=min(3.4,m.gain+(m.copy?1.37:.89));
    if(m.reversals===2){sound13('bastall',.52);cost13(3);note13('04　「这一笔也算你的。」|04　“This stroke counts as yours too.”')}
   }
   m.lastTime=t;m.lastSign=sign
  }
  m.gain*=Math.exp(-dt*.37);
  m.delay.push([t,a.elevator]);
  while(m.delay[0][0]<=t-.46)m.echo=m.delay.shift()[1];
  const kick=7.2*sin(2.46*t+.28)*Math.exp(-t*.29);
  // The false neutral survives the handoff. A short correction can
  // centre it, but holding pressure through zero records the other sign.
  m.bias=clamp(m.bias+a.elevator*dt*1.93,-1.45,1.45);
  const echo=m.echo*(m.copy?4.3:1.6)+m.bias*8.1;
  torque=kick+echo+((m.copy?1.59:.92)+m.gain*1.7)*a.pitchRate
    -(2.76+m.gain*.55)*a.pitch+13*a.elevator;
  rollBias=t<3.6?4.6:0
  }
 }
 let target=m?0:a.settle?clamp((a.levelTarget-a.alt)*.009,-5,5):a.pitch;
 const prevRate=a.pitchRate;
 if(m)a.pitchRate+=dt*(torque-2.24*a.pitchRate);
 else a.pitchRate+=dt*((a.settle?(target-a.pitch)*2.45:10.5*a.elevator)-1.63*a.pitchRate);
 a.pitchRate=clamp(a.pitchRate,-30,30);
 a.pitch=clamp(a.pitch+a.pitchRate*dt,-36,36);
 a.rollRate+=dt*(lateral*51+rollBias-2.65*a.rollRate-(a.settle?3.5*a.bank:0));
 a.bank=clamp(a.bank+a.rollRate*dt,-80,80);
 a.loadG=1+.091*(prevRate+a.pitchRate)/2-.23*(1-cos(a.bank*PI/180));
 const avg=a.engine.reduce((s,x)=>s+x,0)/3;
 a.alt=max(0,a.alt+dt*(a.pitch*13.6-78*(1-cos(a.bank*PI/180))-(m&&m.seconds<6?41:0)));
 if(!a.alt)return 'dive';
 a.ias=clamp(a.ias+dt*((280+(avg-72)*1.85-a.ias)*.105-a.pitch*.32),118,430);
 if(m){
  m.peak=max(m.peak,a.loadG);m.trough=min(m.trough,a.loadG);m.low=min(m.low,a.alt);
  if(m.seconds+m.wait>=m.tick){
   m.tick+=.1;
   const sample=[a.pitch,a.elevator,m.echo];
   m.record.push(sample);m.trace.push(sample);if(m.trace.length>84)m.trace.shift()
  }
  let safe=hand&&m.phase>=2&&abs(m.bias)<.57&&abs(a.pitch)<2.1&&abs(a.pitchRate)<1.8&&abs(a.bank)<3.2&&abs(a.rollRate)<2.4&&abs(a.elevator)<.21;
  m.steady=safe?m.steady+dt:0;
  if((m.peak>2.2||m.trough<.05)&&!m.alarm){m.alarm=true;playList(['Level3Tritone']);sound13('wind',.78,1.8);cost13(5)}
  if(m.wait>27*level13()||abs(a.pitch)>23||m.peak>3.24||m.trough< -1.33||abs(a.bank)>52||m.seconds>32*level13())return 'lost';
  if(m.steady>=3)return 'caught'
 }else if(!a.settle){
  const severe=abs(a.pitch)>23||abs(a.bank)>53||a.ias<163||a.ias>368;
  a.excess=severe?a.excess+dt:max(0,a.excess-1.4*dt);
  if(severe&&!a.stickAlarm){a.stickAlarm=true;if(abs(a.bank)>53)playList(['bank']);else if(a.pitch>0||a.ias<163)sound13('bastall',.62);else playList(['Overspeed'])}
  if(!severe)a.stickAlarm=false;
  if(a.excess>3.75*level13())return a.pitch>0||a.ias<163?'stall':'dive'
 }else{
  a.settle+=dt;
  if(abs(a.pitch)<.11&&abs(a.bank)<.11&&abs(a.pitchRate)<.12&&abs(a.alt-a.levelTarget)<5){
   clearAxes15(a);a.alt=a.levelTarget
  }
 }
}
function integrate15(a,dt){
 const count=Math.ceil(dt*120);
 for(let i=0;i<count;i++){
  const result=flyStep15(a,dt/count);
  if(g.san<=12)return 'san';
  if(result)return result
 }
}
function updateFlight15(dt){
 let a=g.ops,m=a.pio;
 if(!a.flying&&!a.settle&&!m)return false;
 const result=integrate15(a,dt);
 if(result==='san')return terminal13(13);
 if(result==='dive'||result==='stall')return terminal13(result==='dive'?39:38);
 if(result){
  const loss=Math.round(35000-m.low);
  a.penReport='PIO　/　'+m.reversals+' REV　　'+m.trough.toFixed(2)+' … '+m.peak.toFixed(2)+' G　　−'+loss+' FT';
  note13(a.penReport);
  if(result==='lost'){flag13('pioLost15');return terminal13(20)}
  flag13(m.alarm?'loose15':'steady15');
  if(m.alarm)a.load+=16;
  if(m.copy)flag13('delayed15');
  // Keep the entire encounter and the final spurious receipt on tape.
  const tape=m.record;
  tape.push([a.pitch,0,0],[a.pitch,0,m.copy?-1:1],[a.pitch,0,0]);
  a.returnTrace=tape;a.reversalCount=m.reversals;
  a.lowG=m.trough;a.highG=m.peak;
  clearAxes15(a);a.settle=1;
  stopVoice();advance13('d2tape',node());return true
 }
 return false
}
