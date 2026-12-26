let ac,bus,air,whiteNoise,lastBeat=0;
function audio(){
 if(!window.AudioContext)return;
 if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return}
 try{
 ac=new AudioContext();bus=ac.createGain();bus.connect(ac.destination);
 whiteNoise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);let samples=whiteNoise.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 gain()
 }catch{ac=null}
}
function gain(){mix13();if(!ac)return;bus.gain.setTargetAtTime(document.hidden?0:pref.volume/100,ac.currentTime,.07)}
function beep(f,t=.1,v=.11,w='sine',after=0,to=0){
 if(!ac||!pref.volume)return;
 let start=ac.currentTime+after,vol=ac.createGain(),o;
 if(w==='noise'){o=ac.createBufferSource();o.buffer=whiteNoise;let filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=f;o.connect(filter);filter.connect(vol)}
 else{o=ac.createOscillator();o.type=w;o.frequency.value=f;if(to)o.frequency.exponentialRampToValueAtTime(to,start+t);o.connect(vol)}
 vol.connect(bus);vol.gain.setValueAtTime(.0001,start);vol.gain.exponentialRampToValueAtTime(v,start+min(t*.21,.022));vol.gain.exponentialRampToValueAtTime(.0001,start+t);o.start(start);o.stop(start+t+.04)
}
function sound(k){
 if(k==='press')beep(1190,.061,.071,'triangle',0,301);
 if(k==='step'){beep(110,.21,.17,'sine',0,37);beep(671,.21,.19,'noise')}
 if(k==='latch'){beep(310,.35,.27,'noise');beep(89,.5,.14,'triangle',.12,48)}
 if(k==='good'||k==='chime'){beep(660,.55,.11);beep(k==='good'?988:440,.9,.09,'sine',.17)}
 if(k==='error'){beep(151,.43,.17,'triangle',0,98);beep(209,.39,.13,'triangle',.14,95)}
 if(k==='thunder'){beep(156,2.71,.78,'noise');beep(46,1.9,.14,'sine',.12,35)}
 if(k==='shock'){beep(750,1.8,.38,'noise');beep(284,1.2,.14,'triangle',0,38)}
 if(k==='tap')beep(307,.27,.12,'sine',0,170)
}
function ambient(){
  mix13()
}
