// Optional high quality depth-aware contact shading and optical halo.
let optics=null;
// Keep the pixel grid and the edge resolve fixed. A run of long frames
// while walking can use four opposing depth pairs instead of eight.
// Latch for this walk only, so the effect cannot oscillate near the limit.
let walkCost19=0;
function walkBudget19(dt,active){
 if(!active)walkCost19=0;
 else if(walkCost19<.18)walkCost19=clamp(walkCost19+(dt>.023?min(.05,dt):-dt*.45),0,.18);
 return walkCost19>=.18
}
const postFragment=`precision highp float;
varying vec2 pos;
uniform highp sampler2D sceneColor,sceneDepth;
uniform vec2 pixel;
uniform float outside,walking;
float distAt(vec2 x){
 float z=texture2D(sceneDepth,x).r;
 return outside>2.5?33.9130435/(1.08695652-z):outside>1.5?3.9/(1.02-z):outside>.5?.195/(1.0005-z):.02501/(1.000335-z);
}
float lum(vec3 v){return dot(v,vec3(.245,.643,.112));}
void main(){
 vec2 uv=pos*.5+.5;
 vec3 base=texture2D(sceneColor,uv).rgb;
 float z=distAt(uv);
 float rad=outside>.5?1.3:.085;
 float ang=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
 vec2 dir=vec2(cos(ang),sin(ang));float oc=0.;
 vec3 glow=vec3(0.);
 float w=clamp(rad/(pixel.y*z)*.46,3.,25.);
 bool fast=walking>.5;
 for(int i=0;i<8;i++){
  if(fast&&i>=4)break;
  dir=mat2(-.737,.675,-.675,-.737)*dir;
  float r=(float(i)+1.)*(fast?.25:.125);
  vec2 offs=dir*pixel*r;
  vec2 diff=vec2(z-distAt(uv+offs*w),z-distAt(uv-offs*w));
  vec2 rim=smoothstep(vec2(.027),vec2(.24),diff/rad/r);
  vec2 far=1.-smoothstep(vec2(1.01),vec2(2.1),abs(diff)/rad);
  vec2 eq=smoothstep(vec2(.02),vec2(.59),vec2((diff.x+diff.y)/(rad*r)));
  oc+=dot(far*rim,eq);
  vec3 b=texture2D(sceneColor,uv+offs*min(17.,.0087/pixel.y+3.)).rgb;
  glow+=b*smoothstep(.54,.96,max(b.g,max(b.r,b.b)))*(1.1-.61*r);
 }
 if(fast){oc*=2.;glow*=2.;}
 vec3 l=texture2D(sceneColor,uv-vec2(pixel.x,0.)).rgb;
 vec3 u=texture2D(sceneColor,uv-vec2(0.,pixel.y)).rgb;
 vec3 a=texture2D(sceneColor,uv+vec2(pixel.x,0.)).rgb;
 vec3 b=texture2D(sceneColor,uv+vec2(0.,pixel.y)).rgb;
 // Edge-directed resolve. Restrict to the local colour bounds to protect small text.
 float leftY=lum(l),rightY=lum(a),upY=lum(u),downY=lum(b),mid=lum(base);
 float lo=min(mid,min(min(leftY,rightY),min(upY,downY)));
 float hi=max(mid,max(max(leftY,rightY),max(upY,downY)));
 float span=hi-lo;
 vec2 slope=vec2(upY-downY,rightY-leftY);
 vec3 avg=(l+a+u+b)*.25;
 if(span>max(.043,hi*.097)){
  vec2 tangent=pixel*slope/(max(abs(slope.x),abs(slope.y))+.0001);
  vec3 shortTap=.5*(texture2D(sceneColor,uv-tangent*.51).rgb+texture2D(sceneColor,uv+tangent*.51).rgb);
  vec3 longTap=.5*(texture2D(sceneColor,uv-tangent*1.41).rgb+texture2D(sceneColor,uv+tangent*1.41).rgb);
  vec3 aa=mix(shortTap,longTap,.34);
  float bound=lum(aa);
  if(bound<lo||bound>hi)aa=shortTap;
  float thin=smoothstep(.12,.29,abs(mid-lum(avg)));
  base=mix(base,mix(aa,avg,.11),mix(.73,.33,thin)*smoothstep(.037,.19,span));
 }else base+=.136*(base-avg);
 base*=1.-min(.459,oc*.072);
 base+=glow*.024;
 base*=1.-.047*dot(pos,pos);
 gl_FragColor=vec4(max(vec3(0.),(base-.084)*1.047+.078),1.);




}`;
function initFX(){
 optics=null;if(!gl.getExtension('WEBGL_depth_texture'))return;
 try{
 let [p]=compile(skyvertex,postFragment),fb=gl.createFramebuffer(),color=texture(3),depth=texture(4);
 for(let t of [color,depth]){
 gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 if(t===depth)for(let f of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,f,gl.NEAREST)
 }
 let loc=k=>gl.getUniformLocation(p,k);gl.uniform1i(loc('sceneColor'),3);gl.uniform1i(loc('sceneDepth'),4);
 optics={p,fb,color,depth,pixel:loc('pixel'),outside:loc('outside'),walking:loc('walking')}
 }catch{optics=null}
 gl.activeTexture(gl.TEXTURE0)
}
function beginFX(){
 if(!optics||!pref.hd||renderBudget.level)return false;
 let o=optics,w=screen3.width,h=screen3.height;
 gl.bindFramebuffer(gl.FRAMEBUFFER,o.fb);
 if(o.w!==w||o.h!==h){
  o.w=w;o.h=h;
  for(let [t,i,fmt,type,pt] of [[o.color,3,gl.RGBA,gl.UNSIGNED_BYTE,gl.COLOR_ATTACHMENT0],[o.depth,4,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.DEPTH_ATTACHMENT]]){
   gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
   gl.texImage2D(gl.TEXTURE_2D,0,fmt,w,h,0,fmt,type,null);gl.framebufferTexture2D(gl.FRAMEBUFFER,pt,gl.TEXTURE_2D,t,0)
  }
  gl.activeTexture(gl.TEXTURE0);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){gl.bindFramebuffer(gl.FRAMEBUFFER,null);optics=null;return false}
 }
 return true
}
function finishFX(isOut){
 let o=optics;
 gl.activeTexture(gl.TEXTURE0+3);gl.bindTexture(gl.TEXTURE_2D,o.color);gl.activeTexture(gl.TEXTURE0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.DEPTH_TEST);gl.useProgram(o.p);
 gl.uniform1f(o.walking,!isOut&&walkCost19>=.18?1:0);
 gl.uniform2f(o.pixel,1/o.w,1/o.h);gl.uniform1f(o.outside,isOut?(dot(eye,eye)>6400?3:dot(eye,eye)>1600?2:1):0);
 gl.bindBuffer(gl.ARRAY_BUFFER,tris);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3)
}


