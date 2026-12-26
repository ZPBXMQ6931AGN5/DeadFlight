// End of the main instrument panel. The clock, pushlights and fascia use
// the same local datum, so the two sides can toe in without mirroring type.
function outboardArt(part){
 const fill='#141518',ink='#f4dfba';
 part('chrono',1712,512,238,238,fill,()=>{
  const dial=ctx.createLinearGradient(0,0,0,238);
  dial.addColorStop(0,'#37373a');dial.addColorStop(.5,'#18191c');dial.addColorStop(1,'#292a2d');
  rect(0,0,238,238,dial);
  circ(119,119,106,'#090a0d',12);circ(119,119,112,'#65615e',2);
  circ(119,119,99,'#7a7770',2);circ(119,119,95,'#0c0e10',5);
  for(let j=0;j<60;j++){
   const a=j*PI/30,r=j%5?84:77;
   line(119+89*sin(a),119-89*cos(a),119+r*sin(a),119-r*cos(a),ink,j%5?1.4:3)
  }
  rect(45,86,148,65,'#484641');rect(47,87,144,62,black);
  txt('UTC',119,77,20,ink);txt('CHR',119,174,15,ink);
  line(75,162,91,162,ink,2);line(147,162,163,162,ink,2);
  for(const [x,str] of [[67,'SET'],[174,'ET']])txt(str,x,233,14,ink);
 });
 part('gsInhibit',1952,512,96,94,'#303137',()=>{
  txt('G/S',48,18,18,ink);txt('INHIBIT',48,38,17,ink);
  circ(48,66,21,'#cebfaa',2);circ(48,66,16,'#17171a',4)
 });
 part('clockTrim',1952,610,96,136,'#292a2e',()=>{
  for(let k=0;k<12;k++){
   const y=8+11*k;
   rect(4,y,88,6,'#111217');rect(5,y+6,86,1.5,'#605e59')
  }
 });
 for(let k=0;k<2;k++)for(let on=0;on<=1;on++){
  const col=k?'#ffb232':'#ff3521';
  part(['warnGround','warnTraffic'][k]+on,1712+k*168,750+on*44,168,44,on?col:(k?'#382b1d':'#351d1d'),()=>{
   txt(k?'TRAFFIC':'GND PROX',84,32,27,on?'#241410':k?'#af966b':'#bb8374','center',plateFont)
  })
 }
}
function outboardBasis(s){
 const u=unit([1,0,s*.54]),v=Y,n=cross(u,v);
 const at=(x,y,d=0)=>add([s*1.034,y,-.569],add(mul(u,s*x),mul(n,d)));
 return {u,v,n,at}
}
function outboardStation(s){
 const {u,v,n,at}=outboardBasis(s),w=.38;
 const skin=0x42434a,black=0x17181e,steel=material(0x858079,-.44);
 // Close the tapered body back to the sidewall. Keep the inner return
 // clear of the PFD glass and the bottom return behind the handbook.
 const top=x=>1.145-.163*x,back=(x,y)=>[at(x,y)[0],y,-.743];
 for(const [a,b] of [[0,.21],[.21,w]]){
  quad(at(a,0),at(b,0),at(b,top(b)),at(a,top(a)),skin);
  quad(at(a,top(a)),at(b,top(b)),back(b,top(b)),back(a,top(a)),0x26272e)
 }
 for(const x of [0,w])quad(at(x,0),back(x,0),back(x,top(x)),at(x,top(x)),0x37383f);
 const plate=(x,y,z,width,height,d,r,m)=>bezel(at(x,y,z),width,height,d,r,m,u,v,n);
 const image=(x,y,z,width,height,id,light)=>face(at(x,y,z),width,height,id,u,v,light);
 const pin=(x,y,d)=>{
  roundRod(at(x,y,d-.001),at(x,y,d+.0018),.0043,steel,7,.0038);
  bar(at(x-.0028,y-.0014,d+.00195),at(x+.0028,y+.0014,d+.00195),.0011,.001,black)
 };
 plate(w/2,.911,.004,.371,.293,.007,.013,0x1c1e24);
 plate(w/2,.911,.0075,.365,.286,.006,.011,0x43434a);
 for(const x of [.019,.36])for(const y of [.78,1.042])pin(x,y,.00755);
 // Small warning strip under the sloped lip. Lettering stays readable
 // with the lamps off. Only the two lenses change during an alert.
 plate(.2,1.073,.009,.246,.042,.012,.006,0x27282d);
 for(const [k,x] of [.151,.249].entries()){
  const id=k?'warnTraffic':'warnGround';
  plate(x,1.073,.014,.09,.032,.007,.004,0x101115);
  image(x,1.073,.0144,.078,.021,id+'0',.49);
  group=id;
  image(x,1.073,.0152,.078,.021,id+'1',1.58);
  group='deck'
 }
 for(let x of [.087,.313])pin(x,1.073,.009);
 // The overhang follows the end of the main glare shield into the jamb.
 const A=at(0,1.149,.045),B=at(.193,1.145,.044),C=at(w,1.118,.025);
 for(const [a,b] of [[A,B],[B,C]]){
  const drop=p=>add(p,[0,-.027,0]),rear=p=>[p[0],1.224-.14*(abs(p[0])-1),-.657];
  quad(a,b,rear(b),rear(a),0x24252c);quad(a,b,drop(b),drop(a),0x1a1b20);
  quad(drop(a),drop(b),drop(rear(b)),drop(rear(a)),0x1b1b21);
  bar(a,b,.005,.005,0x3a393e)
 }
 for(const p of [A,C]){
  const q=[p[0],1.224-.14*(abs(p[0])-1),-.657];
  quad(p,q,add(q,[0,-.027,0]),add(p,[0,-.027,0]),0x25262b)
 }
 const x=.183,y=.953;
 plate(x,y,.012,.164,.17,.008,.012,0x28282c);
 plate(x,y,.021,.154,.157,.011,.01,black);
 image(x,y,.0215,.145,.145,'chrono',.62);
 image(x,y,.0224,.085,.034,'utc19',1.03);
 for(const sign of [-1,1]){
  const a=x+.059*sign;
  pin(a,y+.06,.02165);
  roundRod(at(a,y-.055,.0216),at(a,y-.055,.027),.012,steel,12,.011);
  roundRod(at(a,y-.055,.027),at(a,y-.055,.039),.009,0x222329,10,.008);
  bar(at(a,y-.055,.0394),at(a,y-.05,.0394),.0017,.0017,0xada493)
 }
 plate(.052,.999,.01,.068,.09,.004,.005,0x323237);
 image(.052,1,.0106,.064,.078,'gsInhibit',.63);
 roundRod(at(.052,.984,.0106),at(.052,.984,.024),.0108,0x15161a,12,.0092);
 roundRod(at(.052,.984,.024),at(.052,.984,.026),.009,0x454549,12,.008);
 plate(.314,.948,.011,.077,.107,.006,.008,0x303136);
 image(.314,.948,.0116,.068,.094,'clockTrim',.22);
 for(let i=0;i<9;i++)plate(.187,.818-.0105*i,.009,.18,.0055,.003,.002,black)
}
