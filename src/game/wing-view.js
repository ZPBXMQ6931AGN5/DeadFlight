const windowEye=[portOuter-.059,windowLine14,windowZ-offset14];
const centrePane=()=>({y:1.847,a:-.249,range:.95});
const engineSight=direction(windowEye,[8.44,-2.538,-5.985]);
function windowView(){
 if(blockOrbit17())return;
 closeBox();stopGuide();hover=null;pointer=null;hiddenUI=false;
 orbit={window:true,...centrePane(),auto:false};
 updateHUD();sound('latch')
}
function windowCamera(){
 // Optical view from within the outer pane. Never render the fuselage,
 // a second window frame, gear or stabilizers in front of this camera.
 let o=orbit;o.y=clamp(o.y,1.115,2.642);o.a=clamp(o.a,-.803,.283);
 let wave=pref.low?0:.005*sin(clock*.73),ratio=screen3.width/max(1,screen3.height);
 let f=clamp(1.235*o.range*max(1,.77/ratio),.48,1.62);
 return {p:windowEye.slice(),y:o.y+wave,a:o.a+.58*wave,f,external:true,port:true}
}
function portHud(){
 orbit.label=null;
 hud.className='external windowView'+(g.node==='port714'?' meter714':'')+(hiddenUI?' clean':'');
 $('top').innerHTML=tag('R　06　/　N671FX')+'<span class="portText">'+pouchEvidence().entries.port+'</span>';
 $('actions').innerHTML=btn('closer','＋','')+btn('further','−','')+btn('wingAim',(g.files.motor714?'✓ ':'')+e('对准吊架','Pylon 3'),'')+btn('engine3',(has('seen3')?'✓ ':'')+e('三号发动机','Engine 3'),'')+btn('wingTip',(g.files.tip714?'✓ ':'')+e('看向翼尖','Wingtip'),'')+(g.node==='port714'?btn('take714',e('记录','Capture')+kbd('E'),'primary'):'')+btn('orbit',e('离开舷窗','Step back')+kbd('C'),'');
 $('guide').innerHTML=opticalHud714()+'<small>'+e('拖动环顾　滚轮缩放　C 返回','Drag to look　Scroll to zoom　C to return')+'</small>'
}
