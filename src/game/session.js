function fresh(){return {spatialRev:14,ops:fresh13(),node:'intro',san:100,level:pref.level,log:[],flags:{},solved:false,tries:0,pax:false,absent:false,range:[40,80],map:[0,0],wx:true,ap:1,nav:true,fms:0,sd:4,vhf:1,iso:[false,true,false],up:false,x:0,z:1.55,open:false,torch:false,seen:[]}}
const copy=x=>JSON.parse(JSON.stringify(x)),has=k=>!!g.flags[k],chapter=()=>node().chapter;
// Assign every scene once, after the route extensions have declared their nodes.
function indexChapters17(){
 places[8]='XEN　过境区|XEN　Transit';
 const lists=[
 'intro binding count ghost copy sugar zero linehold nightlight proxy transfer13',
 'manifest seal bio aftlog return brief watch714 sink714 latch714 rack714 port714 bunk714 threshold locked13 dispatch13 foot13 return13 vacancy13 cargo13',
 'reply traffic drift pitch sig stability cross tracks lineup mira linbuf ground origin underlay repeat714 speed714 release714 highStrip highPull fireLog fireSight booth carbonDesk closing scope13 sealedEnd13 ra13 fold13 highSafe13',
 'a1 a2 a3 a4 a5 a6 a7 a8 aBounce aAgain',
 'b1 b2 b3 b4 b5 b6 b7',
 'c1 c2 c3 c4 c5 c6 c7 c2audit c2tear c3dispatch cReceipt',
 'd1 d2 d3 d4 d5 d6 d7 d8 d9 d2check d9last d2echo d2pulse d2tape',
 'e1 e2 e3 e4 e5 e6 silence srVest13 srCross13 srLights13 srGate13',
 'xBorder xWind xDrift xNull xDesk'
 ];
 const seen=new Set();
 for(const [i,list] of lists.entries())for(const key of list.split(' ')){
  if(seen.has(key))throw Error('Duplicate chapter for '+key);
  seen.add(key);scenes[key].chapter=i
 }
 for(const s of Object.values(scenes))if(s.chapter==null)throw Error('Missing chapter for '+s.id)
}
// Log entries are snapshots. Reuse the encoded history between checkpoints
// while keeping both the active state and resume slot detached.
let history19=null;
function save(){
 if(mode==='tour')return;
 const {log,...now}=g;
 if(!history19||history19.owner!==log||history19.entries.length!==log.length||log.some((v,i)=>v!==history19.entries[i])){
  const raw=JSON.stringify(log);
  history19={owner:log,entries:log.slice(),raw,log:JSON.parse(raw)}
 }
 const body=JSON.stringify(now);
 slot=JSON.parse(body);slot.log=history19.log;
 try{localStorage.setItem(prefix+'save',body.slice(0,-1)+',"log":'+history19.raw+'}')}catch{persistent=false}
}
function start(resume,restoring=false){
 resetNight13();clearTimeout(timer);orbit=null;filmFly=false;g=resume&&slot?copy(slot):fresh();mode='play';initLedger();quietScene=false;fear=0;screen3.style.filter='';
 try{prep();refreshLiner11()}catch(err){console.error(err);home();modal('error','WebGL','<p>'+String(err.message).replace(/[<>]/g,'')+'</p>');return}
 stage.innerHTML='';hud.hidden=screen3.hidden=$('shade').hidden=false;shift=null;hiddenUI=false;cam=baseCam();cam.f=zoom=viewHeight();if(g.up)cam={p:[g.x,walkEye12(g.x,g.z),g.z],y:g.z>3?0:PI,a:-.12,f:viewHeight()};
 door=g.open?1:0;if(inLav18())doorPose18(g.aux.lock18,true);closeBox();gain();enter(true,restoring);if(!persistent)notice(e('当前浏览器无法保存进度','Progress lasts until this page closes'))
}
function enter(resumed=false,restoring=false){
 shadeAt=null;brownout=0;shockTime=0;quietScene=pref.soft;fear=0;
 state10();setupNode13(resumed);tracking='';resetInput();event714();dirty=true;save();updateHUD();sound(g.node==='intro'?'chime':'press');
 if(inLav18())return;
 const intense=(!resumed||g.node==='aftlog'&&!g.badges.passed||trialLive())&&['ghost','reply','seal','aftlog','d5','b3','e1','e4','tracks','a4','c4','return'].includes(g.node);
 if(intense&&!restoring){
  warn(()=>{cueNode(resumed);cues13(resumed);initScare()},resumed?home:cancelAdvance17);
 }else {cueNode(resumed);cues13(resumed)}
}
function cancelAdvance17(){
 const i=g.log.length-1,r=g.log[i];
 if(!r){home();return}
 slot={...copy(r.state),log:g.log.slice(0,i)};
 start(true,true)
}
function warn(run,cancel=cancelAdvance17){
 quietScene=pref.soft;if(!pref.safe||pref.soft){run();return}
 callback={run,cancel};
 modal('warning',e('前方高能提醒','Intense scene ahead'),'<p>'+e('接下来可能出现人影、突发声响或空难画面。关闭提示可取消本次操作。','The next scene may contain a figure, abrupt sounds or an accident. Close to cancel.')+'</p>'+row(btn('close',e('取消','Cancel'))+btn('mild',e('弱化本段','Soften scene'))+btn('continue',e('继续','Proceed'),'primary')))
}
function snapshot(label){let {log,...s}=g;return {state:copy(s),label}}
function rewind(i){if(!g.log[i])return;let state={...g.log[i].state,log:g.log.slice(0,i)};slot=state;start(true)}
function changeSan(d){if(d<0)d=Math.round(d*[.72,1,1.27][g.level]);g.san=clamp(g.san+d,0,100)}
function route(opt){
 let [label,dest,delta,marks]=opt;changeSan(delta||0);
 if(marks)for(let k of marks.split(' '))g.flags[k]=true;
 if(g.node==='latch714'){if(g.job.heard)g.flags.sealedFD=true;else g.flags.freePass=true}
 if(g.node==='c2audit'){
  const side=doorSlip(g.roll).wrong;
  if(side==='L1'?has('voidL'):has('voidR'))g.flags.slipMatch=true;
  g.flags['gap'+side]=true
 }
 if(g.san<=12)return '#13';
 dest=redirect13(dest,marks);
 dest=investigationDest(dest);
 if(dest==='?A')return has('witness')?'#1':'#2';
 if(dest==='?B')return has('ice')?'#4':'#5';
 if(dest==='?C')return has('exclude')&&has('ship')&&recallClear()?'#7':'#8';
 if(dest==='?D')return has('tape')&&has('blank')&&has('plate')?'d6':'#10';
 if(dest==='?E')return has('peace')&&!has('splice')?'#11':'#12';
 return dest
}
function decide(i){
 let s=node(),choice=s.opts[i];if(popup!=='object'||!choice||selected!==s.at||secondary714.includes(s.id)&&!ready714(s.at)||(!g.solved&&s.gate))return;
 if(!allowed13(i))return;
 let rec=snapshot(privateMoment12(s.id)?'想了一会儿|A moment to think':choice[0]);g.log.push(rec);
 let dest=route(choice);closeBox();advance13(dest,s)}
