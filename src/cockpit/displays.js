// The live instruments occupy UV band 3 and a separate 1024-square page.
// Each display owns a reusable little canvas, also used by the inspection UI.
// TEXTURE3 can be shared with the final composite (separate draw passes).
let glassTex19,glassTiles19=new Map(),glassDirty19=[];
function startGlass19(){
 glassTiles19.clear();glassDirty19.length=0;
 glassTex19=texture(3);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.activeTexture(gl.TEXTURE0)
}
function liveTile19(name,key,x,y,w,h,bg,paint,logicalW=w,logicalH=h){
 let t=glassTiles19.get(name);
 if(!t){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  t={canvas,brush:canvas.getContext('2d',{alpha:false}),x,y,w,h};
  glassTiles19.set(name,t);tiles[name]=[x,6144+y,w,h]
 }
 if(t.key===key)return;
 const saved=ctx;ctx=t.brush;ctx.save();
 try{
  ctx.scale(w/logicalW,h/logicalH);rect(0,0,logicalW,logicalH,bg);paint(logicalW,logicalH);
  t.key=key;glassDirty19.push(t)
 }finally{ctx.restore();ctx=saved}
}
function flushGlass19(){
 if(!glassDirty19.length)return;
 gl.activeTexture(gl.TEXTURE0+3);gl.bindTexture(gl.TEXTURE_2D,glassTex19);
 for(let t of glassDirty19)gl.texSubImage2D(gl.TEXTURE_2D,0,t.x,t.y,gl.RGBA,gl.UNSIGNED_BYTE,t.canvas);
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.activeTexture(gl.TEXTURE0);glassDirty19.length=0
}
function monitor19(canvas,id){
 if(!canvas||!tiles[id])return;
 const c=canvas.getContext('2d'),live=glassTiles19.get(id);
 if(live){c.drawImage(live.canvas,0,0,canvas.width,canvas.height);return}
 const [x,y,w,h]=tiles[id];
 c.drawImage(y>=2048?details:atlas,x,y%2048,w,h,0,0,canvas.width,canvas.height);
 if(id==='roof'){
  for(const key of roofCaps19)if(key.id>=0){
   c.fillStyle=g.iso[key.id]?'#93ffcc':'#353837';
   c.fillRect((key.x-20)*canvas.width/w,(key.y-4)*canvas.height/h,40*canvas.width/w,8*canvas.height/h)
  }
 }
}
function displayKeys19(f,a,x,moving,fl,bad){
 const base=[f.node,f.pax,f.roll,bad].join('/');
 const ground=warningState(1),traffic=warningState(2);
 const pfd=[base,f.ap,f.nav,apOff17(),!!a?.pio,!!a?.apAlert17,a?.apAlert17&&(pref.low||pref.soft||clock%1<.58),ground,
  displayNumber17(a?.ias??280,999),moving&&[Math.round(a.alt),(a.pitch||0).toFixed(2),(a.bank||0).toFixed(2)],x&&clock,f.node==='ra13'&&raUp13(),f.node==='e4'&&clock>0].join('/');
 const nd=s=>[base,f.map[s],f.range[s],f.wx,traffic,f.node==='e4'&&clock>0,f.node==='ra13'&&[a.limit,a.elapsed.toFixed(1)]].join('/');
 const ead=[base,a?.engine,a?.isolated,a?.fire,a?.help,a?.profile,a?.oxygen,a?.flying,a?.pio&&a.loadG.toFixed(2),
  ground,traffic,f.open,f.bolt,f.log.length,has('bell'),has('seat'),has('proxy12'),a?.call,Math.floor(clock*3)].join('/');
 const cdu=[base,f.fms,a?.call,f.solved,has('witness')].join('/');
 return [pfd,nd(0),ead,base+'/'+f.sd,nd(1),pfd,cdu,cdu,
  [fl,f.nav,f.ap,apOff17(),f.node,!!a?.hold].join('/'),[a?.vhf,f.vhf].join('/'),
  [base,f.files?.clip12,f.files?.reel12,f.solved,has('lavDone18'),has('lavQuiet18'),has('lavKnock18'),has('lavVoice18')].join('/')]
}
function refreshStandby14(){
 const a=g.ops,busy=a?.flying||a?.pio||a?.settle||a?.hold||a?.recover||g.node==='highPull';
 const altitude=displayNumber17(busy?a.alt:g.pax?33000:g.node==='sink714'?34400:35000,99999);
 const pitch=busy?Math.round(a.pitch*2)/2:0,bank=busy?Math.round(a.bank||0):0,ias=displayNumber17(a?.ias??280,999);
 const code=a?.code||'4621',utc=node()?.time||'01:11';
 paintStandby14((id,x,y,w,h,bg,paint)=>{
  const k=id==='gauge0'?[altitude,ias]:[pitch,bank];
  liveTile19(id,k.join('/'),x-512,512,w,h,bg,paint)
 },altitude,pitch,bank,ias);
 liveTile19('squawk19',code,862,664,160,54,black,()=>txt(code.split('').join(' '),80,39,35,orange,'center',gaugeFont));
 liveTile19('utc19',utc,862,718,122,48,black,()=>txt(utc,61,36,34,green,'center',gaugeFont))
}
