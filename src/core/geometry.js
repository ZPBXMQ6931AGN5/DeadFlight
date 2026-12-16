'use strict';
// MD-11  |  12  |  Right-handed cabin coordinates in metres. +Z aft, +Y up.
const PI=Math.PI,{sin,cos,sqrt,atan2,abs,min,max,hypot}=Math,clamp=(x,l=0,h=1)=>min(h,max(l,x)),mix=(a,b,t)=>a+(b-a)*t;
const doorZ=9.264,doorW=3.556,doorH=2.591,windowZ=20.18,windowY=.761,windowHalf=.62;
const portOuter=Math.sqrt(3.009**2-(windowY-.281)**2),portSlope=(windowY-.281)/portOuter;
// Coaxial inner and outer frames. The corners follow the same radius as the gasket.
function portArc12(j,n,w,h,r){
 const k=n/4,b=Math.floor(j/k)%4,a=PI*.5*(b+(j%k)/(k-1));
 return [(b===0||b===3?1:-1)*(w-r)+r*cos(a),(b<2?1:-1)*(h-r)+r*sin(a)]
}
function walkEye12(x,z){
 let a=g.pax?0:clamp((x-.34)/1.29)*clamp((.81-abs(z-windowZ))/.47);
 return mix(1.592,windowY+.071,a*a*(3-2*a))
}
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>mul(a,1/(hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],NX=[-1,0,0],NZ=[0,0,-1],ZERO=[0,0,0],lerp=(a,b,t)=>add(a,mul(sub(b,a),t)),wrap=a=>atan2(sin(a),cos(a));
let seed=44;function rand(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
let geom={},group='deck',hits=[],tiles={};
function color(m){if(typeof m!=='number')return m;return [(m>>16)/255,((m>>8)&255)/255,(m&255)/255,0]}
const glow=(m,a=1)=>[...color(m).slice(0,3),a];
function quad(a,b,c,d,m,tex){
 let ar=geom[group]||(geom[group]=[]),normal=unit(cross(sub(b,a),sub(c,a))),col=color(m);
 let [u,v,w,h]=tex||[-3,-3,0,0],x=(u+.7)/2048,y=(v+.7)/2048,U=(u+w-.7)/2048,V=(v+h-.7)/2048;
 function pt(p,s,t){ar.push(...p,...normal,...col,s,t)}
 pt(a,x,V);pt(b,U,V);pt(c,U,y);pt(a,x,V);pt(c,U,y);pt(d,x,y)
}
function surface(p,u,v,m,t){let a=sub(p,mul(add(u,v),.5));quad(a,add(a,u),add(a,add(u,v)),add(a,v),m,t)}
function face(p,w,h,t,u=X,v=Y,emit=.96){surface(p,mul(u,w),mul(v,h),glow(0xffffff,emit),tiles[t])}
function block(p,u,v,w,m){
 for(let k of [-.5,.5]){surface(add(p,mul(u,k)),w,v,m);surface(add(p,mul(v,k)),u,w,m);surface(add(p,mul(w,k)),u,v,m)}
}
function box(x,y,z,w,h,d,m){block([x,y,z],[w,0,0],[0,h,0],[0,0,d],m)}
function rod(a,b,r,m,n=10,r2=r){let l=unit(sub(b,a)),u=unit(cross(l,abs(l[1])<.8?Y:X)),v=cross(l,u),p=add(a,mul(u,r)),q=add(b,mul(u,r2));
 for(let i=1;i<=n;i++){let t=2*PI*i/n,h=add(mul(u,cos(t)),mul(v,sin(t))),e=add(a,mul(h,r)),f=add(b,mul(h,r2));quad(p,e,f,q,m);quad(q,f,b,b,m);quad(e,p,a,a,m);p=e;q=f}}
function bar(a,b,w,h,m){let l=sub(b,a),u=unit(cross(l,abs(unit(l)[1])<.95?Y:X));block(lerp(a,b,.5),mul(u,w),mul(unit(cross(l,u)),h),l,m)}
function ball(p,r,m,n=12){ellip(p,r,m,n)}
function hit(id,x,y,z,w,h,d,zone='deck'){hits.push({id,p:[x,y,z],r:[w/2,h/2,d/2],zone})}
function basis(yaw,pitch){let f=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)],r=[cos(yaw),0,sin(yaw)];return [r,cross(r,f),f]}
function direction(a,b){let [x,y,z]=sub(b,a);return [atan2(x,-z),atan2(y,hypot(x,z))]}
