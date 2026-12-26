// Secondary atlas: painted metal, luminous legends and instrument faces.
let details,detailTex;
function material(hex,v=-.05){return [...color(hex).slice(0,3),v]}
function curved(a,b,c,d,ns,m){
 let ar=geom[group]||(geom[group]=[]),co=color(m);
 for(let j of [0,1,2,0,2,3])ar.push(...[a,b,c,d][j],...ns[j],...co,-1,-1)
}
function roundRod(a,b,r,m,n=16,r2=r,open=false){
 if(!pref.hd)n=max(4,Math.round(n*.62));
 let axis=unit(sub(b,a)),u=unit(cross(axis,abs(axis[1])<.8?Y:X)),v=cross(axis,u),rise=mul(axis,(r-r2)/max(.0001,hypot(...sub(b,a)))),p=add(a,mul(u,r)),q=add(b,mul(u,r2)),old=unit(add(u,rise));
 for(let i=1;i<=n;i++){
 let t=2*PI*i/n,h=add(mul(u,cos(t)),mul(v,sin(t))),e=add(a,mul(h,r)),f=add(b,mul(h,r2)),nn=unit(add(h,rise));
 curved(p,e,f,q,[old,nn,nn,old],m);
 if(!open){quad(q,f,b,b,m);quad(e,p,a,a,m)}p=e;q=f;old=nn}
}
function ellip(p,r,m,n=12,exp=1,h=8){
 if(!pref.hd){n=max(5,Math.round(n*.64));h=max(4,Math.round(h*.66))}
 const power=(x,v)=>Math.sign(x)*Math.pow(abs(x),v);
 let a=(i,k)=>[cos(i*2*PI/n)*cos(k*PI/h-PI/2),sin(k*PI/h-PI/2),sin(i*2*PI/n)*cos(k*PI/h-PI/2)];
 for(let i=0;i<n;i++)for(let j=0;j<h;j++){
 let dirs=[a(i,j),a(i+1,j),a(i+1,j+1),a(i,j+1)];
 let points=dirs.map(v=>add(p,v.map((c,k)=>power(c,exp)*r[k])));
 curved(...points,dirs.map(v=>unit(v.map((c,k)=>power(c,2-exp)/r[k]))),m)
 }}
function bezel(p,w,h,d,r,m,u=X,v=Y,n=Z,steps=2){
 let pt=(a,b,c)=>add(p,add(mul(u,a),add(mul(v,b),mul(n,c))));
 r=min(r,min(w,h)*.45);
 let corners=[];for(let i=0;i<4;i++)for(let j=0;j<=steps;j++){let t=(i+j/steps)*PI/2;
 corners.push([(i===0||i===3?1:-1)*(w/2-r), (i<2?1:-1)*(h/2-r),cos(t),sin(t)])}
 let rim=(i,z,f)=>{let [a,b,x,y]=corners[i];return pt(a+r*x*f,b+r*y*f,z)};
 for(let i=0;i<corners.length;i++){
 let j=(i+1)%corners.length,b=min(d*.36,r*.49);
 quad(rim(i,-d,1),rim(j,-d,1),rim(j,-b,1),rim(i,-b,1),m);
 quad(rim(i,-b,1),rim(j,-b,1),rim(j,0,1-b/r),rim(i,0,1-b/r),m);
 quad(rim(i,0,1-b/r),rim(j,0,1-b/r),p,p,m)
 }}
