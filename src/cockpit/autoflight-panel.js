// Measurements within a panel are in artwork units. The face, hardware
// and interaction centres all use the same transform, including the rake.
const brow19={
 width:.563,height:.165,xE:.427,eWidth:.283,y:1.182,z:-.515,
 up:[0,cos(.085),-sin(.085)],n:[0,sin(.085),cos(.085)]
};
const fcpKeys19=[
 [493,111,115,30,'APPR/LAND'],[493,167,166,37,'AUTO FLIGHT','afSwitch','ap'],
 [110,269,55,40,'FMS SPD'],[305,269,55,38,'NAV','navSwitch','nav'],[789,269,62,38,'PROF']
];
const fcpDrums19=[
 [110,137,'IAS','MACH'],[305,138,'HDG','TRK'],[682,156,'FEET','METER'],[896,153,'V/S','FPA']
];
const keyFace19='#1c1c20',engraved19='#ffe7bd';
function plate19(x,y,w,h,base='#535357'){
 const c=ctx.createLinearGradient(0,y,0,y+h);
 c.addColorStop(0,'#3f4046');c.addColorStop(.22,base);c.addColorStop(.87,'#48474b');c.addColorStop(1,'#39393f');
 rect(x,y,w,h,'#13141a');rect(x+2,y+2,w-4,h-4,c);line(x+3,y+3,x+w-3,y+3,'#83817d',2);
 line(x+3,y+4,x+3,y+h-4,'#706e6c',2);
 for(let a of [x+13,x+w-14])for(let b of [y+14,y+h-14]){
  circ(a,b,7,'#26252a',2);circ(a,b,5,'#737174',3);
  line(a-4,b+3,a+4,b-3,'#252328',2)
 }
}
function keyArt19(x,y,w,h,title,lit=false){
 const left=x-w/2,top=y-h/2;
 rect(left-2,top-2,w+4,h+6,'#27272b');rect(left,top,w,h,'#121318');
 rect(left+2,top+1,w-4,h-5,w>90?'#38373a':keyFace19);
 line(left+3,top+2,left+w-3,top+2,'#4b4849',1.5);
 const words=title.split(' '),multi=words.length>1&&w<h*1.9;
 const size=min(h*(multi?.39:.51),w*1.39/(multi?max(...words.map(s=>s.length)):title.length));
 if(multi)words.forEach((word,i)=>txt(word,x,y+h*(i*.43-.11),size,engraved19,'center',plateFont));
 else txt(title,x,y+.32*size,size,engraved19,'center',plateFont);
 if(lit)rect(x-w*.26,y+h*.34,w*.52,2.3,'#b1ffbd')
}
// Selected values only. NAV suppresses a heading preselection, and a
// pitch mode that has not been commanded has no V/S or FPA readout.
function windows19(fl){
 const high=g.node==='highPull'||g.ops?.hold;
 return [apOff17()?null:['IAS','--'],g.nav?null:['TRK','068'],['FT',String(high?45000:fl)],null]
}
function paintFCP19(fl){
 const off=apOff17(),windows=windows19(fl);
 plate19(0,0,1024,300,'#55565d');
 for(const [j,[x,w,l,r]] of fcpDrums19.entries()){
  txt(l,x-20,36,17,chalk,'right',plateFont);txt(r,x+20,36,17,chalk,'left',plateFont);
  circ(x,31,13,'#15151a',3);
  rect(x-w/2-3,67,w+6,45,'#25242b');rect(x-w/2,70,w,39,'#0c0e16');
  line(x-w/2+3,107,x+w/2-3,107,'#565259',2);
  if(windows[j]){
   const [unit,v]=windows[j];
   txt(unit,x-w/2+8,93,15,'#ffdea0','left',gaugeFont);
   txt(v,x+w/2-9,99,29,'#ffe7b5','right',gaugeFont)
  }
  if(j<3){
   line(x,117,x,143,chalk,2.6);
   circ(x,188,32,'#28282c',4)
  }
 }
 for(const [x,y,w,h,label,id] of fcpKeys19)keyArt19(x,y,w,h,label,id==='afSwitch'||label==='FMS SPD'?!off:id==='navSwitch'?g.nav:false);
 txt('AUTO',305,147,13,chalk);
 for(let i of [-2,-1,1,2]){
  let a=i*1.02;txt(['25','20','','5','10'][i+2],305+46*sin(a),192-46*cos(a),13,chalk)
 }
 txt('15',305,243,13,chalk);
 txt('AFS   OVRD   OFF',493,221,14,chalk,'center',plateFont);
 line(404,280,404,241,chalk);line(582,280,582,241,chalk);
 for(let j of [-1,1]){
  let x=493+j*43;line(x-45,241,x-13,241,chalk);line(x+13,241,x+45,241,chalk);
  txt(j<0?'1':'2',x,246,15,chalk);rect(x-42,252,84,45,'#262325');
  rect(x-39,257,78,36,'#bdb49f');rect(x-37,281,74,5,'#777267')
 }
 rect(874,146,44,85,'#18181d');
 for(let j=-1;j<=1;j+=2){
  line(896+j*29,154,896+j*29,224,chalk,2.5);
  line(682+j*36,172,682+j*36,201,chalk,2)
 }
 line(682,226,682,269,chalk,2.4);line(682,269,754,269,chalk,2.4);
 line(896,235,896,269,chalk,2.4);line(896,269,823,269,chalk,2.4)
}
function efisKeys19(s){
 const a=s===-1?178:46,b=s===-1?266:134,c=b+79,d=c+79;
 const range=b+41;
 const keys=['TRFC','DATA','WPT','VOR NDB','ARPT'].map((title,i)=>[a,62+i*60,54,44,title]);
 for(const [x,y,title] of [[b,79,'MAP'],[c,79,'VOR'],[d,79,'TCAS'],[b,136,'PLAN'],[c,136,'APPR'],[range-64,235,'VOR1'],[range,235,'INCR'],[range+64,235,'VOR2'],[range-64,296,'ADF1'],[range,296,'DECR'],[range+64,296,'ADF2']]){
  keys.push([x,y,y>200?55:61,44,title])
 }
 return keys
}
function paintEFIS19(s){
 plate19(0,0,512,342);
 const side=s<0?76:437,b=s<0?178:46;
 line(b+38,25,b+38,323,engraved19,2);
 line(b+38,84,b+55,84,engraved19,2);line(b+38,141,b+55,141,engraved19,2);
 txt('IN    ○    HP',side,33,16,chalk);txt('BAROSET',side,64,15,chalk);
 txt('PULL STD',side,166,15,chalk);txt('MINIMUMS',side,208,16,chalk);txt('RA        BARO',side,233,13,chalk);
 txt('PUSH RESET',side,318,14,chalk);
 for(let y of [111,266])for(let j=-5;j<=5;j++){
  let a=.485*j;
  line(side+34*sin(a),y-34*cos(a),side+41*sin(a),y-41*cos(a),chalk,j?2:3)
 }
 txt('MAG   ○   TRU',b+133,34,16,chalk);txt('RANGE',b+129,193,16,chalk);
 txt('WX BRT',b+278,191,14,chalk);txt('PUSH',b+278,267,14,chalk);txt('ON/OFF',b+278,285,12,chalk);
 for(const [x,y,w,h,title] of efisKeys19(s))keyArt19(x,y,w,h,title)
}
function browPoint19(x,y,d=0){
 return add([x,brow19.y,brow19.z],add(mul(brow19.up,y),mul(brow19.n,d)))
}
function browPlane19(side){
 const f=side===0,b=brow19,w=f?b.width:b.eWidth,W=f?1024:512,H=f?300:342;
 return {w,W,H,at:(x,y,d=0)=>browPoint19(side*b.xE+(x/W-.5)*w,(.5-y/H)*b.height,d)}
}
function inset19(at,x,y,w,h,W,H,width,height,id,raise=.008,ink=1){
 const [tx,ty,tw,th]=tiles[id],sz=w*width/W,v=h*height/H;
 bezel(at(x,y,raise),sz,v,raise+.001,.0021,0x15161b,X,brow19.up,brow19.n,1);
 surface(at(x,y,raise+.00085),[sz*.962,0,0],mul(brow19.up,v*.944),glow(0xffffff,ink),
  [tx+(x-w/2)*tw/W,ty+(y-h/2)*th/H,w*tw/W,h*th/H])
}
// Scalloped speed/altitude wheels and a concentrically stepped
// black heading selector. Each is seated on its own washer.
function selectWheel19(at,x,hdg){
 const {n}=brow19;
 const rim=(j,r,d)=>{
  const a=PI*j/24;
  return at(x+r*sin(a),188-r*cos(a),d)
 };
 roundRod(at(x,188,.001),at(x,188,.005),.017,0x151619,24,.0163);
 if(hdg){
  roundRod(at(x,188,.005),at(x,188,.017),.0145,0x484549,18,.0141);
  for(let k=0;k<12;k++)bar(rim(k*4,25,.006),rim(k*4,25,.016),.0015,.0016,0x272629);
  roundRod(at(x,188,.017),at(x,188,.037),.0122,0x28272b,10,.0113);
  roundRod(at(x,188,.037),at(x,188,.038),.0113,0x454447,10,.0101);
  bar(at(x,165,.009),at(x,161,.017),.0016,.0016,0xdad6c9);
  return
 }
 const r=i=>[25,24,21,24][i%4];
 const hub=at(x,188,.028);
 for(let j=0;j<48;j++){
  const a=r(j),b=r(j+1),p=rim(j,a,.007),q=rim(j+1,b,.007);
  const t=rim(j,a,.025),u=rim(j+1,b,.025);
  const g0=rim(j,a-3,.028),g1=rim(j+1,b-3,.028);
  quad(p,q,u,t,0x928e80);quad(t,u,g1,g0,0xb8b3a5);quad(g0,g1,hub,hub,0xbcb6a7)
 }
 roundRod(add(hub,mul(n,.0003)),add(hub,mul(n,.0007)),.0087,0xc7c2b6,16,.0083)
}
function glareshield19(){
 const b=brow19,{up,n}=b,{at,w,W,H}=browPlane19(0),h=b.height;
 group='deckAF19';
 // Opaque substrate backs the recesses. Top and bottom trims stop at the
 // edges of the active field, leaving the four mode selectors unobstructed.
 box(0,1.151,-.965,2.654,.164,.686,0x292931);
 box(0,1.231,-.862,2.672,.017,.486,0x1c1d23);
 quad([-1.065,1.237,-.851],[1.065,1.237,-.851],[.88,1.29,-.62],[-.88,1.29,-.62],0x24252c);
 block(browPoint19(0,0,-.08),[2.171,0,0],mul(up,.178),mul(n,.154),0x17191f);
 block(browPoint19(0,.099,-.034),[1.76,0,0],mul(up,.029),mul(n,.26),0x212128);
 bezel(browPoint19(0,.103,.083),1.75,.037,.058,.014,0x191a20,X,up,n,4);
 block(browPoint19(0,-.094,-.056),[1.982,0,0],mul(up,.015),mul(n,.084),0x212127);
 bezel(browPoint19(0,0,-.0012),w+.003,h+.002,.026,.003,0x2e2e35,X,up,n);
 face(at(512,150),w,h,'fcp',X,up,.68);
 hit('fcp',...at(512,150,.001),w,h,.006);
 hits.at(-1).basis19=[X,up,n];hits.at(-1).aim19=at(630,135,.003);
 for(const [x,y,ww,hh,title,id,cmd] of fcpKeys19){
  inset19(at,x,y,ww,hh,W,H,w,h,'fcp',.008,.91);
  if(id){
   button3(id,title,...at(x,y,.0092),ww*w/W+.006,hh*h/H+.006,.006,cmd);
   hits.at(-1).basis19=[X,up,n]
  }
 }
 for(const [i,[x,ww]] of fcpDrums19.entries()){
  inset19(at,x,89.5,ww+4,44,W,H,w,h,'fcp',.002,1.09);
  roundRod(at(x,31),at(x,31,.004),.0075,0x18191d,12,.0063);
  if(i<3)selectWheel19(at,x,i===1)
 }
 // Only the exposed arc of the pitch wheel enters the cabin.
 const pt=(x,y,z)=>at(896+x,188+y,z);
 bezel(pt(0,0,.002),.026,.048,.003,.003,rubber,X,up,n);
 for(let i=-5;i<=5;i++){
  const a=i*.149,t=(i+1)*.149;
  const point=(j,a)=>pt(18*j,49*sin(a),.004+.026*(cos(a)-.665));
  quad(point(-1,a),point(1,a),point(1,t),point(-1,t),i%2?0x9b978b:0x706e68);
  bar(point(-1,a),point(1,a),.0017,.0014,0xd9d1b8)
 }
 for(const x of [450,536]){
  bezel(at(x,275,.011),.044,.022,.013,.002,0x99988f,X,up,n);
  block(at(x,282,.0119),[.04,0,0],mul(up,.0024),mul(n,.002),0x786c54)
 }
 for(let side of [-1,1]){
  const p=browPlane19(side),name=side<0?'eisp':'eispR';
  bezel(p.at(256,171,-.0012),p.w+.003,h+.002,.027,.004,0x27292f,X,up,n);
  face(p.at(256,171),p.w,h,name,X,up,.71);
  hit(side<0?'eis':'eisR',...p.at(256,171),p.w,h,.006);
  hits.at(-1).basis19=[X,up,n];
  for(const [x,y,W0,H0,label] of efisKeys19(side)){
   inset19(p.at,x,y,W0,H0,p.W,p.H,p.w,h,name,.006,.88);
   if(label==='INCR'||label==='DECR'){
    const key=(label==='INCR'?'hi':'lo')+(side<0?'0':'1');
    button3(key,(side<0?'ND L':'ND R')+'  '+label,...p.at(x,y,.007),.036,.025,.006,key);
    hits.at(-1).basis19=[X,up,n]
   }
  }
  const outer=side<0?76:437;
  for(let y of [111,266]){
   knob(p.at(outer,y),.014,.025,n,X,up,0x636161);
   if(y===266)roundRod(p.at(outer,y,.023),p.at(outer,y,.035),.011,0x2a2830,16)
  }
  knob(p.at(side<0?456:324,225),.009,.019,n,X,up,0xaaa292);
  const x=.777*side;
  bezel(browPoint19(x,0,-.001),.404,.161,.046,.008,0x303036,X,up,n);
  for(let j=0;j<3;j++){
   const xx=side*(.618+(j===1?.051:0)),y=j===2?-.026:.022;
   bezel(browPoint19(xx,y,.005),.039,.033,.009,.004,0x1b1a1e,X,up,n);
   bezel(browPoint19(xx,y,.008),.032,.025,.004,.003,0x353438,X,up,n)
  }
  knob(browPoint19(.777*side,.018,.002),.018,.032,n,X,up,0x8e897e);
  // Tapered outboard visor and folded return.
  const a=[side*.872,1.301,-.444],r=[side*1.078,1.25,-.455],e=[side*1.319,1.213,-.632];
  for(const [start,end] of [[a,r],[r,e]]){
   const lower=p=>add(p,[0,-.038,0]),back=p=>add(p,[0,0,-.215]);
   quad(start,end,lower(end),lower(start),0x212127);quad(start,end,back(end),back(start),0x26262d);
   quad(lower(start),lower(end),lower(back(end)),lower(back(start)),0x15161b)
  }
  bar([side*.06,1.074,-.611],[side*1.035,1.074,-.611],.005,.005,glow(0xffc583,.54));
  for(let j=0;j<8;j++){
   const d=side*(.063+.106*j);
   roundRod(browPoint19(d,.103,.082),browPoint19(d,.103,.0846),.0031,0x484746,8);
   bar(browPoint19(d-.002,.101,.085),browPoint19(d+.002,.105,.085),.0008,.0008,rubber)
  }
 }
 group='deck'
}
