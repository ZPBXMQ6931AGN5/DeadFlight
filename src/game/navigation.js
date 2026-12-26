const hitBy=k=>hits.find(o=>o.id===k);
let fear=0,lastSave=0,lastMessage='',moving=false;
function available(o){
 if(inLav18())return false;
 if(o.id==='watch04')return !!g.ops?.seat&&!g.pax&&g.z<2.54;
 if(o.id==='axe13')return !g.pax&&g.z<2.54;
 
 if(o.id==='port')return g.up&&!g.pax&&abs(g.z-windowZ)<=.887;
 if(o.id==='mirror')return !!(g.up&&!g.pax&&g.aux?.lav&&lavSlide>.73&&g.z>4.87&&g.z<5.83);
 if(o.id==='lavatory'&&g.aux?.lav&&g.x<-.66)return false;
 if(o.zone==='latch')return g.up&&abs(g.z-2.714)<2.01&&node().at!=='door';
 if(o.zone==='gate')return g.up&&abs(g.z-2.714)<2.05&&(!g.open||node().at==='door');
 if(o.zone==='hold')return g.up&&g.z>=2.94&&(!g.pax||o.id==='aft')&&abs(o.p[2]-g.z)<1.86;
 if(g.up&&g.z>2.52)return false;
 if(o.id==='seat'&&!g.up||o.id==='lin'&&!g.up||o.id==='manifest'&&!g.up)return false;
 if(g.up&&o.id==='seat')return true;
 const p=eye||cam.p,q=o.p;
 const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2];
 return dx*dx+dy*dy+dz*dz<3.64*3.64
}
function goalHit(){
 let obj=hitBy(aimId());
 if(obj.zone==='hold'&&!g.open&&(!g.up||g.z<2.714))return hitBy('door');
 if(obj.zone==='deck'&&g.up&&g.z>2.85&&!g.open)return hitBy('door');
 return obj
}
const focal=k=>{let h=hitBy(k);return h?h.aim19||h.p:[0,1,0]};
function turnTo(p,done,f){
 let [y,a]=direction(cam.p,p);
 look={yaw:y,a,end:done};zoom=f||1.14;hover=null
}
function stopGuide(){movePath=null;look=null}
function viewHeight(){return clamp(2*Math.atan(.968/(innerWidth/innerHeight)),.908,1.338)}
function shiftSeat(up,after=null){
 if(shift)return;
 if(!up&&g.ops?.seat==='capt'){notice(e('左座已被占用，按 B 核对机组。','Left seat occupied. Press B for the crew.'));openOps13('crew');return}
 if(!up&&g.z>2.52){notice(e('沿通道返回驾驶舱后即可入座','Return to the cockpit to sit down'));return}
 resetInput();let end=up?{p:[0,1.598,1.55],y:PI,a:-.123,f:viewHeight()}:baseCam();if(!up)end.f=viewHeight();
 shift={t:0,cam:copy(cam),end,up,after};sound('latch');zoom=end.f
}
function reach(o){
 let [x,,z]=o.p;
 if(!g.up||o.zone==='gate'||o.zone==='deck'&&g.z<2.39)return true;
 return g.up&&o.zone==='hold'&&abs(z-g.z)<1.86
}
function walkTo(z,what){movePath={z,what};hover=null;zoom=viewHeight()}
function guide(){
 if(shift||trial||g.ops.flying||g.ops.pio)return;
 if(movePath||look){stopGuide();return}
 let o=hitBy(aimId()),k=o.id;
 if(k==='door'&&g.node==='threshold'&&g.up&&g.z>4.08){walkTo(3.729,'door');return}
 if(k==='latch'&&g.up&&g.z>4.08){walkTo(3.664,'latch');return}
 if(stationStops.includes(k)&&o.zone==='hold'&&g.up&&(g.open||g.z>2.77)){
 if(k==='port'){walkTo(windowZ,'port');return}
 let stop=k==='lavatory'?5.36:o.p[2];
 if(abs(stop-g.z)>.23||abs(g.x)>.45){walkTo(stop,k);return}
 }
 if(!g.up&&(o.zone!=='deck'||['lin','manifest'].includes(k))){shiftSeat(true,guide);return}
 if(o.zone==='deck'&&!['manifest','lin'].includes(k)&&g.up){
 if(g.z>2.36){if(!g.open){if(g.z>4.1)walkTo(3.89,'door');else turnTo(focal('door'));return}
 walkTo(1.56,'guidedSeat');return}
 shiftSeat(false,guide);return
 }
 if(o.zone==='deck'&&g.up&&g.z>=2.37){if(!g.open)walkTo(3.9,'door');else walkTo(1.54,k);return}
 if(o.zone==='hold'&&!g.open&&g.z<2.71){turnTo(focal('door'));return}
 if(o.zone==='hold'&&(!reach(o)||abs(zDist(o))>1.4)){
 walkTo(k==='aft'?47.266:o.p[2]-.61,k);return}
 if(k==='door'&&g.z>4.3){walkTo(3.92,k);return}
 turnTo(o.aim19||o.p,null,o.zone==='hold'?1.16:k==='oh'||k==='fcp'||k==='crew'?1.09:k==='door'?1.24:.89)
}
const zDist=o=>o.p[2]-g.z;
function useObject(o){
 if(trial||!o||shift||popup||mode!=='play')return;
 const contact=o;
 if(o.id==='radioR')o=hitBy('radio');
 if(g.ops.pio||g.ops.flying){
  if(o.id==='yoke')toggleYoke15();
  else if(g.ops.flying&&!g.ops.pio&&['radio','xpdr','lever'].includes(o.id))openOps13(o.id);
  return
 }
 if(!available(o))return;
 stopGuide();
 if(o.id==='yoke'){if(g.up)shiftSeat(false,toggleYoke15);else toggleYoke15();return}
 if(o.id==='lever'||o.id==='xpdr'){openOps13(o.id);return}
 if(o.id==='radio'&&node().at!=='radio'&&tracking!=='radio'&&!caseFor()&&!g.pax){record(o.id);openOps13('radio');return}
 if(['watch04','axe13'].includes(o.id)){openOps13('crew');return}
 if(serviceItems.includes(o.id)&&!g.pax){
 let id=o.id;if(tracking===id)tracking='';
 if(id==='port'&&(g.x<1.56||abs(g.z-windowZ)>.095)){walkTo(windowZ,id);movePath.inspect=true;return}
 turnTo(o.p,()=>stationPanel(id),1.21);return
 }
 if(o.id==='latch'){toggleDoor();return}
 if(directActions[o.id]){let a=directActions[o.id],s=nameOf(o.id);if(a==='ap'&&g.node==='speed714'){notice('AP OFF　/　IAS DISAGREE');return}operate(a,true);
 let label=a==='ap'?'AP'+g.ap:a==='nav'?g.nav?'NAV':'TRK HOLD':a[0]==='i'?g.iso[+a[1]]?'ON':'OFF':a[0]==='s'?'':g.range[+a.at(-1)]+' NM';
 sound('press');notice(s+'   '+label);return}
 if(o.id==='seat'){shiftSeat(false);return}
 if(o.id==='door'&&node().at!=='door'){toggleDoor();if(tracking&&g.open)notice(e('再按 R 继续前往证据位置','R continues to evidence'));return}
 if(g.up&&o.zone==='deck'&&!['lin','manifest','cd3','radio','oh','sdcp','crew'].includes(o.id)){shiftSeat(false,()=>turnTo(o.aim19||o.p,()=>inspect(o.id),1.02));return}
 turnTo(contact.aim19||contact.p,()=>inspect(o.id),o.zone==='hold'?1.14:1.01)
}
function toggleDoor(){if(g.ops?.sealed){notice(e('门封已签。按 B 查看值班记录。','Seal signed. Press B for the watch.'));return}if(g.bolt&&!g.open&&!g.pax){stationPanel('latch');return}if(g.open&&abs(g.z-2.714)<.404){notice(e('请先离开门轨','Step clear of the door'));return}g.open=!g.open;sound('latch');save();updateHUD()}
const directHit15=h=>['yoke','radio','radioR','xpdr','lever'].includes(h?.id);
function target15(){
 const pointed=hover&&!locked&&!movePath?rayPick(...hover):null;
 if(pointed)return pointed;
 const hit=rayPick(),goal=goalHit();
 if(directHit15(hit)||directActions[hit?.id]||g.ops.pio||g.ops.flying)return hit;
 if(available(goal)&&dot(unit(sub(goal.aim19||goal.p,eye)),axes[2])>.982)return goal;
 return hit
}
function actNear(fromKey=false){
 if(shift||!axes||orbit)return;
 let h=target15();
 if(!h){
  if(g.ops.flying||g.ops.pio)return;
  if(g.up&&!g.open&&abs(g.z-2.714)<1.5&&abs(dot(axes[2],Z))>.32)h=hitBy('door');
  else{guide();return}
 }
 if(fromKey&&h.id==='yoke'){
  notice(g.ops.flying?e('按回车或单击操纵盘交还。','Enter or click the yoke to hand back.'):e('按回车、X 或单击操纵盘接管。','Press Enter, X or click the yoke.'));
  return
 }
 useObject(h)
}
function toggleTorch(){g.torch=!g.torch;sound('press');save();updateHUD()}
function updateHUD(){
 if(mode==='tour'){tourHUD();return}
 if(inLav18())return lavHUD18();
 if(mode!=='play'||!g)return;
 $('pilot15').hidden=true;$('status13').hidden=true;if(orbit){if(orbit.window)portHud();else orbitHUD();return}
 let s=node(),now=s.id,at=aimId();if(critical13()&&!g.ops.flying)hiddenUI=false;
 hud.className=(g.up?'up ':'')+(hiddenUI?'clean':'');
 $('top').innerHTML='<span class="inline mono">'+I('logo')+call13()+'</span><span class="loc">'+stationName()+'</span>'+tag(s.time+' UTC')+'<div class="san" style="color:'+(g.san<=48?'#ff9479':'#9ee0df')+'">SAN '+g.san+'<span style="--fill:'+g.san+'%"></span></div>'+btn('briefcase',(pageOpen()&&!has('page8')?'◆ ':'')+e('调查','Inquiry')+kbd('I'),'minor hudNotes')+icon('files','log','规则与证据 N|Rules and evidence N')+(!critical13()?icon('orbit','jet','机外视角 C|Exterior view C'):'')+icon('how','help','操作指南|Controls')+icon('pause','pause','暂停|Pause');
 $('story').innerHTML='<div class="row">'+T(s.title)+' <small>'+T(places[chapter()])+'</small></div><p class="storyText">'+getStory(s)+'</p>';
 if(g.ops.flying||g.ops.pio){flightHud15();return}
 $('guide').innerHTML=btn('guide',I('aim')+nameOf(at)+kbd('R'),'','')+'<small class="hintKeys">'+(g.up?e('WASD 步行　Shift 快走　E 调查','WASD Walk　Shift Jog　E Inspect'):e('E 调查　回车 / X 接管　R 定位','E Inspect　Enter / X Fly　R Locate'))+'</small>';
 $('actions').innerHTML=deckButtons15()+btn('up',I('walk')+(g.up?(g.z>2.52?e('回舱','Return'):e('入座','Sit')):e('起身','Stand'))+kbd('F'),'')+btn('torch',I('lamp')+e('手电','Light')+kbd('L'),g.torch?'on':'')+(!g.pax?btn('stations',e('舱段','Deck')+kbd('M'),''):'')+btn('log',I('log')+e('记录','Log')+kbd('J'),'')+btn('guide',I('aim')+e('引路','Guide'),'');
 foldActions17();
 paintStatus13();screen3.style.cursor='';lastMessage='!';$('pointer').hidden=$('aim').hidden=true
}
function indicate(){
 if(g.ops.flying||g.ops.pio||fx13&&fx13.t<3.4){$('aim').hidden=$('pointer').hidden=true;return}
 if(trial||popup||hiddenUI||shift)return;let o=goalHit(),[x,y,d]=project(o.aim19||o.p),marker=$('pointer');
 let visible=d>0&&x>.015&&x<.985&&y>.08&&y<.94&&(!g.up?o.zone==='deck'&&!['lin','manifest'].includes(o.id):!(o.zone==='deck'&&g.z>3.05));
 marker.hidden=!visible;
 if(visible){marker.style.left=x*100+'%';marker.style.top=y*100+'%'}
 let a=target15();
 let v=movePath?'walk':a?.id||'',msg=v+(movePath?' '+Math.ceil(abs(g.z-movePath.z)):'');
 if(msg!==lastMessage){
 lastMessage=msg;screen3.style.cursor=hover&&a?'pointer':'';let label=v==='walk'?e('停止引路','Stop')+' · '+Math.ceil(abs(g.z-movePath.z))+' m':v?nameOf(v):'';
 $('aim').hidden=!v;$('aim').innerHTML=v?btn(v==='walk'?'guide':'use:'+v,kbd(v==='walk'?'R':v==='yoke'?'↵':'E')+label,''):''
 }
}

