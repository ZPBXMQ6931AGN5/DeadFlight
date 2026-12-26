let gl,atlas,ctx,buf={},prog,sky,tex,tris,noise,ready=false,scr,unif,skyUnif,clock=0,ambientFlash=0,door=0;
const attributes=['p','n','c','uv'];
function compile(v,f){
 let p=gl.createProgram();
 for(let [s,type] of [[v,gl.VERTEX_SHADER],[f,gl.FRAGMENT_SHADER]]){
 let sh=gl.createShader(type);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
 gl.attachShader(p,sh)}
 attributes.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 gl.useProgram(p);let u={};for(let k of 'cam size eye off outside spin deploy flip hub clock torch flash loss dawn phase alarm light distort atlas noiseMap extra sunMap skyClouds blink lining srLamp13 memoryCabin landingLight xen13 impact13 heat13 breach13 fly13 origin13 glassCam stripCam17 runway17 drift17 liveMap19'.split(' '))u[k]=gl.getUniformLocation(p,k);
 gl.uniform1i(u.atlas,0);gl.uniform1i(u.liveMap19,3);gl.uniform1i(u.noiseMap,1);gl.uniform1i(u.extra,2);gl.uniform1i(u.lining,5);gl.uniform1i(u.sunMap,6);gl.uniform1i(u.skyClouds,7);return [p,u]
}
function buffer(a){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a instanceof Float32Array?a:new Float32Array(a),gl.STATIC_DRAW);return b}
function texture(i){let t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
 for(let k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);return t}
