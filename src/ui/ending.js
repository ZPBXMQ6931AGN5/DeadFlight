function finish(id,replay){
 stopVoice();mode='end';resetTrial();shadeAt=null;$('echoHUD').hidden=true;endingID=id;endingTime=0;review=replay;reportFlight=replay?read('flightReport.'+id,null):saveFinding(id);closeBox();hud.hidden=true;screen3.hidden=false;$('shade').hidden=false;stage.style.overflow='hidden';if(!archive.includes(id)){archive.push(id);write('archive',archive)}
 let type=ends[id][1];
 /* web */ if(type==='land')warmAudio(['five','RadioApproachingMinimum','RadioMinimums','fifty','Radio40','thirty','Radio20','ten']);
 /* web */ if(type==='crash'&&!quietScene&&!pref.soft)warmAudio(['bank','sink','pull']);
 if(type==='cabin'||type==='memory'){g.pax=true;g.open=true;door=1}
 fear=0;gain();if(id>=18&&!quietScene&&!pref.soft){let a=({18:'ENG3Fire',20:'StabMotion',21:'Altitude',23:'CabinAltitude'})[id];if(a)playList([a])}if(id<18&&type==='crash'&&!quietScene&&!pref.soft)playList(['terrain','pull']);sound('chime');lastScene=-1
}
let lastScene=-1;
function endingFrame(dt){
 endingTime+=dt;let t=endingTime,o=ends[endingID],key=o[1],beat=Math.floor(t/4.3);
 if(beat>=3){finalCard();return}
 let mild=quietScene||pref.soft,land=key==='land',crash=key==='crash',cargo=['cases','cabin','memory'].includes(key),q=t/12.9;
 if(lastScene!==beat){lastScene=beat;stage.innerHTML='<div class="cine"><div class="bar">'+tag(key==='memory'?'IN MEMORIAM':'CVR　／　'+pad(endingID+1))+btn('skipend',e('跳过','Skip'))+'</div><p class="fade" style="margin-bottom:7vh">'+T(o[beat+2])+'</p></div>';if(crash&&beat===1&&!mild&&endingID<18){sound('shock');playList(['bank','sink','pull'])}if(land&&beat===1)playList(['five','RadioApproachingMinimum','RadioMinimums']);if(land&&beat===2){sound('latch');playList(['fifty','Radio40','thirty','Radio20','ten'])}}
 let c=baseCam(),fx=lighting();
 if(cargo){
 c={p:[g.pax?-aisleX:0,1.534,4+t*.93],y:PI+.17*sin(t*.54),a:-.09,f:1.043-q*.139};fx.alarm=key==='cases'?.17:.94;fx.light=1-.7*q;fx.loss=key==='cabin'&&!mild?.8:0
 }else{
 c.p=[-.29+.23*q,1.415+.074*q,.62-.43*q];c.y=.115*(1-q);c.a=-.256+.21*q;c.f=1.334-.48*q;
 if(land){fx.dawn=.81+q*.19;fx.phase=clamp(q*1.57)}
 if(crash){fx.distort=q*q*(mild||pref.low?.12:1.12);c.a+=.13*q;fx.alarm=q;fx.light=1-.99*q}
 }
 if((land||key==='jet'||crash)&&beat===0&&!g.pax){
  c=orbitCamera(-.74-(pref.low?0:t*.126),.089,.981);fx.phase=0
 }
 if(endingID===26&&beat>0){c={p:[0,1.507,27.165+q*14.23],y:PI+.042*sin(t),a:.027,f:1.03+q*.15};fx.alarm=0;fx.light=.653;fx.distort=pref.low?0:.038}
 if(endingID===18&&beat===0){c=orbitCamera(1.178,-.054,.725);fx.alarm=.32}
 if(endingID===20&&!mild&&!pref.low)c.a+=.054*sin(t*2.85);
 let fade=1-clamp((t-10.3)/2.55);screen3.style.filter=(mild&&['cabin','crash'].includes(key)?'blur(20px) ':'')+'brightness('+fade+')';render(c,fx)
}
function finalCard(){
 mode='final';stage.scrollTop=0;stopVoice();screen3.hidden=true;screen3.style.filter='';stage.style.overflow='hidden auto';
 let [title,key,...lines]=ends[endingID];if(endingID===26)key='shore';if(key==='crash')key='memory';
 stage.innerHTML='<div class="filmArt '+key+'"></div><div class="final fade">'+tag('END '+pad(endingID+1)+'　／　'+archive.length+' OF '+ends.length)+'<h1>'+T(title)+'</h1><p>'+lines.map(T).join('\n')+'</p>'+postscript(endingID,reportFlight)+row((review?btn('gallery',e('结局档案','Endings'),'primary'):btn('retry',e('回到上个决定','Retry decision'),'primary')+btn('log',e('记录回溯','Rewind')))+btn('home',e('主菜单','Main menu')))+tribute12(false)+'</div>';if(key==='shore')stage.firstElementChild.innerHTML=shore10();if(key==='jet')showPlate(stage.firstElementChild,'KIX');gain()
}
