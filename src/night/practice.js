// Isolated flight-deck preview. Keep the tour's state completely separate
// from its exercise, the player's save slot, log and ending collection.
let drill15=null;
function leaveDrill15(){
 if(!drill15)return;
 resetInput();stopVoice();stopNight13();
 g=drill15.saved;drill15=null;dirty=true;
 if(popup==='drill')closeBox()
}
function beginDrill15(kind){
 if(mode!=='tour'||tourStop!==1)return;
 leaveDrill15();
 drill15={kind,saved:g,time:0,peak:1,min:1};
 g=fresh();g.roll=0;initLedger();
 g.absent=true;g.lightMode=1;cam=baseCam();cam.f=zoom=viewHeight();
 resetInput();hiddenUI=false;dirty=true;
 if(kind==='lsas'){
  g.node='d2pulse';startUpset15(g.ops);disconnect17(true)
 }
 flightHud15();mix13()
}
function practiceCard15(result){
 resetInput();stopVoice();stopNight13();const d=drill15,m=g.ops.pio;
 const ok=result==='caught',paused=result==='pause';
 d.done=!paused;
 let advice=paused?e('按回车或单击操纵盘接管。X 只接管。用空格将视线转回前方。','Enter or click the yoke to take control. X only takes over. Space centres the view.'):
  ok?e('机翼已放平，俯仰稳定三秒。纸带保留了接管前后的曲线。','Wings level. Pitch was steady for three seconds. Compare both sides of the handoff.'):
  !m?e('姿态超限。短按修正，提前松键，留意飞机还有惯性。','Outside limits. Try shorter inputs. Release before you reach the target.'):
  !m.started?e('左座一直空着。下次听见断开声，按 X 或回车接管。','No handoff. Press X or Enter on the disconnect tone.'):
  m.reversals>=2?e('连续反向修正被 04 复写。松开按键，先看白线的趋势。','04 copied the rapid reversals. Release the keys and watch the white line.'):
  abs(m.bias)>=.57?e('零点仍有偏差。看提示短按 W 或 S，等偏差减小再修正。','Neutral is offset. Tap W or S as indicated and wait for the response.'):
  e('用 A 或 D 放平机翼，松键，保持三秒。','Level the wings with A or D. Centre the yoke for three seconds.');
 let report=tag('MD-11　/　'+(m?'LSAS':'MANUAL')+'　·　'+d.time.toFixed(1)+' s')+
  '<p class="mono">'+d.min.toFixed(2)+' … '+d.peak.toFixed(2)+' G'+(m?'　/　'+e('反向 ','REV ')+m.reversals:'')+'</p>';
 if(m?.record.length>1)report+='<canvas class="tape15" id="paper15" width="650" height="148"></canvas>';
 modal('drill',paused?e('练习暂停','Practice paused'):ok?e('已恢复平稳','Stabilised'):e('失去控制','Loss of control'),report+'<p>'+advice+'</p>'+
  row((paused?btn('resumeDrill',e('继续','Continue'),'primary'):'')+btn('againDrill',e('重新练习','Restart'),paused?'':'primary')+
   btn('otherDrill',m?e('自由手飞','Free flight'):e('震荡练习','LSAS'))+btn('exitDrill',e('返回驾驶舱预览','Exit practice'))));
 if(m?.record.length>1)trace15($('paper15'),m.record)
}
function drillCommand15(k){
 if(!drill15)return false;
 if(k==='close'||k==='resumeDrill'){
  if(drill15.done)tourOpen(1);else{closeBox();mix13()}
 }else if(k==='againDrill')beginDrill15(drill15.kind);
 else if(k==='otherDrill')beginDrill15(drill15.kind==='lsas'?'free':'lsas');
 else if(k==='exitDrill')tourOpen(1);
 else if(k==='drillPause')practiceCard15('pause');
 else if(k==='fly15')toggleYoke15();
 else if(k==='centre15')forwardView15();
 return true
}
function drillFrame15(dt){
 stepAP17(dt);
 if(popup)return;
 const d=drill15,a=g.ops;
 if(a.flying||a.pio||a.settle){
  const result=integrate15(a,dt);
  d.time+=dt;d.peak=max(d.peak,a.pio?.peak??a.loadG);d.min=min(d.min,a.pio?.trough??a.loadG);
  if(result){practiceCard15(result);return}
  if(clock-lastTex>.1)dirty=true
 }
 travel(dt);refreshTex();drawFlight15();render(cam,{...lighting(),dawn:.4,light:1.12})
}
