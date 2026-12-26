const coal=0x191b22,rim=0x34363c,alloy=0x888984,pane=0x57565a,cloth=0x354150,beige=0xb6ac91,hazard=0xe78838,rubber=0x101319;
const directActions={};
function button3(id,label,x,y,z,w,h,d,cmd){directActions[id]=cmd;names[id]=label;hit(id,x,y,z,w,h,d)}
function buildCabin(){
 group='deck';
 box(0,-.07,.52,4.016,.14,5.35,0x36353c);box(0,2.296,.837,3.93,.15,3.98,0x535861);
 for(let i=-6;i<=6;i++)box(i*.24,.003,.5,.009,.006,4.2,0x22252c);
 for(let s of [-1,1]){
 // Inner jambs follow the same stations as the outer six-piece windshield.
 let post=[[0,1.162,-1.981],[1.024*s,1.197,-1.532],[1.522*s,1.095,-.688],[1.831*s,1.089,.467]],
 cap=[[0,1.841,-1.12],[.911*s,1.883,-.811],[1.346*s,1.858,-.257],[1.645*s,1.842,.515]];
 for(let i=0;i<4;i++){
 let a=post[i],c=cap[i],nw=unit([-.16*i*s,-.53,.79]);
 bar(a,c,[.079,.081,.077,.105][i],.105,0x414348);
 bar(add(a,mul(nw,.046)),add(c,mul(nw,.046)),i?.041:.056,.038,0x666665);
 if(i===3)continue;
 let b=post[i+1],d=cap[i+1],inside=unit(mul(cross(sub(b,a),sub(c,a)),s));
 const at10=(u,v,k)=>add(lerp(lerp(a,b,u),lerp(c,d,u),v),mul(inside,k));
 for(let t of [0,1]){
  bar(t?c:a,t?d:b,.128,.144,0x44464b);
  bar(at10(.015,t?.93:.071,0),at10(.985,t?.93:.071,0),.029,.034,rubber);
  bar(at10(t?.954:.046,.047,.003),at10(t?.954:.046,.958,.003),.018,.023,0x1a1b21);
  for(let j=1;j<=5;j++){
   let p=at10(j/6,t?.99:.009,.072);
   roundRod(p,add(p,mul(inside,.006)),.005,alloy,6)
  }
 }
 for(let j=0;j<2;j++){
  const top=p=>[p[0]*.884,2.225,p[2]+.199],down=p=>[p[0]*.984,-.028,p[2]];
  if(j===0)quad(a,b,down(b),down(a),0x555860);
  else quad(c,d,top(d),top(c),0x75736e)
 }
 if(i<=1){
  // Retracted roller shade on mounting lugs, just below the upper seals.
  let A=at10(.087,.93,.075),B=at10(.912,.93,.075);
  roundRod(A,B,.018,0x505055,12);
  for(let f of [.091,.905])roundRod(at10(f,.93,.075),at10(f,.981,.016),.012,alloy,8);
  bar(at10(.422,.922,.078),at10(.543,.922,.078),.021,.024,0x25272d)
 }
 if(i===0){
  roundRod(at10(.177,.113,-.027),at10(.823,.175,-.028),.009,rubber,8);
  roundRod(at10(.133,.004,-.017),at10(.483,.145,-.029),.012,0x292a2e,7)
 }
 if(i===2){
  bar(at10(.286,.092,.08),at10(.813,.092,.08),.026,.033,0x767470);
  for(let j of [.31,.778])bar(at10(j,.092,.08),at10(j,.039,0),.028,.025,0x3a3b41)
 }
 }
 // Anti-reflection padding, window heat duct and faceted sidewalls.
 quad([0,1.196,-1.967],[s*1.041,1.206,-1.521],[s*1.326,1.205,-.898],[0,1.205,-.87],0x272930);
 quad([s*1.041,1.206,-1.521],[s*1.518,1.109,-.693],[s*1.289,1.113,-.48],[s*1.326,1.205,-.898],0x272930);
 for(let j=0;j<16;j++){
  let t=(j+1)/17,x=s*t,y=1.212+.004*t,z=-1.759+t*.44;
  box(x,y,z,.043,.008,.066,0x16191e)
 }
 const shoulder=[[1.814,0],[1.865,.794],[1.673,1.756],[1.492,2.064],[1.127,2.224],[.58,2.224]];
 for(let j=1;j<shoulder.length;j++){
  let a=shoulder[j-1],b=shoulder[j],pt=(p,z)=>[s*(p[0]+.078*(z-.445)),p[1],z];
  quad(pt(a,.443),pt(b,.443),pt(b,2.698),pt(a,2.698),j<3?0x585b61:0x817c74);
  for(let z of [.605,1.384,2.179])bar(pt(a,z),pt(b,z),.027,.029,0x464850)
 }
 box(s*1.479,.387,.043,.379,.781,1.814,rim);
 box(s*1.376,.799,.844,.559,.057,.699,0x474649);
 box(s*1.697,1.494,1.653,.109,.779,1.87,0x282a2f);
 for(let k of [0,1,2]){
  let z=1.04+k*.588;
  box(s*1.631,1.498,z,.049,.712,.574,0x47474c);
  for(let j=0;j<7;j++){
   box(s*1.601,1.212+j*.091,z,.015,.072,.541,0x24242b);
   for(let m=0;m<7;m++){
    let p=[s*1.588,1.215+j*.091,z-.223+m*.073];
    roundRod(p,add(p,[-.033*s,0,0]),.0135,(m+3*j+k)%19?0x1b1c20:0xd5c7a4,6);
    box(s*1.591,1.192+j*.091,p[2],.009,.004,.037,0x9d987d)
   }
  }
 }
 for(let t of [-1,1]){
  let pos=s*(.983+t*.091);
  roundRod([pos,2.144,.212],[pos,2.144,1.226],.014,0x393a40,8);
  for(let z of [.247,1.196])roundRod([pos,2.144,z],[pos,2.218,z],.016,0x393a40,8)
 }
 for(let z of [1.351,1.673,1.995]){
  box(s*.459,2.208,z,.541,.048,.308,0x77736e);
  for(let k=-4;k<5;k++)box(s*.459,2.179,z+k*.024,.412,.008,.011,0x313237)
 }

 outboardStation(s);
 }
 group='deck';
 // Central coaming and control panels share a continuous instrument rail.
 box(0,.608,-.952,2.27,.997,.47,0x51535b);
 glareshield19();
 for(let i=0;i<6;i++){
 let x=[-.877,-.562,-.247,.247,.562,.877][i],y=.898;
 bezel([x,y,-.611],.316,.325,.105,.016,0x37373a);bezel([x,y,-.595],.305,.303,.021,.013,0x191a1e);face([x,y,-.593],.304,.302,'glass',X,Y,.49);
 box(x,y,-.596,.273,.266,.011,0x090c0c);face([x,y,-.588],.254,.252,du[i],X,Y,1.12);
 for(let a of [-1,1])for(let b of [-1,1])rod([x+.14*a,y+.14*b,-.603],[x+.14*a,y+.14*b,-.594],.0055,alloy,6);
 for(let j=-3;j<=3;j++)box(x+j*.034,.697,-.647,.022,.016,.028,0x202530);
 hit(du[i],x,y,-.589,.305,.304,.074)
 }
 gearPanel18();
 face([0,.718,-.607],.197,.051,'s2');group='uvPlate';face([0,.691,-.591],.123,.025,'trace');group='deck';hit('plate',0,.718,-.602,.181,.057,.048);
 // The standby instruments sit against the main panel. A shallow tray
 // runs out between the CDU rails to the quadrant, below the two bezels.
 const U=[0,.951057,-.309017],N=[0,.309017,.951057];
 const tray=(x,u=0,n=0)=>add([x,standby14.height,standby14.z],add(mul(U,u),mul(N,n)));
 block(tray(0,0,-.065),[.324,0,0],mul(U,.161),mul(N,.128),0x484441);
 bezel(tray(0),.325,.161,.019,.009,0x464341,X,U,N,4);
 for(const s of [-1,1]){
  const x=s*standby14.axis,h=tray(x,0,.004);
  bezel(h,.155,.149,.01,.009,0x41403f,X,U,N,5);
  roundRod(h,tray(x,0,.009),.066,0x1a191a,48,.064);
  face(tray(x,0,.010),.128,.128,s<0?'gauge0':'gauge1',X,U,.99);
  for(let a of [-1,1])for(let b of [-1,1]){
   const pin=tray(x+a*.067,b*.064,.004);
   roundRod(pin,add(pin,mul(N,.003)),.004,alloy,8);
   bar(add(add(pin,mul(N,.003)),[-.003,0,0]),add(add(pin,mul(N,.003)),[.003,0,0]),.0007,.0007,coal)
  }
  const scale=tray(x+s*.057,-.047,.006);
  knob(scale,.012,.019,N,X,U,s<0?0x302e2e:0xf0e6ce)
 }
 const bridge=[0,.104,-.995];
 block([0,.482,-.309],[.323,0,0],mul(bridge,.413),[0,.058,.006],0x424144);
 for(let s of [-1,1]){bar([s*.156,.533,-.494],[s*.156,.49,-.115],.009,.009,0x272729);
  for(let j=0;j<2;j++)roundRod([s*.136,.518-j*.019,-.415+j*.18],[s*.136,.524-j*.019,-.415+j*.18],.004,0x625f5d,9)}
 // Center pedestal, two sloped CDUs, three thrust levers and aft maintenance CDU
 box(0,.23,.09,.6,.465,1.35,0x444349);
 for(let s of [-1,1]){
 box(standby14.cdu*s,.55,-.574,.206,.219,.194,rim);
 for(let i=0;i<3;i++){let x=s*(.446+.072*i);box(x,.699,-.537,.055,.014,.078,0x30333b);rod([x,.703,-.532],[x,.742,-.532],.017,alloy,10,.014)}
 }
 for(let s of [-1,1]){let x=standby14.cdu*s,u=[0,.726,-.688],w=[0,.688,.726],p=[x,.572,-.437],front=add(p,mul(w,.037));
 block(p,[.213,0,0],mul(u,.306),mul(w,.069),coal);face(front,.204,.299,'pad'+(s<0?0:1),X,u,.72);
 cdu3(x,front,u,w,s<0?0:1);face(add(add(front,mul(u,.079)),mul(w,.003)),.147,.096,s<0?'cd1':'cd2',X,u,1.1);
 hit(s<0?'cd1':'cd2',x,front[1],front[2],.213,.25,.178);
 box(.536*s,.672,-.596,.289,.045,.252,coal)
 }
 brakePanel18();quadrant15();pedestalDeck18();
 for(let s of [-1,1]){
 const x=wheel15.axis*s;
 yoke15(x);
 for(let j of [-1,1]){
   const h=x+j*.108,v=[0,.92,-.392],n=[0,.392,.92],p=[h,.198,-.516];
   bar([h,.056,-.574],p,.024,.025,0x444443);
   bezel(p,.131,.175,.028,.013,0x444345,X,v,n);
   for(let i=-4;i<=4;i++){
    const c=add(add(p,mul(v,.018*i)),mul(n,.002));
    block(c,[.108,0,0],mul(v,.011),mul(n,.004),i%2?0x2c2b2e:0x232327)
   }
   for(let i of [-1,1])block(add(p,[i*.061,0,.005]),[.007,0,0],mul(v,.165),mul(n,.012),alloy)
  }
 }
 overhead19();
 // Paperwork on port ledge and jump-seat bulkhead
 box(-1.266,.8,.01,.466,.076,.883,0x49464a);box(-1.219,.86,-.122,.26,.041,.334,0x18233b);
 face([-1.219,.883,-.122],.257,.331,'book',X,NZ);hit('book',-1.219,.89,-.122,.265,.054,.341);
 face([-1.245,.845,.25],.228,.31,'check',X,NZ);hit('check',-1.245,.85,.25,.247,.05,.32);
 for(let s of [-1,1]){let x=s*.649;
 for(let j of [-1,1])box(x+j*.167,.03,.438,.051,.047,1.06,alloy);
 box(x,.253,.402,.32,.426,.4,coal);ellip([x,.467,.324],[.26,.079,.288],material(0x999590,-.62),16,.39);
 ellip([x,.85,.664],[.27,.433,.073],material(0x787676,-.62),20,.28,14);ellip([x,1.325,.679],[.181,.096,.079],material(0x858581,-.62),16,.45);
 for(let i of [-1,1]){bezel([x+.242*i,.887,.699],.051,.661,.126,.022,0x39383b);ellip([x+.26*i,.694,.431],[.036,.034,.202],0x655f5b,12,.45);
 bar([x+.176*i,1.214,.59],[x+.153*i,.702,.586],.03,.023,0x797064)}
 bezel([x,1.015,.744],.173,.119,.012,.011,0x47464a);
 face([x,1.015,.746],.166,.113,'safety18',X,Y,.42);
 for(let d of [-1,1]){
  const rail=x+d*.21;
  bar([rail,.604,.704],[rail,1.165,.713],.024,.022,0x383639);
  for(let y of [.689,.951,1.102])roundRod([rail,y,.718],[rail,y,.73],.005,alloy,9);
  bar([x+d*.13,1.261,.715],[x+d*.082,1.099,.746],.041,.01,0x7f7b70)
 }
}
 hit('seat',-.649,1.055,.747,.52,.72,.1);
 group='crew';pilot(.663,.314);group='deck';hit('crew',.651,1.184,.29,.444,.608,.36);
 box(1.17,.243,1.912,.439,.457,.466,coal);box(1.17,.941,2.122,.53,.6,.097,cloth);group='relief13';pilot(1.17,1.855);group='deck';hit('lin',1.17,1.181,1.854,.53,.66,.507);
 ellip([1.17,.499,1.858],[.265,.074,.273],material(0x494c56,-.71),16,.39);
 for(let t of [-1,1]){
  box(1.17+.165*t,.028,1.905,.052,.045,.854,alloy);
  box(1.17+.241*t,.627,2.048,.038,.301,.115,0x3b3b42)
 }
 // Right observer seat, document stowage and the jump-seat harness.
 for(let t of [-1,1]){
  box(1.17+t*.253,.714,1.942,.057,.075,.337,0x393a3d);
  bar([1.17+t*.192,1.335,2.16],[1.17+t*.209,.637,2.156],.043,.029,0x81735b)
 }
 ellip([1.17,1.307,2.158],[.221,.111,.058],cloth,12,.44);
 box(-1.362,.555,1.726,.428,1.106,1.274,0x515057);
 for(let j=0;j<3;j++){
  let z=1.314+j*.416;
  box(-1.135,.546,z,.031,.975,.398,0x36393e);box(-1.108,.553,z,.034,.94,.37,0x787370);
  box(-1.084,.957,z,.023,.065,.177,0x37373b);
  for(let k=0;k<6;k++)box(-1.088,.209+k*.032,z,.022,.012,.28,0x37383c)
 }
 for(let j=0;j<9;j++){
  let z=1.338+.063*j;
  box(-1.364,1.241,z,.243,.268,.058,j%3?0x293643:0x645243);
  box(-1.23,1.246,z,.033,.124,.041,0xddd2bf)
 }
 let cx=-.796;
 box(cx,.251,2.048,.416,.487,.414,coal);
 ellip([cx,.501,2.034],[.246,.076,.251],cloth,14,.37);
 box(cx,.914,2.25,.497,.797,.113,cloth);
 for(let s of [-1,1]){
  box(cx+s*.245,.735,2.04,.046,.052,.35,coal);
  bar([cx+s*.201,1.259,2.18],[cx+s*.149,.591,2.169],.04,.028,0x999889)
 }
 group='guest13';pilot(0,0);
 let a=geom[group];
 for(let i=0;i<a.length;i+=12){a[i+6]*=.21;a[i+7]*=.27;a[i+8]*=.31}
 for(let s of [-1,1])ellip([s*.045,1.372,-.165],[.013,.006,.006],glow(0xfbeac9,.8),9);
 hit('watch04',cx,1.342,1.912,.457,.638,.406);
 bulkhead()
}
