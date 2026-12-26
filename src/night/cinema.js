// Each recorder has its own shot list. Cue real recordings at cuts, never on every frame.
let filmDamage13='',filmWater13=0,filmGear13=0,filmLength13=0,filmStrike13=false;
const cuts13=[
 ['approach','touch','wing'],['nose','approach','desk'],['latch','hold','sealed'],['radar','heel','sea'],
 ['wing','ice','touch'],['tail','radio','orbit'],['box','frost','hold'],['crew','touch','tail'],
 ['hold','green','orbit'],['radio','aisle','nose'],['seat','jump','rows'],['rows','shore','night'],
 ['band','reverse','band'],['desk','spin','sea'],['aisle','jump','latch'],['latch','reflection','box'],
 ['lamp','heel','sea'],['sealed','jump','sealed'],['fire','spin','sea'],['smoke','approach','touch'],
 ['desk','surge','sea'],['climb','stall','sea'],['climb','level','wing'],['door','debris','sea'],
 ['door','radio','touch'],['box','jump','box'],['xen','green','night'],['latch','touch','sealed'],
 ['sealed','hold','box'],['jump','reflection','dark'],['axe','spin','sea'],['meal','aisle','box'],
 ['band','rows','shore'],['reverse','band','reverse'],['xen','contract','green'],['xen','level','approach'],
 ['cargo','debris','sea'],['cargo','wing','touch'],['climb','heel','sea'],['dive','radar','sea'],
 ['axe','jump','nose'],['bunk','latch','reflection'],
 ['falseSea','ownLight','tumble'],['wetMain','pitchHit','lastImpact']
];
function startFilm13(id,replay){
 let flight=cuts13[id],hit=flight[2]==='sea';
 filmDamage13=({18:'fire',19:'smoke',23:g.ops.profile==='left'?'left':'right',24:g.ops.profile==='left'?'left':'right',36:'cargo',37:'cargo'})[id]||'';
 filmLength13=id===43?10.2:id===42?15:hit?12.3:[11,32,34,35].includes(id)?17.4:13.8+id%4*.57;
 filmWater13=filmGear13=0;filmStrike13=false;fx13=null;screen3.style.filter='';
 if(filmDamage13)startFX13(filmDamage13,!replay&&[19,24,37].includes(id));
 if([10,14,25,28,29,30,41].includes(id)&&!g.ops.seat)g.ops.seat='jump';
 if([10,14,29].includes(id)){g.pax=false;g.open=true;door=1}
 if(id===32)g.ops.call='SR139';
 if([11,12,32,33].includes(id)){g.pax=true;door=1;g.open=true}
 if(id===40)g.ops.seat='';
 if(id===42||id===43){g.pax=false;g.ops.seat='';door=0;g.ops.profile=id===42?'xen':''}
 if([2,6,8,15,17,25,26,27,28,31,41].includes(id))door=0;
 if(id===21||id===38)sound13('bastall',.72);
 if(id===30||id===40)sound13('shear',.83,1.45);
 dirty=true
}
function cutAudio13(id,shot,i){
 if(shot==='falseSea')sound13('carrier',.68,3.68);
 else if(shot==='ownLight'){sound13('static',.53,1.8);playList(['bank'])}
 else if(shot==='tumble')sound13('wind',.76,3.92);
 else if(shot==='wetMain')playList(['thirty','Radio20','ten']);
 else if(shot==='pitchHit')sound13('shear',.53,1.5);
 else if(shot==='lastImpact')playList(['sink']);
 else if(shot==='approach'||shot==='ice'){playList(['five','RadioApproachingMinimum']);sound13('bmgeardn',.51)}
 else if(shot==='touch')playList(['fifty','Radio40','thirty','Radio20','ten']);
 else if(shot==='fire')playList(['Level3Tritone','ENG3Fire']);
 else if(shot==='door'||shot==='cargo')playList(['CabinAltitude']);
 else if(shot==='sea')playList(['terrain','pull','pull']);
 else if(shot==='dive')playList(['Overspeed']);
 else if(shot==='spin'||shot==='heel'||shot==='surge')playList(['bank','sink']);
 else if(shot==='stall'||shot==='climb'&&id!==22){sound13('bastall',.7);playList(['StabMotion'])}
 else if(shot==='sealed'||shot==='latch')sound('latch');
 else if(shot==='band'||shot==='radio'||shot==='contract')sound13('static',.43,1.3);
 else if(shot==='green'||shot==='xen')sound13('carrier',.65,2.8);
 else if(shot==='jump'&&id!==40&&!pref.soft)playList(['behind'],true,false,-.79);
 else if(shot==='dark')sound13('shear',.76,2);
 else if(shot==='shore')sound13('wind',.14,2.4);
 else if(shot==='radar'&&id===3)playList(['traffic'])
}
function track13(name,x,id){
 const m=id%2?1:-1,h=(id%5-2)*.25,air=lens13,inside=(p,to,f=.96,bank=0)=>lens13(p,to,f,false,bank);
 const deck=(a=-.47,b=.52,pitch=.8,bank=0)=>inside([a,1.34,b],[.04,pitch,-.91],1.03,bank);
 const eye=[-.48,1.4,.442],aft=g.pax?aisleX:.03;
 if(id===42)return driftCam17(name,x);
 if(id===43)return runwayCam17(endingTime);
 switch(name){
 case 'approach':return inside([-.502,1.404+.059*x,.46],[-.48,1.193,-8.2],.961,-.024*sin(x*5));
 case 'touch':return air([m*(14+10*x),-5.05+.55*x,-6+23*x],[m*4.75,-3.67,1.84],.47,true,.025*sin(x*22)*x);
 case 'nose':return air([-18+14*x,2.3+2*x,-41+x*5],[0,1,-26],.56);
 case 'tail':return air([9-11*x,8-x,47-6*x],[.42,6.3,22],.695);
 case 'wing':return air([m*(28+9*x),3.1+5*x,15-22*x],[.1,-.9,-8.1],.733);
 case 'orbit':return orbitCamera(.5+x*.83+h,.09+x*.18,1.08);
 case 'ice':return air([2+33*x,1.1,-38],[2,1,-7],.73);
 case 'desk':return deck(-.5+x*.183,.51,.9-x*.33);
 case 'crew':return inside(eye,[.61,1.302,.365-.6*x],.926);
 case 'radio':case 'band':return inside([-.34,.94,.47+x*.28],[0,.48,.514],.73);
 case 'radar':return inside([-.484,1.33,.18-x*.18],[-.41,.884,-.57],.63,.082*x);
 case 'axe':return inside([-.263,1.42,1.385+x*.36],[-1.062,1.51,2.56],.715,x*.16);
 case 'jump':return inside([.201,1.413,.897+x*.425],slot13[g.ops.seat||'jump'],1.044,-.076*x);
 case 'reflection':return inside([-.312,1.38,1.7-x*.31],[.09,1.333,-.93],1.15,x*.076);
 case 'latch':return inside([.08,1.32,3.982-.48*x],[-.45,1.139,2.766],.741);
 case 'sealed':return inside([.146,1.363,1.251+x*.66],[.17,1.218,2.7],1.03);
 case 'box':case 'frost':return inside([.071,1.369-x*.228,11.74+x*.83],[-1.42,1.27,13.112],1.13);
 case 'hold':case 'aisle':return inside([aft,1.547,4.04+6.3*x],[aft,1.06,41],1.056);
 case 'bunk':return inside([.029,1.331-x*.33,4.87+x*.62],[1.61,1.29,5.619],1.144);
 case 'meal':return inside([-.18,1.411,6.316+.5*x],[1.57,.943,6.743],.95);
 case 'rows':case 'seat':return inside([m*aft,1.423,34.67+6.22*x],[m*aft,1.175,48.23],1.14);
 case 'reverse':return inside([-aisleX,1.51,26.818-5*x],[-aisleX,1.32,7],1.073,-.09*x);
 case 'shore':return air([m*12,3.5+x*4,-59-16*x],[0,.11,-5],.725);
 case 'night':return air([1,9+x*8,37+38*x],[0,1,0],.951);
 case 'green':return air([-38+4*x,7+8*x,27],[-.41,1,4],.936,true,-.23*x);
 case 'contract':return inside([-.192,1.28,.23+x*.28],[-.302,.652,-.31],.732);
 case 'xen':return shot13('xen',x*3.2);
 case 'fire':case 'smoke':case 'door':case 'cargo':return shot13(filmDamage13,x*3.27);
 case 'debris':return air([m*2+Math.sign(anchors13[filmDamage13][0])*(21+17*x),.08+x*6,10-x*17],anchors13[filmDamage13],.77,true,m*x*.47);
 case 'climb':return deck(-.43,.494,1.53+x*.89,-.052*x);
 case 'level':return deck(-.43,.49,1.921-.87*x,.223*(1-x));
 case 'stall':return deck(-.41,.52,2.37-x*x*2.55,-x*.92);
 case 'dive':return deck(-.47,.48,.952-.613*x,.495*x);
 case 'surge':return inside(eye,[-.32,1.04,-1.29],1.22);
 case 'spin':case 'heel':return inside(eye,[.01,1.056+.29*sin(x*6),-2],1.21,m*x*(name==='spin'?2.58:1.13));
 case 'sea':{
  let path=[
   [[m*(49-12*x),13+x*8,-27+23*x],[0,1,1],.94,.48-x*.87],
   [[m*(18+25*x),3+27*x,-39+46*x],[0,1.07,2],1.028,.51-x*.74],
   [[m*(34-18*x),38-21*x,36-4*x],[1,1,1],1.097,.04+.365*x],
   [[m*(4+28*x),8+19*x,-48+16*x],[0,.3,-12],.87,-.41+x*.64]
  ][id%4];
  return air(path[0],path[1],path[2],true,m*path[3])
 }
 default:return deck()
 }
}
function film13(dt){
 endingTime+=dt;
 const id=endingID,k=endingTime/filmLength13,time=k*3,i=min(2,Math.floor(time)),x=time-i,name=cuts13[id][i],soft=pref.soft||pref.low||quietScene;
 if(k>=1){finalCard();return}
 if(i!==lastScene){
  lastScene=i;cutAudio13(id,name,i);
  stage.innerHTML='<div class="cine"><div class="bar">'+tag(call13()+'　／　'+pad(id+1)+'　·　0'+(i+1)) +btn('skipend',e('跳过','Skip'))+'</div><p class="fade" style="margin:0 auto 6vh">'+T(ends[id][i+2])+'</p></div>'
 }
 if(fx13)fx13.t=endingTime;
 let land=ends[id][1]==='land',crash=name==='sea',water=crash||name==='shore';
 filmGear13=id===43?1:land&&['touch','ice','approach'].includes(name)?1:0;
 filmWater13=crash?clamp((x-.44)/.5):0;
 if(filmWater13>0&&!filmStrike13){filmStrike13=true;sound13('boom',.98);sound13('shear',.81);stopVoice()}
 if(id===43){
  const s=landing17(endingTime);
  if(s.age.some(d=>d>=0&&d<dt)){
   sound13('boom',[0,.32,.72,.98][s.contact],s.contact<3?.61:2.02);
   if(s.contact===3){stopVoice();sound13('shear',.79,1.92)}
  }
 }
 let c=track13(name,x,id);
 if(name==='surge'){
  c.flight15={pitch:(soft?4:6+17*x)*sin(x*16),bank:(soft?0:9*x)*sin(x*7)};
  Object.assign(g.ops,c.flight15,{flying:true});
  if(clock-lastTex>.096){dirty=true;refreshTex()}
 }
 let glow13=land?min(.97,.19+.77*k):name==='shore'?.411:.024,bank=soft?0:(name==='spin'?.33*x:0);
 let f={clock,flash:!soft&&crash?.45*Math.exp(-abs(x-.46)*39):0,torch:0,loss:0,dawn:glow13,phase:name==='approach'?.42+.57*x:0,alarm:['dive','spin','surge','heel','climb','fire','stall','dark'].includes(name)&&!land?.9:0,light:name==='dark'?.09:land?1.35:1,distort:bank};
 if(name==='green')f.light=.25;
 if(id===43){f.dawn=.44;f.light=1.2}
 if(soft&&id!==43)c.bank=0;
 let fade=clamp(min(x,1-x)*12);
 if(name==='dark'||name==='night')fade*=1-x;
 if(id===43)fade=(1-ramp17(8.58,9.76,endingTime))*clamp(endingTime*3);
 if(id===42&&i===2)fade*=1-ramp17(.63,1,x);
 if(crash&&filmWater13===1)fade=0;
 screen3.style.filter='brightness('+(fade*(name==='frost'?1.43:1))+')';
 render(c,f)
}
