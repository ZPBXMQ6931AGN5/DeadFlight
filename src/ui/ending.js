function finish(id,replay){
 stopNight13();orbit=null;hiddenUI=false;clearFX13();
 stopVoice();mode='end';resetTrial();shadeAt=null;$('echoHUD').hidden=true;endingID=id;endingTime=0;review=replay;reportFlight=replay?read('flightReport.'+id,null):saveFinding(id);closeBox();hud.hidden=true;screen3.hidden=false;$('shade').hidden=false;stage.style.overflow='hidden';if(!archive.includes(id)){archive.push(id);write('archive',archive)}
 let type=ends[id][1];
 /* web */ if(type==='land')warmAudio(['five','RadioApproachingMinimum','RadioMinimums','fifty','Radio40','thirty','Radio20','ten']);
 /* web */ if(type==='crash'&&!quietScene&&!pref.soft)warmAudio(['bank','sink','pull']);
 if(type==='cabin'||type==='memory'){g.pax=true;g.open=true;door=1}
 fear=0;gain();startFilm13(id,replay);lastScene=-1
}
let lastScene=-1;
function endingFrame(dt){film13(dt)}
function finalCard(){
 mode='final';clearFX13();stopNight13();stage.scrollTop=0;stopVoice();screen3.hidden=true;screen3.style.filter='';stage.style.overflow='hidden auto';
 let [title,key,...lines]=ends[endingID];if([26,34,35,42].includes(endingID))key='shore';if(key==='crash')key='memory';
 stage.innerHTML='<div class="filmArt '+key+'"></div><div class="final fade">'+tag('END '+pad(endingID+1)+'　／　'+archive.length+' OF '+ends.length)+'<h1>'+T(title)+'</h1><p>'+lines.map(T).join('\n')+'</p>'+postscript(endingID,reportFlight)+row((review?btn('gallery',e('结局档案','Endings'),'primary'):btn('retry',e('回到上个决定','Retry decision'),'primary')+btn('log',e('记录回溯','Rewind')))+btn('home',e('主菜单','Main menu')))+tribute12(false)+'</div>';if(key==='shore')stage.firstElementChild.innerHTML=shore10();if(key==='jet')showPlate(stage.firstElementChild,'KIX');gain()
}
