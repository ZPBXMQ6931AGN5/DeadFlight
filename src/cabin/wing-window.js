function portStation(){
 group='freight';
 const z=windowZ,n=72,y=windowY;
 const hood=(u,v,d=.02)=>[linerX(v)-d,v,z+u];
 const ring=(j,x,w,h,mode=0)=>{
   if(mode===1){
     let [u,v]=portArc12(j,n,windowHalf+.006,.499,.018);
     return hood(u,.857+v,.016)
   }
   let [u,v]=portArc12(j,n,w,h,min(w*.76,.084+max(0,w-.112)*.46));
   if(mode===2)return hood(u,y+v,x);
   return [x-portSlope*v,y+v,z+u]






 };
 const steps=[[0,0,0,1],[.023,.352,.368,2],[.034,.299,.338,2],[.039,.282,.326,2],[.059,.262,.301,2],[2.582,.199,.25],[2.58,.177,.223],[2.596,.151,.202],[2.607,.141,.192],[2.615,.128,.175],[2.647,.127,.174],[portOuter-.059,.118,.168],[portOuter-.019,.114,.166],[portOuter,.1115,.1655]];
 const paint=[0,0xbabdb7,0xd0d2c9,0x85898a,0xebe7d9,0xc6c6bb,0xf0efdf,0xa4aba7,0x383d3e,0x777b7b,0x22272b,0x5f686e,0xb3b8b5,0x181f28];
 for(let i=1;i<steps.length;i++)for(let j=0;j<n;j++){
   let a=steps[i-1],b=steps[i];
   quad(ring(j,...a),ring(j+1,...a),ring(j+1,...b),ring(j,...b),paint[i]);
   if(i===4&&j%6===0){
    let p=ring(j,.061,.263,.305,2);
    roundRod(p,add(p,[-.006,-.003,0]),.006,0x6d7173,7,.005)
   }
 }
 for(let s of [-1,1]){
   for(let i=0;i<8;i++)bar(hood(s*.619,.36+i*.124,.022),hood(s*.619,.36+(i+1)*.124,.022),.024,.019,0x747d83);
   let a=hood(s*.467,.521,.101),b=hood(s*.467,1.147,.124);
   let middle=hood(s*.467,.835,.116);
   roundRod(a,middle,.015,material(0xb8bdbb,-.44),10);
   roundRod(middle,b,.015,material(0xb8bdbb,-.44),10);
   for(let p of [a,b]){
     let q=hood(s*.467,p[1]+.021,.009);
     roundRod(p,q,.015,0x737a7c,10,.022);roundRod(q,add(q,[-.019,-.007,0]),.039,0x616a6b,12,.029)
   }
 }
 let v=unit([-.379,1,0]),p=hood(0,1.213,.049);
 face(p,.541,.05,'view11',Z,v,.155);
 for(let y of [.363,1.35])box(linerX(y)-.022,y,z,.037,.027,1.257,0x8f9899);
 let tag=hood(-.352,.636,.029);
 face(tag,.116,.065,'rings11',Z,unit([-.103,1,.042]),.24);
 hit('port',2.608,y,z,.197,.929,1.132,'hold')
}























function throughPort(){
 gl.uniform1f(unif.outside,3);gl.uniform1f(unif.flip,0);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,hullTex);gl.uniform1f(unif.deploy,0);
 gl.uniform3fv(unif.off,[0,.281,26.778]);gl.uniform3fv(unif.hub,[8.91,-2.662,0]);
 for(let id of ['outerStar','outerFan3']){
  gl.uniform1f(unif.spin,id==='outerStar'?0:1+(clock*(pref.low?.31:2.748))%(PI*2));
  gl.bindBuffer(gl.ARRAY_BUFFER,buf[id][0]);for(let i=0;i<4;i++)gl.vertexAttribPointer(i,[3,3,4,2][i],gl.FLOAT,false,48,[0,12,24,40][i]);gl.drawArrays(gl.TRIANGLES,0,buf[id][1])
 }
 gl.uniform1f(unif.spin,0);gl.uniform1f(unif.outside,0);gl.uniform3fv(unif.off,ZERO);gl.bindTexture(gl.TEXTURE_2D,tex)
}
