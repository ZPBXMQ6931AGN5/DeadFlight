// Self-contained inspection mode. Never enters the scenario or serializes a progress slot.
let tourStop=0,tourLight=0,tourSide=1;
const tourDecks=['机外|Exterior','驾驶舱|Flight deck','前舱|Crew area','货舱|Cargo','客舱|Cabin','舷窗|Window'];
function tourOpen(i=0){
 if(mode!=='tour'){
  clearTimeout(timer);resetInput();clearHaunt();stopVoice();
  g=fresh();initLedger();mode='tour';tourLight=0;tourSide=1;
  gearWanted=false;gearMix=0;ambientFlash=0;hiddenUI=false;fear=0;
  try{prep();refreshLiner11()}catch(err){home();modal('error','WebGL','<p>'+String(err.message).replace(/[<>]/g,'')+'</p>');return}
  stage.innerHTML='';hud.hidden=screen3.hidden=$('shade').hidden=false;
  screen3.style.filter='';$('shade').style.setProperty('--fear','transparent');$('echoHUD').hidden=true;
 }
 resetInput();stopGuide();shift=null;pointer=null;closeBox();
 tourStop=i;g.pax=i===4||i===0&&tourSide===2;g.node=i===4?'e2':'intro';
 g.absent=true;g.bolt=false;g.open=true;g.up=i>1&&i<5;g.torch=false;g.lightMode=1;
 g.aux.lav=i===2;lavSlide=i===2?1:0;door=1;dirty=true;
 orbit=i===0?{y:-.781,a:-.077,range:.958,auto:!pref.low,sun:tourLight}:i===5?{window:true,...centrePane(),sun:tourLight,auto:false}:null;
 let presets=[baseCam(),{...baseCam(),p:[-.342,1.401,.531],y:.169,a:-.318},{p:[-.32,1.53,3.437],y:PI-.278,a:-.148},{p:[-.109,1.594,11.363],y:PI+.092,a:-.113},{p:[0,1.522,32.59],y:PI,a:-.151},baseCam()];
 cam=presets[i];cam.f=zoom=i===4?Math.max(viewHeight(),1.19):viewHeight();g.z=cam.p[2];g.x=cam.p[0];
 gain();tourHUD()
}
function tourHUD(){
 hud.className='external tour'+(hiddenUI?' clean':'');
 let index=orbit?.pose||0;
 let view=T(shotName[index]);
 $('top').innerHTML='<span class="mono inline">'+I('jet')+(g.pax||!tourStop&&tourSide===2?' MD-11':' MD-11F')+'</span><nav class="tourNav">'+tourDecks.map((s,i)=>btn('tour:'+i,T(s)+(innerWidth>940?kbd(i+1):''),i===tourStop?'on':'')).join('')+'</nav>'+btn('leaveTour',I('close')+e('返回','Back'),'');
 let reset=btn('tour:'+tourStop,e('复位','Reset'),'');
 let time=btn('sunview',T(['随剧情|Auto light','晨光|Dawn','夜航|Night'][tourLight]),tourLight?'on':'');
 $('actions').innerHTML=(orbit?btn('closer','＋','')+btn('further','−',''):'')+
  (tourStop===0?btn('pose',I('aim')+view+kbd('X'),'')+btn('gearview',e('起落架','Gear')+kbd('G'),gearWanted?'on':'')+btn('pan',e('环绕','Orbit'),orbit.auto?'on':'')+btn('paint',tourSide===1?'FX 071':'SR 111','')+time:
  tourStop===5?btn('wingAim',e('吊架','Pylon'),'')+btn('engine3',e('三号发动机','Engine 3'),'')+btn('wingTip',e('翼尖','Wingtip'),'')+time+reset:
  (tourStop===3?btn('inspectDoor11',e('主货门','Cargo door'))+btn('inspectPane11',e('观察窗','Port')):'')+btn('tourLamp',e('照明','Lighting')+kbd('K'),'')+(g.up?btn('torch',e('手电','Light')+kbd('L'),g.torch?'on':''):time)+reset)+btn('tourClean',e('隐藏','Hide')+kbd('H'),'');
 $('guide').innerHTML='<small>'+e('拖动环顾　滚轮缩放　','Drag to look　Wheel to zoom　')+(g.up?e('WASD 行走　','WASD to walk　'):'')+e('Esc 返回主菜单','Esc to exit')+'</small>';
 let rail=$('angleRail');
 if(rail)rail.remove();
 if(tourStop===0){
   rail=document.createElement('nav');rail.id='angleRail';
   rail.setAttribute('aria-label',e('机外机位','Exterior angles'));
   rail.innerHTML=[[0,'全机|Orbit'],[12,'正面|Head-on'],[2,'风挡|Windshield'],[6,'机头侧面|Nose profile'],[13,shotName[13]],...(!g.pax?[[14,shotName[14]],[15,shotName[15]]]:[]),[8,'翼梢|Winglet'],[10,'尾翼|Tail'],[11,'正侧面|Broadside']].map(([n,t])=>btn('angle:'+n,T(t),n===index?'on':'')).join('');
   hud.append(rail)
 }
 $('pointer').hidden=$('aim').hidden=true;
 screen3.style.cursor='grab'
}
function tourCommand(k){
 if(tourStop===3&&(k==='inspectDoor11'||k==='inspectPane11')){
   resetInput();stopGuide();let port=k==='inspectPane11';
   let p=port?[1.41,windowY+.092,windowZ-.047]:[.094,1.44,doorZ+.033];
   let [y,a]=direction(p,port?[2.615,windowY,windowZ]:[-2.217,1.494,doorZ]);
   g.z=p[2];g.x=p[0];cam={p,y,a,f:port?1.269:1.41};zoom=cam.f;tourHUD();return true
 }
 if(k==='leaveTour'){
  $('angleRail')?.remove();  gearWanted=false;gearMix=0;hiddenUI=false;stopGuide();screen3.style.cursor='';home();return true
 }
 if(k==='tourClean'){hiddenUI=!hiddenUI;tourHUD();return true}
 if(k==='tourLamp'){g.lightMode=(g.lightMode+1)%3;notice(e('照明　','Lighting　')+T(['微光|Dim','标准|Normal','明亮|Bright'][g.lightMode]));return true}
 if(k==='paint'&&tourStop===0){tourSide=3-tourSide;g.pax=tourSide===2;if(g.pax&&orbit.pose>=14)setShot(11);else tourHUD();return true}
 if(k==='sunview'){
  tourLight=(tourLight+1)%3;if(orbit)orbit.sun=tourLight;tourHUD();return true
 }
 return false
}
function tourFrame(dt){
 clock+=dt;
 if(orbit){renderOrbit(dt);return}
 if(!g.up){for(let code of ['KeyW','KeyA','KeyS','KeyD'])downKeys[code]=0}
 travel(dt);if(cam.p[2]<4.15)refreshTex();
 let scene=lighting();scene.light=[.39,1,1.49][g.lightMode];scene.dawn=tourLight===1?.746:0;
 render(cam,scene)
}
function tourKeyboard(e){
 const k=e.code;downKeys[k]=1;
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k))e.preventDefault();
 if(e.repeat)return;
 if(/^Digit[1-6]$/.test(k)){action('tour:'+(+k.slice(-1)-1));return}
 let cmd=({Escape:'leaveTour',KeyH:'tourClean',KeyC:'tour:0',Space:'tour:'+tourStop,
  KeyX:tourStop===0?'pose':'',KeyG:tourStop===0?'gearview':'',KeyK:orbit?'sunview':'tourLamp',KeyL:g.up?'torch':''})[k];
 if(cmd)action(cmd)
}
