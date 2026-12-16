function knob(p,r,d,n=Z,u=X,v=Y,m=0xaaa69e){
 let f=add(p,mul(n,d));roundRod(p,add(p,mul(n,d*.37)),r*1.22,0x16171b,16,r*1.15);
 roundRod(add(p,mul(n,d*.32)),f,r,m,20,r*.87);
 for(let j=0;j<12;j++){
 let t=j*PI/6,o=add(mul(u,cos(t)*r),mul(v,sin(t)*r));
 bar(add(add(p,mul(n,d*.42)),mul(o,.986)),add(f,mul(o,.89)),r*.116,r*.09,0x6a6663)}
 bar(add(f,mul(n,.0007)),add(add(f,mul(v,r*.77)),mul(n,.0007)),r*.117,r*.1,0xf1e1c4)
}
function cdu3(x,front,u,w,side){
 let at=(i,j,d=.003)=>add(add(front,mul(w,d)),add([.204*(i/256-.5),0,0],mul(u,.299*(.5-j/412))));
 let a=at(128,85,.0007);
 bezel(a,.158,.103,.005,.006,0x14141a,X,u,w);
 for(let j=0;j<6;j++)for(let s of [-1,1]){
 let b=at(128+111*s,34+21*j,.006);block(b,[.016,0,0],mul(u,.011),mul(w,.008),0x2b2a2e);block(add(b,mul(w,.0042)),[.009,0,0],mul(u,.001),mul(w,.0007),0xf4e6be)}
 const press=(px,py,width,height,round=false)=>{
  let center=at(px,py,.005);
  if(round)roundRod(at(px,py,.0006),center,.0098,0x202025,10,.0095);else block(at(px,py,.0025),[width,0,0],mul(u,height),mul(w,.005),0x141416);
  let b=tiles['pad'+side],tw=width*256/.204,th=height*412/.299;
  surface(at(px,py,.0057),[width*.956,0,0],mul(u,height*.947),glow(0xffffff,.78),[b[0]+px-tw/2,b[1]+py-th/2,tw,th])
 };
 for(let j=0;j<12;j++){press(26+j%6*41,177+Math.floor(j/6)*24,.03,.015);press(24+j%3*31,249+Math.floor(j/3)*36,.014,.015,true)}
 for(let j=0;j<30;j++)press(124+j%5*28,236+Math.floor(j/5)*30,.0205,.019);
}
function deckTrim(){
 group='deck';
 const metal=material(0x716e6b,-.45);
 for(let s of [-1,1]){
  // Glareshield wings, hood padding, separate screws and EFIS controls
  bezel([s*.99,1.141,-.491],.295,.145,.129,.017,0x343338);
  face([s*.991,1.142,-.488],.266,.134,'sidepod',X,Y,.7);
  for(let j=-1;j<=1;j++)knob([s*.991+j*.083,1.136,-.487],.019,.027,Z,X,Y,0x454046);
  for(let j of [-1,1])knob([s*.713+j*.049,1.125,-.486],.017,.036);
  bezel([s*.533,1.224,-.452],1.07,.05,.103,.019,0x24232b);
  roundRod([s*.013,1.203,-.454],[s*1.06,1.203,-.454],.003,glow(0xffcc88,.76),8);
  for(let i=0;i<12;i++){let x=s*(.033+i*.089);roundRod([x,1.226,-.456],[x,1.226,-.45],.0048,metal,8);bar([x-.003,1.223,-.449],[x+.003,1.229,-.449],.0018,.0018,rubber)}
  let cx=.682*s;
  face([cx,.697,-.624],.693,.077,'mini',X,Y,.57);
  for(let j=-3;j<=3;j++)knob([cx+.096*j,.697,-.622],.012,.023,Z,X,Y,0x666366);
  face([s*1.19,.786,-.372],.164,.158,'timer',X,Y,.64);
  for(let j of [-1,1])knob([s*1.19+.065*j,.724,-.371],.009,.017);
  for(let i=0;i<12;i++)box(s*1.19,.515+i*.01,-.407,.21,.005,.012,0x16161a);
  // Textured armrests and trim wheels
  ellip([s*.269,.498,.13],[.025,.136,.147],0x17171b,20,.77);
  for(let j=0;j<21;j++){let t=j*PI/20;box(s*.269,.498+.134*sin(t),.13+.147*cos(t),.048,.007,.009,j%4?0x29272c:0xe7d7b7)}
  for(let j=0;j<3;j++)roundRod([s*.129,.505,.183+j*.017],[s*.188,.505,.183+j*.017],.0035,0xd7cec0,8);
  let d=s===-1?.117:.158;
  roundRod([s*.175,.489,d],[s*.175,.648,d-.08],.012,metal);
  ellip([s*.175,.65,d-.08],[.035,.018,.022],s<0?0x26252a:0xd5c7a2,12,.42);
  for(let h of [.46,.694,.941])roundRod([s*1.515,h,.1],[s*1.515,h,.582],.014,0x403d42,10);
  // Hinges, side-window handle and trim grooves
  let a=[s*1.58,1.208,.468],b=[s*1.58,1.505,.48];
  roundRod(a,b,.019,0x39373c,14);for(let pt of [a,b])roundRod(pt,add(pt,[s*.118,0,0]),.02,metal,10);
  for(let k=0;k<19;k++)bar([s*(.09+k*.059),1.242,-.938],[s*(.09+k*.059),1.242,-.824],.034,.006,0x14151c);
  // Audio control and oxygen stowage on the outboard console, clear of the manual.
  box(s*1.307,.812,.876,.412,.044,.494,0x393940);
  face([s*1.307,.837,.911],.343,.184,'audio',X,NZ,.59);
  for(let k=0;k<6;k++){
   const x=s*(1.165+.056*k);
   roundRod([x,.835,.755],[x,.862,.755],.016,rubber,12,.014);
   box(x,.864,.755,.003,.004,.014,0xebdfbf);
   box(x,.846,1.045,.035,.025,.025,coal)
  }
  const x=s*1.272;
  box(x,.795,.54,.301,.086,.187,0x47474b);
  bezel([x,.841,.542],.24,.162,.015,.016,0x25282e,X,NZ,Y,4);
  for(let t of [-1,1])bezel([x+s*.052*t,.856,.542],.04,.087,.019,.012,0xb2392b,X,NZ,Y,4);
  for(let t of [-1,1])box(x+.095*t,.847,.542,.009,.011,.106,0xa5a49f);
  // Anti-glare hoods and outboard rails tied into the instrument brow.
  for(let j=0;j<3;j++){
   let xc=s*(.247+j*.315);
   box(xc,1.051,-.594,.302,.012,.066,0x16181d);
   for(let t of [-1,1])box(xc+t*.143,.901,-.585,.008,.287,.019,0x1b1b20)
  }
  box(s*1.192,.771,-.399,.191,.221,.051,0x3a393b);
  bezel([s*1.19,.786,-.375],.178,.165,.035,.012,coal);
  for(let j of [-1,1])roundRod([s*1.192+j*.072,.856,-.379],[s*1.192+j*.072,.856,-.368],.004,metal,7);


  bezel([s*.722,.659,-.118],.16,.154,.052,.018,0x1d1c20);
  for(let j of [-1,1]){
   let x=.724*s+j*.181;
   for(let i=0;i<5;i++)roundRod([x,.718+i*.017,-.21-.003*i],[x,.73+i*.017,-.213-.003*i],.025,0x282631,12,.027);
   ellip([x,.816,-.199],[.025,.017,.011],0x5e5a54,9,.39);
   for(let i of [-1,1])roundRod([x+i*.009,.849,-.211],[x+i*.009,.851,-.19],.009,(j<0&&i<0)?0xc14225:0x353738,10)
  }
  for(let j=0;j<8;j++){
   let x=s*.649+.19,y=.623+j*.075;
   box(x,y,.735,.035,.041,.009,0x292930)
  }
  for(let k=0;k<2;k++)bar([s*.649-.192,.664+.5*k,.746],[s*.649+.167,.664+.5*k,.746],.005,.004,0x717378);
 }
 for(let j=-1;j<=1;j++){
  let x=j*.075;
  roundRod([x-.032,.69,-.04],[x+.032,.69,-.04],.036,0x201f23,24);
  bezel([x,.697,-.001],.052,.041,.021,.009,rubber);
  face([x,.697,.0001],.039,.033,'number'+(j+1),X,Y,.87);
  bar([x,.693,-.061],[x,.77,-.032],.014,.016,0x565155);roundRod([x-.029,.77,-.032],[x+.029,.77,-.032],.013,0x242329);
  for(let i=0;i<11;i++)box(x+.027,.523,.176-.024*i,.008,.003,.003,i%2?metal:0xd1caa8)
 }
 face([.205,.511,.012],.064,.14,'flaps',X,NZ,.7);
 face([0,.473,.827],.466,.11,'trim',X,NZ,.75);
 box(0,.334,.985,.581,.259,.525,0x444247);
 face([0,.466,.962],.556,.146,'audio',X,NZ,.66);
 for(let i=0;i<12;i++)for(let j=0;j<2;j++)knob([-.245+.0445*i,.468,.941+.053*j],.0105,.015,Y,X,NZ,0x4e4a4a);
 face([0,.466,1.127],.311,.156,'squawk',X,NZ,.72);
 for(let i of [-1,1])knob([i*.101,.469,1.122],.017,.022,Y,X,NZ);
 for(let i of [-1,1])face([i*.08,.60,-.362],.132,.132,i<0?'gauge0':'gauge1',X,Y,.87);
 for(let i=0;i<4;i++){let x=(i-1.5)*.037;bezel([x,1.021,-.578],.033,.029,.018,.003,0x1a1a1e);box(x,1.022,-.576,.029,.01,.003,glow(0x2f4740,.18))}
 box(0,.83,-.601,.144,.047,.011,0x211e22);
 for(let k=-4;k<=4;k++)box(k*.014,.83,-.592,.004,k%2?.013:.024,.002,0xe7d3a6);
 // Flight control panel rollers
 for(let x of [-.35,-.138,.303])knob([x,1.105,-.488],.027,.048,Z,X,Y,0xaca598);
 for(let i=0;i<11;i++)roundRod([.078,1.086+i*.005,-.476],[.122,1.086+i*.005,-.476],.0024,0x979390,6);
 // Center post molding
 for(let s of [-1,1])bar([s*.024,1.242,-1.88],[s*.024,1.883,-1.062],.012,.014,0x857b70);
 for(let j=0;j<8;j++){
  let p=lerp([0,1.244,-1.887],[0,1.887,-1.057],(j+.5)/8);
  roundRod(p,add(p,[0,-.008,.019]),.006,metal,8)
 }

  box(-1.368,.962,.377,.186,.254,.03,0x414147);
  for(let x of [-1.426,-1.31])roundRod([x,.815,.356],[x,.871,.382],.012,metal,9);
 const rack=[-1.368,.974,.406];bezel(rack,.173,.256,.018,.009,0x171922,X,Y,Z);
 face([-1.368,.974,.41],.147,.23,'tag4',X,Y,.49);
 // Small folded slip above the checklist
 face([-1.293,.853,.318],.082,.134,'tag4',X,NZ,.63);
 // Standby magnetic compass in a hood hung on the centre windshield post.
 bar([0,1.828,-1.1],[0,1.764,-1.013],.059,.071,0x4a494a);
 bezel([0,1.741,-.984],.165,.124,.121,.018,0x303034);
 bezel([0,1.745,-.978],.13,.066,.011,.009,0x10161a);
 for(let j=-6;j<=6;j++)box(j*.0096,1.756,-.976,.0018,j%3?.011:.021,.002,glow(0xddcfaa,.64));
 box(0,1.738,-.975,.002,.044,.002,0xf4c47a);
 for(let s of [-1,1]){
  roundRod([s*.061,1.711,-.985],[s*.061,1.711,-.972],.006,metal,8);
  for(let t of [-1,1])roundRod([s*.08+t*.054,.545,-.362],[s*.08+t*.054,.545,-.357],.005,alloy,7);
  knob([s*.14,.651,-.375],.009,.017,Z,X,Y,coal);
  for(let a of [-1,1]){
   let x=.649*s+a*.19;
   bar([x,.499,.47],[x,.696,.559],.035,.022,0x45454b);
   bezel([x,.586,.502],.044,.064,.011,.006,metal)
  }
 }
 // Fire handles and smoke selector on the aft overhead. The game's three plot switches remain independent.
 box(0,2.165,.494,.926,.116,.516,0x444549);
 box(0,2.105,.436,.831,.024,.309,0x23252c);
 for(let j=-1;j<=1;j++){
  const x=j*.162;
  bezel([x,2.089,.419],.148,.242,.016,.01,0x605b56,X,NZ,[0,-1,0],4);
  for(let d of [-1,1])roundRod([x+d*.039,2.094,.422],[x+d*.039,2.022,.422],.01,metal,8);
  bezel([x,2.012,.423],.128,.066,.033,.012,0x812319,X,NZ,[0,-1,0],4);
  for(let d of [-1,1])box(x,2.009,.423+d*.026,.109,.006,.005,0xe6784d);
  for(let k=0;k<j+2;k++)box(x+(k-(j+1)*.5)*.013,2.01,.423,.006,.005,.021,0xf1dfce);
  box(x,2.081,.334,.091,.014,.026,coal);
  box(x,2.071,.334,.062,.006,.005,0xa09684)
 }
 knob([.323,2.088,.407],.036,.047,[0,-1,0],X,NZ,0xd0ae79);
 for(let j=-2;j<=2;j++){
  let a=j*.66;box(.323+sin(a)*.064,2.09,.407-cos(a)*.063,.009,.015,.009,beige);
  box(-.319,2.077,.438+j*.047,.087,.044,.031,rubber)
 }
 for(let j=0;j<7;j++){
  box(-.36+j*.12,2.098,.646,.087,.023,.077,0x37383c);
  box(-.36+j*.12,2.08,.646,.042,.029,.035,rubber)
 }
}
function roof3(q,u,v){
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  let base=add(add(q,[(i-1.5)*.2805,0,0]),mul(u,(1-j)*.24933));
  for(let h of [-1,1]){let p=add(base,[h*.139,0,0]);block(p,[.003,0,0],mul(u,.249),mul(v,.016),0x29292e)}
  for(let a=0;a<4;a++)for(let k=0;k<2;k++){
   let p=add(add(base,[(a-1.5)*.0672,0,0]),mul(u,.0396-k*.089));
   if(k===1&&((i+j+a)%3===0||j===2&&i>1)){
    let b=add(p,mul(v,.032));roundRod(p,add(p,mul(v,.009)),.013,0x1e1d1e,10,.011);
    roundRod(add(p,mul(v,.005)),add(b,mul(u,.009)),.004,0xc7c3b1,9,.006);
    ellip(add(b,mul(u,.009)),[.006,.009,.006],0xbab29f,8,.7,4);
   }else{
    let w=add(p,mul(v,.013));
    bezel(w,.037,.032,.014,.004,0x1d1d20,X,u,v,1);
    block(add(w,mul(v,.0008)),[.022,0,0],mul(u,.005),mul(v,.002),(i===2&&j===1&&!k&&a===3)?glow(0x78acc4,.64):0x34363b);
    if(j===2&&i===0&&!k)bezel(add(p,mul(v,.022)),.04,.036,.009,.005,0x8a251d,X,u,v,1)
   }
  }
 }
 for(let s of [-1,1]){
  let base=add(q,[s*.72,0,0]);block(base,[.252,0,0],mul(u,.609),mul(v,.042),0x51515b);
  let c=add(base,mul(v,.022));face(c,.24,.505,'witness',X,u,.51);
  for(let j=-1;j<=1;j++)knob(add(c,mul(u,j*.113)),.022,.026,v,X,u,0x666361)
 }
}


