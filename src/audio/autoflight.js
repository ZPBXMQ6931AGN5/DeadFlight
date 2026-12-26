// Every AP disconnect uses the complete user-supplied stereo recording.
// Run outside the callout queue so GPWS/TCAS cannot replace or restart it.
// Only unacknowledged failures repeat. Pause keeps the position in the clip.
const apGain18=()=>.83*aircraftSamples.APDisconnect[4];
let apAudio17=null;
/* web start */
// Keep load state out of saves. A later alert can retry a failed request.
// Playback always starts in stepAP17, never in a stale Promise callback.
let apRequest=null,apFailed=null;
/* end */
function displayNumber17(v,high){return Number.isFinite(v)?clamp(Math.round(v),0,high):0}
function apOff17(){
 const a=g.ops;
 return !!(a.flying||a.pio||g.node==='speed714'||(g.node==='highPull'||g.node==='highSafe13')&&a.release)
}
function stopAP17(){
 const old=apAudio17;apAudio17=null;$('ack17').hidden=true;
 if(!old)return;
 const now=ac.currentTime;
 old.gain.gain.setTargetAtTime(0,now,.008);
 try{old.src.stop(now+.045)}catch{}
}
function disconnect17(fault){
 if(g.ops.apAlert17)return;
 // On a planned handover the right seat acknowledges the first complete burst.
 if(fault)hiddenUI=false;
 g.ops.apAlert17={fault,age:0,ack:!fault};dirty=true;stepAP17(0)
}
function acknowledge17(){
 const alert=g.ops.apAlert17;if(!alert)return;
 alert.ack=true;stepAP17(0)
}
function stepAP17(dt){
 const a=g.ops,w=a.apAlert17;
 if(!w){if(apAudio17)stopAP17();return}
 if(['pause','drill','bench','prefs','how'].includes(popup)||document.hidden){stopAP17();return}
 const length=clipTime('APDisconnect');
 /* web start */
 if(ac&&pref.voice&&pref.volume&&apOff17()&&!dbAudio.APDisconnect&&w!==apFailed){
  if(apRequest!==w){
   apRequest=w;
   webClip('APDisconnect').catch(()=>{if(apRequest===w)apFailed=w})
  }
  dt=0
 }
 /* end */
 w.age+=dt;
 if(!apOff17()||w.ack&&w.age>=length){
  a.apAlert17=null;stopAP17();dirty=true;return
 }
 const b=$('ack17');b.hidden=!!w.ack;
 if(!w.ack){
  const line=e('AP OFF　确认 G','AP OFF　ACK G');
  if(b.textContent!==line)b.textContent=line
 }
 if(!pref.voice||!pref.volume||!ac){
  if(apAudio17){stopAP17();b.hidden=!!w.ack}return
 }
 if(apAudio17){
  if(w.ack)apAudio17.src.loop=false;
  return
 }
 /* web */ if(!dbAudio.APDisconnect)return;
 const src=ac.createBufferSource(),gain=ac.createGain(),now=ac.currentTime;
 /* web */ src.buffer=dbAudio.APDisconnect;
 /* offline */ src.buffer=sampleBuffer('APDisconnect');
 src.loop=!w.ack;
 src.connect(gain);gain.connect(bus);gain.gain.value=apGain18();
 src.onended=()=>{src.disconnect();gain.disconnect()};
 src.start(now,max(0,w.age-dt)%length);apAudio17={src,gain}
}
