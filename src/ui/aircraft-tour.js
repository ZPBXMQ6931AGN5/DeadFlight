// Self-contained inspection mode. Never enters the scenario or serializes a progress slot.
let tourStop=0,tourLight=0,tourSide=1;
const tourDecks=['机外|Exterior','驾驶舱|Flight deck','前舱|Crew area','货舱|Cargo','客舱|Cabin','舷窗|Window'];
function tourOpen(i=0){
 leaveDrill15();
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
 let presets=[baseCam(),{...baseCam(),p:[-.342,1.401,.531],y:.169,a:-.318},{p:[-.32,1.53,3.437],y:PI-.278,a:-.148},{p:[-.109,1.594,11.363],y:PI+.092,a:-.113},{p:[-aisleX,1.522,exits13[2]],y:PI,a:-.151},baseCam()];
 cam=presets[i];cam.f=zoom=i===4?Math.max(viewHeight(),1.19):viewHeight();g.z=cam.p[2];g.x=cam.p[0];
 gain();tourHUD()
}
function tourHUD(){
 if(drill15){flightHud15();return}
 $('pilot15').hidden=$('status13').hidden=true;
 hud.className='external tour'+(hiddenUI?' clean':'');
 let index=orbit?.pose||0;
 let view=T(shotName[index]);
 $('top').innerHTML='<span class="mono inline">'+I('jet')+(g.pax||!tourStop&&tourSide===2?' MD-11':' MD-11F')+'</span><nav class="tourNav">'+tourDecks.map((s,i)=>btn('tour:'+i,T(s)+(innerWidth>940?kbd(i+1):''),i===tourStop?'on':'')).join('')+'</nav>'+btn('leaveTour',I('close')+e('返回','Back'),'');
 let reset=btn('tour:'+tourStop,e('复位','Reset'),'');
 let time=btn('sunview',T(['随剧情|Auto light','晨光|Dawn','夜航|Night'][tourLight]),tourLight?'on':'');
 $('actions').innerHTML=(orbit?btn('closer','＋','')+btn('further','−',''):'')+
  (tourStop===0?btn('pose',I('aim')+view+kbd('X'),'')+btn('gearview',e('起落架','Gear')+kbd('G'),gearWanted?'on':'')+btn('pan',e('环绕','Orbit'),orbit.auto?'on':'')+btn('paint',tourSide===1?'FX 071':'SR 111','')+time:
  tourStop===5?btn('wingAim',e('吊架','Pylon'),'')+btn('engine3',e('三号发动机','Engine 3'),'')+btn('wingTip',e('翼尖','Wingtip'),'')+time+reset:
  (tourStop===1?btn('tryFlight',e('手飞练习','Free flight'),'on')+btn('tryLSAS',e('震荡练习','LSAS'))+btn('fcpView','FCP')+btn('roofView',e('顶板','Overhead'))+btn('pedestalView',e('中央台','Pedestal'))+btn('standbyView',e('备用仪表','Standby'))+btn('cvrView','CVR')+btn('sideView',e('侧仪表','Outboard')):tourStop===3?btn('inspectDoor11',e('主货门','Cargo door'))+btn('inspectPane11',e('观察窗','Port')):'')+btn('tourLamp',e('照明','Lighting')+kbd('K'),'')+(g.up?btn('torch',e('手电','Light')+kbd('L'),g.torch?'on':''):time)+reset)+btn('tourClean',e('隐藏','Hide')+kbd('H'),'');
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
function deckView14(key){
 if(key==='sideView'){
  const p=[-.817,1.232,.216],[y,a]=direction(p,[-1.166,.989,-.486]);
  return {p,y,a,f:2*Math.atan(max(.269,.303*screen3.height/max(1,screen3.width)))}
 }
 if(key==='fcpView'||key==='roofView'){
  const roof=key==='roofView',p=roof?[0,1.054,.186]:[0,1.248,.261];
  const [y,a]=direction(p,roof?roofPoint19(878,400):browPoint19(0,0));
  const f=2*Math.atan(max(roof?.737:.246,(roof?1.04:.806)*screen3.height/max(1,screen3.width)));
  return {p,y,a,f}
 }
 if(key==='pedestalView'){
  const p=[-.034,1.302,.893], [y,a]=direction(p,[0,.536,.181]);
  return {p,y,a,f:2*Math.atan(max(.55,.369*screen3.height/max(1,screen3.width)))}
 }
 const roof=key==='cvrView';
 const p=roof?[-.42,1.401,.531]:[0,1.075,.351];
 const [y,a]=direction(p,roof?roofPoint19(-122,472):[0,.601,-.531]);
 const aspect=screen3.width/max(1,screen3.height);
 const f=roof?.696:.286;
 return {p,y,a,f:2*Math.atan(Math.tan(f*.5)*max(1,(roof?.95:1.35)/aspect))}
}
function tourCommand(k){
 if(drillCommand15(k))return true;
 if(tourStop===1&&['tryFlight','tryLSAS'].includes(k)){
  beginDrill15(k==='tryFlight'?'free':'lsas');return true
 }
 if(tourStop===1&&['standbyView','cvrView','pedestalView','fcpView','roofView','sideView'].includes(k)){
  resetInput();stopGuide();cam=deckView14(k);g.x=cam.p[0];g.z=cam.p[2];zoom=cam.f;tourHUD();return true
 }
 if(tourStop===3&&(k==='inspectDoor11'||k==='inspectPane11')){
   resetInput();stopGuide();let port=k==='inspectPane11';
   let p=port?[1.41,windowY+.092,windowZ-.047]:[.094,1.44,doorZ+.033];
   let [y,a]=direction(p,port?[2.525,windowY,windowZ]:[-2.217,1.494,doorZ]);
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
function tourFrame(dt,real=dt){
 if(drill15&&popup)return;
 clock+=dt;
 if(drill15){drillFrame15(real);return}
 if(orbit){renderOrbit(dt);return}
 if(!g.up){for(let code of ['KeyW','KeyA','KeyS','KeyD'])downKeys[code]=0}
 travel(dt);if(cam.p[2]<4.15)refreshTex();
 let scene=lighting();scene.light=[.39,1,1.49][g.lightMode];scene.dawn=tourLight===1?.746:0;
 render(cam,scene)
}
function tourKeyboard(e){
 const k=e.code;
 if(drill15){
  if(k==='Escape'&&!e.repeat){e.preventDefault();popup?action('close'):practiceCard15('pause');return}
  if(popup||yokeKey15(e))return;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k))e.preventDefault();
  if(e.repeat)return;
  if(k==='Space'){forwardView15();return}
  press15(k);return
 }
 downKeys[k]=1;
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k))e.preventDefault();
 if(e.repeat)return;
 if(/^Digit[1-6]$/.test(k)){action('tour:'+(+k.slice(-1)-1));return}
 let cmd=({Escape:'leaveTour',KeyH:'tourClean',KeyC:'tour:0',Space:'tour:'+tourStop,
  KeyX:tourStop===0?'pose':'',KeyG:tourStop===0?'gearview':'',KeyK:orbit?'sunview':'tourLamp',KeyL:g.up?'torch':''})[k];
 if(cmd)action(cmd)
}
