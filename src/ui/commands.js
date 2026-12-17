function action(a){
 /* web */ if(a==='new'||a==='resume')queueMicrotask(warmAudio);
 let [k,v]=a.split(':');audio();if(k!=='try')sound('press');if(k==='tour'){tourOpen(+v);return}if(mode==='tour'&&k==='angle'&&tourStop===0){setShot(+v);return}if(mode==='tour'&&tourCommand(k))return;
 if(trial&&!popup){trialAction(k);return}
 if(trial&&k==='orbit'){closeBox();return}
 switch(k){
 case 'mute':if(pref.volume){pref.last=pref.volume;pref.volume=0;stopVoice()}else pref.volume=pref.last||40;setup();home();break;
 case 'fullscreen':try{let p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch(()=>notice(e('请使用浏览器全屏','Use browser fullscreen')))}catch{notice('F11')}break;
 case 'new':settings(true);break;
 case 'prefs':if(popup==='bench')stopVoice();settings();break;
 case 'level':pref.level=+v;setup();settings(popup==='new');break;
 case 'lampLevel':cycleLight();break;
 case 'tog':pref[v]=!pref[v];if(v==='voice'&&!pref.voice)stopVoice();setup();settings(popup==='new');break;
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
 case 'replay':g=fresh();g.node=['memory','cabin'].includes(ends[+v][1])?'e5':'a6';try{prep()}catch{notice('WebGL required');break}closeBox();quietScene=pref.soft;let show=()=>{stage.innerHTML='';finish(+v,true)};if(['crash','cabin'].includes(ends[+v][1]))warn(show);else show();break;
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
 let f=popup==='warning'?callback:null;callback=null;closeBox();if(f){quietScene=k!=='continue';f()}break}
 }}
document.addEventListener('click',ev=>{let b=ev.target.closest('button[data-act]');if(b&&!b.disabled&&(!popup||overlay.contains(b)))action(b.dataset.act);else if(ev.target===overlay)action('close')});
document.addEventListener('input',ev=>{let x=ev.target;if(x.type==='range'){pref[x.id]=+x.value;setup()}});
window.addEventListener('keydown',ev=>{
 if(ev.ctrlKey||ev.altKey||ev.metaKey)return;if(mode==='tour'){tourKeyboard(ev);return}
 if(ev.code==='Escape'&&!ev.repeat){if(popup)action('close');else if(mode==='play'&&!locked)action('pause');return}
 if(popup){
 if(!ev.repeat&&ev.code==='KeyM'&&['station','stations','object','pause'].includes(popup)&&!trial&&mode==='play'&&!g.pax&&!orbit){popup==='stations'?action('close'):openStations();return}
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
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(ev.code))ev.preventDefault();downKeys[ev.code]=1;if(ev.repeat)return;
 let key=ev.code;
 if(key==='KeyC'){stationRedo714();return}
 if(orbit?.window){if(key==='KeyE')take714();if(key==='KeyH'){hiddenUI=!hiddenUI;updateHUD()}if(key==='Space'){Object.assign(orbit,centrePane())}return}
 if(orbit){if(key==='KeyX')photoPoint();if(key==='KeyG')action('gearview');if(key==='KeyH'){hiddenUI=!hiddenUI;updateHUD()}if(key==='Space'){orbit={y:-.967,a:.063,range:.988,auto:false,sun:orbit.sun};updateHUD()}return}
 if(key==='KeyM')openStations();if(key==='KeyI')openInvestigation();if(key==='KeyN')openDossier();if(key==='KeyK')cycleLight();if(key==='KeyE')actNear();if(key==='KeyF')standKey();if(key==='KeyL')toggleTorch();if(key==='KeyR')guide();if(key==='KeyJ')logbook();
 if(key==='KeyH'){hiddenUI=!hiddenUI;updateHUD()}
 if(key==='KeyV'){if(locked)document.exitPointerLock();else screen3.requestPointerLock?.()?.catch?.(()=>notice(e('拖动环顾','Drag to look')))}
 if(key==='Space'){stopGuide();cam.a=g.up?-.075:-.242;cam.y=g.up?PI:.22;zoom=viewHeight()}
});
window.addEventListener('keyup',ev=>delete downKeys[ev.code]);
window.addEventListener('blur',()=>{resetInput();if(mode==='play')save()});
window.addEventListener('resize',fit);
document.addEventListener('visibilitychange',gain);
screen3.addEventListener('webglcontextlost',ev=>{ev.preventDefault();ready=false;notice(e('图形上下文丢失，正在恢复','Graphics interrupted. Restoring…'))});
screen3.addEventListener('webglcontextrestored',()=>{hits=[];buf={};lampFX=null;seed=44;prep()});

