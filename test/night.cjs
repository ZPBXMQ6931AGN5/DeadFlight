// Run the assembled classic script. No packages, network or remote state.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const online=process.argv.includes('--web')
const page=fs.readFileSync(online?'dist/web/index.html':'dist/DeadFlight-v'+require('../package.json').version+'.html','utf8')
const game=online?fs.readFileSync('dist/web/'+/<script src="([^"]+)" defer/.exec(page)[1],'utf8'):page.split('<script>')[1].split('</script>')[0]
const code=game.split('setup();home();requestAnimationFrame(frame);')[0]
console.log(online?'Web build':'Standalone build')
const nil=()=>{},map=new Map(),db=new Map(),el=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>1:k==='then'?undefined:k==='querySelectorAll'?()=>[]:el,apply:()=>el});
const get=id=>{if(!map.has(id))map.set(id,new Proxy({...(id==='world'?{addEventListener:(k,f)=>inputs[k]=f}:{}),width:1200,height:800,value:'',style:el,innerHTML:'',textContent:'',hidden:false},{get:(t,k)=>k in t?t[k]:el}));return map.get(id)}
const inputs={},c=vm.createContext({console,inputs,online,navigator:{},queueMicrotask,AbortController,window:{addEventListener:(k,f)=>inputs[k]=f},document:{addEventListener:nil,createElement:()=>el,body:el,documentElement:el,getElementById:get},localStorage:{getItem:k=>db.get(k)||null,setItem:(k,v)=>db.set(k,v)},innerWidth:1440,innerHeight:900,clearTimeout:nil,setTimeout:nil,performance:{now:()=>100},Path2D:el,Image:el,atob,requestAnimationFrame:nil,devicePixelRatio:1,assert})
vm.runInContext(code,c)
vm.runInContext(`
let triangles13=0;
const oldBuffer13=buffer;
buffer=function(a){assert.ok(a.every(Number.isFinite),'nonfinite geometry '+group);triangles13+=Math.floor(a.length/36);return oldBuffer13(a)};
// Inspect the generated vertices before WebGL takes ownership of them.
// Round to 0.1 mm to allow minor floating-point differences across runtimes.
const builder17=blendedNose17,halves17=[];
blendedNose17=function(...args){
 const nose=builder17(...args),append=nose.append;
 nose.append=(s,rings,arr)=>{
  const start=arr.length;
  append(s,rings,arr);
  assert.equal(arr.length-start,24792*36);
  let hash=2166136261;
  const seam=new Set(),signature=v=>v.slice(0,6).map(k=>Math.round(k*1e6)).join('/');
  for(let i=start;i<arr.length;i+=12){
   for(let d=0;d<3;d++)hash=Math.imul(hash^Math.round(arr[i+d]*1e4),16777619)>>>0;
   if(abs(arr[i+2]-rings[0][0][2])<1e-6)seam.add(signature(arr.slice(i,i+6)))
  }
  assert.equal(hash,s===-1?1285364709:1419969667,'Blended nose vertex positions changed');
  assert.equal(rings[0].length,73);
  for(const p of rings[0])assert.ok(seam.has(signature(p)),'Nose / barrel position or normal mismatch');
  halves17.push(s)
 };
 return nose
};
const model14=buildAirframe;
buildAirframe=function(){
 halves17.length=0;
 model14();
 assert.equal(halves17.join(','),'-1,1');
 console.log('Blended nose geometry and both fuselage joints passed');
};
const upload17=uploadMeshes17;
uploadMeshes17=function(){
 const vertices=(key,check)=>{
  let ar=geom[key];
  assert.ok(ar?.length>0,key);
  for(let i=0;i<ar.length;i+=12)check(ar[i],ar[i+1],ar[i+2],ar,i)
 };
 if(geom.deck){
 // Both alert lenses stay on the inclined panel, above the clock and
 // clear of the manual. The numerals and legends must face the pilots.
 for(const key of ['warnGround','warnTraffic']){
  assert.equal(geom[key].length,12*12);
  for(const s of [-1,1]){
   const {at,n}=outboardBasis(s),p=at(key==='warnGround'?.151:.249,1.073,.0152);
   let count=0;
   vertices(key,(x,y,z,arr,i)=>{
    if(x*s<0)return;
    const r=sub([x,y,z],p);
    assert.ok(abs(dot(r,n))<1e-6&&hypot(...r)<.041);
    assert.ok(dot(n,arr.slice(i+3,i+6))>.999);count++
   });
   assert.equal(count,6)
  }
 }
 const lo=deckView14('standbyView').p;
 for(let j=0;j<3;j++){
  let tested=0;
  vertices('thr13'+j,(x,y,z)=>{
   assert.ok(abs(x-(j-1)*.065)<.035,'Lever crossed into the neighbouring slot');
   for(let power of [0,72,100])for(let [cx,cy,cz] of [lo,[0,.952,.818]]){
    let vz=z+throttleTravel14(power);
    let atFace=cy+(y-cy)*(cz-standby14.z-.033)/(cz-vz);
    assert.ok(atFace<standby14.height-.056,'Lever blocks a standby dial at '+power);
    tested++
   }
  });
  assert.ok(tested>1000)
 }
 const counts=[0,0];
 vertices('deck',(x,y,z,a,i)=>{
  if(abs((z-standby14.z)*.951057+(y-standby14.height)*.309017-.01)<.00001&&abs(y-standby14.height)<.067&&abs(x)<.15&&a[i+11]>1){
   counts[x<0?0:1]++;
   assert.ok(abs(x)<standby14.cdu-.1065,'Standby and CDU overlap')
  }
 });
 assert.ok(counts.every(n=>n===6),'Both dials present once');
 }else{
 // Inspect both sides of the curved fuselage and all 144 individual glass centres.
 const expected=new Map();
 for(let side of [-1,1])for(let {z} of windows13)expected.set(side+'/'+(z-offset14).toFixed(4),0);
 let nearTail=0;
 vertices('outerPax13',(x,y,z,a,i)=>{
  if([ -2.14,-1.75 ].includes(a[i+9])&&abs(y-windowLine14)<.009){
   // Offset along the curved surface normal, including its longitudinal component.
   let w=windows13.find(o=>abs(o.z-offset14-z)<.007);
   if(w){
    const key=Math.sign(x)+'/'+(w.z-offset14).toFixed(4);
    expected.set(key,expected.get(key)+1)
   }
  }
  if(abs(z+offset14-exits13[3])<.58){nearTail++;assert.ok(abs(x)>2.22&&abs(x)<3.02,'External L4 / R4 off skin')}
 });
 assert.ok(nearTail>200);
 assert.ok([...expected.values()].every(n=>n>20),'Missing a passenger window');
 for(const [key,which] of [['outerLeft13','left'],['outerRight13','right'],['outerLeaf13','cargo']]){
  const [ax,ay,az]=anchors13[which],big=which==='cargo';
  assert.ok(abs(az+hull14.datum-(big?11.6:5.08))<.003);
  assert.ok(abs(ay-(big?leafY14:exitY14))<.002);
  vertices(key,(x,y,z)=>{
   assert.ok(x*ax>0&&abs(z-az)<(big?doorW:.813)/2+.055);
   assert.ok(abs(y-ay)<(big?doorH:1.93)/2+.049)
  })
 }
 }
 if(geom.freight){
  // The liner and surround must meet on every rib, on both sides.
  for(const [x,y] of portRibs)for(const s of [-1,1]){
   let z=windowZ+windowHalf*s,count=0,skin=false,edge=false;
   vertices('freight',(a,b,c,arr,i)=>{
    if(hypot(a-x,b-y,c-z)<1e-7){count++;if(arr[i+11]>2)skin=true;else edge=true}
   });
   assert.ok(count>=2&&skin&&edge,'window seam '+s+' / '+y)
  }
  // No polygon with a collapsed normal on the textured surround.
  vertices('freight',(x,y,z,arr,i)=>{
   if(x>2.24&&abs(z-windowZ)<.619&&abs(y-windowY)<.54&&arr[i+11]>2)
    assert.ok(hypot(...arr.slice(i+3,i+6))>.99)
  })
 }
 upload17()
};
setup();home();start(false);
assert.equal(ready,true,overlay.innerHTML);
assert.ok(Math.abs(hitBy('door').p[0]-.18)<.002);
assert.ok(windows13.length>44&&windows13.every(o=>exits13.every(d=>Math.abs(d-o.z)>.865)));
for(let k of ['guest13','paxExits13','outerPax13','doorR13','cargoLeaf13','outerLeaf13','thr132'])assert.ok(buf[k][1]>48,k);
assert.equal(hitBy('port').p[1],windowY);
assert.equal(cvr14.rows.length,4);
assert.ok(cvr14.axis+.016*1.22*292/.24<106);
assert.ok(cvr14.rows.every((y,i)=>i===0||y-cvr14.rows[i-1]>=92));
assert.equal(windows13.length,72);
assert.ok(rowCenters.length===33&&rowCenters.every(z=>exits13.every(d=>abs(d-z)>1.16)));
assert.ok(exits13.every((d,i)=>abs(d+cabinStart14-[5.08,14.66,29.01,47.32][i])<.0001&&!inSeatArea(d)));
assert.ok(rowCenters.every(inSeatArea));
assert.ok(loadZ.slice(3).every((z,i)=>z-loadZ[i+2]>=(i<3?3.16:2.74)));
for(let j=0;j<3;j++){
 let strip=windows13.filter(p=>p.z>exits13[j]&&p.z<exits13[j+1]);
 assert.equal(strip.length,[15,25,32][j]);
 assert.ok(strip.every((p,i)=>!i||abs(p.z-strip[i-1].z-.508)<.00001))
}
assert.ok(abs(windowEye[2]+hull14.datum-hull14.ports[0])<.00001);
assert.equal(hitBy('port').p[2],windowZ);
assert.equal(hitBy('freightDoor').p[2],doorZ);
console.log('Model',triangles13,'triangles,',windows13.length,'windows per side,',hits.length,'interaction volumes');
const eq13=(a,b)=>assert.equal(a,b,'at '+g.node+' / '+popup+' / '+selected+' / '+a+' != '+b);
function loadScene13(id,r=2){
 resetNight13();g=fresh();g.roll=r;initLedger();mode='play';closeBox();g.node=id;
 g.pax=/^e[1-6]$|^sr[A-Z]|^silence/.test(id);g.ops.call=g.pax?'SR111':'FX071';
 beforeNode13(id,scenes.intro);enter();if(popup==='warning')action('continue')
}
function select13(i=0){inspect(node().at);action('pick:'+i)}
function check13(){inspect(node().at);action('verify');eq13(g.solved,true)}
function ops13(...aa){for(let v of aa)action('ops13:'+v)}
function ending13(i){eq13(mode,'end');eq13(endingID,i);action('skipend');eq13(mode,'final');assert.ok(!stage.innerHTML.includes('undefined'),i)}
function wait13(t){for(let l=0;l<t*10&&mode==='play';l++)step13(.1)}
function see13(s){eq13(g.node,s)}
for(let lang of [false,true]){
 pref.en=lang;
 for(let scene of Object.values(scenes)){
  loadScene13(scene.id);assert.ok(hitBy(node().at),g.node);
  inspect(node().at);
  assert.ok(!overlay.innerHTML.includes('[object Object]'),g.node);
  assert.ok(!overlay.innerHTML.includes('undefined'),g.node);
  for(let o of node().opts)assert.ok(o[1].match(/^[?#]/)||scenes[o[1]],g.node+' -> '+o[1]);
  if(g.node.includes('13')){for(const id of ['radio','xpdr','lever','fire','oxygen','crew','altitude'])openOps13(id)}
 }
}
pref.en=false;
console.log('Inspected',Object.keys(scenes).length,'scenes in both languages');
for(let r of [0,1,2,3,681,993]){
 loadScene13('linehold',r);select13(0);see13('transfer13');inspect('check');ops13('radio');
 $('tune13').value='146.111';ops13('set');eq13(g.ops.vhf[1],'123.900');
 $('tune13').value=sector13();ops13('set','swap','atc');
 ops13('xpdr');$('xpdr13').value='8088';ops13('squawk');eq13(g.ops.code,'4621');
 $('xpdr13').value=assign13();ops13('squawk','task');action('verify');eq13(g.solved,true);select13();
 see13('manifest');select13();see13('watch714');g.sd=6;check13();select13(2);
 see13('locked13');eq13(g.bolt,true);ops13('radio','pan');check13();select13();see13('scope13');select13();see13('traffic');
 g.range[0]=80;check13();select13();see13('ra13');pause();let before=g.ops.elapsed;wait13(3);eq13(g.ops.elapsed,before);closeBox();
 ops13('ra');wait13(.5);ops13(raUp13()?'ra0':'ra1');see13('sealedEnd13');select13();ending13(27)
}
for(let r=0;r<12;r++){
 loadScene13('watch714',r);g.sd=6;check13();select13(3+r%2);see13('dispatch13');select13(r%2);see13('foot13');
 select13(nearTrue13()?0:1);see13('return13');eq13(g.ops.awayWho,'');
 loadScene13('watch714',r);g.sd=6;check13();select13(3+r%2);select13();select13(nearTrue13()?1:0);see13('vacancy13');eq13(g.ops.seat,r%2?'fo':'lin');
 ops13('xpdr','7500','crew','ignore');check13();select13();see13('scope13')
}
loadScene13('ra13');wait13(25);see13('fold13');eq13(g.ops.limit,0);
for(let r of [1,2]){
 loadScene13('ra13',r);ops13('ra',raUp13()?'ra1':'ra0');see13('fold13');select13();see13('e1');select13();see13('srVest13');select13();see13('srCross13');
 select13();see13('srCross13');ops13('xpdr');$('band13').value='SR139';ops13('band');select13();see13('e2');select13();see13('silence');
 let f=caseFor();for(let card of f.cards)g.files[card.id]=true;
 inspect(node().at);digits=f.answer;verify();eq13(g.solved,true);select13();see13('srLights13');g.torch=true;select13(darkLeft13()?1:0);
 see13('e3');g.vhf=1;check13();select13();g.sd=2;check13();select13();see13('e6');select13();see13('srGate13');select13();see13('e5');select13();ending13(32)
}
loadScene13('bunk714');g.up=true;g.z=hitBy('galley').p[2];stationPanel('galley');ops13('food','eat2');eq13(g.ops.ritual,2);g.lightMode=0;g.torch=false;g.lightMode=1;collect714('rest');collect714('mirror');stationPanel('galley');action('collect714');action('open714');
g.cut=caseFor().answer;verify();eq13(g.solved,true);action('pick:0');see13('threshold');
inspect('door');assert.ok(!node().opts.some(o=>o[1]==='fold13'));closeBox();cycleLight();cycleLight();inspect('door');eq13(g.lightMode,0);let cup=node().opts.findIndex(o=>o[1]==='fold13');assert.ok(cup>=0);select13(cup);see13('fold13');assert.ok(has('ritual13'));
for(let [id,key] of [['cargo13',37],['c2tear',24],['fireSight',19]]){
 loadScene13(id);ops13(taskUnit15());
 if(id==='fireSight'){ops13('fire','arm3','xfeed');eq13(g.ops.isolated[2],false);ops13('lever','idle2','fire','xfeed','bottle');eq13(g.ops.fire,false)}
 else ops13('oxy');
 ops13('radio','guard','mayday','task');ending13(key)
}
for(let [id,n] of [['cargo13',36],['c2tear',23],['fireSight',18],['highPull',21]]){
 loadScene13(id);ops13(taskUnit15());wait13(107);ending13(n)
}
loadScene13('highStrip');select13(1);see13('highPull');ops13('altitude');wait13(31);assert.ok(g.ops.pitch>13&&g.ops.ias<192);save();start(true);assert.ok(g.ops.elapsed>30);ops13('altitude','handover','cancel','level');see13('highSafe13');ops13('altitude');wait13(4);check13();select13();ending13(22);
function key15(code,on=true){inputs[on?'keydown':'keyup']({code,preventDefault(){},repeat:false})}
for(let [v,n] of [['KeyS',38],['KeyW',39]]){
 loadScene13('intro');key15('Enter');key15(v);wait13(2);key15(v,false);key15('Enter');
 eq13(g.ops.stick,0);eq13(g.ops.flying,false);wait13(3);
 key15('Enter');key15(v);wait13(13);ending13(n)
}
loadScene13('intro');ops13('crew','admit');eq13(g.ops.seat,'jump');ops13('speak','stare');ending13(29);
loadScene13('intro',3);ops13('crew','admit','axe');ending13(30);
loadScene13('intro',2);ops13('crew','assign','admit','axe');ending13(40);
loadScene13('intro');g.up=true;g.z=hitBy('galley').p[2];stationPanel('galley');ops13('food','eat1','eat0','eat3');ending13(31);
loadScene13('intro');g.up=true;g.z=hitBy('rest').p[2];stationPanel('rest');ops13('rest');ending13(41);
loadScene13('intro');ops13('crew','assign');g.up=true;g.z=hitBy('rest').p[2];stationPanel('rest');ops13('nap');eq13(g.ops.rest,2);
loadScene13('xBorder');action('skipX17');g.map[0]=1;check13();select13();select13();select13();see13('xDesk');ops13('radio','guard','xpdr','7600');select13();ending13(35);
loadScene13('xNull');select13(2);ops13('radio');$('tune13').value='131400';ops13('set','swap');wait13(8.2);assert.ok(g.san<=76&&has('signal13'));ops13('centre');select13(1);ending13(34);
loadScene13('intro');ops13('radio');$('tune13').value='131.400';ops13('set','swap');wait13(32);ending13(13);
console.log('Route, timing, hazards and rewind-state checks passed');
for(let [pax,x,z,goal] of [[true,0,17.035,exits13[1]],[true,-.29,32.42,exits13[2]],[true,0,45.66,exits13[3]],[false,1.707,20.18,windowZ],[false,-.72,9.264,doorZ],[false,0,39.38,loadZ[11]]]){
 g={...fresh(),up:true,open:true,spatialRev:13,pax,x,z};initLedger();initLedger();
 assert.ok(abs(g.z-goal)<.00001&&abs(g.x-x)<.00001&&g.spatialRev===14,'Legacy location '+z)
}
loadScene13('intro');g.up=false;g.pax=false;
for(const k of ['cd1','cd2','cd3','lever','yoke','radio','radioR','xpdr','afSwitch','navSwitch','sd0','sd1','sd2','sd3','sd4','sd5','sd6']){
 const pos=baseCam().p,target=hitBy(k).p;
 render(lens13(pos,target,.68,false),lighting());
 assert.equal(rayPick()?.id,k,'Wrong hit from left seat '+k)
}
tourOpen(1);
for(let key of ['standbyView','cvrView','pedestalView','fcpView','roofView','sideView']){
 assert.ok(tourCommand(key));tourFrame(.016);
 assert.ok([zoom,...cam.p,cam.a,cam.y].every(Number.isFinite));
 assert.equal(cam.f,zoom)
}
tourOpen(4);assert.equal(g.z,exits13[2]);tourOpen(3);
tourCommand('inspectDoor11');assert.ok(abs(cam.p[2]-doorZ)<.04);
tourCommand('inspectPane11');assert.ok(abs(cam.p[2]-windowZ)<.05);
tourOpen(5);g.node='port714';
for(let i=0;i<2;i++){
 const q=optics714[i];orbit.y=q.y;orbit.a=q.a;windowCamera();
 assert.equal(sight714(),i)
}
orbit=null;loadScene13('intro');
g.ops.hold=true;g.ops.alt=44530;g.ops.pitch=8;refreshStandby14();
assert.equal(lastStandby14,'44530/8/0/280');g.ops.hold=false;g.pax=true;refreshStandby14();assert.equal(lastStandby14,'33000/0/0/280');
console.log('Standby / CVR, pedestal picking, station alignment, legacy coordinates and wing optics passed');
for(let lvl of [0,1,2]){
 pref.level=lvl;
 for(let r of [2,3]){
  loadScene13('ra13',r);ops13('ra');wait13(24*level13()-1);see13('ra13');wait13(2);see13('fold13');
  loadScene13('highPull',r);wait13(40*level13()+1);ending13(21);
  loadScene13('e2',r);g.up=true;g.x=0;g.z=1.55;door=1;g.open=true;
  function moveUntil13(z,what,side){
   walkTo(z,what);movePath.aisle=side;
   for(let j=0;j<1600&&(movePath||look||shift);j++)travel(.025);
   assert.ok(Math.abs(g.z-z)<.1,'stuck at '+g.x+', '+g.z+' moving to '+z+' '+what)
  }
  moveUntil13(47.266,'aft',(r%2?-1:1)*aisleX);
  moveUntil13(1.55,'sit',(r%2?1:-1)*aisleX);eq13(g.up,false);
  loadScene13('seal',r);g.up=true;g.z=1.55;door=1;g.open=true;
  moveUntil13(windowZ,'port',0);assert.ok(g.x>1.65);
  moveUntil13(3.73,'door',0);moveUntil13(1.55,'sit',0);
 }
}
pref.level=1;
loadScene13('threshold',26);g.ops.ritual=2;g.lightMode=0;g.torch=false;enter();save();
start(true);assert.equal(node().opts.filter(o=>o[1]==='fold13').length,1);assert.ok(!has('ritual13'));
select13(node().opts.findIndex(o=>o[1]==='fold13'));see13('fold13');rewind(0);see13('threshold');eq13(g.ops.ritual,2);
loadScene13('ra13',8);ops13('ra','ra3');see13('fold13');rewind(0);see13('ra13');assert.ok(g.ops.limit>0);
loadScene13('e5');select13();ending13(33);
loadScene13('intro');ops13('crew','admit','ignore');eq13(g.ops.seat,'');
console.log('Cadet, Standard, Nightmare: timed branches, both aisles, cargo window, rewind and resume passed');
loadScene13('intro');ops13('crew','admit','speak');wait13(3);pause();let rxBefore=g.ops.rx;wait13(20);eq13(rxBefore,g.ops.rx);closeBox();ops13('crew');wait13(16);ending13(29);
loadScene13('watch714',5);ops13('crew','admit');g.sd=6;check13();select13(3);eq13(g.ops.seat,'lin');select13();select13(nearTrue13()?0:1);see13('vacancy13');assert.ok(has('stolen13'));
ops13('xpdr','7500','crew','ignore');check13();select13();see13('scope13');
loadScene13('intro');ops13('lever','idle0','idle1','idle2');wait13(5);assert.ok(g.ops.ias<210);ops13('sync');closeBox();wait13(8);assert.ok(g.ops.ias>245);
loadScene13('intro');toggleYoke15();downKeys.KeyS=1;wait13(.6);advance13('highPull',node());eq13(g.ops.stick,0);
assert.equal(ends.length,44);
// Exercise the actual bindings on the canvas, including untrusted handoff
// boundaries (a drag, key repeat, other mouse buttons, text fields and pause).
function face15(id){hover=null;render(lens13(baseCam().p,hitBy(id).p,.68,false),lighting());eq13(rayPick()?.id,id)}
function click15(button=0,dx=0){
 const p={pointerId:1,button,clientX:innerWidth/2,clientY:innerHeight/2,pointerType:'mouse'};
 inputs.pointerdown(p);p.clientX+=dx;
 if(dx)inputs.pointermove(p);inputs.pointerup(p);
}
loadScene13('intro');cam=baseCam();face15('cd1');key15('KeyE');
for(let i=0;i<80&&!popup;i++)travel(.025);
eq13(selected,'cd1');eq13(popup,'object');eq13(g.ops.flying,false);closeBox();
for(const id of ['lever','radio','xpdr']){
 face15(id);key15('KeyE');eq13(popup,'ops');eq13(opsPage13,id);closeBox();
}
face15('yoke');key15('KeyE');eq13(g.ops.flying,false);
click15(2);click15(0,9);eq13(g.ops.flying,false);
face15('yoke');click15();eq13(g.ops.flying,true);
key15('KeyE');eq13(g.ops.flying,true);click15();eq13(g.ops.flying,false);
key15('NumpadEnter');eq13(g.ops.flying,true);
inputs.keydown({code:'NumpadEnter',repeat:true,preventDefault(){}});
eq13(g.ops.flying,true);key15('Enter');eq13(g.ops.flying,false);
for(const [k,id] of [['U','radio'],['T','xpdr'],['Y','lever'],['B','crew'],['P','altitude'],['Z','fire'],['O','oxygen']]){
 key15('Key'+k);eq13(popup,'ops');eq13(opsPage13,id);
 const field=(k==='U'?'tune13':k==='T'?'xpdr13':'');
 if(field){
  const v=k==='U'?'128.725':'7600';
  assert.ok(overlay.innerHTML.includes('id="'+field+'"'));
  assert.ok(!overlay.innerHTML.includes('id="'+(k==='U'?'xpdr13':'tune13')+'"'));
  $(field).value=v;inputs.keydown({code:'Enter',key:'Enter',target:{matches:()=>true,dataset:{send:k==='U'?'set':'squawk'}},preventDefault(){}});
  eq13(g.ops.flying,false);eq13(k==='U'?g.ops.vhf[1]:g.ops.code,v)
 }
 closeBox()
}
loadScene13('intro');cam=baseCam();g.up=true;key15('Enter');eq13(g.ops.flying,false);g.up=false;
key15('Enter');key15('KeyS');key15('KeyD');
let firstCam={...cam};step13(.5);travel(.05);
assert.ok(g.ops.pitch>0&&g.ops.bank>0&&!shift&&!g.up);eq13(cam.a,firstCam.a);eq13(cam.y,firstCam.y);
live13(firstCam);eq13(cam.a,firstCam.a);eq13(cam.y,firstCam.y);
const ph15=g.ops.pitch,bank15=g.ops.bank;
key15('ArrowUp');travel(.1);key15('ArrowUp',false);rotate(63,4);
assert.ok(cam.a!==firstCam.a&&cam.y!==firstCam.y);eq13(g.ops.pitch,ph15);eq13(g.ops.bank,bank15);
assert.ok(skyBasis15(basis(0,0),10,0)[2][1]>0&&skyBasis15(basis(0,0),0,20)[0][1]<0);
key15('Enter');inputs.keydown({code:'KeyS',repeat:true});travel(.1);assert.ok(!shift&&!g.up);
key15('KeyS',false);key15('KeyD',false);
key15('KeyW');travel(.04);assert.ok(shift);key15('KeyW',false);
for(let j=0;j<35;j++)travel(.04);
assert.ok(g.up);key15('Enter');eq13(g.ops.flying,false);
console.log('Canvas click / drag, E inspect, Enter handoff, 7 devices, input focus, independent look and controls passed');
for(let lvl of [0,1,2])for(let option of [0,1]){
 pref.level=lvl;loadScene13('d2echo');select13(option);see13('d2pulse');
 let peaks=[0,0];
 for(let j=0;j<2;j++)for(let i=0;i<64;i++){step13(.05);peaks[j]=max(peaks[j],abs(g.ops.pitch))}
 assert.ok(peaks[1]>peaks[0]);eq13(g.ops.pio.copy,!!option);
 key15('KeyE');eq13(g.ops.flying,false);key15('Enter');eq13(g.ops.flying,true);
 wait13(1.6);let sec=g.ops.pio.seconds;
 pause();wait13(2);eq13(g.ops.pio.seconds,sec);closeBox();save();start(true);eq13(g.ops.pio.seconds,sec);eq13(g.ops.flying,true);
 for(let i=0;i<720&&g.node==='d2pulse'&&mode==='play';i++){
  let a=g.ops;
  downKeys.KeyA=a.bank+a.rollRate*.38>1.6;
  downKeys.KeyD=a.bank+a.rollRate*.38< -1.6;
  downKeys.KeyW=a.pio.phase>=2&&a.pio.bias>.44;
  downKeys.KeyS=a.pio.phase>=2&&a.pio.bias< -.44;
  step13(.05)
 }
 see13('d2tape');assert.ok(g.ops.returnTrace.length>95);
 assert.ok(g.ops.returnTrace.some(r=>abs(r[2])>.2));
 inspect('cd3');assert.ok(overlay.innerHTML.includes('id="paper15"'));
 select13();see13('d2check');g.iso=[true,false,true];check13();select13();see13('d3')
}
pref.level=1;
loadScene13('d2echo');select13(0);wait13(33);ending13(20);
loadScene13('d2echo');select13(1);key15('Enter');
for(let i=0;i<120&&mode==='play';i++){
 downKeys.KeyW=i%14<7;downKeys.KeyS=i%14>=7;step13(.1)
}
ending13(20);
console.log('LSAS growth, both circuits, 3 levels, mid-flight resume, trace, isolation, missed handoff and reversals passed');
// An optional left-hand shortcut cannot release the controls or overwrite
// the player's flight, even after a failed exercise and another attempt.
loadScene13('intro');key15('KeyX');key15('KeyX');eq13(g.ops.flying,true);
key15('KeyS');wait13(.7);key15('KeyS',false);let phX=g.ops.pitch;
cam.a=-1.36;key15('Space');eq13(g.ops.pitch,phX);assert.ok(cam.a>-.3);
inputs.blur();eq13(popup,'pause');wait13(3);eq13(g.ops.pitch,phX);
assert.ok(!overlay.innerHTML.includes('data-act="orbit"'));key15('KeyM');eq13(popup,'pause');closeBox();key15('Enter');eq13(g.ops.flying,false);
inputs.keydown({code:'Enter',key:'Enter',isComposing:true});eq13(g.ops.flying,false);
inputs.keydown({code:'Enter',key:'Enter',target:{matches:s=>s.startsWith('button'),dataset:{act:'how'}}});eq13(g.ops.flying,false);
loadScene13('d2');g.ap=1;check13();let idx15=node().opts.findIndex(o=>o[1]==='d2echo');assert.ok(idx15>=0);select13(idx15);see13('d2echo');save();
const frozen15=()=>JSON.stringify([slot,archive,read('save'),read('archive'),read('airframe.05')]);
const kept15=frozen15();
tourOpen(1);action('tryFlight');eq13(drill15.kind,'free');eq13(g.ops.flying,false);tourFrame(.02);
key15('KeyX');key15('KeyX');eq13(g.ops.flying,true);key15('KeyD');key15('KeyS');tourFrame(.05);assert.ok(g.ops.bank>0&&g.ops.pitch>0&&!g.up);
key15('Escape');eq13(popup,'drill');let holdDrill=drill15.time;tourFrame(.1);eq13(drill15.time,holdDrill);
action('resumeDrill');eq13(popup,'');key15('Enter');eq13(g.ops.flying,false);
face15('yoke');click15();eq13(g.ops.flying,true);click15();eq13(g.ops.flying,false);
action('otherDrill');eq13(drill15.kind,'lsas');eq13(g.node,'d2pulse');
for(let i=0;i<75&&!popup;i++)tourFrame(.07,.48);
eq13(popup,'drill');assert.ok(drill15.done&&overlay.innerHTML.includes('失去控制'));
action('againDrill');eq13(popup,'');assert.ok(!drill15.done);
key15('Enter');for(let i=0;i<240&&!popup;i++){
 let a=g.ops;downKeys.KeyW=a.pio.phase>=2&&a.pio.bias>.44;
 downKeys.KeyA=a.bank+a.rollRate*.38>1.6;tourFrame(.07,.1)
}
eq13(popup,'drill');assert.ok(drill15.done&&overlay.innerHTML.includes('已恢复平稳'));
action('exitDrill');eq13(mode,'tour');eq13(tourStop,1);eq13(drill15,null);eq13(frozen15(),kept15);
action('leaveTour');eq13(mode,'home');eq13(frozen15(),kept15);
console.log('One-way X, centre view, IME input, pause, free flight, LSAS practice and save isolation passed');
loadScene13('intro');cam=baseCam();key15('Enter');
key15('KeyW');key15('KeyW',false);step13(.16);
assert.ok(g.ops.pitch<0&&g.ops.pitch>-.52,'lost or repeated sub-frame input');
key15('KeyA');key15('KeyA',false);pause();closeBox();step13(.16);
eq13(g.ops.bank,0);
for(const side of [-1,1])for(const turn of [-1,0,1])for(const pull of [-1,1]){
 const angle=-turn*1.17,x=.175,y=.105;
 Object.assign(g.ops,{elevator:pull,aileron:turn});
 const grip=[side*wheel15.axis+x*cos(angle)-y*sin(angle),wheel15.y+x*sin(angle)+y*cos(angle),wheel15.z+pull*.061+.009];
 render(lens13(baseCam().p,grip,.68,false),lighting());eq13(rayPick()?.id,'yoke');
 const gap=[side*wheel15.axis-.125*sin(angle),wheel15.y+.125*cos(angle),grip[2]];
 render(lens13(baseCam().p,gap,.68,false),lighting());
 assert.ok(rayPick()?.id!=='yoke','glass space above yoke plate must pass the ray')
}
face15('yoke');key15('KeyE');eq13(g.ops.flying,true);key15('Enter');
loadScene13('d2');g.flags.fill714=true;g.ap=1;check13();select13();see13('d2echo');
select13();key15('KeyX');wait13(1);key15('Enter');eq13(g.ops.flying,false);wait13(.5);key15('KeyX');eq13(g.ops.flying,true);
assert.ok(g.ops.pio.wait>.4);
console.log('Sub-frame press, focus reset, rotated grip and clear gap hits, earlier contamination and re-grip passed');
// Check both cinematic entry points via the same buttons used on screen.
pref.en=false;pref.safe=false;pref.soft=false;pref.low=false;
loadScene13('c3dispatch');select13();see13('cReceipt');select13(1);see13('c4');
loadScene13('c3dispatch');select13();select13();see13('xBorder');
assert.ok(crossing17());runCrossing17(.05);assert.ok(hud.hidden);
key15('KeyC');assert.ok(!orbit);key15('Escape');eq13(popup,'pause');
const still17=fx13.t;runCrossing17(.1);eq13(fx13.t,still17);
key15('Escape');for(let j=0;j<89;j++)if(crossing17())runCrossing17(.1);
assert.ok(!crossing17()&&!hud.hidden&&stage.innerHTML==='');
g.map[0]=1;check13();select13(1);select13(1);see13('xDrift');
assert.ok(has('clone13'));select13(1);ending13(42);
loadScene13('xBorder');key15('Space');assert.ok(!crossing17());g.map[0]=1;check13();
select13();select13(1);select13();see13('xNull');assert.ok(has('anchor13'));select13();see13('xDesk');
ops13('radio','guard','xpdr','7600');select13();ending13(35);
loadScene13('a6');g.san=49;inspect('cd2');assert.ok(!overlay.innerHTML.includes('pick:2'));action('pick:2');see13('a6');closeBox();
g.san=48;inspect('cd2');assert.ok(overlay.innerHTML.includes('pick:2'));action('pick:2');see13('aBounce');select13(1);ending13(43);
loadScene13('a6');g.flags.witness=true;g.san=13;select13(2);select13();see13('aAgain');select13();ending13(1);
const contact17=[2.56,5.31,8.03].map(t=>landing17(t));
assert.equal(contact17.map(s=>s.contact).join(), '1,2,3');assert.ok(contact17.every(s=>s.gap===0));
assert.ok(landing17(4).gap>1.36&&landing17(6.62).gap>2.6&&contact17[1].pitch<0&&contact17[2].pitch>0);
console.log('Crossing, skip, pause, drift, recovery, SAN limits, go-around and three touchdowns passed');

// The button proxies are tilted with their actual panel. Check both seats,
// including the far-side range keys at grazing angles.
{
 const reset19=id=>{loadScene13(id);cam=baseCam();resetInput();shift=orbit=null;tracking=''};
 reset19('intro');
 for(let side of [-1,1])for(let k of ['afSwitch','navSwitch','iso0','iso1','iso2','lo0','hi0','lo1','hi1','oh','fcp']){
  const o=hitBy(k),p=baseCam().p;p[0]=side*abs(p[0]);
  assert.ok(o.basis19);
  render(lens13(p,o.aim19||o.p,.68,false),lighting());
  assert.equal(rayPick()?.id,k,'Wrong hit from seat '+side+' at '+k+' got '+rayPick()?.id)
 }
 for(let [id,k] of [['pitch','fcp'],['stability','oh']]){
  reset19(id);guide();
  for(let i=0;i<60;i++)travel(.025);
  render(cam,lighting());
  assert.equal(rayPick()?.id,k,'R guide intersects '+rayPick()?.id+' on '+id);
  assert.equal(target15()?.id,k)
 }
 reset19('intro');assert.equal(windows19(35000)[1],null);assert.equal(windows19(35000)[3],null);
 g.nav=false;assert.equal(windows19(35000)[1][1],'068');
 g.ops.hold=true;assert.equal(windows19(35000)[2][1],'45000');
 reset19('intro');
 const lamps19=[],probe19={drawImage(){},fillRect(){lamps19.push(this.fillStyle)}};
 for(let i=0;i<2;i++){
  monitor19({getContext:()=>probe19,width:1756,height:1084},'roof');
  assert.equal(lamps19.slice(-3).join(),g.iso.map(x=>x?'#93ffcc':'#353837').join());
  g.iso[0]=!g.iso[0]
 }
 for(let mod of ['hold','release','blur']){
  reset19('intro');key15('KeyW');travel(.02);assert.ok(shift?.up);
  if(mod==='release')key15('KeyW',false);
  if(mod==='blur'){inputs.blur();if(popup)closeBox()}
  for(let j=0;j<58;j++)travel(.02);
  assert.ok(g.up&&!shift);
  if(mod==='hold')assert.ok(g.z>1.68,'Held movement lost after rising');
  else assert.equal(g.z,1.55,'Unexpected motion after '+mod);
  key15('KeyW',false)
 }
 for(let pax of [true,false])for(let x of [-.33,.62]){
  reset19(pax?'e2':'bio');Object.assign(g,{up:true,open:true,z:1.68,x});door=1;
  for(let j=0;j<40;j++){
   let z=g.z;walk(0,.025,.016);assert.ok(g.z>z+.02&&g.z<=z+.025001,'Stalled at door '+z)
  }
  assert.ok(g.z>2.56)
 }
 reset19('intro');dirty=true;refreshTex();
 const tiles19=[...glassTiles19.values()];assert.ok(tiles19.length>=7);
 for(const [i,t] of tiles19.entries()){
  assert.ok(t.x>=0&&t.y>=0&&t.x+t.w<=1024&&t.y+t.h<=1024);
  for(const b of tiles19.slice(i+1))assert.ok(t.x+t.w<=b.x||b.x+b.w<=t.x||t.y+t.h<=b.y||b.y+b.h<=t.y,'Instrument tile overlap')
 }
 const hardware=[...roofCaps19,...roofSpots19.map(s=>({x:s.x,y:s.y,w:2*s.r,h:2*s.r}))];
 for(const [i,t] of hardware.entries())for(const b of hardware.slice(i+1)){
  assert.ok(abs(t.x-b.x)>=(t.w+b.w)/2||abs(t.y-b.y)>=(t.h+b.h)/2,'Overlapping overhead parts at '+t.x+','+t.y)
 }
 reset19('intro');
 for(let k of ['afSwitch','navSwitch','iso0','iso1','iso2','hi0','lo0','hi1','lo1']){
  const value=()=>k==='afSwitch'?g.ap:k==='navSwitch'?g.nav:k.startsWith('iso')?g.iso[+k.at(-1)]:g.range[+k.at(-1)];
  const v=value();face15(k);key15('KeyE');assert.notEqual(v,value(),'E did not operate '+k);eq13(popup,'');
  face15(k);const w=value();click15();assert.notEqual(w,value(),'Click did not operate '+k);eq13(popup,'')
 }
 walkBudget19(0,false);
 for(let j=0;j<30;j++)assert.equal(walkBudget19(.016,true),false);
 assert.equal(walkBudget19(.4,true),false);
 for(let j=0;j<8;j++)walkBudget19(.033,true);
 assert.ok(walkBudget19(.016,true));assert.equal(walkBudget19(.033,false),false);
 // Only intervals between real rendered frames count. A single hitch,
 // pausing and a normal 30 fps walk must never lower the resolution.
 const hdBefore=pref.hd;pref.hd=true;resetBudget();fit();
 const widthHD=screen3.width,oldClock=clock,oldCam=JSON.stringify(cam);
 const sample=(dt,count,active=true)=>{for(let i=0;i<count;i++){renderBudget.painted=true;sampleBudget(dt,active)}};
 sample(.5,1);sample(.033,50);sample(.3,30,false);
 assert.equal(renderBudget.level,0);assert.equal(screen3.width,widthHD);
 sample(.102,10);assert.equal(renderBudget.level,1);assert.ok(screen3.width<=1280);
 assert.equal(beginFX(),false);assert.ok(pref.hd);
 sample(.33,5);assert.equal(renderBudget.level,2);assert.ok(screen3.width<=960);
 sample(.016,1010);assert.equal(renderBudget.level,0);assert.equal(screen3.width,widthHD);
 sample(.13,10);sample(.016,600);assert.equal(renderBudget.level,1);
 assert.equal(clock,oldClock);assert.equal(JSON.stringify(cam),oldCam);
 resetBudget();pref.hd=hdBefore;fit();
 console.log('HD fallback, pause exclusion, recovery and resolution hysteresis passed');
 // Identical frames do not trigger an instrument upload. Check that live
 // navigation, AP, and transponder data still invalidate the right tiles.
 dirty=true;refreshTex();
 const states19=()=>Array.from(glassTiles19,([id,v])=>[id,v.key]);
 const before19=JSON.stringify(states19());instruments();refreshStandby14();
 assert.equal(glassDirty19.length,0);assert.equal(JSON.stringify(states19()),before19);
 const ids19=new Map(states19());g.nav=!g.nav;g.ops.code='7700';g.range[0]=160;
 dirty=true;refreshTex();const changes19=states19().filter(([id,key])=>ids19.get(id)!==key).map(([id])=>id);
 assert.ok(changes19.includes('squawk19')&&changes19.includes('fcp')&&changes19.includes('nd')&&!changes19.includes('ndR'),'Stale or redundant display update '+changes19);
 g.log.push(snapshot('19'));save();const snapshot19=JSON.stringify(slot.log);g.san=63;save();
 assert.equal(slot.san,63);assert.equal(JSON.stringify(slot.log),snapshot19);
 assert.equal(JSON.stringify(read('save',{})),JSON.stringify(slot));
 console.log('Dual-seat FCP, EFIS and overhead picks, R guide, walking, releases and instrument texture bounds passed')
}
// Manual movement including off-centre approaches. No guide may change compartments through a closed door.
for(let pax of [false,true]){
 for(let dx of [-.003,0,.003]){
  loadScene13(pax?'e2':'bio');Object.assign(g,{up:true,open:false,z:1.55,x:dx<0?-.305:.55});door=0;
  for(let j=0;j<47;j++)walk(dx,.037,.019);
  assert.ok(g.z<2.3);g.open=true;door=1;
  for(let j=0;j<1802&&g.z<47.18;j++)walk(dx,.037,.019);
  assert.ok(g.z>=47.18,'forward walk stopped '+[g.z,g.x,pax,dx]);
  for(let j=0;j<1802&&g.z>1.57;j++)walk(-dx,-.037,.019);
  assert.ok(g.z<=1.57,'return walk stopped '+[g.z,g.x,pax,dx])
 }
}
loadScene13('bio');Object.assign(g,{up:true,open:true,x:0});door=1;
for(let [z,dir] of [[3.64,-1],[7.99,1],[8.38,-1],[12.29,-1],[21.42,1],[24.04,1],[41.51,-1]]){
 g.z=z;g.x=0;for(let j=0;j<52;j++)walk(.04*dir,0,.025);assert.ok(g.x*dir>1.52,String(z))
}
for(let z of [14.37,18.74,28.58]){
 g.z=z;g.x=0;for(let j=0;j<22;j++)walk(-.036,.018,.02);
 assert.ok(abs(g.x)<.25&&g.z>z+.33)
}
g.z=5.245;g.x=0;lavSlide=1;g.aux.lav=true;for(let j=0;j<40;j++)walk(-.05,0,.025);assert.ok(g.x< -1.32);
for(let j=0;j<106;j++)walk(0,.05,.025);assert.ok(g.z>8.73);
g.z=3.72;g.x=1.65;g.pax=true;for(let j=0;j<77;j++)walk(-.043,0,.02);assert.ok(g.x< -1.35);
console.log('Bidirectional manual walks, cross-aisle, loading bay, slide, pallets, pressure door and inspection window passed');

// The timed UI and its hotkeys agree. Keyboard focus stays with native controls.
for(let id of ['ra13','fireSight','cargo13','c2tear','highPull']){
 loadScene13(id);action('orbit');assert.ok(!orbit);key15('KeyC');assert.ok(!orbit);key15('KeyH');assert.ok(!hiddenUI);
 assert.ok(!$('top').innerHTML.includes('data-act="orbit"'));
 key15('Escape');eq13(popup,'pause');let tm=g.ops.elapsed;step13(.33);eq13(g.ops.elapsed,tm);action('close')
}
loadScene13('intro');cam.a=.47;
for(let code of ['Space','Enter']){
 inputs.keydown({code,repeat:false,target:{matches:s=>s.startsWith('button')},preventDefault(){throw Error('button shortcut intercepted')}});
 eq13(cam.a,.47);eq13(g.ops.flying,false)
}
const serial17=films.map(f=>f[1]);assert.ok(serial17.indexOf('00:12')>=0&&serial17.indexOf('00:12')<serial17.indexOf('00:16'));
for(let [k,n] of Object.entries({a8:3,fireLog:2,port714:1,return13:1,d2pulse:6,srGate13:7,xDrift:8,aAgain:3,cReceipt:5}))assert.equal(scenes[k].chapter,n,k);
for(let [id,re] of [['manifest',/714/],['seal',/黄签|纸轮/],['bio',/6R/],['return',/配餐台/]])assert.ok(scenes[id].opts.every(c=>re.test(c[0])),id);
pref.safe=true;loadScene13('intro');g.log.push(snapshot('test'));advance13('ghost',node());eq13(popup,'warning');key15('Escape');see13('intro');eq13(g.log.length,0);
loadScene13('aBounce');g.san=40;select13(1);eq13(popup,'warning');action('close');see13('aBounce');eq13(mode,'play');eq13(g.san,40);pref.safe=false;
for(const k of Object.keys(caseBook)){
 loadScene13(k);let f=caseFor();
 for(let c of f.cards){
  if(collected(c))continue;
  eq13(aimId(),c.at);assert.ok(hitBy(aimId()));assert.ok(goalHit());g.files[c.id]=true
 }
 eq13(aimId(),node().at);
 inspect(node().at);
 if(f.picks)g.cut=f.answer;
 if(f.grid)g.pencil=f.answer;
 if(f.system)g.vhf=Number(f.system.at(-1));
 digits=f.answer;verify();eq13(g.solved,true)
}
console.log('All five timed emergencies, keyboard focus, labels, cancellations and '+Object.keys(caseBook).length+' evidence routes passed');

// AP sampling, manual autopilot disconnect and unacknowledged system disconnect.
assert.equal(clipTime('APDisconnect'),52993/22050);
assert.equal(aircraftSamples.APDisconnect[1],2);assert.ok(!('baapdis' in files13));
loadScene13('speed714');assert.ok(g.ops.apAlert17&&!g.ops.apAlert17.ack);
stepAP17(1.2);assert.equal($('ack17').hidden,false);key15('KeyG');assert.ok(g.ops.apAlert17.ack);stepAP17(1.21);assert.ok(!g.ops.apAlert17);
loadScene13('intro');key15('KeyX');assert.ok(g.ops.apAlert17.ack);stepAP17(.22);assert.ok(g.ops.apAlert17);stepAP17(.5);assert.ok(g.ops.apAlert17);stepAP17(1.7);assert.ok(!g.ops.apAlert17);key15('Enter');
for(let num of [0,-2,-2000,Infinity,NaN])assert.equal(displayNumber17(num,99999),0);
assert.equal(displayNumber17(9999,999),999);
loadScene13('highPull');ops13('altitude','handover','cancel','level');see13('highSafe13');assert.ok(g.ops.apAlert17?.ack);stepAP17(2.41);assert.ok(!g.ops.apAlert17);
loadScene13('d2pulse');assert.equal(g.ops.apAlert17.fault,true);key15('Enter');eq13(g.ops.apAlert17.ack,true);stepAP17(2.41);eq13(g.ops.apAlert17,null);
console.log('AP minimum burst, manual and G acknowledgement and clamped speed/altitude passed');

// New, restore and import are separate transactions.
loadScene13('d2pulse');g.san=37;g.log.push(snapshot('flight'));save();
const export17=JSON.stringify({format:'DeadFlight/17',flight:slot});
assert.equal(parseFlight17(export17).san,37);
assert.throws(()=>parseFlight17(export17.replace('flight"','<script"')));
assert.throws(()=>parseFlight17(export17.replace('d2pulse','unknown')));
assert.throws(()=>parseFlight17(export17.replace('flight":{','flight":{"__proto__":{},')));
home();action('fly');eq13(popup,'release17');action('keep17');eq13(slot.node,'d2pulse');
action('fly');action('launch17');see13('intro');eq13(previous17.node,'d2pulse');
home();action('backup17');action('launch17');see13('d2pulse');eq13(g.san,37);eq13(previous17.node,'intro');
home();incoming17=parseFlight17(export17);confirmFlight17('import');action('launch17');eq13(g.san,37);see13('d2pulse');
for(const id of Object.keys(scenes)){
 loadScene13(id);if(crossing17())stopCrossing17();
 g.log.push(snapshot('test'));
 assert.equal(parseFlight17(JSON.stringify({format:'DeadFlight/17',flight:g})).node,id)
}
loadScene13('a6');
for(let step of Object.values(scenes)){
 let old=g.node;g.node=step.id;g.log.push(snapshot(step.opts[0]?.[0]||'CVR'));g.node=old
}
let long17=parseFlight17(JSON.stringify({format:'DeadFlight/17',flight:g}));
eq13(long17.log.length,Object.keys(scenes).length);
loadScene13('speed714');let plays17=0,stops17=0;
const origAc17=ac;
ac={currentTime:1,createGain:()=>({gain:{setTargetAtTime(){}},connect(){},disconnect(){}}),
 createBuffer:(ch,frames,hz)=>({length:frames,numberOfChannels:ch,sampleRate:hz,getChannelData:()=>new Float32Array(frames)}),
 createBufferSource:()=>({connect(){},start(){plays17++},stop(){stops17++},disconnect(){}})};
// Network loading and cancellation are tested separately in web.test.mjs.
if(online)dbAudio.APDisconnect=ac.createBuffer(2,52993,22050);
stepAP17(.1);stepAP17(.2);
eq13(plays17,1);eq13(apAudio17.src.loop,true);eq13(apAudio17.src.buffer.length,52993);
acknowledge17();eq13(stops17,0);stepAP17(.5);eq13(stops17,0);eq13(apAudio17.src.loop,false);
stepAP17(1.61);eq13(stops17,1);eq13(apAudio17,null);
const originalClip18=online?dbAudio.APDisconnect:sampleBuffer('APDisconnect');
assert.equal(originalClip18.numberOfChannels,2);assert.equal(originalClip18.sampleRate,22050);
g.node='intro';g.ops.flying=true;disconnect17(false);
eq13(apAudio17.src.buffer,originalClip18);eq13(apAudio17.src.loop,false);eq13(apAudio17.gain.gain.value,apGain18());
popup='bench';stepAP17(.1);eq13(apAudio17,null);popup='';stepAP17(.1);eq13(apAudio17.src.buffer,originalClip18);
stepAP17(2.31);eq13(apAudio17,null);eq13(plays17,3);
ac=origAc17;delete dbAudio.APDisconnect;
tourOpen(1);beginDrill15('lsas');eq13(g.ops.apAlert17.fault,true);key15('KeyG');eq13(g.ops.apAlert17.ack,true);leaveDrill15();beginDrill15('free');toggleYoke15();eq13(g.ops.apAlert17.fault,false);leaveDrill15();home();
console.log('Flight backup, import validation, export round trips and restore passed');

// The aisle test uses the regular movement, rendered camera, projected
// target, E interaction and frame loop, without setting the avatar pose.
function runSteps18(n){for(let i=0;i<n;i++)frame(prev+33)}
start(false);g.ops.watch=true;g.san=77;save();key15('KeyM');eq13(popup,'stations');
action('seek:lavatory');runSteps18(110);
assert.ok(g.up&&!g.open);key15('KeyE');runSteps18(62);eq13(g.open,true);
key15('KeyR');runSteps18(170);assert.ok(abs(g.z-5.36)<.08,'could not reach the lavatory from the deck');
eq13(target15()?.id,'lavatory');key15('KeyE');runSteps18(32);eq13(popup,'station');eq13(selected,'lavatory');
action('sduty:hide18');runSteps18(86);eq13(g.aux.lock18.phase,2);eq13(lavSlide,0);
click15();runSteps18(185);eq13(g.aux.lock18.phase,3);assert.ok(lavLine18(g.aux.lock18).includes('马丁')||lavLine18(g.aux.lock18).includes('Martin'));
inputs.blur();eq13(popup,'pause');let time18=g.aux.lock18.t;runSteps18(95);eq13(g.aux.lock18.t,time18);key15('Escape');runSteps18(101);
eq13(g.aux.lock18.phase,4);eq13(g.san,81);assert.ok(postscript(0,{f:g.flags,tm:node().time,last:g.node}).includes(hearing12(g.flags)));key15('KeyF');runSteps18(55);assert.ok(!inLav18()&&g.up&&g.x>-.5);
key15('KeyN');eq13(popup,'dossier');key15('Escape');key15('KeyF');runSteps18(188);
assert.ok(!g.up&&g.node==='intro'&&!popup);key15('Enter');eq13(g.ops.flying,true);key15('Enter');eq13(g.ops.flying,false);
console.log('Interactive route from captain seat to lock and back, pause, dossier and manual takeover passed');
function lavTime18(n){
 for(let i=0;i<Math.round(n*20)&&inLav18()&&!popup;i++){if(!step13(.05))stepLav18(.05)}
}
function lavStart18(inside=false){
 loadScene13('bunk714');Object.assign(g,{up:true,x:inside?-1.21:0,z:5.37,open:true,san:72,level:1});door=1;
 if(inside){g.aux.lav=true;lavSlide=1}
 stationPanel(inside?'mirror':'lavatory');assert.ok(overlay.innerHTML.includes('sduty:hide18'));action('sduty:hide18');assert.ok(inLav18());eq13(popup,'');
}
function lavImport18(){return parseFlight17(JSON.stringify({format:'DeadFlight/17',flight:g}))}
lavStart18();lavTime18(.2);key15('KeyF');assert.ok(!inLav18());assert.ok(!has('lavDone18'));
lavStart18();lavTime18(2.5);eq13(g.aux.lock18.phase,2);eq13(lavSlide,0);
key15('KeyM');key15('KeyR');key15('KeyC');action('up');action('orbit');eq13(popup,'');eq13(orbit,null);eq13(g.up,true);
key15('KeyE');lavTime18(1.3);key15('Escape');eq13(popup,'pause');let paused18=g.aux.lock18.t;
step13(.4);eq13(g.aux.lock18.t,paused18);action('home');action('resume');eq13(g.aux.lock18.phase,3);
eq13(g.aux.lock18.t,paused18);eq13(lavSlide,0);assert.ok(g.x<-.8&&cam.p[0]===g.x);eq13(lavImport18().aux.lock18.mirror,true);
g.aux.lock18.t=-4;assert.throws(lavImport18);g.aux.lock18.t=paused18;
key15('KeyE');eq13(g.aux.lock18.mirror,false);lavTime18(8);assert.ok(has('lavQuiet18'));eq13(g.san,76);
assert.ok(g.ops.away>=11);assert.ok(manual12().includes('九秒')||manual12().includes('Nine seconds'));
action('lav18:voice');eq13(g.san,76);action('lav18:out');lavTime18(1.6);assert.ok(!inLav18());eq13(lavSlide,1);eq13(g.aux.lav,true);
stationPanel('mirror');assert.ok(!overlay.innerHTML.includes('sduty:hide18'));action('sduty:hide18');assert.ok(!inLav18());closeBox();
rewind(g.log.length-1);assert.ok(!has('lavDone18'));eq13(g.san,72);assert.ok(!inLav18());
let lang18=pref.en,soft18=pref.soft;pref.soft=true;pref.en=true;
lavStart18(true);lavTime18(2.6);action('lav18:turn');lavTime18(.8);key15('Digit1');assert.ok(has('lavKnock18'));eq13(g.san,68);assert.ok(manual12().includes('first person to knock'));eq13(lavImport18().aux.lock18.reply,'knock');
lavTime18(.8);assert.ok(cam.p[1]<.8);assert.ok(hearing12(g.flags).includes('tap'));assert.ok(special13('cd3').includes('−09 S'));
key15('KeyF');lavTime18(.32);start(true);lavTime18(1.6);assert.ok(!inLav18());assert.ok(g.x>-.5);
pref.soft=soft18;pref.en=lang18;lavStart18();lavTime18(3);key15('KeyE');key15('Digit2');eq13(g.san,62);assert.ok(g.ops.requested&&has('lavVoice18'));eq13(lavImport18().aux.lock18.reply,'voice');assert.ok(manual12().includes('04'));key15('KeyF');key15('KeyF');assert.ok(!inLav18());
lavStart18();lavTime18(2.6);key15('KeyF');lavTime18(1.6);assert.ok(!has('lavDone18'));eq13(g.san,72);
Object.assign(g,{x:-1.33,z:3.87});stationPanel('lavatory');action('sduty:hide18');lavTime18(.05);key15('KeyF');assert.ok(!inLav18()&&g.z<4.3);
lavStart18();lavTime18(4.5);cam.y=-PI/2;cam.a=0;lavTime18(.16);eq13(g.aux.lock18.phase,3);key15('KeyF');lavTime18(1.65);
g.ops.limit=8;stationPanel('lavatory');action('sduty:hide18');assert.ok(!inLav18());closeBox();
lavStart18();g.san=15;lavTime18(2.7);key15('KeyE');key15('Digit2');eq13(mode,'end');eq13(endingID,13);assert.ok(!inLav18());action('skipend');action('retry');eq13(mode,'play');eq13(g.san,72);assert.ok(!inLav18());
lavStart18();g.ops.watch=false;g.ops.away=149;lavTime18(3);eq13(g.ops.seat,'capt');key15('KeyF');lavTime18(1.7);assert.ok(!inLav18());eq13(g.ops.seat,'capt');
console.log('Lavatory lock, mirror, nine-second clock, three accounts, early exit, alarm exclusion, resume, EN, soft mode and rewind passed');

for(let id=0;id<ends.length;id++){
 loadScene13('intro');finish(id,true);
 for(let i=0;i<15;i++){
  endingTime=i*filmLength13/15;film13(.01);assert.ok(axes.flat().every(Number.isFinite),id);
 }
 film13(3);eq13(mode,'final');assert.ok(!stage.innerHTML.includes('undefined'),'ending '+id)
}
assert.equal(new Set(cuts13.map(c=>c.join('|'))).size,ends.length);
console.log('Replayed',ends.length,'endings,',new Set(cuts13.map(c=>c.join('|'))).size,'distinct three-shot sequences');
`,c)

