// Timers live in the save. Only the foreground flight and its working consoles consume them.
let fx13=null,checkpoint13=0,statusTime13=0;
function remember13(label){g.log.push(snapshot(label))}
function cost13(n){changeSan(-n);dirty=true}
function shortcut13(i){
 if(!node().opts[i])return;
 selected=node().at;popup='object';decide(i)
}
function terminal13(id){closeBox();finish(id,false);return true}
function handle13(v){
 if(!v||mode!=='play'||trial||shift||orbit)return;
 let a=g.ops,page=opsPage13;
 if(Object.hasOwn(units15,v)){
   if(v==='food'&&(selected!=='galley'||!g.up||g.pax||abs(g.z-hitBy('galley').p[2])>1.9))return;
   if(v==='ra'&&g.node!=='ra13')return;
   openOps13(v);return
 }
 if(v==='task')return back13();
 if(v==='galley')return stationPanel('galley');
 if(v==='nap'||v==='rest'){
  if(selected!=='rest'||g.aux.napped||g.pax||!g.up||abs(g.z-hitBy('rest').p[2])>1.9)return;
  remember13(v==='nap'?'短休两分钟|Short rest':'长休九分钟|Long rest');
  let long=v==='rest',exposure=(long?55:12)+a.away*.26+a.load+(a.watch?-19:24)+(a.seat?36:0)+(has('open714')?13:0);
  g.aux.napped=true;a.away+=long?92:21;a.rest=long?9:2;
  if(exposure>90||exposure>50&&!a.watch)return terminal13(41);
  if(exposure>51){cost13(14);a.requested=true;flag13('sleep13','值班簿里多了个签名。左座被占。|An extra signature. Left seat occupied.');takeSeat13('capt');notice(e('门没关。醒来时有人坐在你的座位上。','The door was left open. Your seat is occupied.'))}
  else{changeSan(long?14:6);a.load-=10;flag13('rested13','轮休交接收到真人复述。|Relief pilot confirmed.');notice(e('交接有回读　SAN +','Watch confirmed　SAN +')+(long?14:6))}
  if(g.san<=12)return terminal13(13);
  closeBox();save();return
 }
 if(popup!=='ops')return;
 if(page==='ra'&&/^ra[0-3]$/.test(v)&&g.node==='ra13')return shortcut13(+v[2]);
 if(/^eat[0-3]$/.test(v)&&page==='food'){
  let i=Number(v[3]);if(a.ate.includes(i))return;
  remember13(menu13[i][0]);a.ate.push(i);note13(menu13[i][0]);
  if(i===0){changeSan(10);a.load-=12;notice('SAN +10')}
  if(i===1){cost13(9);a.requested=true;flag13('coffee13','喝下去的咖啡，从马丁胸前的口袋里滴出来。|The coffee leaked from Martin’s pocket.');playList(['captain']);notice('SAN −9')}
  if(i===2){a.ritual=2;changeSan(3);notice(e('杯底　熄灯，带杯过门，倒扣在鞋印之间。','Lights off. Invert the cup between the prints.'))}
  if(i===3)return terminal13(31)
 }else if(page==='radio'||page==='xpdr'){
  const allowed=page==='radio'?['set','swap','v1','v2','guard','centre','atc','pan','mayday']:['squawk','7500','7600','7700','band'];
  if(!allowed.includes(v))return;
  if(['swap','v1','v2','guard','centre'].includes(v)&&!carrier13()&&(v==='swap'||/^v[12]$/.test(v))&&a.vhf[2-g.vhf]===foldFreq13)remember13('切入 131.400|Listen on 131.400');
  if(radioCmd13(v)===false)return
 }else if(['lever','fire','oxygen','altitude'].includes(page)){
  const valid={lever:/^((minus|plus|idle)[0-2]|sync)$/,fire:/^(arm[123]|xfeed|bottle)$/,oxygen:/^oxy$/,altitude:/^(handover|cancel|level)$/};
  if(!valid[page].test(v))return;
  if(!deck13())return;
  let j=+v.at(-1);
  if(/^(minus|plus|idle)[0-2]$/.test(v)&&!a.isolated[j]){
   a.engine[j]=v.startsWith('idle')?0:clamp(a.engine[j]+(v.startsWith('plus')?10:-10),0,100)
  }else if(v==='sync')a.engine=a.engine.map((x,j)=>a.isolated[j]?0:72);
  else if(/^arm[1-3]$/.test(v)&&a.fire)a.arm=j;
  else if(v==='xfeed'&&a.arm&&a.fire){
   if(a.engine[a.arm-1]>0){notice(e('该路推力未回慢车。','Thrust above idle.'));return}
   if(!a.isolated[a.arm-1]){a.isolated[a.arm-1]=true;sound13('ban1shut',.77);note13('ENG '+a.arm+'　/　OFF')}
  }else if(v==='bottle'&&a.fire&&a.bottles){
   if(!a.isolated[a.arm-1]){notice(e('核对选中引擎和隔离灯。','Check selection and isolation.'));return}
   a.bottles--;sound13('wind',.35,1.7);
   if(a.arm===3){a.fire=false;a.profile='smoke';flag13('usedBottle13','ENG 3　／　FIRE OUT');stopVoice();notice('ENG 3　/　FIRE OUT')}
   else{cost13(6);notice(e('三号火警仍在。','ENG 3 STILL ON FIRE.'))}
  }else if(v==='oxy'&&cant13()){a.oxygen=true;flag13('oxygen13','OXYGEN　／　ON');sound13('wind',.17,1.1)}
  else if(g.node==='highPull'||g.node==='highSafe13'){
   if(v==='handover'&&!a.release){a.release=true;disconnect17(false)}
   if(v==='cancel'&&a.release){a.hold=false;a.pitch=max(3,a.pitch*.57)}
   if(v==='level'&&!a.hold&&a.release&&!a.recover){a.recover=true;a.limit=0;stopVoice();return shortcut13(0)}
  }
 }else if(page==='crew'){
  if(v==='lock'&&!a.sealed&&!g.pax&&deck13()&&abs(g.z-2.714)>.41){g.open=false;g.bolt=!g.bolt;sound('latch')}
  if(v==='assign'&&!a.awayWho&&!echoSeat13()&&deck13()){a.watch=true;note13('马丁　「我看着高度。你回来时，我会再念一次。」|MARTIN　“I have altitude. I’ll repeat that when you return.”')}
  if(v==='admit'&&!a.seat&&!g.bolt&&!a.sealed&&!a.dismissed&&!g.pax&&deck13()){
    remember13('允许 04 进入|Admit 04');g.open=false;door=0;takeSeat13(a.awayWho||'jump');a.requested=false
  }
  if(v==='deny'&&!a.seat&&deck13()&&!g.pax){a.requested=false;g.bolt=true;g.open=false;note13('门外的手慢慢从窥镜上移开。|A hand leaves the peephole.')}
  if(['speak','stare','axe','ignore'].includes(v)&&a.seat){
   if(!deck13()&&v!=='ignore'){notice(e('先返回驾驶舱。','Return to the flight deck.'));return}
   remember13(({speak:'询问 04|Question 04',stare:'注视 04|Watch 04',axe:'消防斧|Fire axe',ignore:'沉默|Silence'})[v]);
   if(v==='ignore'){
    cam.y=0;cam.a=-.245;stopGuide();a.stare=0;
    if(a.seat==='jump'||has('voidCall13')){a.seat='';a.rx=0;a.warning=0;a.dismissed=true;a.vacant=false;flag13('ignored13','第四条肩带自己扣上了，座位是空的。|Fourth belt clicks shut. Empty seat.')}
    else{a.warning=1;note13('右窗有人打出 75 和两个圆圈。|A shape at the window traces 75 and two circles.')}
   }else if(v==='axe'){flag13('axe13');return terminal13(a.seat==='jump'&&a.watch&&g.roll%7===2?40:30)}
   else{
    if(v==='stare'){let [y,p]=direction(cam.p,slot13[a.seat]);cam.y=y;cam.a=p}
    if(provoke13(v==='speak'?2:1))return
   }
  }
 }
 if(g.san<=12)return terminal13(13);
 if((a.oxygen&&cant13()||g.node==='fireSight'&&!a.fire)&&a.help){a.limit=0;stopVoice();notice(e('救援台已接手。返回任务完成交接。','Rescue confirms. Return to task.'))}
 save();dirty=true;updateHUD();openOps13(page,true)
}
function provoke13(n){
 let a=g.ops;a.warning+=n;a.stare=0;cost13(n*5);fear=3;dirty=true;
 if(a.warning>=3)return terminal13(29);
 if(g.san<=12)return terminal13(13);
 playList(['count']);note13('有人把手搭到你肩上。不要回答。|A hand on your shoulder. Don’t answer.');notice(e('04 在靠近。按 B，机组。','04 is leaning in. B → Crew.'));return false
}
function alarm13(){
 let a=g.ops;
 if(a.fire)playList(['Level3Tritone','ENG3Fire']);
 else if(cant13()&&!a.oxygen)playList(['CabinAltitude']);
 else if(g.node==='highPull'){
  if(a.ias<203){sound13('bastall',.65);playList(['StabMotion'])}else playList(['Altitude'])
 }else if(g.node==='ra13'&&a.elapsed>0)playList([raUp13()?'climb':'descend']);
}
function emergency13(dt){
 let a=g.ops,tm=a.elapsed;
 if(a.limit){
   a.elapsed+=dt;
   let q=clamp(a.elapsed/a.limit);
   if(g.node==='highPull'){
    a.alt=43800+1200*clamp(q*1.9);a.pitch=a.hold?5+17*q*q:3+6*q;
    a.ias=251-105*Math.pow(q,1.35);
    if(a.ias<=188&&!a.stalled){a.stalled=true;sound13('bastall',.7);notice('STALL　/　P')}
   }
   if(g.node==='ra13'&&q>.5&&tm/a.limit<=.5)sound13('static',1);
   if(Math.floor(tm/8)<Math.floor(a.elapsed/8))alarm13();
   if(a.elapsed>=a.limit){
    let dest=({highPull:21,c2tear:23,cargo13:36,fireSight:18})[g.node];
    if(g.node==='ra13'){stopGuide();shift=null;return shortcut13(2),true}
    if(dest!==undefined)return terminal13(dest)
   }
 }
 if(a.recover&&g.node==='highSafe13'){
  a.ias=min(265,a.ias+dt*9);a.alt=max(35000,a.alt-840*dt);a.pitch=max(0,a.pitch-.37*dt)
 }
 if(updateFlight15(dt))return true;
 if(!a.limit&&!a.flying&&!a.pio&&!a.settle&&!a.recover&&!isX13()&&!a.fire){
   const avg=a.engine.reduce((s,x)=>s+x,0)/3;
   a.ias=mix(a.ias,280+(avg-72)*1.85,clamp(dt*.25));
   if(a.ias<192){if(!a.lowAlarm){a.lowAlarm=true;sound13('bastall',.56);notice('LOW SPEED　/　Y')}}
   else a.lowAlarm=false;
   if(a.ias<162)return terminal13(38)
 }
 return false
}
function step13(dt){
 let a=g.ops;
 if(!a)return false;
 stepAP17(dt);
 if(orbit&&critical13()){orbit=null;hiddenUI=false;updateHUD()}
 let console13=popup==='ops'||popup==='object';
 if(popup&&(!console13||!critical13())){mix13();return false}
 if(!trial){
  if((a.flying||a.pio)&&popup)return false;
  if(emergency13(dt))return true;
  if(carrier13()){
    let prior=a.heard;a.heard+=dt;a.hiss+=dt;
    if(a.hiss>=1){a.hiss--;cost13(3);if(g.san<=12)return terminal13(13);if(!popup)updateHUD()}
    let tick=Math.floor(a.heard/2);
    if(tick>Math.floor(prior/2)){
     if(tick===4)flag13('signal13','第四声　「职位保留。别带来一份填了零的空表。」|Fourth click. “Vacancy reserved. Never fill a blank with zero.”');
     let words=['','你能听见我松开话筒吗？|Can you hear me let go?','我记得你下一句要怎么说。|I know your next words.','门开了。你的手还没动。|Door open. Your hand hasn’t moved.','聘书已寄。请调离本频率。|Contract sent. Leave this channel.'];
     if(tick<=4)atc13(words[tick]);
     if(!a.limit&&!pref.soft)playList([['echo','behind','count','home'][tick%4]],true,false,tick%2?.76:-.71);
     if($('ticker13'))$('ticker13').innerHTML=tape13()
    }
  }
  if(!popup&&a.seat&&!orbit&&deck13()&&!look&&!movePath&&!shift){
    let p=slot13[a.seat],lookAt=dot(unit(sub(p,cam.p)),basis(cam.y,cam.a)[2]);
    a.stare=lookAt>.963&&hypot(...sub(p,cam.p))>.25?a.stare+dt:max(0,a.stare-2*dt);
    if(a.stare>2.8&&provoke13(1))return true;
  }
  if(a.seat&&a.warning>=2){a.rx+=dt;if(a.rx>18)return terminal13(29)}else a.rx=0;
  if(!popup&&g.up&&g.z>=2.9&&!g.pax&&!isX13()){
   let last=a.away;a.away+=dt;
   if(last<95&&a.away>=95){notice(e('离舱已久。值班簿上多了一行。','Long absence. An extra name in the watch log.'));cost13(a.watch?2:6);if(g.san<=12)return terminal13(13)}
   if(a.away>150&&!a.watch&&!a.seat&&!a.dismissed&&!has('delayed13')){flag13('delayed13');takeSeat13('capt')}
  }else if(deck13())a.away=0
 }
 if(fx13&&!popup){fx13.t+=dt;if(fx13.t>fx13.length){fx13=null;clearFX13()}}
 statusTime13+=dt;checkpoint13+=dt;
 if(statusTime13>((a.flying||a.pio)&&!pref.low?.097:.2)){statusTime13=0;paintStatus13();mix13();if(a.limit||a.flying||a.pio||a.settle||isX13())dirty=true}
 if(checkpoint13>2){checkpoint13=0;if(critical13()||a.seat||a.away||a.recover||a.settle)save()}
 if(popup&&critical13()&&$('monitor')&&dirty){
   refreshTex();monitor19($('monitor'),({sdcp:'sd',eis:'nd',eisR:'ndR',oh:'roof'})[selected]||selected)
 }
 return false
}
function live13(c){
 if(fx13&&!orbit){
  let t=fx13.t,key=fx13.key;
  if(t<3.4&&['fire','cargo','left','right','fold'].includes(key)){
   let shot=shot13(key,t);if(shot)Object.assign(c,shot)
  }
 }
}

