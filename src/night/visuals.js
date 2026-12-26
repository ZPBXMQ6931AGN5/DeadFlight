// The door centre is sampled from the loft when the meshes are built.
const anchors13={right:[2.47,exitY14,exits13[0]-offset14],left:[-2.47,exitY14,exits13[0]-offset14],
 cargo:[-2.89,leafY14,doorZ-offset14],fire:[8.91,-2.47,-4.71],smoke:[8.91,-2.47,-4.71]};
function damage13(){
 if(mode==='end')return filmDamage13;
 if(mode!=='play')return '';
 return ['fire','smoke','left','right','cargo'].includes(g.ops?.profile)?g.ops.profile:''
}
function clearFX13(){
 const sheet=$('glass13');if(sheet)sheet.hidden=true
}
function startFX13(key,quiet=false){
 fx13={key,t:0,length:key==='fold'?3.44:key==='xen'?8.64:7.3};
 if(key==='xen'&&!quiet){resetInput();hud.hidden=true;if(document.pointerLockElement)document.exitPointerLock()}
 if(quiet)return;
 if(['fire','cargo','right','left'].includes(key)){
  sound13('boom',pref.soft?.41:.95);sound13('shear',key==='fire'?.43:.81);
  if(!pref.soft)fear=1.44
 }else if(key==='fold')sound13('carrier',.86,3.3);
 else sound13('static',.59,3)
}
function lens13(p,q,f,external=true,bank=0){
 let [y,a]=direction(p,q),aspect=screen3.width/max(1,screen3.height);
 return {p,y,a,f:min(1.68,f*max(1,min(1.57,1.13/max(.24,aspect)))),external,bank:pref.low?0:bank}
}
function shot13(key,t){
 let w=pref.low?0:Math.exp(-t*2.6)*.061*sin(37*t);
 if(key==='fire'||key==='smoke')return lens13([17+t*1.9,-4.3+1.06*t,-12+4.2*t],[8.84,-2.16,-4.2+t*.52],.765,true,w-.049*t);
 if(key==='right'||key==='left'||key==='cargo'){
  let s=key==='right'?1:-1,[x,y,z]=anchors13[key],d=key==='cargo'?1.27:1;
  return lens13([s*(9.78+2.7*t)*d,1.45+.7*t,z-5.84+1.96*t],[x+s*(.35+min(t,.9)),y+.19,z+.16+1.36*t],.84,true,w+.04*t*s)
 }
 if(key==='fold')return lens13([59-4*t,12+t*3,-39-3*t],[12-2.2*t,4,-11],.938,true,.082*sin(t));
 if(key==='xen')return lens13([-8+9*t,1+t,47-t*2.8],[2,3,-5],.961,true,-.56+.39*t)
}
function drawFX13(c){
 let canvas=$('glass13'),profile=damage13(),f=fx13,impact=mode==='end'?filmWater13:0;
 const wet=mode==='end'&&endingID===43;
 if(!canvas||(!profile&&!f&&!impact&&!wet)||!['play','end'].includes(mode)){clearFX13();return}
 let w=min(1728,screen3.width),h=Math.round(w*screen3.height/max(1,screen3.width));
 if(!w||!h||h>3840)return;
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 canvas.hidden=false;
 let pen=canvas.getContext('2d'),t=f?.t??(9+clock),low=pref.low||pref.soft||quietScene;
 pen.clearRect(0,0,w,h);
 let pos=p=>{let [x,y,d]=project(p);return [x*w,y*h,d]};
 let point=(x,y,r,col,alpha)=>{
  if(!Number.isFinite(x+y+r)||r<.21||x<-r||y<-r||x>w+r||y>h+r||alpha<=0)return;
  let g=pen.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'rgba('+col+','+clamp(alpha)+')');g.addColorStop(.54,'rgba('+col+','+clamp(alpha*.52)+')');g.addColorStop(1,'rgba('+col+',0)');
  pen.fillStyle=g;pen.fillRect(x-r,y-r,r*2,r*2)
 };
 function puff(p,scale,col,alpha){
  let [x,y,d]=pos(p);if(d<.27)return;
  point(x,y,min(w*1.7,h*scale/(2*d*extent[1])),col,alpha)
 }
 let noise=i=>{let a=sin(i*384.878+12.76)*23744.36;return a-Math.floor(a)};
 let emit=c.external&&profile&&anchors13[profile],burn=profile==='fire'||profile==='smoke',A=anchors13[profile];
 if(emit&&(A[0]*eye[0]>0||burn&&eye[1]<-3)){
  if(burn){
   let source=add(A,[.27,.01,.35]),hot=profile==='fire';
   for(let i=low?23:47;i>=0;i--){
    let u=(noise(i)+t*.81)%1,s=sin(24*u-t*6+i*.08);
    puff(add(source,[u*(s+.86),.53+u*(2.8+noise(i+3)*1.8),u*27]),.96+u*4.5,hot?'23,21,24':'90,101,119',(hot?.56:.33)*(1-u))
   }
   if(hot){
    pen.globalCompositeOperation='lighter';
    puff(A,2.43,'255,54,7',.229);
    // Short-lived tongues originate at different points on the nacelle.
    for(let j=0;j<(low?11:21);j++){
     let f=(noise(j+32)+t*1.7)%1,phi=noise(j)*PI*2,reach=3+5*noise(j+21);
     let lift=.51*sin(phi)+.21*sin(31*f+phi),drift=.31+.63*cos(phi)+.37*f;
     let tip=add(source,[drift,lift+f*(.77+.56*sin(phi)),f*reach]);
     let tail=add(tip,[.08*cos(phi),.04+.09*sin(8*phi+t*10),.43+f*1.39]);
     let [x,y,d]=pos(tip),[xx,yy,dd]=pos(tail);
     if(min(d,dd)<.27)continue;
     let r=h*(.16+.22*noise(j+40))*(1-.39*f)/(2*d*extent[1]);
     let len=hypot(xx-x,yy-y),heat=(1-f)*(.6+.36*noise(j+11));
     pen.save();pen.translate(x,y);pen.rotate(Math.atan2(yy-y,xx-x));
     pen.scale(max(1.6,len/max(1,r)),1);
     point(0,0,r,'255,68,4',heat*.97);
     point(-r*.23,0,r*.46,'255,190,77',heat*.95);
     pen.restore();
     if(!low)puff(tip,.67+f*.67,'239,47,2',.26*(1-f))
    }
    for(let j=0;j<(low?16:53);j++){
     let q=(noise(j+77)+t*(.8+.5*noise(j+92)))%1;
     let origin=add(source,[.38+q*(noise(j+251)*4-1),(.35+q*2.06)*sin(j*14)+q*.88,q*17]);
     let [x,y,d]=pos(origin),[xx,yy]=pos(add(origin,[.027,.023,.08+q*.76]));
     if(d<.4)continue;
     pen.strokeStyle='rgba(255,166,55,'+(.83*(1-q))+')';
     pen.lineWidth=.4+h*.0015*(1-q);pen.beginPath();pen.moveTo(x,y);pen.lineTo(xx,yy);pen.stroke()
    }
    pen.globalCompositeOperation='source-over'
   }
  }
  if(!burn||t<2.7){
   let s=Math.sign(A[0]);
   for(let i=0;i<(low?36:96);i++){
    let u=burn?t*(.6+noise(i)*.69):(t*.47+noise(i))%1,delta=sin(13*i);
    if(!burn&&u>t*1.9)continue;
    let local=add(A,[s*u*(1.26+3.45*noise(i+1)),u*(3.12*delta+1.5-2.91*u),u*(8.5+6*noise(i+5))]);
    let [x,y,d]=pos(local);if(d<.15)continue;
    if(!burn&&i%2){puff(local,.52+u*1.23,'219,237,255',.214*(1-u)*(t<3?1:.33));continue}
    let r=min(.05*h,h*(burn?.031:.109)/d);
    pen.save();pen.translate(x,y);pen.rotate(i+t*(4+delta*5));pen.globalAlpha=clamp(1-u*.76);
    pen.fillStyle=burn?'#ffb34e':i%9===0?'#333640':i%3===0?'#dba351':'#dbe8ee';
    pen.fillRect(-r*.6,-r*.45,r*(burn?3:1.43),r*(.13+abs(cos(i+t*9))));pen.restore()
   }
  }
 }
 if(f&&!low&&t<.58&&['fire','cargo','left','right'].includes(f.key))point(w*.49,h*.47,w,burn?'255,167,74':'204,234,255',.68*Math.exp(-t*6));
 if(f?.key==='fold'||f?.key==='xen'){
  let q=f.key==='fold'?Math.pow(clamp((t-1.8)/1.36),4):ramp17(2.72,4.85,t)*(1-ramp17(4.93,6.1,t))*.33;
  point(w*.5,h*.48,w*.89,'145,244,217',q*(low?.27:1));
  if(!low)for(let i=0;i<15;i++){pen.fillStyle='rgba(129,234,227,'+q*.14+')';pen.fillRect(0,h*noise(i+Math.floor(t*12)),w,1+noise(i)*h*.015)}
 }
 if(crossing17()&&t<2.65){
  // Water climbs the windscreen before the horizon opens.
  for(let j=0;j<(low?7:29);j++){
   const u=clamp((t-noise(j)*1.05)/1.85),x=w*(.2+.59*noise(j+63)+.012*sin(j+7*u)),y=h*(.57+noise(j+48)*.14-u*u*.83);
   const r=h*(.002+.004*noise(j+21)),a=ramp17(0,.67,t)*(1-u);
   point(x,y,r*2.2,'8,30,46',a);
   point(x+r*.53,y+r*.48,r*.93,'209,253,255',a);
   point(x-r*.17,y-r*.32,r*.5,'255,255,255',a)
  }
 }
 if(wet){
  const s=landing17(endingTime);
  for(const [i,age] of s.age.entries()){
   if(age<0||age>1.83)continue;
   for(let j=0;j<(low?22:101);j++){
    const u=age*(.6+noise(j+2)*.39),side=j%2?-1:1;
    const sz=i===2?2.7:1.32;
    const px=(i===1?0:5.42)*side+(noise(j+4)-.5)*(1.86+u*6.4*sz);
    const p=[px,-5.09-s.gap+sz*u*(.48+noise(j)*4.67-u*1.6),(i===1?-22.31:1.87)+u*(18+noise(11+j)*36)];
    puff(p,.3+sz*u*(1+noise(j+13)*1.5),i===2&&j%7===0?'250,169,72':'187,207,219',(.078+.062*i)*clamp(1-u))
   }
  }
  if(endingTime>=8.06){
   const fade=ramp17(8.06,9.64,endingTime);
   if(!low)point(w*.52,h*.604,w*.34,'255,139,42',.72*Math.exp(-3.43*(endingTime-8.06)));
   pen.fillStyle='rgba(0,3,7,'+fade+')';pen.fillRect(0,0,w,h)
  }
 }
 if(impact){
  let q=clamp(impact);
  for(let j=0;j<(low?41:101);j++){
   let direction=noise(j+1)*2-1,life=.57+noise(j+47),u=q*life;
   let [x,y,d]=pos([direction*(1.2+34*u),-3.46+u*(31+noise(j+2)*36)-u*u*38,-23+noise(j+92)*(2+62*q)]);
   if(d<.5)continue;
   point(x,y,min(w*.16,h*(1.2+u*5)/d),'171,206,228',.52*(1-u))
  }
  for(let j=0;j<(low?63:273);j++){
   let s=noise(j)*2-1,drop=noise(j+97);
   point(w*(.5+s*(.045+q*.67)),h*(.625-q*(1.5*drop+.23)+.44*q*q),h*(.002+.033*q)*(.26+noise(j+7)),'211,230,239',.75-q*.27)
  }
  pen.fillStyle='rgba(2,6,10,'+clamp((q-.46)/.48)+')';pen.fillRect(0,0,w,h)
 }
}