function prep(){
 if(!ready)for(const [,build] of buildSteps17())build()
}
function uploadMeshes17(){
 for(const k of Object.keys(geom)){
  const data=geom[k];
  buf[k]=staticCabin19.has(k)?sliceCabin19(k,data):[buffer(data),data.length/12];delete geom[k]
 }
}
function buildSteps17(){
 return [
  ['检查显示系统|Checking displays',openRenderer17],
  ['接通仪表电源|Powering instruments',()=>{installDetails();newPanelMap()}],
  ['组装驾驶舱|Building flight deck',buildCabin],
  ['安装客舱与货舱|Fitting out cabins',()=>{buildHold();forwardCabin();deckTrim();fitTail10();buildPhantom();uploadMeshes17()}],
  ['核对货机涂装|Checking freighter livery',()=>paintAirframe()],
  ['核对客机涂装|Checking passenger livery',()=>paintAirframe(true)],
  ['组装机身与发动机|Assembling airframe',()=>{buildAirframe();uploadMeshes17()}],
  ['校准灯光与视场|Calibrating lights',()=>{staticPasses();initFX();fit();ready=true}]
 ]
}
function openRenderer17(){
 gl=screen3.getContext('webgl',{alpha:false,antialias:true,powerPreference:'high-performance'});
 if(!gl)throw Error('WebGL required · 请开启浏览器硬件加速');
 [prog,unif]=compile(vertex,fragment);[sky,skyUnif]=compile(skyvertex,skyfragment);tris=buffer([-1,-1,3,-1,-1,3]);
 noise=texture(1);let data=new Uint8Array(256*256*4);
 for(let i=0;i<65536;i++)data[4*i]=rand()*256;
 for(let i=0;i<65536;i++)data[4*i+1]=data[4*((((i>>8)+17)&255)*256+((i+37)&255))];
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
 atlas=document.createElement('canvas');atlas.width=atlas.height=2048;ctx=atlas.getContext('2d');staticArt();serviceSigns();startGlass19();instruments();refreshStandby14();flushGlass19();tex=texture(0);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
}
// Limit only the drawing buffer and the most expensive postprocess.
// Instruments, UI, geometry, simulation time and saved options stay intact.
const renderBudget={level:0,slow:0,fast:0,painted:false,restored:false};
function resetBudget(){
 Object.assign(renderBudget,{level:0,slow:0,fast:0,painted:false,restored:false})
}
function sampleBudget(dt,active){
 const b=renderBudget,painted=b.painted;
 b.painted=false;
 if(!active||!painted||!pref.hd||dt<=0){
  b.slow=b.fast=0;return
 }
 // Ignore isolated hitches and the time spent assembling the airframe.
 b.slow=dt>.092?b.slow+(dt>.25?2:1):max(0,b.slow-3);
 b.fast=dt<.023?b.fast+dt:0;
 if(b.slow>=10&&b.level<2){
  b.level++;b.slow=b.fast=0;fit()
 }else if(b.level&&b.fast>=8&&!b.restored){
  // Give a recovered device one gradual return. Do not keep resizing
  // if the original resolution immediately puts it under pressure.
  b.level--;b.fast=b.slow=0;b.restored=b.level===0;fit()
 }
}
function fit(){
 const w=max(1,innerWidth),h=max(1,innerHeight),level=pref.hd?renderBudget.level:1;
 const maxPixels=[6048000,1000000,550000][level],edge=[3456,1280,960][level];
 const pixel=min(max(level?1:1.36,devicePixelRatio||1),2,edge/max(w,h),sqrt(maxPixels/(w*h)));
 const W=max(1,Math.floor(w*pixel)),H=max(1,Math.floor(h*pixel));
 if(screen3.width!==W)screen3.width=W;
 if(screen3.height!==H)screen3.height=H
}
let eye,axes,extent;
function render(cam,scene){
 renderBudget.painted=true;
 const profile=damage13(),vis=g.ops||{},flying=fx13&&fx13.key===profile;
 scene.breach13=profile==='cargo'?-2:profile==='left'?-1:profile==='right'?1:0;
 scene.heat13=profile==='fire'?1:profile==='smoke'?.13:0;
 scene.impact13=mode==='end'&&cuts13[endingID]?.[lastScene]==='sea'?1:0;
 scene.xen13=mode==='play'&&isX13()?1:mode==='end'&&[26,34,35,42].includes(endingID)?endingID===35?clamp(2-endingTime*.36):1:0;
 if(crossing17())scene.xen13=ramp17(.72,6.03,fx13.t);
 scene.drift17=mode==='end'&&endingID===42?(1-ramp17(10,14,endingTime))*.91:0;
 scene.runway17=mode==='end'&&endingID===43?max(.001,endingTime):0;
 scene.srLamp13=mode==='play'&&g.pax?(g.node==='srLights13'?(darkLeft13()?-1:1):['e3','e4','e5','e6','srGate13'].includes(g.node)?2:0):0;
 scene.blink=pref.low||pref.soft?0:1;scene.memoryCabin=g.pax?1:0;let external=!!cam.external;scene.outside=external?g.pax?2:1:0;
 scene.landingLight=external&&!cam.port?(mode==='end'?1:clamp((gearMix-.55)/.34)):0;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,external?(g.pax?memoryTex:hullTex):tex);
 eye=cam.p;axes=basis(cam.y,cam.a);if(cam.bank){const [r,u,f]=axes;let b=cos(cam.bank),d=sin(cam.bank);axes=[add(mul(r,b),mul(u,d)),sub(mul(u,b),mul(r,d)),f]}let ys=Math.tan(cam.f/2);extent=[ys*screen3.width/screen3.height,ys];
 function set(p,u){gl.useProgram(p);gl.uniform3fv(u.eye,eye);gl.uniform2fv(u.size,extent);gl.uniformMatrix3fv(u.cam,false,(p===sky?outsideBasis15(axes,cam.flight15):axes).flat());if(p===sky){
  gl.uniformMatrix3fv(u.glassCam,false,axes.flat());
  if(scene.runway17){
   const s=landing17(endingTime),[p]=skyBasis15([eye],s.pitch,s.bank);
   gl.uniform3fv(u.stripCam17,add(p,[s.offset,s.height,0]))
  }
 }for(let key in scene)gl.uniform1f(u[key],scene[key])}
 let fx=beginFX();
 gl.activeTexture(gl.TEXTURE0+3);gl.bindTexture(gl.TEXTURE_2D,glassTex19);gl.activeTexture(gl.TEXTURE0);
 gl.viewport(0,0,screen3.width,screen3.height);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
 // In the cabin only shade the sky through unoccluded pixels. Preserve the
 // original projection and sky-first order for exterior and lamp passes.
 function drawSky19(){
  set(sky,skyUnif);gl.bindBuffer(gl.ARRAY_BUFFER,tris);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3)
 }
 if(external){gl.disable(gl.DEPTH_TEST);drawSky19()}
 else{interiorPlanes19();gl.enableVertexAttribArray(0)}
 gl.enable(gl.DEPTH_TEST);set(prog,unif);gl.uniform1f(unif.spin,0);gl.uniform1f(unif.deploy,0);gl.uniform1f(unif.flip,0);gl.uniform1f(unif.fly13,0);gl.uniform3fv(unif.off,ZERO);for(let i=1;i<=3;i++)gl.enableVertexAttribArray(i);
 for(let k in buf){
 if(external!==k.startsWith('outer'))continue;
 if(cam.port&&k!=='outerStar'&&k!=='outerFan3')continue;
 if(g.pax&&['outerCargoDoor','outerLeaf13','doorR13','doorL13','cargoLeaf13'].includes(k))continue;
 if(!g.pax&&['outerPax13','paxExits13'].includes(k))continue;
 if(k==='crew'&&(vis.awayWho==='fo'||vis.seat==='fo')||k==='relief13'&&(g.absent||vis.awayWho==='lin'||vis.seat==='lin'))continue;
 if(k==='guest13'&&(!vis.seat||g.pax&&endingID!==29))continue;
 const eject=(k==='outerRight13'&&profile==='right'||k==='outerLeft13'&&profile==='left'||k==='outerLeaf13'&&profile==='cargo');
 if(eject&&(!flying||fx13.t>2.8))continue;
 if(k==='doorR13'&&profile==='right'||k==='doorL13'&&profile==='left'||k==='cargoLeaf13'&&profile==='cargo')continue;
 gl.uniform1f(unif.fly13,eject?max(.001,fx13.t):0);
 if(eject)gl.uniform3fv(unif.origin13,anchors13[profile]);
  if(k==='outerLamps'&&(pref.low||pref.soft||sin(clock*5.1)<.87))continue;
 if(k.startsWith('seatRow')||k.startsWith('seatFar'))continue;
  if(k==='lavSlip18'||k==='lavCopy18'){
   const l=g.aux?.lock18;
   if(!inLav18()||l.phase!==4||l.reply!==(k==='lavSlip18'?'knock':'voice'))continue
  }
  if(k==='lavFree18'||k==='lavLocked18'){
    const bolt=inLav18()&&g.aux.lock18.phase>=2&&g.aux.lock18.phase<5;
    if(g.pax||bolt!==(k==='lavLocked18'))continue
  }
  if((g.pax&&['service','lavDoor'].includes(k))||k==='lockLED'&&!g.bolt)continue;
 if(k==='warnGround'&&!warningState(1)||k==='warnTraffic'&&!warningState(2))continue;
 if(k==='figure'&&(!shadeAt||mode!=='play'||pref.soft||quietScene))continue;
 if(k==='ghostSlip'&&(mode!=='play'||!g.badges?.looked||g.pax))continue;
 if((k.startsWith('sd')&&g.sd!==+k[2])||(k.startsWith('iso')&&!g.iso[+k[3]])||(k.startsWith('uv')&&(!g.torch||g.pax)))continue;
 if((k==='pax'&&!g.pax)||(k==='freight'&&g.pax)||(['deck','crew','deckAF19','deckOH19'].includes(k)&&eye[2]>6&&door<.25)||(k==='phantom'&&!scene.loss)||(k==='crew'&&g.absent))continue;
 if(eye[2]<2.45&&door<.1&&['hold','freight','pax','phantom','service','lavDoor'].includes(k))continue;
 if(external){
 let idx=+k.slice(-1),on=k.startsWith('outerFan'),level=mode==='end'?filmGear13:mode==='play'&&fx13?0:gearMix;
 if(k==='outerFan3'&&['smoke','fire'].includes(profile))on=false;
 if(k==='outerGear'&&level<.005)continue;
 gl.uniform1f(unif.deploy,k==='outerGear'?1-level:0);
 gl.uniform1f(unif.spin,on?1+(clock*(pref.low?.31:2.22+idx*.176))%(PI*2):0);
 if(on)gl.uniform3fv(unif.hub,idx===2?[0,4.52,0]:[(idx-2)*8.91,-2.662,0]);
 }else{
  const wheel=k==='wheelL'||k==='wheelR';
  gl.uniform1f(unif.spin,wheel&&vis.aileron?PI*2-vis.aileron*1.17:0);
  if(wheel)gl.uniform3fv(unif.hub,[k==='wheelL'?-wheel15.axis:wheel15.axis,wheel15.y,wheel15.z]);
  if(k==='deck')gl.uniform1f(unif.deploy,0)
 }
 gl.uniform1f(unif.flip,k==='figure'&&shadeAt&&shadeAt[2]<eye[2]?1:0);gl.bindBuffer(gl.ARRAY_BUFFER,buf[k][0]);gl.uniform3fv(unif.off,k==='wheelL'||k==='wheelR'?[0,0,(vis.elevator||0)*.061]:k==='guest13'?add(slot13[vis.seat],[0,-1.333,.139]):k.startsWith('thr13')?[0,0,throttleTravel14(vis.engine?.[+k.at(-1)]??72)]:k==='figure'?shadeAt:(k==='lavSlip18'||k==='lavCopy18')?[pref.low||pref.soft?0:.44*clamp(1-g.aux.lock18.t/.5)**2,0,0]:(k==='lavDoor'||k==='lavFree18')?[0,0,lavSlide*1.012]:k==='door'?[.868*door,0,0]:k==='phantom'?[.14*sin(clock),.02*cos(clock*2),eye[2]>2.65?clamp(eye[2]+(eye[2]>21?-1:1)*6.5,3.85,46.1):1.275]:ZERO);
 for(let i=0;i<4;i++)gl.vertexAttribPointer(i,[3,3,4,2][i],gl.FLOAT,false,48,[0,12,24,40][i]);drawVisible19(buf[k])
 }
 gl.uniform1f(unif.fly13,0);
 if(external&&fx13?.key==='fold'&&!g.pax&&mode==='play'&&fx13.t<3.4){
  let c=1-clamp(fx13.t/3.35);gl.bindTexture(gl.TEXTURE_2D,memoryTex);gl.uniform1f(unif.memoryCabin,1);
  gl.uniform3f(unif.off,41*c*c,15*c,-37*c);
  gl.uniform1f(unif.deploy,0);gl.uniform1f(unif.spin,0);gl.uniform1f(unif.flip,0);
  for(let k of ['outer','outerStar','outerPort','outerPax13','outerRight13','outerLeft13','outerFan1','outerFan2','outerFan3']){
   let a=buf[k];if(!a)continue;gl.bindBuffer(gl.ARRAY_BUFFER,a[0]);
   for(let i=0;i<4;i++)gl.vertexAttribPointer(i,[3,3,4,2][i],gl.FLOAT,false,48,[0,12,24,40][i]);
   gl.drawArrays(gl.TRIANGLES,0,a[1])
  }
 }
 if(!external&&g.pax&&(eye[2]>=2.45||door>.1)){
   gl.uniform1f(unif.flip,0);
   for(let near of [true,false])for(let s of seatSections10){
    let a=buf[seatMesh10(near,s.k)];gl.bindBuffer(gl.ARRAY_BUFFER,a[0]);
    for(let i=0;i<4;i++)gl.vertexAttribPointer(i,[3,3,4,2][i],gl.FLOAT,false,48,[0,12,24,40][i]);
    for(let z of s.z){
     let dz=z-eye[2];
     if((abs(dz)<(pref.hd?6.9:4.5))!==near||abs(axes[2][2])>.85&&dz*axes[2][2]<-4)continue;
     gl.uniform3f(unif.off,0,0,z);gl.drawArrays(gl.TRIANGLES,0,a[1])
    }
   }
  }
  if(!external&&!g.pax&&abs(eye[2]-windowZ)<3.9)throughPort();
 if(external)corona(cam);
 for(let i=1;i<=3;i++)gl.disableVertexAttribArray(i);
 if(!external){
  gl.depthMask(false);gl.depthFunc(gl.LEQUAL);drawSky19();gl.depthFunc(gl.LESS);gl.depthMask(true)
 }
 if(fx)finishFX(external);drawFX13(cam)
}
