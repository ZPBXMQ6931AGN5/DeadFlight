let gl,atlas,ctx,buf={},prog,sky,tex,tris,noise,ready=false,scr,unif,skyUnif,clock=0,ambientFlash=0,door=0;
const attributes=['p','n','c','uv'];
function compile(v,f){
 let p=gl.createProgram();
 for(let [s,type] of [[v,gl.VERTEX_SHADER],[f,gl.FRAGMENT_SHADER]]){
 let sh=gl.createShader(type);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
 gl.attachShader(p,sh)}
 attributes.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 gl.useProgram(p);let u={};for(let k of 'cam size eye off outside spin deploy flip hub clock torch flash loss dawn phase alarm light distort atlas noiseMap extra sunMap skyClouds blink lining memoryCabin landingLight'.split(' '))u[k]=gl.getUniformLocation(p,k);
 gl.uniform1i(u.atlas,0);gl.uniform1i(u.noiseMap,1);gl.uniform1i(u.extra,2);gl.uniform1i(u.lining,5);gl.uniform1i(u.sunMap,6);gl.uniform1i(u.skyClouds,7);return [p,u]
}
function buffer(a){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return b}
function texture(i){let t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
 for(let k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);return t}
function prep(){
 if(ready)return;gl=screen3.getContext('webgl',{alpha:false,antialias:true,powerPreference:'high-performance'});
 if(!gl)throw Error('WebGL required · 请开启浏览器硬件加速');
 [prog,unif]=compile(vertex,fragment);[sky,skyUnif]=compile(skyvertex,skyfragment);tris=buffer([-1,-1,3,-1,-1,3]);
 noise=texture(1);let data=new Uint8Array(256*256*4);
 for(let i=0;i<65536;i++)data[4*i]=rand()*256;
 for(let i=0;i<65536;i++)data[4*i+1]=data[4*((((i>>8)+17)&255)*256+((i+37)&255))];
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
 atlas=document.createElement('canvas');atlas.width=atlas.height=2048;ctx=atlas.getContext('2d');staticArt();serviceSigns();instruments();tex=texture(0);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 installDetails();newPanelMap();buildCabin();buildPhantom();paintAirframe();paintAirframe(true);buildAirframe();for(let k in geom){buf[k]=[buffer(geom[k]),geom[k].length/12];geom[k]=null}geom={};staticPasses();initFX();ready=true;fit()
}
function fit(){let pixel=min(max(pref.hd?1.36:1,devicePixelRatio||1),2,(pref.hd?3456:1280)/max(innerWidth,innerHeight),sqrt((pref.hd?6048000:1000000)/max(1,innerWidth*innerHeight)));screen3.width=Math.floor(innerWidth*pixel);screen3.height=Math.floor(innerHeight*pixel)}
let eye,axes,extent;
function render(cam,scene){
 scene.blink=pref.low||pref.soft?0:1;scene.memoryCabin=g.pax?1:0;let external=!!cam.external;scene.outside=external?g.pax?2:1:0;
 scene.landingLight=external&&!cam.port?(mode==='end'?1:clamp((gearMix-.55)/.34)):0;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,external?(g.pax?memoryTex:hullTex):tex);
 eye=cam.p;axes=basis(cam.y,cam.a);if(cam.bank){const [r,u,f]=axes;let b=cos(cam.bank),d=sin(cam.bank);axes=[add(mul(r,b),mul(u,d)),sub(mul(u,b),mul(r,d)),f]}let ys=Math.tan(cam.f/2);extent=[ys*screen3.width/screen3.height,ys];
 function set(p,u){gl.useProgram(p);gl.uniform3fv(u.eye,eye);gl.uniform2fv(u.size,extent);gl.uniformMatrix3fv(u.cam,false,axes.flat());for(let key in scene)gl.uniform1f(u[key],scene[key])}
 let fx=beginFX();gl.viewport(0,0,screen3.width,screen3.height);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);set(sky,skyUnif);gl.bindBuffer(gl.ARRAY_BUFFER,tris);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);set(prog,unif);gl.uniform1f(unif.spin,0);gl.uniform1f(unif.deploy,0);gl.uniform1f(unif.flip,0);gl.uniform3fv(unif.off,ZERO);for(let i=1;i<=3;i++)gl.enableVertexAttribArray(i);
 for(let k in buf){
 if(cam.port&&k!=='outerStar'&&k!=='outerFan3')continue;
 if(g.pax&&k==='outerCargoDoor')continue;
  if(external!==k.startsWith('outer')||(k==='outerLamps'&&(pref.low||pref.soft||sin(clock*5.1)<.87)))continue;
 if(k.startsWith('seatRow')||k.startsWith('seatFar'))continue;
  if((g.pax&&['service','lavDoor'].includes(k))||k==='lockLED'&&!g.bolt)continue;
 if(k==='warnGround'&&!warningState(1)||k==='warnTraffic'&&!warningState(2))continue;
 if(k==='figure'&&(!shadeAt||mode!=='play'||pref.soft||quietScene))continue;
 if(k==='ghostSlip'&&(mode!=='play'||!g.badges?.looked||g.pax))continue;
 if((k.startsWith('sd')&&g.sd!==+k[2])||(k.startsWith('iso')&&!g.iso[+k[3]])||(k.startsWith('uv')&&(!g.torch||g.pax)))continue;
 if((k==='pax'&&!g.pax)||(k==='freight'&&g.pax)||(['deck','crew'].includes(k)&&eye[2]>6&&door<.25)||(k==='phantom'&&!scene.loss)||(k==='crew'&&g.absent))continue;
 if(eye[2]<2.45&&door<.1&&['hold','freight','pax','phantom','service','lavDoor'].includes(k))continue;
 if(external){
 let idx=+k.slice(-1),on=k.startsWith('outerFan'),level=mode==='end'?1:gearMix;
 if(k==='outerGear'&&level<.005)continue;
 gl.uniform1f(unif.deploy,k==='outerGear'?1-level:0);
 gl.uniform1f(unif.spin,on?1+(clock*(pref.low?.31:2.22+idx*.176))%(PI*2):0);
 if(on)gl.uniform3fv(unif.hub,idx===2?[0,4.52,0]:[(idx-2)*8.91,-2.662,0]);
 }else if(k==='deck'){gl.uniform1f(unif.spin,0);gl.uniform1f(unif.deploy,0)}
 gl.uniform1f(unif.flip,k==='figure'&&shadeAt&&shadeAt[2]<eye[2]?1:0);gl.bindBuffer(gl.ARRAY_BUFFER,buf[k][0]);gl.uniform3fv(unif.off,k==='figure'?shadeAt:k==='lavDoor'?[0,0,lavSlide*1.012]:k==='door'?[1.14*door,0,0]:k==='phantom'?[.14*sin(clock),.02*cos(clock*2),eye[2]>2.65?clamp(eye[2]+(eye[2]>21?-1:1)*6.5,3.85,46.1):1.275]:ZERO);
 for(let i=0;i<4;i++)gl.vertexAttribPointer(i,[3,3,4,2][i],gl.FLOAT,false,48,[0,12,24,40][i]);gl.drawArrays(gl.TRIANGLES,0,buf[k][1])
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
 for(let i=1;i<=3;i++)gl.disableVertexAttribArray(i);if(fx)finishFX(external)
}
