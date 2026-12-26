function cabinWall(){
 // Shared pressure liner. Cut the viewing port at the wall ribs. The pressure door sits ahead of the port.
 const xy=(a,s)=>[s*(.34+2.37*cos(a)),.39+2.37*sin(a)];
 for(let s of [-1,1]){
  const rib=[[s*2.62,-.02],[s*2.689,.37],...Array.from({length:19},(_,i)=>xy((i+1)*PI/38,s)),[0,2.76]];
  for(let i=1;i<rib.length;i++){
   let a=rib[i-1],b=rib[i],mid=lerp(a,b,.5);
   function sheet(lo,hi,type,origin=lo){
    let norm=t=>[s*cos(t),sin(t),0],u=min(19,max(0,i-2))*PI/38,v=min(19,max(0,i-1))*PI/38;
    if(type==='pax')u=v=(u+v)*.5;
    const m=type==='pax'?0xd6cdbc:0xc5cdce;
    if(type==='pax'||abs(mid[0])<.41){curved([...a,lo],[...a,hi],[...b,hi],[...b,lo],[norm(u),norm(u),norm(v),norm(v)],m);return}
    const id=tiles.liner06,ay=clamp((i-1)/20),by=clamp(i/20);
    const du=(lo-origin)*512/2.228;
    quad([...a,lo],[...a,hi],[...b,hi],[...b,lo],0xffffff,[id[0]+du,id[1]+(1-by)*512,512*(hi-lo)/2.228,(by-ay)*512+1.4])
   }
   for(let k=0;k<21;k++){
    let z=3.106+k*2.228,lo=max(2.746,z),hi=min(48.726,z+2.228);if(hi<=lo)continue;
    group='freight';
    if(s===1&&i>=3&&i<=8&&lo<windowZ+windowHalf&&hi>windowZ-windowHalf){
      if(lo<windowZ-windowHalf)sheet(lo,windowZ-windowHalf,'freight');
      if(hi>windowZ+windowHalf)sheet(windowZ+windowHalf,hi,'freight',z)
    }else sheet(lo,hi,'freight');
    const interrupts=s===1?i>=3&&i<=8&&abs(lo-windowZ)<windowHalf:i<=17&&abs(lo-doorZ)<doorW*.5+.023;
    if(i<21&&!interrupts)bar([...a,lo],[...b,lo],.047,.034,0x8c959e);



    group='pax';sheet(lo,hi,'pax')
   }
   for(let k of ['pax','freight']){group=k;quad([...a,2.725],[...a,3.106],[...b,3.106],[...b,2.725],0xa7a49e)}
  }
 }
 group='hold';box(0,-.06,25.718,5.51,.119,46.026,0x414852);
 box(0,1.39,48.735,5.56,2.84,.155,0x525963);box(0,2.638,2.71,1.89,.341,.221,0x585d64);
 hit('aft',0,1.21,48.446,.67,.805,.2,'hold')
}
