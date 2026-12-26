// Static sun visibility and a full spherical storm field. No asset requests.
let sunDepth,cloudField;
const sunBasis=`
const vec3 key=vec3(-.52747,.55947,-.63939);
vec3 projectSun(vec3 p){
 vec3 f=normalize(key),r=normalize(cross(vec3(0.,1.,0.),f));
 return vec3(dot(r,p),dot(cross(f,r),p),-dot(f,p)) / 34.;
}`;
const vaporShader=`precision highp float;
varying vec2 pos;
uniform sampler2D noiseMap;
float densityNoise(vec3 p){
 vec3 k=floor(p),q=fract(p);q=q*q*(3.-2.*q);
 vec2 uv=(k.xy+vec2(37.,17.)*k.z+q.xy+.5)/256.;
 vec2 h=texture2D(noiseMap,uv).rg;
 return mix(h.r,h.g,q.z);
}
float cloudMass(vec3 p){
 vec3 q=p*vec3(1.19,1.74,1.19);
 q+=vec3(.31,.09,.23)*(densityNoise(q*1.76)-.5);
 float w=.513*densityNoise(q)+.249*densityNoise(q*2.19+27.)+.141*densityNoise(q*4.37+18.)+.064*densityNoise(q*8.96)+.033*densityNoise(q*18.21);
 float edge=w-.502-.401*abs(p.y+1.156);
 return min(1.,max(0.,edge*8.9));
}
void main(){
 float la=pos.y*1.5707963,lo=pos.x*3.1415926;
 vec3 dir=vec3(sin(lo)*cos(la),sin(la),-cos(lo)*cos(la));
 vec3 sun=normalize(vec3(-.51,.47,-.76));
 float high=step(.0,dir.y);
 float vertical=max(.031,abs(dir.y));
 dir.y=-vertical;
 float jitter=texture2D(noiseMap,gl_FragCoord.xy/256.).r;
 float dt=min(.22,1.56/(48.*vertical));
 float t=.463/vertical+jitter*dt,through=1.,lit=0.,haze=0.,rim=0.;
 for(int i=0;i<48;i++){
  vec3 p=dir*t+vec3(4.13+high*17.,0.,-3.82);
  float den=cloudMass(p);
  if(den>.001){
   float other=cloudMass(p+sun*.117);
   float cap=cloudMass(p+sun*.338);
   float light=exp(-2.17*other-1.13*cap);
   float mass=1.-exp(-den*dt*13.);
   lit+=through*mass*light;
   haze+=through*mass*(1.-exp(-t*.123));
   rim+=through*mass*clamp(den-other+.08,0.,1.);
   through*=1.-mass;
  }
  t+=dt;if(through<.008)break;
 }
 gl_FragColor=vec4(1.-through,lit,haze,rim);
}
`;
function staticPasses(){
 let fb=gl.createFramebuffer(),db=gl.createRenderbuffer();
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 function target(id,w,h){
  let t=texture(id);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  gl.viewport(0,0,w,h);return t
 }
 let w=pref.hd?2048:1024;
 sunDepth=target(6,w,w);
 gl.bindRenderbuffer(gl.RENDERBUFFER,db);
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,w);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,db);
 let [s]=compile('attribute vec3 p;'+sunBasis+'void main(){gl_Position=vec4(projectSun(p),1.);}',`precision highp float;
 void main(){float f=gl_FragCoord.z*255.;gl_FragColor=vec4(floor(f)/255.,fract(f),0.,1.);}`);
 gl.enableVertexAttribArray(0);gl.enable(gl.DEPTH_TEST);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 for(let k of ['outer','outerStar','outerPort']){
  gl.bindBuffer(gl.ARRAY_BUFFER,buf[k][0]);gl.vertexAttribPointer(0,3,gl.FLOAT,false,48,0);gl.drawArrays(gl.TRIANGLES,0,buf[k][1])
 }
 gl.disable(gl.DEPTH_TEST);gl.deleteProgram(s);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,null);gl.deleteRenderbuffer(db);
 cloudField=target(7,w,w/2);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 let [p]=compile(skyvertex,vaporShader);
 gl.bindBuffer(gl.ARRAY_BUFFER,tris);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.deleteProgram(p);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);mipFinish();
 gl.activeTexture(gl.TEXTURE0);gl.clearColor(0,0,0,1)
}
