// Music, samples and one-shots use the same volume and visibility bus as GPWS.
const files13=/* NIGHT_MEDIA */null;
const pcm13=new Map(),streams13=new Map(),playing13=new Set();
let token13=0;
function readTrack13(id){
 if(!pcm13.has(id)){
  /* web start */
  pcm13.set(id,webDecode(files13[id]).catch(()=>{
   pcm13.delete(id);return null
  }));
  /* end */
  /* offline start */
  let raw=atob(files13[id]),data=new Uint8Array(raw.length);
  for(let j=0;j<raw.length;j++)data[j]=raw.charCodeAt(j);
  pcm13.set(id,ac.decodeAudioData(data.buffer).catch(()=>null))
  /* end */
 }
 return pcm13.get(id)
}
function spawn13(id,loop,v,ttl){
 let h={v,key:id,token:token13};playing13.add(h);
 readTrack13(id).then(buffer=>{
  if(!buffer||!playing13.has(h)||token13!==h.token){playing13.delete(h);return}
  let src=h.src=ac.createBufferSource(),amp=h.amp=ac.createGain();
  src.buffer=buffer;src.loop=loop;src.connect(amp);amp.connect(bus);
  amp.gain.value=loop?0:h.v;if(loop)amp.gain.setTargetAtTime(h.v,ac.currentTime,.32);
  src.onended=()=>{playing13.delete(h);amp.disconnect();src.disconnect()};
  src.start();
  if(ttl){amp.gain.setTargetAtTime(0,ac.currentTime+ttl,.085);src.stop(ac.currentTime+ttl+.5)}
 });return h
}
function sound13(id,v=.6,ttl=0){if(ac&&pref.volume&&files13[id])spawn13(id,false,v,ttl)}
function fade13(h){
 if(h.src){h.amp.gain.setTargetAtTime(0,ac.currentTime,.068);try{h.src.stop(ac.currentTime+.36)}catch{}}
 playing13.delete(h)
}
function stopNight13(){
 stopAP17();
 token13++;for(let item of playing13)fade13(item);streams13.clear()
}
function mix13(){
 if(!ac)return;
 const flight=mode==='end'||mode==='play'||mode==='tour';
 if(!flight||!pref.volume||document.hidden||popup==='pause'||popup==='drill'){
  if(streams13.size)stopNight13();return
 }
 let a=g?.ops||{},outside=!!orbit||mode==='play'&&(crossing17()?fx13.part===1:fx13?.t<3.4)||mode==='end'&&['sea','wing','fire','smoke','cargo','door','debris','xen','green','ownLight','tumble','wetMain','pitchHit','lastImpact'].includes(cuts13[endingID]?.[lastScene]),power=a.engine?.reduce((x,y)=>x+y,0)/300||0;
 let distress=!!(a.fire||a.limit||a.pio||a.excess>.5||a.seat||g?.san<40);
 let quiet=!!popup||audibleAlarm>0,world=mode==='play'&&isX13(),duck=inLav18()?.31:quiet?.48:1;
 let want={};
 if(pref.music){
  if(g?.pax||g?.node==='fold13'||mode==='end'&&[11,12,32,33,34,42].includes(endingID))want.transit=.43*duck;
  else want.score=(world?.58:mode==='end'?.43:distress?.34:.19)*duck
 }
 if(power>.01||outside)want[outside?'xban13':power>.86?'ban14':power<.43?'ban11':'ban13']=(outside?.31:g?.up?.17:.24)*duck;
 if(mode==='play'&&carrier13())want.carrier=.94;
 if(mode==='play'&&cant13())want.wind=a.oxygen?.19:.56;
 if(world)want.static=.33*duck;
 for(let [k,stream] of streams13)if(!want[k]){fade13(stream);streams13.delete(k)}
 for(let [k,v] of Object.entries(want)){
  if(!streams13.has(k))streams13.set(k,spawn13(k,true,v));
  let h=streams13.get(k);
  if(h.v!==v){h.v=v;if(h.amp)h.amp.gain.setTargetAtTime(v,ac.currentTime,.25)}
 }
}
function resetNight13(){if(crossing17()){stage.innerHTML='';hud.hidden=false}stopNight13();clearFX13();fx13=null;checkpoint13=statusTime13=0;opsPage13=''}

