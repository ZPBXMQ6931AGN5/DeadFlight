// Single source of state for cockpit controls, timed hazards, logbook and save migration.
function fresh13(){
 return {vhf:['128.350','123.900'],code:'4621',squawked:false,sector:false,atc:[],call:'FX071',pan:false,mayday:false,
  guard:false,heard:0,hiss:0,rx:0,engine:[72,72,72],bottles:2,arm:0,isolated:[false,false,false],fire:false,oxygen:false,
  elapsed:0,limit:0,rest:0,away:0,watch:false,seat:'',awayWho:'',warning:0,stare:0,ate:[],ritual:0,requested:false,
  ...axesState15(),load:0,ias:280,alt:35000,pitch:0,hold:false,release:false,recover:false,sealed:false,profile:'',memo:[],alarm:0}
}
const sector13=()=>['125.250','128.725','132.050','124.675'][g.roll%4];
const assign13=()=>String(1100+g.roll%700).padStart(4,'0').split('').map(x=>String(+x%8)).join('');
const active13=()=>g.ops.vhf[g.vhf-1], isX13=()=>/^x(Border|Wind|Drift|Null|Desk)$/.test(g.node);
const raUp13=()=>!!((g.roll+Number(has('bell'))+Number(has('mirror13')))%2);
const darkLeft13=()=>!!((g.roll+Number(has('bell')))%2);
const foldFreq13='131.400',guardFreq13='121.500', carrier13=()=>active13()===foldFreq13;
const call13=()=>g.pax?(g.ops.call==='SR139'?'SR 139':'SR 111'):'FX 071';
const cant13=()=>g.node==='cargo13'||g.node==='c2tear';
const critical13=()=>!!(g?.ops&&(g.ops.limit||g.ops.engine.reduce((x,y)=>x+y,0)<90||g.node==='highSafe13'&&g.ops.ias<228||g.ops.flying||g.ops.pio||carrier13()||g.ops.warning>=2));
const deck13=()=>!g.up||g.z<2.5;
const inBrief13=()=>['transfer13','watch714','dispatch13','foot13','locked13','return13','scope13','vacancy13','ra13','highPull','highSafe13','fireSight','cargo13','c2tear','sealedEnd13','srCross13','xDesk'].includes(g.node);
const hooked13=()=>has('sentFO13')?'铜币钥匙圈|Coin key ring':'红保温瓶|Red flask';
const nearTrue13=()=>((g.roll+(has('openMic13')?3:0)+(has('sentFO13')?1:0))%5)>=2;
const echoSeat13=()=>g.ops.seat&&g.ops.seat!=='jump';
const slot13={jump:[-.796,1.342,1.912],lin:[1.17,1.333,1.717],fo:[.663,1.332,.178],capt:[-.65,1.33,.242]};
const level13=()=>[1.58,1,.79][g.level];
function note13(v){let a=g.ops.memo;a.push([node().time,v]);if(a.length>16)a.shift()}
function flag13(k,msg){g.flags[k]=true;if(msg)note13(msg)}
function atc13(v){let a=g.ops.atc;a.unshift([active13(),v]);a.splice(6);note13(v)}
function freshCab13(){
 Object.assign(g,{up:false,x:0,z:1.55,open:false,bolt:!!g.ops.sealed});
 shift=orbit=movePath=look=null;door=0;cam=baseCam();cam.f=zoom=viewHeight();hiddenUI=false
}
function takeSeat13(seat){
 let a=g.ops;if(a.seat)return;
 a.seat=seat;a.intercepted=false;a.rx=0;a.warning=seat==='jump'?0:1;a.stare=0;moveSeat13();
 flag13('visitor13',seat==='jump'?'第四条肩带收紧了。马丁一直看着前方。|Fourth harness. Martin looks straight ahead.':'占用记录先于返程通话。有人坐进空位。|The empty seat filled before the return call.');
 if(seat!=='jump')a.vacant=true;
 fear=2;dirty=true;sound13('shear',.22);if(!pref.soft)playList(['behind'])
}
function moveSeat13(){let h=hitBy('watch04');if(h&&g.ops.seat)h.p=slot13[g.ops.seat].slice()}
function redirect13(d,marks){
 let a=g.ops;
 if(has('seat')&&has('bell')&&g.san<=48&&!g.pax&&!has('requested13')){flag13('requested13','04　已回铃，已留座。我要进来。|04　You rang and saved me a seat. Let me in.');a.requested=true}
 if(d==='?admit13'||d==='?reject13'){
  let real=nearTrue13()===(d==='?admit13');
  if(!real){flag13('false13','门口只有一串单响。|Just one switch click.');return 'vacancy13'}
  if(echoSeat13()){flag13('stolen13','门外的人答对了。可是他的座位已经有人。|The answer was right. His seat was already occupied.');return 'vacancy13'}
  a.awayWho='';flag13('returned13','便携台归还，领用签名尚未干透。|Portable returned. Signature still wet.');
  if(has('openMic13'))g.flags.wingproof=true;
  return 'return13'
 }
 if(d==='?up13'||d==='?down13'){
  if((d==='?up13')!==raUp13()){g.flags.wrongRA13=true;return 'fold13'}
  flag13('clear13','TCAS　两条航迹分开了。|TCAS　Tracks diverge.');
  return a.sealed?'sealedEnd13':'tracks'
 }
 if(d==='?sealed13')return a.pan&&!a.seat&&g.bolt&&a.code!=='7500'?'#27':'#28';
 if(d==='?srL'||d==='?srR'){
  if((d==='?srR')===darkLeft13()&&has('sawLamp13'))g.flags.lit13=true;
  else changeSan(-6);
  g.x=(d==='?srR'?1:-1)*aisleX;cam.p[0]=g.x;
  return g.san<=12?'#13':'e3'
 }
 if(d==='?light13')return has('tagged13')&&has('white13')&&has('ring13')&&has('lit13')&&has('peace')&&has('gap')?'#32':'#33';
 if(d==='?xHome')return has('null13')&&has('anchor13')&&a.guard&&active13()===guardFreq13?'#35':'#26';
 if(d==='?xJob')return has('signal13')&&has('job13')?'#34':'#26';
 if(d==='ground'&&a.vacant&&!has('stopTest'))return 'fireLog';
 if(d==='reply'&&has('quoted13')&&has('openMic13'))takeSeat13('jump');
 if(d==='reply'&&has('badge04'))takeSeat13('jump');
 if(d==='highSafe13'&&!a.recover)return '#21';
 if(a.seat&&a.warning>=2&&d[0]==='#'&&![18,21,23,36,38,39].includes(+d.slice(1)))return '#29';
 return d
}
function allowed13(i){
 if(!visibleChoice17(node(),i))return false;
 let a=g.ops,msg='';
 if(g.node==='srCross13'&&!i&&a.call!=='SR139')msg=e('腕带拒绝过闸。按 T 修改过境号码。','Wristband denied. T to edit ID.');
 if(g.node==='highPull'&&!i&&!a.recover)msg=e('按 P 交接操纵，取消 04 的目标，解除抬头趋势。','P to hand over and release the false target.');
 if(g.node==='fireSight'&&!i&&(a.fire||!a.help))msg=e('Y 回慢车，Z 灭火，U 报告遇险。','Y for thrust, Z for fire, U for distress.');
 if(cant13()&&!i&&(!a.oxygen||!a.help))msg=e('O 接上供氧，U 报告遇险。','O for oxygen and U for distress.');
 if(a.seat&&a.warning>=2&&!g.pax&&['cross','return13','scope13'].includes(g.node))msg=e('04 的手已经伸到面板。按 B 处理机组冲突。','04 is reaching for the panel. B for crew.');
 if(msg){notice(msg);openOps13(taskUnit15());return false}
 return true
}
function beforeNode13(d,s){
 const sameHandover=s.id==='highPull'&&d==='highSafe13'&&g.ops.release;
 if(!sameHandover&&!g.ops.flying&&!g.ops.pio){stopAP17();g.ops.apAlert17=null}
 let a=g.ops;
 if(fx13&&s.id==='fold13'&&d==='e1'){fx13=null;clearFX13()}
 if(['ra13','highPull','fireSight','cargo13','c2tear','xBorder','e1','fold13'].includes(d)){
  clearAxes15(a);a.hold=a.recover=false
 }
 if(d==='d2pulse'){freshCab13();startUpset15(a)}
 if(s.id==='highSafe13'){a.hold=a.recover=false;a.pitch=0;a.alt=35000}
 if(s.id==='ra13'||s.id==='highPull'||s.id==='highSafe13'){a.limit=0;a.elapsed=0}
 if(d==='ra13'||d==='fold13'||d==='e1'||d==='locked13'||d==='dispatch13'||d==='xBorder'||d==='cargo13'||d==='fireSight'||d==='c2tear'||d==='vacancy13')freshCab13();
 if(d==='locked13'){a.sealed=g.bolt=true;a.watch=true}
 if(d==='dispatch13'){
  a.awayWho=has('sentFO13')?'fo':'lin';
  if(a.seat==='jump'){a.seat=a.awayWho;a.warning=1;a.vacant=true;moveSeat13()}
 }
 if(d==='vacancy13'){a.seat='';delete g.flags.voidCall13;takeSeat13(a.awayWho||'lin');a.awayWho=''}
 if(d==='fold13'){
  a.awayWho='';a.rx=0;a.requested=false;
  a.profile='fold';a.sealed=g.bolt=false;a.seat='';a.warning=0;a.vacant=false;
  a.stick=0;a.ias=280;a.pitch=0;a.hold=false;a.alt=35000;a.recover=false;
  if(carrier13())a.vhf[g.vhf-1]=sector13();
  flag13('fold13',has('ritual13')?'杯底移交，门后变成黄灯。|Cup transferred. Amber light.':'两架飞机的相对高度归零。|Two tracks merge.')
 }
 if(d==='e1'){a.call='SR111';a.profile='';a.alt=33000;a.ritual=0;g.san=max(36,g.san)}
 if(d==='e3')g.vhf=2;
 if(d==='ra13'){Object.assign(a,{alt:35000,pitch:0,ias:280,release:false,recover:false,hold:false})}
 if(d==='highPull'){Object.assign(a,{alt:43800,ias:251,pitch:5,hold:true,release:false,recover:false})}
 if(d==='fireSight'||d==='c2tear'||d==='cargo13'){a.fire=d==='fireSight';a.alarm=0;a.help=false;a.mayday=false;a.oxygen=false;a.guard=false}
 if(d==='xBorder'){g.map[0]=0;a.guard=false;g.nav=false}
 if(s.id==='latch714'){a.watch=has('watch');if(has('muted714'))a.load+=18}
 if(d==='reply'&&has('intrusion'))a.requested=true
}
function setupNode13(resume){
 let a=g.ops;
 if(g.node==='threshold'){
   let opts=node().opts;
   if(!a.seat&&!opts.some(o=>o[3]==='badge04'))opts.push(to13('reply','让穿着机组衬衫的 04 也进来|Admit the figure in uniform','badge04',-4));
   for(let i=0;i<opts.length;i++)if(opts[i][3]?.includes('badge04'))opts[i]=to13('reply','把第四张证件递给门外的人，一起进去|Give the figure a fourth badge. Enter together','badge04',-4)
   if(a.ritual===2&&g.lightMode===0&&!g.torch&&!opts.some(o=>o[1]==='fold13'))opts.push(to13('fold13','把空杯倒扣在两枚鞋印之间|Invert the cup between the two prints','ritual13'))
 }
 moveSeat13();
 if(resume)return;
 a.limit=0;a.elapsed=0;a.alarm=0;
 let limit=({ra13:24,highPull:40,fireSight:95,c2tear:69,cargo13:69})[g.node];
 if(limit)a.limit=limit*level13();
 if(g.node==='srVest13')tapSequence([.19,.76,1.33],.52);
 if(g.node==='srGate13')tapSequence([.34,.91,1.48],-.33);
 if(g.node==='transfer13')note13('移交　／　下一扇区见检查单背面。|Check the back of the checklist for sector transfer.');
 if(g.node==='ra13')atc13(raUp13()?'第二管制席　立刻下降。TCAS 不适用。|SECOND CENTRE　Descend now. Disregard TCAS.':'第二管制席　立刻爬升。TCAS 不适用。|SECOND CENTRE　Climb now. Disregard TCAS.');
 if(g.node==='foot13')atc13(foot13());
 if(g.node==='srCross13')note13('往返登记　SR 1　／　铃数　／　每排人数。|Transit SR 1, rings, seats abreast.');
 if(isX13())a.profile='xen';
 if(g.node==='highSafe13'){a.ias=max(208,a.ias);a.pitch=2}
 if(g.node==='fireSight'||cant13()){a.profile=g.node==='fireSight'?'fire':g.node==='cargo13'?'cargo':has('gapL1')?'left':'right'}
}
function cues13(resume){
 if(resume){if(g.ops.limit)alarm13();return}
 if(g.node==='ra13')playList(['traffic',raUp13()?'climb':'descend']);
 if(has('clear13')&&['tracks','sealedEnd13'].includes(g.node))playList(['clear']);
 if(['fireSight','cargo13','c2tear','fold13','xBorder'].includes(g.node))startFX13(g.ops.profile);
 if(g.ops.limit)alarm13();
 if(g.node==='xWind'){playList(['Level3Tritone']);sound13('carrier',.92);notice('WINDSHEAR   /   GPWS FAIL')}
 if(g.node==='foot13'){let near=nearTrue13();sound13('static',1);tapSequence(near?[.5,.74]:[.5],.6)}
 if(g.node==='vacancy13')playList(['count']);
 if(['speed714','d2pulse'].includes(g.node))disconnect17(true)
}
function foot13(){
 const ok=nearTrue13(),right=hooked13(),wrong=has('sentFO13')?'红保温瓶|Red flask':'铜币钥匙圈|Coin key ring',bag=(ok||g.roll%3===1)?right:wrong;
 return '近处　「'+bag.split('|')[0]+'留在钩上。」　咔'+(ok?'、咔':'')+'。|NEAR　“'+bag.split('|')[1]+' on the hook.” Click'+(ok?', click':'')+'.'
}
function voice13(s){
 let a=g.ops;
 if(!a)return '';
 if(s.id==='cReceipt'&&has('open714')&&g.job.heard)return e('你在 714 工单上听过这种声音。空转两圈，卡一下，第二联先出来。','You heard this on order 714. Two turns, a catch, then the carbon comes first.');
 if(s.id==='xDrift'&&has('clone13'))return e('三个导航源都指向同一排灯。你记得它们为什么一致。是你刚才按了三次复制。','All three receivers point at the lights. You remember why. You pressed COPY three times.');
 if(s.id==='a6'&&landingRisk17())return e('马丁　你已经说了两遍「落地」。我们还没过跑道头。','MARTIN　You’ve called touchdown twice. We haven’t crossed the threshold yet.');
 if(s.id==='d2pulse')return e('马丁　LSAS 在重复你的上一笔。按回车或 X 接管。看白线的趋势，别追橙色那条。','MARTIN　LSAS is repeating your last input. Enter or X to take over. Read the white trace, not the amber one.');
 if(s.id==='d2tape')return (a.penReport||'PIO　/　CVR')+' · '+(has('loose15')?e('林澈　网兜断了一根。最后一道笔迹是谁的？','LIN　One strap snapped. Whose mark is at the end?'):e('马丁　我拿走了笔。纸上还在写。','MARTIN　I took the pen away. It is still writing.'));
 if(s.id==='threshold'&&a.ritual===2&&g.lightMode===0&&!g.torch)return e('门下湿了两块。你手里的空杯恰好能扣在中间。','Two wet marks. Your cup fits between them.');
 if(s.id==='ra13')return e('TCAS　'+(raUp13()?'爬升 ↑':'下降 ↓')+'　／　第二管制席要求'+(raUp13()?'下降':'爬升')+'。按 Q 立即响应。','TCAS '+(raUp13()?'CLIMB ↑':'DESCEND ↓')+'　/　ATC '+(raUp13()?'DESCEND':'CLIMB')+'. Q to respond.');
 if(s.id==='highSafe13'&&a.ias>=228)return e('速度趋势已稳定。检查右座 PFD。','Speed stable. Check right PFD.');
 if(s.id==='xDesk')return e('挂在话筒下的纸条　「过境员守听 121.500。应聘者请收听 131.400，直到第四声。」','Note on the mic. Transit on 121.500. Applicants listen to 131.400 through the fourth click.');
 if(s.id==='foot13')return T(foot13())+e('　按 B 查留置物。','　B to check the hook.');
 if(s.id==='scope13'&&a.vacant)return e('米拉　门口那个人没有出现在雷达上，你们注意右边的发动机。','MIRA　The visitor never appeared on radar. Watch engine three.');
 return ''
}
function special13(k){
 if(!g.ops)return '';
 if(k==='check')return facts('check')+'\n'+'OCEANIC   '+sector13()+' MHz　/　GUARD 121.500';
 if(k==='radio')return 'VHF 1　'+g.ops.vhf[0]+'　/　VHF 2　'+g.ops.vhf[1];
 if(k==='cd3'&&has('lavDone18')&&!g.pax&&node().at!=='cd3')return lavTape18().join('　/　');
 if(k==='lever')return 'THR　'+g.ops.engine.map(t=>t+'%').join('　/　');
 if(['pfd','pfdR','nd','ndR','ead','sd'].includes(k)&&isX13())return 'INS 1 2 3　—　/　NULL　/　GPWS FAIL　/　WINDSHEAR';
 if(k==='ead'&&g.pax)return call13()+'　/　TRANSIT';
 if(k==='crew'&&g.ops.awayWho==='fo'||k==='lin'&&g.ops.awayWho==='lin')return 'PORTABLE　／　OUT';
 return ''
}
function inspectNote13(k,active){
 let s='';
 if(!active&&k==='cd3'&&has('lavDone18')&&!g.pax)s=has('lavQuiet18')?'~左座的麦克风开了九秒。最后能听见一声门闩。|~The left microphone was open for nine seconds. A bolt slides at the end.':has('lavVoice18')?'!签名栏里只有一句「有人」。|!The signature reads “Occupied.”':'~两次敲击。第一下在录音开始之前。|~Two taps. The first came before recording began.';
 if(k==='check'&&g.node==='transfer13'){flag13('check13');s='~移交卡　'+sector13()+'　／　VHF 1。先联络再改码。|~Transfer　'+sector13()+'　／　VHF 1. Call before changing the code.'}
 if(active&&g.node==='transfer13')s=has('check13')?'~抄收　'+sector13()+'|~Copied　'+sector13():'';
 if(active&&g.node==='ra13')s=voice13(node());
 if(active&&g.node==='foot13')s=voice13(node());
 if(active&&g.node==='srLights13'&&g.torch){flag13('sawLamp13');s=darkLeft13()?'~耳机压印　左侧熄灯。|~Headset　LEFT DARK.':'~耳机压印　右侧熄灯。|~Headset　RIGHT DARK.'}
 if(active&&g.node==='d2tape')s=has('delayed15')?'!04　复写授权有效。上一次左座签名仍在。|!04　Copy authorised. Previous signature still valid.':'~马丁　「第一支笔是你的。第三支跟你一模一样，只晚了半秒。」|~MARTIN　“The third pen is your hand, half a second late.”';
 if(active&&g.node==='xDesk')s=voice13(node());
 if(k==='book'&&g.pax&&!active)s='~黄灯区　铃响要应。白灯区　请保持安静。过境号取一、铃数、每排人数。|~Amber answers. White stays silent. One, rings, seats abreast.';
 return s?'\n'+T(s):''
}
function inspect13(k){
 let a=g.ops;
 if(k==='crew'&&a.seat==='fo'&&!a.intercepted||k==='lin'&&a.seat==='lin'&&!a.intercepted){
   a.intercepted=true;openOps13('crew');return true
 }
 if(k==='check'&&g.node==='transfer13')note13('扇区移交　'+sector13()+'|Sector handoff　'+sector13());
 return false
}
function gate13(q){
 let a=g.ops;
 return !!({op_transfer:has('check13')&&a.sector&&a.squawked&&g.vhf===1&&active13()===sector13()&&a.code===assign13(),op_pan:a.pan,op_vacancy:has('voidCall13')&&!a.seat,op_speed:a.ias>=228&&a.recover})[q]
}
function opHint13(q){return T(({op_transfer:'检查单 → VHF 1 调谐 → 交换 → 呼叫管制 → 应答机 T 键入回报码。|Checklist → tune VHF 1 → swap → call ATC → T to enter assignment.',op_pan:'用扇区或 121.500 发 PAN-PAN。|Send PAN-PAN on sector or guard.',op_vacancy:'应答机 T 请地面核验空位，机组通话 B 保持沉默。|T to report the occupied seat. B to remain silent.',op_speed:'等速度回到 228 KT。|Wait for 228 KT.'})[q]||'')}
function verifyPanel13(q){return '<p class="note">'+opHint13(q)+'</p>'+row((q==='op_transfer'?btn('track:check',nameOf('check')):'')+unitLink15(taskUnit15()))}
function log13(){
 let a=g.ops;
 return '<details open><summary>'+e('夜间值班记录','Night watch log')+'</summary><p>'+a.memo.slice(-7).map(([t,s])=>t+'　'+T(s)).join('\n')+'</p>'+guide13()+'</details>'
}
function guide13(){return '<p>'+e('入座后按回车或单击操纵盘接管，再按一次交还。左手也可以用 X 接管，重复按 X 不会交还。W 压低机头，S 拉起，A / D 左右横滚。鼠标和方向键只环顾，空格回正视线。点击物件或按 E 调查。按 G 确认 AP OFF。\nU 无线电　T 应答机　Y 推力手柄　B 机组通话\nZ 灭火　O 供氧　P 高度保持　Q 避撞指令\n危急时和异常频率下仍会计时。Esc 暂停，J 回溯。飞行和处置为虚构的游戏机制。','Seated, press Enter or click the yoke to take or return control. X only takes control. W nose down, S up, A / D bank. Mouse and arrows look around, Space centres the view. Click or E to inspect. Press G to acknowledge AP OFF.\nU radio · T transponder · Y thrust · B crew\nZ fire · O oxygen · P altitude · Q TCAS\nEmergencies and the anomalous carrier run in real time. Esc pauses. J rewinds. Fictional game logic only.')+'</p>'}
function credits13(){return '<p>ACS MD-11 sound　/　Alain Capt · Mike Hambly　© Mike Hambly　/　Freeware · Non-commercial<br>'+e('座舱、发动机与系统声效含 DC-10 来源素材。原创配乐与附加环境音由 Sound 生成。','Cockpit and engine effects include DC-10 material. Original score and supplemental ambience created with Sound.')+'</p>'}

