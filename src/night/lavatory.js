// One optional interval on the FX071 clock. Its state travels with the flight,
// including on rewind. Only the two transits constrain the camera.
function inLav18(){return mode==='play'&&!!g?.aux?.lock18}
function lavTape18(){
 return ['LAV   00:09',has('lavQuiet18')?'CAPT   /   IN':has('lavKnock18')?'TAP   −09 S':'OCCUPIED',has('lavVoice18')?'SIGN   /   04':has('lavQuiet18')?'MIC 01   OPEN':'SOURCE   L']
}
function canLock18(){
 const a=g.ops;
 return g.up&&!g.pax&&!trial&&!trialLive()&&!orbit&&!shift&&!critical13()&&!isX13()&&!a.sealed&&!a.recover&&!a.settle&&!a.apAlert17&&!a.fire&&!a.hold&&!a.lowAlarm&&g.san>12&&abs(g.z-5.356)<1.86
}
function lockIn18(){
 if(has('lavDone18')||inLav18())return;
 if(!canLock18()){notice(e('先处理值班事项，平稳后再来。','Attend to the flight first. Come back when things settle.'));return}
 const mark='在盥洗室反锁自己|Lock yourself in the lavatory';
 if(g.log.at(-1)?.label!==mark||g.log.at(-1).state.node!==g.node)remember13(mark);
 g.aux.lock18={phase:0,t:0,x:g.x,z:g.z,reply:'',mirror:false,closed:!g.aux.lav};
 g.aux.lav=true;tracking='';hiddenUI=false;shadeAt=null;stopVoice();
 closeBox();sound('latch');mix13();save()
}
function lavStage18(phase){
 const l=g.aux.lock18;l.phase=phase;l.t=0;
 g.aux.lav=phase===5||phase===0;
 resetInput();updateHUD();save()
}
function doorPose18(l,snap=false,dt=0){
 const v=clamp((l.t-.08)/.56),ease=t=>t*t*(3-2*t);
 let x=-1.347,z=5.395,h=1.527,mirror=l.mirror;
 if(l.phase===0){
  const u=clamp(l.t/.7),b=ease(clamp((l.t-.7)/.86));
  const inside=l.x<-.51&&abs(l.z-5.38)<.35;
  const v=ease(clamp(u*2)),w=ease(clamp(u*2-1));
  x=mix(inside?l.x:mix(l.x,0,v),x,b);z=mix(l.z,z,inside?b:w);
  h=mix(1.592,h,b);lavSlide=inside||!l.closed?1:ease(u);mirror=true
 }else if(l.phase===5){
  lavSlide=mix(l.opening??0,1,ease(v));
  x=mix(l.x,.04,ease(clamp((l.t-.68)/.79)));z=l.z;
  h=mix(l.eye??h,1.592,ease(v));mirror=false
 }else lavSlide=l.phase===1?1-ease(v):0;
 g.x=x;g.z=z;cam.p=[x,h,z];
 // Focus the real bolt or its virtual image behind the glass.
 const slip=l.phase===4&&l.reply!=='quiet';
 if(slip&&!mirror){
  const lean=snap||pref.low||pref.soft?1:ease(clamp(l.t/.54));
  cam.p[1]=mix(h,.747,lean)
 }
 const [y,a]=direction(cam.p,mirror?[-2.11,1.491,5.255]:slip?[-1.04,.076,5.4]:[-.79,1.356,5.36]);
 let t=snap||pref.low||pref.soft||l.t>.55?1:1-Math.exp(-dt*8.9);
 if(snap||l.phase<2||l.phase===5||l.t<.63){
  cam.y+=wrap(y-cam.y)*t;cam.a=mix(cam.a,a,t)
 }
 cam.f=zoom=clamp(viewHeight(),1.045,1.28)
}
function leaveLav18(){
 const l=g.aux.lock18;
 delete g.aux.lock18;g.aux.lav=true;lavSlide=1;
 g.x=.04;g.z=5.38;cam={p:[g.x,1.592,g.z],y:0,a:-.1,f:zoom=viewHeight()};
 resetInput();dirty=true;mix13();updateHUD();save();
 if(l.reply)notice(e('盥洗室记录已归档　·　N 查看手册','Lavatory entry filed　·　N for manual'))
}
function settleLav18(reply){
 const l=g.aux.lock18;
 if(l.phase!==3||l.reply)return;
 l.reply=reply;l.mirror=false;
 if(reply==='quiet'){
  flag13('lavQuiet18','隔间内无应答。门锁留存的九秒中，左座有人用我的声音报到。|No answer from the cubicle. During the nine seconds of latch audio, my voice checked in from the left seat.');
  changeSan(4);sound('chime')
 }else if(reply==='knock'){
  flag13('lavKnock18','我敲了两声。回放里，第一声从驾驶舱传来，比我早了九秒。|I tapped twice. In the playback the first tap came from the deck, nine seconds early.');
  cost13(4);tapSequence([0,.32],-.56)
 }else{
  flag13('lavVoice18','我隔门说了「有人」。值班簿把这句话记在 04 的姓名栏里。|I said “Occupied.” The watch log filed the word under 04.');
  cost13(10);if(!g.ops.seat&&!g.ops.dismissed)g.ops.requested=true;
  if(!pref.soft&&!quietScene)playList(['captain'])
 }
 g.flags.lavDone18=true;dirty=true;lavStage18(4);
 if(g.san<=12)terminal13(13)
}
function lavInput18(cmd){
 if(!inLav18()||popup)return;
 const l=g.aux.lock18;
 if(cmd==='out'){
  if(l.phase===5)return leaveLav18();
  if(l.phase===0&&(l.t<.7||g.x>=-.5)){
   // The pilot is still outside the door or standing at the mirror.
   delete g.aux.lock18;resetInput();lavSlide=1;mix13();updateHUD();save();return
  }
  l.x=g.x;l.z=g.z;l.eye=cam.p[1];l.opening=lavSlide;sound('latch');lavStage18(5);return
 }
 if(cmd==='turn'&&l.phase>=2&&l.phase<=4){
  l.mirror=!l.mirror;
  if(l.phase===2){if(l.t<.58)tapSequence([0],.28);lavStage18(3);return}
  doorPose18(l,true);updateHUD();save();return
 }
 if(cmd==='voice'||cmd==='knock')settleLav18(cmd)
}
function stepLav18(dt){
 const l=g.aux.lock18,old=l.t;l.t+=dt;
 if(l.phase>=2&&l.phase<=4){
  const held=k=>downKeys[k]?1:0;
  cam.y=wrap(cam.y+(held('ArrowRight')-held('ArrowLeft'))*1.94*dt);
  cam.a=clamp(cam.a+(held('ArrowUp')-held('ArrowDown'))*1.51*dt,-1.51,1.51)
 }
 if(l.phase===0&&old<.95&&l.t>=.95)sound('step');
 if(l.phase===5&&old<1.16&&l.t>=1.16)sound('step');
 doorPose18(l,false,dt);
 if(l.phase===0&&l.t>=1.56){sound('latch');lavStage18(1)}
 else if(l.phase===1&&l.t>=.73){sound('latch');lavStage18(2)}
 else if(l.phase===2){
  for(const t of [.58,.86,1.71])if(old<t&&l.t>=t)tapSequence([0],.28);
  if(old<1.83&&l.t>=1.83)lavHUD18();
  if(l.t>=1.83&&dot(unit(sub([-2.11,1.49,5.255],cam.p)),basis(cam.y,cam.a)[2])>.954)lavInput18('turn')
 }else if(l.phase===3){
  if(l.t>=9){settleLav18('quiet');return}
  for(const t of [5,5.28,6.13])if(old<t&&l.t>=t)tapSequence([0],-.49);
  if(Math.floor(old)!==Math.floor(l.t)){
   const el=$('lavTimer18');if(el)el.textContent=String(9-Math.floor(l.t));
   if(old<5&&l.t>=5)$('lavLine18').textContent=lavLine18(l)
  }
 }else if(l.phase===5&&l.t>=1.47)leaveLav18()
}
function lavLine18(l){
 if(l.phase===0)return e('你把双脚收进门槛。门外还留着一双湿脚印。','You pull both shoes over the sill. A pair of wet prints stays in the aisle.');
 if(l.phase===1)return e('你从里面扣死了门闩。','You slide the bolt home from inside.');
 if(l.phase===2)return l.t<1.83?e('门外两声轻敲，隔了一拍，第三声贴着耳朵响。','Two light taps. A pause. A third, right next to your ear.'):e('门闩停在「使用中」。门背有行铅笔字。「先看镜子，再决定要不要答。」','The bolt reads OCCUPIED. In pencil below it, “Check the mirror before you answer.”');
 if(l.phase===3)return l.t<5?e('镜子里，闩还在「无人」那头。门外是你自己的声音。「里面有人吗？」','In the mirror the bolt still says VACANT. Your own voice asks from outside, “Anybody in there?”'):g.ops.watch&&g.ops.awayWho!=='fo'&&g.ops.seat!=='fo'?e('马丁在门外压低声音。「我接了你的班。刚才回左座那个，跟你穿一样的鞋。」','Martin whispers, “I took the watch. The one who just sat down in your seat wears your shoes.”'):e('敲门声转到了镜子里。「机长，左座空着。我只需要你说一声有人。」','The taps move behind the mirror. “Captain, the left seat is empty. Just say it’s occupied.”');
 if(l.phase===5)return e('锁舌退开。外面的灯一盏接一盏地亮回去。','The bolt slides back. The lights in the aisle return one by one.');
 if(l.reply==='quiet')return e('你一声没出。第九秒，舱内广播响起。「机长已回左座。」你摸了摸门闩。还扣着。','You stay silent. At nine seconds the PA says, “Captain back in the left seat.” You feel the bolt. Still locked.');
 if(l.reply==='knock')return e('你用指节敲了两下。门底滑进一条纸带，声纹有两处尖峰。印着的时间比现在早九秒。','You tap twice. A strip of paper slides under the door. Two peaks on a waveform, stamped nine seconds ago.');
 return e('「有人。」门外也说了这两个字。门缝里露出一截值班簿，姓名栏写着「04」，你的话被填在下一格。','“Occupied.” The voice outside speaks in unison. Through the crack you see the watch log. Name, 04. Signature, your word.')
}
function lavHUD18(){
 const l=g.aux.lock18;
 hud.className='lav18';for(const id of ['pilot15','status13','aim','pointer','echoHUD'])$(id).hidden=true;
 $('top').innerHTML='<span class="inline mono">'+I('logo')+call13()+'</span>'+tag(e('前舱　／　盥洗室','FWD　／　LAV'))+'<span class="mono">SAN '+g.san+'</span>'+icon('pause','pause','暂停|Pause');
 $('story').innerHTML='<div class="row">'+e('门里的人','The one inside')+'<small>'+(l.phase===3?e('保持沉默　','Hold silence　')+'<b id="lavTimer18">'+Math.ceil(9-l.t)+'</b> s':l.phase===4?e('交接副本　04','WATCH COPY　04'):e('门锁录音　09 s','LATCH TAPE　09 s'))+'</small></div><p class="storyText" id="lavLine18">'+lavLine18(l)+'</p>';
 $('guide').innerHTML='';
 const turn=l.phase>=2&&l.phase<=4?btn('lav18:turn',(l.mirror?l.phase===4&&l.reply!=='quiet'?e('看纸条','Check slip'):e('看门锁','Check bolt'):e('看镜子','Check mirror'))+kbd('E'),l.phase===2?'primary':''):'';
 $('actions').innerHTML=(l.phase===3?btn('lav18:knock',e('回敲两声','Tap twice')+kbd('1'))+btn('lav18:voice',e('回答「有人」','Say “Occupied”')+kbd('2')):'')+turn+btn('lav18:out',(l.phase===5?e('返回通道','To aisle'):e('开门离开','Unlock and leave'))+kbd('F'),l.phase===4?'primary':'')
}
