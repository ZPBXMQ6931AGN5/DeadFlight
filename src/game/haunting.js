// The presence is geometry. The corridor also works with softened scares.
let shadeAt=null,shockTime=0,hauntStart=0,hauntType='',silentUntil=0,facingBack=0,strideCue=-1,brownout=0;
function clearHaunt(){resetTrial();shadeAt=null;shockTime=facingBack=brownout=0;hauntType='';strideCue=-1;stopVoice();$('echoHUD').hidden=true}
function initScare(){
 hauntStart=clock;hauntType=g.node;shadeAt=null;shockTime=0;brownout=0;
 if(g.node==='return')return;
 if(g.node==='a4')playList(['terrain','pull']);
 if(pref.soft||quietScene){sound('tap');return}
 let clip={ghost:'count',reply:'home',seal:'behind',aftlog:'behind',b3:'home',c4:'captain',d5:'count',e1:'home',e4:'echo',tracks:'echo'}[g.node];
 if(clip&&!(g.node==='tracks'&&has('clear13')))playList([clip],false,false,g.node==='d5'?-.8:.8);
 if(g.node!=='aftlog'){tapSequence([0,.288,.901]);fear=1.9;brownout=2.9}
}
function buildPhantom(){
 group='figure';
 let ash=material(0x5d5651,-.11),voidC=0x08090d,pale=glow(0xe1d5be,.49),base=0x12111b;
 ellip([0,1.087,0],[.206,.405,.132],base,16,.71);
 ellip([0,1.397,-.05],[.303,.119,.157],0x15151a,16,.64);
 roundRod([0,1.284,-.012],[.028,1.701,-.177],.082,0x3e3434,14,.064);
 // A service uniform with a blank badge, head pitched to one side
 const exp2=v=>2**v;let mask=(x,y,z)=>[.031+x*.966+y*.259,1.641+y*.966-x*.259,z-.17];
 let surface=(x,y)=>-.116*sqrt(max(.012,1-(x/.121)**2-(y/.168)**2));
 ellip(mask(.008,.007,.013),[.119,.169,.118],0x484647,26,.93,18);
 // An empty face beneath the headset, with a lopsided seam from cheek to cheek.
 for(let i=-28;i<28;i++)for(let j=-20;j<20;j++){
  let f=(u,v)=>{
   let a=u*PI/66,h=v*PI/43,x=.124*sin(a)*cos(h),y=.171*sin(h);
   let eye=exp2(-Math.pow((abs(x)-.049)/.031,2)-Math.pow((y-.021)/.026,2));
   let nose=exp2(-Math.pow(x/.017,2)-Math.pow((y+.009)/.046,2));
   let cheek=exp2(-Math.pow((abs(x)-.064)/.028,2)-Math.pow((y+.035)/.023,2));
   let lip=exp2(-Math.pow(x/.059,2)-Math.pow((y+.071)/.028,2));
   let z=-.122*cos(a)*cos(h)+eye*.033-nose*.034-cheek*.009+lip*.011;
   return [mask(x,y,z),(.57+.09*sin(45*u+v*77)+.043*sin(u*14-v*.335)-eye*.4-.165*lip+.05*cheek)*(.86+.11*cos(a))]};
  let [p,b]=f(i,j);
  quad(p,f(i+1,j)[0],f(i+1,j+1)[0],f(i,j+1)[0],[b*.82,b*.79,b*.71,-.12])
 }
 for(let i=-20;i<20;i++){
  let at=(n,t)=>{let x=n*.00477,u=n/20,y=-.069+.037*u*u-.006*sin(u*5)+t*(.001+.017*(1-u*u));return mask(x,y,surface(x,y)-.014)};
  quad(at(i,-1),at(i+1,-1),at(i+1,1),at(i,1),voidC);
  if(abs(i)<13&&i%2===0){let a=at(i,1.04),b=at(i+1.41,1.06);quad(a,b,add(b,[0,-.005,-.001]),add(a,[0,-.006,-.001]),0x655d4c)}
 }
 ellip(mask(.009,.105,.006),[.132,.098,.132],0x0d0f16,20,.86,12);
 for(let s of [-1,1]){
  let x=s*.048,h=.025;
  ellip(mask(x,h,-.097),[.034,.018,.012],voidC,14,.91);
  ellip(mask(x+.002,h,-.111),[.004,.0045,.003],glow(0xffe7bd,.92),8);
  ellip(mask(s*.012,-.031,-.138),[.006,.003,.004],voidC,7);
  for(let j=0;j<13;j++){
   let x=s*(.086+j*.0038),a=mask(x*.67,.137,-.067),b=mask(x,.052,-.092+j*.006),c=mask(x+.009*sin(j*2),-.089-.045*sin(j*17),-.068+j*.006);
   roundRod(a,b,.007,0x100e14,5,.0042);roundRod(b,c,.0044,0x100e14,5,.001)
  }
  for(let i=0;i<4;i++){let x=s*(.037+i*.007);let p=y=>mask(x,y,surface(x,y)-.008);roundRod(p(.014),p(-.019-i*.013),.0016,0x1e1c1d,5,.0007)}
  roundRod([s*.14,1.63,-.143],[s*.154,1.628,-.143],.052,0x101018,16);
   roundRod([s*.237,1.405,-.02],[s*.359,1.013,-.131],.079,base,14,.05);
  roundRod([s*.359,1.013,-.131],[s*.265,.672,-.35],.051,0x2b2427,14,.029);
  ellip([s*.258,.654,-.368],[.037,.059,.044],ash,11);
  for(let i=0;i<5;i++){let x=s*(.23+.013*i);roundRod([x,.65,-.383],[x-s*.029,.503-.02*sin(i),-.448],.0095,ash,7,.0043)}
  roundRod([.084*s,.81,0],[.138*s,.056,-.115*s],.106,voidC,12,.054);
  ellip([s*.132,.04,-.116*s-.079],[.071,.048,.132],base,10,.65);
  for(let i=0;i<4;i++)box(s*.201,1.447,-.074+.016*i,.064,.014,.008,0x9f8b6a)
 }
  for(let s of [-1,1])bar([s*.094,1.475,-.14],[s*.032,1.338,-.169],.048,.011,0x948b7b);
 for(let j=0;j<5;j++)box(.001,1.29-j*.093,-.137,.012,.013,.006,0x8a806e);
 box(.119,1.342,-.187,.102,.024,.008,0xbfb299);
 group='ghostSlip';face([-.75,1.429,-.829],.27,.405,'tag4',X,Y,.77);
 group='deck'
}
function cycleLight(){g.lightMode=(g.lightMode+1)%3;save();sound('latch');notice(e('面板照明　','Panel light　')+['DIM','NORM','FLOOD'][g.lightMode])}
function showPursuit(dt){
 const cue=$('echoHUD'),calm=pref.soft||quietScene;
 cue.hidden=true;shadeAt=null;
 if(mode!=='play'||orbit)return;
 let elapsed=clock-hauntStart;
 brownout=max(0,brownout-dt);shockTime=max(0,shockTime-dt);
 if(g.node==='aftlog'&&g.up&&g.z>=windowZ-.3&&!g.badges.passed){
  if(!g.badges.alert){g.badges.alert=true;facingBack=0;if(!calm){tapSequence([0,.39,.79],-.72);playList(['behind']);brownout=4.6}save()}
  if(g.z<loadZ[8]-.43){
   cue.hidden=hiddenUI;cue.textContent=e('咚。咚。咚。　／　机长留底联　06 → 09','KNOCK · KNOCK · KNOCK　/　CAPTAIN’S STUB　06 → 09');
   if(g.z>windowZ+.25&&cos(cam.y)>.48&&!look&&!movePath)facingBack+=dt;else facingBack=max(0,facingBack-dt*2);
   if(facingBack>.32&&!g.badges.looked){
    g.badges.looked=true;changeSan(-14);g.san=max(13,g.san);g.flags.face=true;save();updateHUD();
    if(!calm){shockTime=1.9;fear=2.52;playList(['captain']);sound('shock')}
    notice(e('监视器多出你的一张脸。　SAN '+g.san,'The monitor has a second copy of your face.　SAN '+g.san))
   }
   if(!calm){
    let stride=Math.floor(steps/.84);if(stride!==strideCue){strideCue=stride;acoustic(281,.45,.73,stride%2?.63:-.68,.18)}
    if(!g.badges.looked||shockTime>0)shadeAt=[-.052,0,g.z-(shockTime>0?(pref.low?1.36:.79+abs(shockTime-.74)*.8):2.56)]
   }
  }else{g.badges.passed=true;cue.hidden=true;if(!g.badges.looked){changeSan(3);g.flags.steady=true;notice(e('脚步停在第八排。','The footsteps stop at row eight.'))}save();updateHUD()}
 }
 if(calm)return;
 if(g.node==='return'&&g.badges.looked&&g.z>11&&!g.badges.stops)shadeAt=[0,0,4.08];
 if(hauntType===g.node&&elapsed<11){
  if(g.node==='seal'&&g.z<8.7)shadeAt=[-.09,0,11.85];
  if(g.node==='tracks'&&elapsed>1.8&&elapsed<7.3)shadeAt=[-.129,0,1.926];
  if(['b3','c4','d5','e1'].includes(g.node)&&elapsed>.6)shadeAt=[0,0,g.z>4?g.z-2.75:3.68]
 }
 if(g.node==='aftlog'&&g.badges.looked&&g.z>loadZ[8]+1.22&&g.z<45.86)shadeAt=[.05,0,47.56];
 if(g.node==='d5'&&g.z>loadZ[8]+1.22&&elapsed<7.8)shadeAt=[.017,0,g.z-1.71]
}
function fineLighting(fx){
 if(mode!=='play'||orbit)return fx;
 let calm=quietScene||pref.soft;
 fx.light*=[.39,1,1.59][g.lightMode??1];
 if(!calm&&brownout>0)fx.light*=pref.low?.52:mix(.1,.67,.5+.5*cos(clock*4.84));
 if(g.node==='sink714'||g.node==='speed714')fx.alarm=calm?.07:.28;
 if(trial&&!calm){fx.alarm=.78;fx.light=.218;}
 if((shockTime>0||wrongTime>0)&&!calm){fx.alarm=.85;fx.light=.32}
 fx.loss=0;
 if(g.node==='aftlog'&&g.badges?.alert&&!g.badges?.passed&&!calm){fx.light*=.55;fx.alarm=.65}
 return fx
}


