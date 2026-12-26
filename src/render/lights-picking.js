// Camera-facing scattering around lamps, tested against the opaque scene depth.
let lampFX;const wingLights12=[];
function initLampFX(){
 const [p]=compile(`attribute vec3 p,n;attribute vec4 c;
 uniform mat3 cam;uniform vec2 size;uniform vec3 eye;
 varying vec2 w;varying vec3 tint;
 void main(){
  vec3 q=(p-eye)*cam;w=n.xy;tint=c.rgb*c.a;
  q.z-=.012;
  gl_Position=vec4((q.xy+w*(n.z+.006*q.z))/size,(${airDepth14}),q.z);
 }`,`precision mediump float;varying vec2 w;varying vec3 tint;
 void main(){
  float r=length(w);float z=.57*exp(-r*4.67)+.83*exp(-r*18.)+.11*exp(-abs(w.y)*75.-abs(w.x)*3.4);
  gl_FragColor=vec4(tint*z*(1.-smoothstep(.71,1.,r)),1.);
 }`);
 lampFX={p,b:gl.createBuffer(),cam:gl.getUniformLocation(p,'cam'),size:gl.getUniformLocation(p,'size'),eye:gl.getUniformLocation(p,'eye')}
}
function corona(view){
 if(!lampFX)initLampFX();
 let fx=lampFX,pts=[];
 function lamp(x,y,z,r,hex,v){
  for(let [u,w] of [[-1,1],[-1,-1],[1,-1],[1,-1],[1,1],[-1,1]])pts.push(x,y,z-30.8,u,w,r,...color(hex).slice(0,3),v)
 }
 const strobe=(pref.low||pref.soft)?0:Math.pow(max(0,sin(clock*5.1)),28);
 for(let s of [-1,1]){
  if(view.port&&s<0)continue;
  lamp(s*25.322,1.531,41.012,.597,s<0?0xff1b18:0x19ffa7,1.14);
  if(strobe>.012)lamp(s*25.261,1.515,43.289,1.48,0xffeeec,strobe*1.93);
  if((gearMix>.55||mode==='end')&&!view.port){
   for(let p of wingLights12)if(p[0]*s>0)lamp(p[0],p[1],p[2]+30.8,.68,0xffebd0,.82*(mode==='end'?1:clamp((gearMix-.55)/.34)));
   if(gearMix>.98||mode==='end')lamp(s*.251,-3.4,8.11,.683,0xfff1d2,1.41)
  }
 }
 if(!view.port){
  for(let [y,z] of [[3.135,23],[-3.14,18.2],[12.474,59.94]])lamp(0,y,z,1.879,0xff2013,strobe*2.77+.037);
  lamp(0,1.687,58.709,.49,0xffeede,.57)
 }
 gl.useProgram(fx.p);gl.uniform3fv(fx.eye,eye);gl.uniform2fv(fx.size,extent);gl.uniformMatrix3fv(fx.cam,false,axes.flat());
 gl.bindBuffer(gl.ARRAY_BUFFER,fx.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pts),gl.DYNAMIC_DRAW);
 for(let i=0;i<3;i++)gl.vertexAttribPointer(i,i===2?4:3,gl.FLOAT,false,40,12*i);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,pts.length/10);gl.depthMask(true);gl.disable(gl.BLEND)
}
function project(p){
 let v=sub(p,eye),d=dot(v,axes[2]);return [.5+.5*dot(v,axes[0])/d/extent[0],.5-.5*dot(v,axes[1])/d/extent[1],d]
}
// Cast in the rotating wheel's local coordinates. The gap above the
// centre plate stays clear for the instruments seen through the handles.
function yokeDepth15(obj,ray){
 const a=g.ops||{},rot=(a.aileron||0)*1.17,c=cos(rot),s=sin(rot);
 const z=wheel15.z+(a.elevator||0)*.061+.009;
 if(abs(ray[2])<1e-6)return Infinity;
 const t=(z-eye[2])/ray[2];if(t<=0)return Infinity;
 const x=eye[0]+ray[0]*t-obj.p[0],y=eye[1]+ray[1]*t-wheel15.y;
 const u=abs(x*c-y*s),v=x*s+y*c;
 if((u<.106&&abs(v)<.088)||(u<.201&&v>-.108&&v<-.022)||(u>.127&&u<.226&&v>-.078&&v<.178))return t;
 return Infinity
}
function rayPick(x=.5,y=.5){
 let ray=unit(add(axes[2],add(mul(axes[0],(2*x-1)*extent[0]),mul(axes[1],(1-2*y)*extent[1]))));
 let near=1e6,object=null;
 for(let obj of hits){if(!available(obj))continue;
 // The observer can start inside the copilot proxy. Do not let it cover the panels.
 if(obj.id==='crew'&&obj.p.every((v,i)=>abs(v-eye[i])<obj.r[i]))continue;
 if(obj.id==='yoke'){
   let depth=yokeDepth15(obj,ray);
   if(depth<near){near=depth;object=obj}
   continue
 }
 let lo=0,hi=Infinity;
 if(obj.basis19){
  const local=sub(obj.p,eye);
  for(let i=0;i<3;i++){
   let centre=dot(local,obj.basis19[i]),slope=dot(ray,obj.basis19[i])||1e-9;
   let a=(centre-obj.r[i])/slope,b=(centre+obj.r[i])/slope;
   lo=max(lo,min(a,b));hi=min(hi,max(a,b))
  }
  if(hi>=lo&&lo<near){near=lo;object=obj}
  continue
 }
 for(let i=0;i<3;i++){let p=obj.p[i]-eye[i],a=(p-obj.r[i])/(ray[i]||1e-8),b=(p+obj.r[i])/(ray[i]||1e-8);lo=max(lo,min(a,b));hi=min(hi,max(a,b));if(hi<lo)break}
 if(hi>=lo){let depth=lo-(directActions[obj.id] ? .115 : 0);if(depth<near){near=depth;object=obj}}}
 return object
}

