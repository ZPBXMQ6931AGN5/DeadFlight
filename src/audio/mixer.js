let ac,bus,bed,air,whiteNoise,lastBeat=0;
function audio(){
 if(!window.AudioContext)return;
 if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return}
 try{
 ac=new AudioContext();bus=ac.createGain();bus.connect(ac.destination);bed=ac.createGain();bed.connect(bus);
 let low=ac.createBiquadFilter();low.type='lowpass';low.frequency.value=495;low.connect(bed);
 whiteNoise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);let samples=whiteNoise.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 air=ac.createBufferSource();air.buffer=whiteNoise;air.loop=true;let a=ac.createGain();a.gain.value=.47;air.connect(a);a.connect(low);air.start();
 for(let hz of [42,54.7,55.16,81.8,109.9,165.74]){
 let o=ac.createOscillator(),v=ac.createGain();v.gain.value=.059;o.frequency.value=hz;o.type=hz<70?'sine':'triangle';o.connect(v);v.connect(bed);o.start()}
 gain()
 }catch{ac=null}
}
function gain(){if(!ac)return;bus.gain.setTargetAtTime(document.hidden?0:pref.volume/100,ac.currentTime,.07);bed.gain.setTargetAtTime(mode==='home'?.11:mode==='intro'?.37:g?.up&&g.z>2.78?.96:.67,ac.currentTime,.49)}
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
 if(clock-lastBeat>4.33){lastBeat=clock;let i=Math.floor(clock/4.33)%8,f=[110,130.813,98,82.407,110,116.54,87.3,73.42][i];beep(f,4.75,.066);beep(f*1.5,4.2,.038,'sine',.8);if(g.san<52){beep(f*2.05,3.7,.05,'sine',.33);beep(53,.55,.25);beep(53,.48,.23,'sine',.33)}}
}
