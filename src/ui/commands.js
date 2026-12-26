function action(a){
 if(loading17)return;
 if(inLav18()&&!(popup==='pause'&&['home','close'].includes(a))){
  if(a==='pause'&&!popup){
   save();modal('pause',e('门里的人　／　暂停','The one inside　/　Paused'),row(btn('close',e('继续','Resume'),'primary')+btn('home',e('主菜单','Main menu'))))
  }else if(a.startsWith('lav18:')&&!popup){audio();lavInput18(a.slice(6))}
  return
 }
 if(crossing17()&&!popup){
  if(a==='skipX17'){stopCrossing17();return}
  if(a==='pause')modal('pause',e('过境暂停','Transit paused'),row(btn('close',e('继续','Resume'),'primary')+btn('home',e('主菜单','Main menu'))));
  return
 }
 if(a==='ack17'&&(mode==='play'||drill15)){acknowledge17();return}
 if(popup==='more17'&&a!=='close')closeBox();
 if(a==='more17'){more17();return}
 if((a==='intro'||a==='fly')&&mode!=='intro'&&slot&&popup!=='release17'){confirmFlight17(a);return}
 if(a==='export17'){exportFlight17();return}
 if(a==='import17'){chooseFile17();return}
 if(a==='backup17'){confirmFlight17('restore');return}
 if(a==='launch17'){commitFlight17();return}
 if(a==='keep17'){incoming17=null;departure17='';closeBox();return}
 if(!ready&&/^(resume|fly|replay:\d+|tour:\d+)$/.test(a)){
  audio();loadDeck17(()=>action(a));return
 }

 /* web */ if(['new','resume','fly','tryLSAS','tryFlight'].includes(a))queueMicrotask(warmAudio);
 let [k,v]=a.split(':');audio();if(k!=='try')sound('press');if(k==='tour'){tourOpen(+v);return}if(mode==='tour'&&k==='angle'&&tourStop===0){setShot(+v);return}if(mode==='tour'&&tourCommand(k))return;
 if(mode==='play'&&(g.ops.flying||g.ops.pio)&&['up','orbit','stations','seek'].includes(k))return;
 if(k==='xpKey'){codeKey15(v);return}
 if(k==='fly15'){toggleYoke15();return}
 if(k==='centre15'&&mode==='play'&&!popup){forwardView15();return}
 if(mode==='play'&&!popup&&(g.ops.flying||g.ops.pio)&&!(k==='ops13'&&g.ops.flying&&!g.ops.pio&&['radio','xpdr','lever'].includes(v))&&!['pause','log','how','files','briefcase','lampLevel','torch'].includes(k))return;
 if(k==='ops13'){if(mode==='play'&&!trial&&!orbit)handle13(v);return}
 if(trial&&!popup){trialAction(k);return}
 if(trial&&k==='orbit'){closeBox();return}
 switch(k){
 case 'mute':if(pref.volume){pref.last=pref.volume;pref.volume=0;stopVoice()}else pref.volume=pref.last||40;setup();home();break;
 case 'fullscreen':try{let p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch(()=>notice(e('请使用浏览器全屏','Use browser fullscreen')))}catch{notice('F11')}break;
 case 'new':settings(true);break;
 case 'prefs':if(popup==='bench')stopVoice();settings();break;
 case 'level':pref.level=+v;setup();settings(popup==='new');break;
 case 'lampLevel':cycleLight();break;
 case 'tog':pref[v]=!pref[v];if(v==='hd')resetBudget();if(v==='voice'&&!pref.voice)stopVoice();setup();settings(popup==='new');break;
 case 'lang':pref.en=!pref.en;setup();if(mode==='home'){let p=popup;home();if(p)settings()}else{updateHUD();settings()}break;
 case 'how':instructions();break;
 case 'about':about();break;

 case 'intro':autoFilm=true;preflight();break;
 case 'prev':preflight(max(0,filmIndex-1));break;
 case 'next':nextFilm();break;
 case 'auto':autoFilm=!autoFilm;preflight(filmIndex);break;
 case 'resume':start(true);break;
 case 'fly':start(false);break;
 case 'home':home();break;
 case 'gallery':home();endings();break;
 case 'archive':endings();break;
 case 'hangar714':hangar714();break;
 case 'ground714':service714();break;
 case 'collect714':if(popup==='station'&&selected==='galley'&&g.node==='bunk714'){collect714('galley');sound('good');stationPanel('galley')}break;
 case 'open714':open714();break;
 case 'take714':take714();break;
 case 'replay':g=fresh();initLedger();g.node=+v===42?'xDrift':+v===43?'aBounce':['memory','cabin'].includes(ends[+v][1])?'e5':'a6';try{prep()}catch{notice('WebGL required');break}closeBox();quietScene=pref.soft;let show=()=>{stage.innerHTML='';finish(+v,true)};if(['cabin','crash'].includes(ends[+v][1])||[42,43].includes(+v))warn(show,()=>{home();endings()});else show();break;
 case 'skipend':stopVoice();finalCard();break;
 case 'retry':if(g.log.length)rewind(g.log.length-1);else start(true);break;
 case 'log':logbook();break;
 case 'back':rewind(+v);break;
 case 'pause':pause();break;
 case 'up':standKey();break;
 case 'orbit':$('echoHUD').hidden=true;stationRedo714();break;
 case 'pose':photoPoint();break;case 'gearview':gearWanted=!gearWanted;if(orbit)orbit.autoGear=false;updateHUD();break;
 case 'pan':if(orbit){orbit.auto=!orbit.auto;updateHUD()}break;
 case 'sunview':if(orbit&&!orbit.window){orbit.sun=((orbit.sun||0)+1)%3;updateHUD()}break;
 case 'closer':case 'further':if(orbit)orbit.range=clamp(orbit.range+(k==='closer'?-.14:.14),.36,1.85);break;
 case 'torch':toggleTorch();break;
 case 'guide':guide();break;
 case 'use':useObject(hitBy(v));break;
 case 'files':openDossier();break;
 case 'track':findSource(v);break;
 case 'listen':{let c=Object.keys(caseBook).flatMap(k=>caseFor(k).cards).find(c=>c.id===v);if(c?.clip)playList(c.clip,true);break}
 case 'stopSample':stopVoice();if($('clipline')){$('clipline').textContent=e('已停止','Stopped');for(let b of overlay.querySelectorAll('.samples .on'))b.classList.remove('on')}break;
 case 'try':playList([v],false,true);if(popup==='bench')markSample(v);break;
 case 'sample':audioBench();break;
 case 'sys':operate(v);break;
 case 'stations':openStations();break;
 case 'seek':seekStation(v);break;
 case 'pin':pouchKey(v);break;
 case 'sduty':stationDuty(v);break;
 case 'wingAim':if(orbit?.window){orbit.y=optics714[0].y;orbit.a=optics714[0].a;orbit.range=.807}break;
 case 'engine3':
  if(orbit?.window){
   [orbit.y,orbit.a]=engineSight;orbit.range=.607;
   if(mode==='play'&&g.node==='port714'){
    g.flags.seen3=true;log714('seen3',[0,0,0],'3 号短舱上方有一道旧熏痕。714-R 没有领料。|Old soot on the right nacelle. No parts issued on 714-R.');save();updateHUD()
   }
  }break;
 case 'wingTip':if(orbit?.window){orbit.y=optics714[1].y;orbit.a=optics714[1].a;orbit.range=.83}break;
 case 'assign':pencil(v);break;
 case 'recon':playbackControl(v);break;
 case 'splice':spliceKey(v);break;
 case 'briefcase':openInvestigation(v);break;
 case 'ask':case 'rank':pageInput(k,v);break;
 case 'returnCase':backFromInquiry();break;
 case 'key':keyIn(v);break;
 case 'tip':tip=true;inspect(selected,true);break;
 case 'verify':verify();break;
 case 'pick':decide(+v);break;
 case 'mild':case 'continue':case 'close':{
 if(popup==='inquest'){backFromInquiry();break}
 if(popup==='release17'){departure17='';incoming17=null}
 let f=popup==='warning'?callback:null;callback=null;closeBox();
 if(f){if(k==='close')f.cancel();else{quietScene=k==='mild';f.run()}}break}
 }}