function advance13(dest,s){
 if(dest[0]==='#'){let id=+dest.slice(1);let run=()=>finish(id,false);if([6,10,12,14,17,25,26,42,43].includes(id))warn(run);else run();return}
 beforeNode13(dest,s);g.node=dest;g.cut='';g.tries=0;g.solved=false;zoom=viewHeight();
 if(dest==='e1'){g.pax=true;g.up=false;g.x=0;g.z=1.55;g.open=false;g.bolt=false;cam=baseCam();shift=null;zoom=viewHeight();door=0;g.absent=true}
 if(s.id==='e1'){g.open=true;g.absent=false}
 if(s.id==='latch714'&&!g.ops.sealed){g.bolt=false;sound('latch')}
 if(dest==='d2echo'||dest==='d2check')g.iso=[false,true,false];
 if(dest==='fireLog')g.sd=6;
 if(dest==='threshold'){g.bolt=false;g.open=false;sound('latch')}
 if(s.id==='threshold'&&dest!=='fold13'){g.bolt=false;g.open=true;sound('latch')}
 if(dest==='watch714')g.sd=0;
 if(dest==='speed714')g.sd=6;
 if(dest==='b2')g.map[0]=0;
 if(dest==='stability'||dest==='d7')g.iso=[false,true,false];
 if(dest==='d2')g.ap=2;
 if(dest==='return'&&has('night')){g.badges.stops=0;g.badges.missed=0}
 if(dest==='reply')g.vhf=2-(g.roll%2);
 if(dest==='traffic'){g.range[0]=40;g.map[0]=0}
 if(dest==='sig')g.sd=4;
 enter()
}