// Count WebGL work on a repeatable ten-second walk. This checks geometry
// and texture traffic only. It does not estimate browser frame rate.
if(process.argv.includes('--walk')){
 let triangles=0,draws=0,bytes=0,uploads=0;
 const stats={
  drawArrays(type,first,n){assert.ok(n>=0&&first>=0&&n%3===0);draws++;triangles+=n/3},
  texSubImage2D(target,level,x,y,fmt,type,source){
   const t=c.dimensions19(source);
   assert.ok(t&&x+t.w<=1024&&y+t.h<=1024);bytes+=4*t.w*t.h;uploads++
  }
 };
 c.walkGL19=new Proxy(stats,{get:(t,k)=>k in t?t[k]:nil});
 // No canvas package is needed. Give each instrument a distinct DOM stub.
 c.document.createElement=kind=>kind==='canvas'?new Proxy({},{get:(o,k)=>k in o?o[k]:el}):el;
 vm.runInContext(`
  loadScene13('intro');resetInput();shift=orbit=null;
  gl=walkGL19;optics=null;pref.hd=true;fit();
  glassTiles19.clear();glassDirty19.length=0;
  globalThis.dimensions19=canvas=>[...glassTiles19.values()].find(t=>t.canvas===canvas);
  clock=1;g.pax=false;g.open=true;door=1;g.up=true;
  Object.assign(g,{x:0,z:1.6});cam=baseCam();cam.p=[0,1.592,1.6];
  for(let i=0;i<44;i++)g.log.push(snapshot('Test history'));
  dirty=true;refreshTex()
 `,c);
 bytes=uploads=0;
 vm.runInContext(`
  for(let i=0;i<600;i++){
   clock+=1/60;
   walk(0,(i%66<33?1:-1)*.016,1/60);
   cam.y=2*PI*i/200;refreshTex();render(cam,lighting());indicate()
  }
 `,c);
 const avg=Math.round(triangles/600);
 assert.ok(avg>30000&&avg<130000,'Check culling and deck visibility');
 assert.ok(uploads>=25&&bytes<11500000,'Check cockpit uploads');
 console.log('600-frame walk, no GPU timing:',avg,'triangles/frame,',Math.round(draws/600),'draws/frame,',uploads,'uploads,',bytes,'bytes')
}
