function fresh(){return {spatialRev:12,node:'intro',san:100,level:pref.level,log:[],flags:{},solved:false,tries:0,pax:false,absent:false,range:[40,80],map:[0,0],wx:true,ap:1,nav:true,fms:0,sd:4,vhf:1,iso:[false,true,false],up:false,x:0,z:1.55,open:false,torch:false,seen:[]}}
const copy=x=>JSON.parse(JSON.stringify(x)),has=k=>!!g.flags[k],chapter=()=>/^[a-e]\d/.test(g.node)?g.node.charCodeAt(0)-94:g.node==='silence'?7:['manifest','seal','bio','aftlog','brief','return','watch714','sink714','latch714','threshold','rack714','port714','bunk714'].includes(g.node)?1:['reply','mira','linbuf','traffic','tracks','drift','ground','pitch','sig','stability','highStrip','highPull','fireLog','fireSight','origin','underlay','lineup','cross','speed714','repeat714','release714','booth','carbonDesk','closing'].includes(g.node)?2:0;
function save(){if(mode==='tour')return;slot=copy(g);write('save',slot)}
function start(resume){
 clearTimeout(timer);orbit=null;filmFly=false;g=resume&&slot?copy(slot):fresh();mode='play';initLedger();quietScene=false;fear=0;screen3.style.filter='';
 try{prep();refreshLiner11()}catch(err){console.error(err);home();modal('error','WebGL','<p>'+String(err.message).replace(/[<>]/g,'')+'</p>');return}
 stage.innerHTML='';hud.hidden=screen3.hidden=$('shade').hidden=false;shift=null;hiddenUI=false;cam=baseCam();cam.f=zoom=viewHeight();if(g.up)cam={p:[g.x,walkEye12(g.x,g.z),g.z],y:g.z>3?0:PI,a:-.12,f:viewHeight()};
 door=g.open?1:0;closeBox();gain();enter(true);if(!persistent)notice(e('当前浏览器无法保存进度','Progress lasts until this page closes'))
}
function enter(resumed=false){
 shadeAt=null;brownout=0;shockTime=0;quietScene=pref.soft;fear=0;
 state10();tracking='';resetInput();event714();dirty=true;save();updateHUD();sound(g.node==='intro'?'chime':'press');
 cueNode(resumed);if(!resumed&&g.node==='tracks')playList(['clear']);
 if((!resumed||g.node==='aftlog'&&!g.badges.passed||trialLive())&&['ghost','reply','seal','aftlog','d5','b3','e1','e4','tracks','a4','c4','return'].includes(g.node))warn(()=>{initScare()})
}
function warn(cb){quietScene=pref.soft;if(!pref.safe||pref.soft){cb();return}callback=cb;modal('warning',e('前方高能提醒','Intense scene ahead'),'<p>'+e('下一段可能出现人影、突发声响或空难画面。弱化本段不影响剧情。','A silhouette, sudden sound or accident scene may follow. Softening will not affect progress.')+'</p>'+row(btn('mild',e('弱化本段','Soften scene'),'primary')+btn('continue',e('继续','Proceed'))))}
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
 if(has('memory')){g.flags.bell=g.flags.seat=true;g.san=min(g.san,46)}
 if(g.san<=12)return '#13';
 if(!g.pax&&g.san<=48&&has('bell')&&has('seat')){g.pax=true;g.open=false;g.up=false;g.z=1.55;g.x=0;return 'e1'}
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
 let rec=snapshot(privateMoment12(s.id)?'想了一会儿|A moment to think':choice[0]);g.log.push(rec);
 let dest=route(choice);closeBox();
 if(dest[0]==='#'){let id=+dest.slice(1);let run=()=>finish(id,false);if([3,6,10,12,13,14,16,17,18,20,21,23,25,26].includes(id))warn(run);else run();return}
 g.node=dest;g.cut='';g.tries=0;g.solved=false;zoom=viewHeight();
 if(dest==='e1'){g.bolt=false;cam=baseCam();shift=null;zoom=viewHeight();door=0;g.absent=true}
 if(s.id==='e1'){g.open=true;g.absent=false}
 if(s.id==='latch714'){g.bolt=false;sound('latch')}
 if(dest==='d2echo'||dest==='d2check')g.iso=[false,true,false];
 if(dest==='fireLog')g.sd=6;
 if(dest==='threshold'){g.bolt=false;g.open=false;sound('latch')}
 if(s.id==='threshold'){g.bolt=false;g.open=true;sound('latch')}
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