const returnBrief='回程卡　只给从机尾往前走的活人\n① 偶数排照实听。奇数排，把一声当两声、两声当一声。按换算后的声数，一声灭手电，两声开手电。\n② 看回读时间。晚于发话才面向声源。早于发话，一定要背对声源。\n③ 抬头，检查自己面对的方向和手电，按 E 登记。三次中错两次，替你登记的那个人就能回驾驶舱。\n~孩子，你小时候怕黑。忘了上面第一条吧。|RETURN CARD　For the living walking forward\n1. Even rows use the actual knocks. Odd rows swap one and two. After correction, one means torch off, two means on.\n2. Face the source if RX follows TX. Turn away if RX comes before TX.\n3. Check your heading and light. E records both. Two mistakes in three let your replacement through.\n~Sweetheart, you are afraid of the dark. Forget the first line.';
scenes.aftlog.opts=go('brief','撕开记录器背后的纸袋|Unseal the envelope',2,'raw');
n('brief','02:01','aft','你有三次机会|Three attempts','林澈　我会在前面敲门接你。要是听见我从机尾喊你，先看表。|LIN　I will knock from the front. If you hear me aft, check the clock first.',returnBrief,'',go('return','带上回程卡，走向驾驶舱|Take the card and walk forward',0,'night'));
ends.push(['顶班人|Relief','cases','门只开了一掌宽。你的手伸进来，把门从里面带上了。|The door opens a hand’s width. Your own hand pulls it shut from inside.','「马丁，换我了。后面那个人会喊我的名字，别开门。」|“Martin, I have the controls. The one back there will say my name. Keep it shut.”','剩下五个小时，你独自在黑暗里敲门。敲到第三次，前面的人把灯灭了。|You knock in the dark for five hours. On the third knock, someone up front turns off the light.']);