document.addEventListener('click',ev=>{let b=ev.target.closest('button[data-act]');if(b&&!b.disabled&&(!popup||overlay.contains(b)))action(b.dataset.act);else if(ev.target===overlay)action('close')});
document.addEventListener('input',ev=>{let x=ev.target;if(x.type==='range'){pref[x.id]=+x.value;setup()}});
window.addEventListener('keydown',ev=>{
 if(loading17||ev.isComposing||ev.keyCode===229)return;
 if(ev.target?.matches?.('input:not([type=range]),textarea,[contenteditable=true]')&&ev.code!=='Escape'){
  if(!ev.repeat&&ev.key==='Enter'&&ev.target.dataset.send){ev.preventDefault();action('ops13:'+ev.target.dataset.send)}return
 }
 if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
 if(ev.target?.matches?.('button, a[href], select, input, textarea, [contenteditable=true]')&&
    (ev.key==='Enter'||['Space','Enter','NumpadEnter'].includes(ev.code))){
  if(ev.repeat)ev.preventDefault();
  return
 }
 if(inLav18()){
  if(!popup&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(ev.code)){ev.preventDefault();downKeys[ev.code]=1;return}
  const cmd={Escape:popup?'close':'pause',KeyF:'lav18:out',KeyE:'lav18:turn',Digit1:'lav18:knock',Digit2:'lav18:voice'}[ev.code];
  if(cmd){ev.preventDefault();if(!ev.repeat)action(cmd)}
  return
 }
 if(crossing17()){
  if(ev.code==='Escape'||!popup&&['Space','Enter','NumpadEnter'].includes(ev.code)){
   ev.preventDefault();if(!ev.repeat)action(popup?'close':ev.code==='Escape'?'pause':'skipX17')
  }
  return
 }
 if(ev.code==='KeyG'&&!ev.repeat&&!orbit&&(!popup||['ops','object'].includes(popup))&&(mode==='play'||drill15)&&g.ops.apAlert17){
  ev.preventDefault();acknowledge17();return
 }
 if(mode==='tour'){tourKeyboard(ev);return}
 if(mode==='play'&&!trial&&!orbit&&!shift&&!ev.repeat&&(!popup||['ops','station','object'].includes(popup))){
  const device=Object.keys(units15).find(k=>ev.code==='Key'+units15[k][0]);
  if(device&&(!g.ops.flying||['radio','xpdr','lever'].includes(device))&&!g.ops.pio&&(device!=='ra'||g.node==='ra13')){
   ev.preventDefault();action(popup==='ops'&&opsPage13===device?'close':'ops13:'+device);return
  }
 }
 if(ev.code==='Escape'&&!ev.repeat){if(mode==='play'&&!trial&&critical13()&&(!popup||popup==='ops'||popup==='object')){pause();return}if(popup)action('close');else if(mode==='play'&&!locked)action('pause');return}
 if(popup){
 if(!ev.repeat&&ev.code==='KeyM'&&!g?.ops?.flying&&!g?.ops?.pio&&['station','stations','object','pause'].includes(popup)&&!trial&&mode==='play'&&!g.pax&&!orbit){popup==='stations'?action('close'):openStations();return}
 if(popup==='station'&&selected==='galley'&&!ev.repeat){
 if(/^[0-9]$/.test(ev.key))pouchKey(ev.key);
 if(ev.key==='Backspace')pouchKey('⌫');
 if(ev.key==='Enter'){ev.preventDefault();stationDuty('solve')}return}
 if(!ev.repeat&&ev.code==='KeyI'&&['inquest','object','dossier','pause'].includes(popup)){popup==='inquest'?backFromInquiry():openInvestigation();return}
 if(ev.repeat||popup!=='object')return;
 if(ev.code==='KeyN'){openDossier();return}
 if(caseFor()?.picks&&selected===node().at&&!g.solved){
 if(/^[1-9]$/.test(ev.key)){spliceKey(ev.key);return}
 if(ev.key==='Backspace'){ev.preventDefault();spliceKey('undo');return}}
 if(/^[0-9]$/.test(ev.key))keyIn(ev.key);
 if(ev.key==='Backspace')keyIn('⌫');
 if(ev.code==='KeyL'&&['plate','p14','b27','tape','blank','aft','manifest'].includes(selected))operate('torch');
 if(ev.key==='Enter'&&node().at===selected&&node().gate&&!g.solved){ev.preventDefault();verify()}return
 }
 if(mode!=='play')return;
 if(trial){if(!ev.repeat){
 let cmd={KeyQ:'turn',KeyL:'torch',KeyE:'commit',KeyN:'stub',KeyR:'stub',ArrowLeft:'turn',ArrowRight:'turn'}[ev.code];
 if(cmd){ev.preventDefault();action(cmd)}
 }return}
 if(yokeKey15(ev))return;
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(ev.code))ev.preventDefault();
 // A key held across a dialog or transfer is still owned by the old mode.
 if(ev.repeat)return;
 press15(ev.code);
 let key=ev.code;
 if(g.ops.flying||g.ops.pio){
  if(key==='KeyE'&&!g.ops.pio)actNear(true);
  if(key==='Space')forwardView15();
  if(key==='KeyJ')logbook();
  if(key==='KeyK')cycleLight();
  if(key==='KeyH'&&!g.ops.pio){hiddenUI=!hiddenUI;updateHUD()}
  if(key==='KeyV'&&locked)document.exitPointerLock();
  return
 }
 if(key==='KeyC'){action('orbit');return}
 if(orbit?.window){if(key==='KeyE')take714();if(key==='KeyH'&&!critical13()){hiddenUI=!hiddenUI;updateHUD()}if(key==='Space'){Object.assign(orbit,centrePane())}return}
 if(orbit){if(key==='KeyX')photoPoint();if(key==='KeyG')action('gearview');if(key==='KeyH'&&!critical13()){hiddenUI=!hiddenUI;updateHUD()}if(key==='Space'){orbit={y:-.967,a:.063,range:.988,auto:false,sun:orbit.sun};updateHUD()}return}
 if(key==='KeyM')openStations();if(key==='KeyI')openInvestigation();if(key==='KeyN')openDossier();if(key==='KeyK')cycleLight();if(key==='KeyE')actNear(true);if(key==='KeyF')standKey();if(key==='KeyL')toggleTorch();if(key==='KeyR')guide();if(key==='KeyJ')logbook();
 if(key==='KeyH'&&!critical13()){hiddenUI=!hiddenUI;updateHUD()}
 if(key==='KeyV'){if(locked)document.exitPointerLock();else screen3.requestPointerLock?.()?.catch?.(()=>notice(e('拖动环顾','Drag to look')))}
 if(key==='Space'){stopGuide();cam.a=g.up?-.075:-.242;cam.y=g.up?PI:.22;zoom=viewHeight()}
});
window.addEventListener('keyup',ev=>delete downKeys[ev.code]);
window.addEventListener('blur',()=>{resetInput();if(drill15&&!popup)practiceCard15('pause');if(mode==='play'){save();if(inLav18()&&!popup)action('pause');else if(critical13()&&!crossing17()&&(!popup||['object','ops'].includes(popup)))pause()}});
window.addEventListener('resize',fit);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopAP17();resetInput();if(inLav18()&&!popup)action('pause');if(drill15&&!popup)practiceCard15('pause');if(mode==='play'&&!popup&&critical13()&&!crossing17()){save();pause()}}
 gain()
});
screen3.addEventListener('webglcontextlost',ev=>{ev.preventDefault();ready=false;notice(e('图形上下文丢失，正在恢复','Graphics interrupted. Restoring…'))});
screen3.addEventListener('webglcontextrestored',()=>{hits=[];buf={};lampFX=null;seed=44;prep()});

