function orbitCamera(y,a,range,sway=0){
 let d=106,look=[0,1.957+sway,-1.34];
 let p=add(look,[d*cos(a)*sin(y),d*sin(a),-d*cos(a)*cos(y)]);
 let [yaw,pitch]=direction(p,look),asp=screen3.width/screen3.height;
 let lens=2*Math.atan(range*max(.181+.187*abs(sin(a)),.383/max(.375,asp)));
 return {p,y:yaw,a:pitch,f:lens,external:true}
}

function blockOrbit17(){
 if(mode!=='play'||orbit||!critical13())return false;
 notice(e('当前有飞行任务，按 Esc 暂停。','Resolve the alert or pause with Esc.'));
 return true
}
function toggleOrbit(){
 if(blockOrbit17())return;
 if(mode!=='play'||shift)return;
 closeBox();hover=null;pointer=null;hiddenUI=false;screen3.style.cursor='';
 orbit=orbit?null:{y:-.967,a:.063,range:.988,auto:!pref.low};updateHUD()
}
function renderOrbit(dt){
 const k=code=>+!!downKeys[code];
 let turn=k('ArrowRight')-k('ArrowLeft')+k('KeyD')-k('KeyA'),tilt=k('ArrowUp')-k('ArrowDown')+k('KeyW')-k('KeyS');
 if((turn||tilt)&&orbit.auto){orbit.auto=false;updateHUD()}
 orbit.y+=dt*(turn*1.02-(orbit.auto?.064:0));orbit.a=clamp(orbit.a+dt*tilt,-1.39,1.39);
 if(orbit.pose){
  let [p,b]=closeCameras[orbit.pose-1],v=sub(p,b),yaw=atan2(v[0],-v[2]),a=atan2(v[1],hypot(v[0],v[2]));
  let limit=[0,1.23,1.003,.877,.843,1.08,1.04,1.126,1.572,3.142,1.321,3.142,.84,.675,.789,.789][orbit.pose];
  let delta=wrap(orbit.y-yaw);orbit.y=yaw+clamp(delta,-limit,limit);
  orbit.a=clamp(orbit.a,max(-1.45,a-(orbit.pose>=14?.359:.742)),min(1.45,a+.681));
  if(orbit.auto&&abs(delta)>=limit){orbit.auto=false;updateHUD()}
 }

 gearMix=clamp(gearMix+dt*(gearWanted?1.3:-1.3));let ext=orbit.window?windowCamera():orbit.pose?inspectPlane():orbitCamera(orbit.y,orbit.a,orbit.range,pref.low?0:.26*sin(clock*.6));
 let fx=lighting();fx.dawn=orbit.sun===1?.73:orbit.sun===2?0:g.pax?.03:fx.dawn;
 render(ext,fx);if(orbit.window)reflect714()
}
function orbitHUD(){
 hud.className='external'+(hiddenUI?' clean':'');
 $('top').innerHTML='<span class="inline mono">'+I('logo')+(g.pax?'SR 111':'FX 071')+'</span><span class="loc">'+(g.pax?e('客舱回声','In memory'):'MD-11F　·　N671FX')+'</span>'+tag(node().time+' UTC')+icon('pause','pause','暂停|Pause');
 $('actions').innerHTML=btn('closer','＋','')+btn('further','−','')+btn('pose',I('aim')+T(shotName[orbit.pose||0])+kbd('X'),'')+btn('gearview',e('起落架','Gear')+kbd('G'),gearWanted?'on':'')+btn('sunview',T(['随剧情|Auto light','晨光|Dawn','夜航|Night'][orbit.sun||0]),orbit.sun?'on':'')+btn('pan',e('环绕','Orbit'),orbit.auto?'on':'')+btn('orbit',I('jet')+e('返回机内','Return inside')+kbd('C'),'');
 $('guide').innerHTML='<small>'+e('X 切换特写　G 起落架　H 隐藏界面','X close-ups　G display gear　H hide controls')+'</small>'
}
function flightCard(){
 let dt=clock-flyStart;
 let c=orbitCamera(-.714-(pref.low?0:.078*dt),.061,.967);
 render(c,{clock,torch:0,flash:0,loss:0,dawn:.031,phase:0,alarm:0,light:1,distort:0})
}

