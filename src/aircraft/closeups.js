const closeCameras=[
 [[-8.55,-2.12,-14.072],[-8.91,-2.662,-7.512],.738],
 [[-8.46,2.74,-39.95],[-.786,.293,-27.52],.531],
 [[-10.125,6.325,4.398],[0,6.199,21.102],.724],
 [[-13.08,-6.37,-4.8],[-2,-3.5,1.96],.67],
 [[-27.71,7.86,-6.236],[-14.221,.664,3.982],.883],
 [[-42.55,.32,-26.15],[0,.035,-26.15],.181],
 [[17.52,8.72,43.797],[0,5.411,23.544],.773],
 [[-30.356,2.285,7.142],[-25.42,2.208,11.76],.674],
 [[4.351,86.91,-292.47],[0,4.01,.935],.126],
 [[-37.44,5.693,17.28],[0,5.028,21.95],.526],
 [[-205,2.965,0],[0,2.965,0],.211],
 [[.002,.1,-109],[0,.18,-26.6],.104],
 [[5.66,-1.019,-7.81],[5.14,-1.26,-5.309],.697],
 ...[-1,1].map(side=>{
  const z=side<0?25.402-30.8:windowZ-26.778;
  return [[side*7.363,1.053,z-2.288],[side*portOuter,windowY-.281,z],.457]
 })
];
let gearMix=0,gearWanted=false;
const focalOrder=[0,12,2,6,9,8,10,11,7,1,3,4,5,13,14,15];
const shotName=['全机|Aircraft','一号发动机|Engine 1','风挡|Windshield','二号发动机|Engine 2','机腹|Underbody','主翼|Wing','机头侧面|Nose profile','尾翼与喷口|Tail cone','翼梢|Winglet','前上方|High front','垂尾与平尾|Empennage','正侧面|Broadside','机头正面|Head-on','着陆灯|Landing lights','左舷窗|Left pane','右舷窗|Right pane'];
function setShot(i){
 if(!orbit||orbit.window||!Number.isInteger(i)||i<0||i>closeCameras.length)return;
 if(orbit.pose===4&&orbit.autoGear){gearWanted=false;orbit.autoGear=false}
 orbit.pose=i;orbit.range=i?.968:1.06;orbit.auto=false;
 if(i===4&&!gearWanted)orbit.autoGear=true;

 if(i){let [p,b]=closeCameras[i-1],d=sub(p,b);orbit.y=atan2(d[0],-d[2]);orbit.a=atan2(d[1],hypot(d[0],d[2]));if(i===4)gearWanted=true}
 else{orbit.y=-.967;orbit.a=.063}
 updateHUD()
}
function photoPoint(step=1){
 if(!orbit||orbit.window)return;
 let order=g.pax?focalOrder.filter(i=>i<14):focalOrder,index=order.indexOf(orbit.pose||0);
 setShot(order[(index+order.length+step)%order.length])
}
function inspectPlane(){
 let [p,b,f]=closeCameras[orbit.pose-1],r=hypot(...sub(p,b));
 let {y,a}=orbit;let pos=add(b,mul([cos(a)*sin(y),sin(a),-cos(a)*cos(y)],r));
 let [u,v]=direction(pos,b);
 return {p:pos,y:u,a:v,bank:orbit.pose===9?-.022:0,f:clamp(orbit.range*f*max(1,(orbit.pose===12?1.13:orbit.pose===9?1.676:orbit.pose===11?1.682:1.124)*screen3.height/screen3.width),.038,2.28),external:true}
}


