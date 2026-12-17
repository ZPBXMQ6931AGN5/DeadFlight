const words={
 traffic:'TRAFFIC, TRAFFIC',clear:'CLEAR OF CONFLICT',climb:'CLIMB, CLIMB',descend:'DESCEND, DESCEND',monitor:'MONITOR VERTICAL SPEED',terrain:'TERRAIN, TERRAIN',pull:'PULL UP',sink:'SINK RATE',bank:'BANK ANGLE',glide:'GLIDESLOPE',five:'FIVE HUNDRED',fifty:'FIFTY',thirty:'THIRTY',ten:'TEN',
 echo:'［气声］CLEAR OF CONFLICT|[breath] CLEAR OF CONFLICT',count:'一、二、三、四。|One. Two. Three. Four.',captain:'机长，你把我留在这里了。|Captain, you left me here.',home:'回来吧。这里好冷。|Come back. It is cold.',behind:'别回头。|Do not turn around.'};
// Embedded stereo PCM from the project's simulator library. The five female TCAS clips are 24 kHz mono. Legacy story stems and BANK ANGLE are 16 kHz mono.
Object.assign(words,{
 Altitude:'ALTITUDE',APDisconnect:'AP DISCONNECT',CabinAltitude:'CABIN ALTITUDE',CargoFireTest:'CARGO FIRE TEST',DontSink:"DON’T SINK",
 ENG1Fire:'ENGINE 1 FIRE',ENG2Fire:'ENGINE 2 FIRE',ENG3Fire:'ENGINE 3 FIRE',EngFireTest:'ENGINE FIRE TEST',
 GlideslopeHard:'GLIDESLOPE · HARD',glide:'GLIDESLOPE · SOFT',LandingGear:'LANDING GEAR',Level3Tritone:'LEVEL 3 · TRITONE',
 Overspeed:'OVERSPEED',SlatOverspeed:'SLAT OVERSPEED',StabMotion:'STABILIZER MOTION',
 RadioApproachingMinimum:'APPROACHING MINIMUMS',RadioMinimums:'MINIMUMS',
 TimerCountdown:'TIMER',TooLowFlaps:'TOO LOW FLAPS',TooLowGear:'TOO LOW GEAR',TooLowTerrain:'TOO LOW TERRAIN'
});
for(let id in aircraftSamples)if(!words[id])words[id]=id.replace('Radio','').replace('TakeOff_','TAKEOFF · ').toUpperCase();
function channel(id){
 if(['echo','count','behind','captain','home'].includes(id))return 'MIC 04';
 if(['traffic','clear','climb','descend','monitor'].includes(id))return 'TCAS';
 if(aircraftSamples[id]?.[0].startsWith('Radio'))return 'RA';
 if(['terrain','pull','sink','bank','glide','GlideslopeHard','DontSink'].includes(id)||id.startsWith('TooLow'))return 'GPWS';
 if(id.startsWith('TakeOff_'))return 'T/O';
 if(id.includes('Fire'))return 'FIRE';
 return 'FWS'
}
function monoRate(id){return channel(id)==='TCAS'?24000:16000}
function clipTime(id){
 /* web */ return soundbank[id].duration;
 /* offline start */
 const meta=aircraftSamples[id];
 if(meta)return meta[3]/meta[2];
 let b=soundbank[id];return (b.length*.75-(b.endsWith('==')?2:b.endsWith('=')?1:0))/(monoRate(id)*2)
 /* end */
}
function subtitle(id){return T(words[id]||'')}
let dbAudio={},speaking=[],speechJobs=[],audibleAlarm=0,alarmUntil=0;
function warningState(kind){
 if(typeof g==='undefined'||!g)return false;
 return (audibleAlarm===kind&&clock<alarmUntil)||(kind===1&&g.node==='a4'&&mode==='play')||(kind===2&&g.node==='traffic'&&!g.solved&&mode==='play')
}
/* offline start */
function sampleBuffer(id){
 if(dbAudio[id])return dbAudio[id];
 const pcm=atob(soundbank[id]),[,ch,hz,frames]=aircraftSamples[id]||['',1,monoRate(id),pcm.length/2];
 const b=ac.createBuffer(ch,frames,hz);
 for(let n=0;n<ch;n++){
   let a=b.getChannelData(n);
   for(let i=0,k=n*2;i<frames;i++,k+=ch*2)a[i]=((pcm.charCodeAt(k)|(pcm.charCodeAt(k+1)<<8))<<16>>16)/32768
 }
 return dbAudio[id]=b
}
/* end */

function stopVoice(){
 audibleAlarm=0;dirty=true;for(let source of speaking)try{source.stop()}catch{}
 for(let j of speechJobs)clearTimeout(j);speaking=[];speechJobs=[];$('callout').hidden=true
}
function playList(ids,recorded=false,test=false,pan=0){
 stopVoice();
 let delay=0,startAt=ac?.currentTime||0;
 /* web */ const queue={group:speaking,tail:null,next:startAt};
 for(let id of ids){
  let ghost=channel(id)==='MIC 04',len=clipTime(id);
  if(ac&&pref.volume&&(pref.voice||test)&&(!ghost||(!pref.soft&&!quietScene)||test)){
   /* offline */ let src=ac.createBufferSource(),vol=ac.createGain();src.buffer=sampleBuffer(id);src.connect(vol);
   /* web */ let vol=ac.createGain();
   let isGhost=ghost&&!test;
   vol.gain.value=(isGhost?.32:recorded?.53:.64)*(pref.soft?.7:1)*(aircraftSamples[id]?.[4]??1);
   if(ac.createStereoPanner){
    let panner=ac.createStereoPanner();panner.pan.value=pan||(ghost?.73:recorded?-.19:0);vol.connect(panner);panner.connect(bus)
   }else vol.connect(bus);
   /* offline */ src.start(startAt+delay);speaking.push(src)
   /* web */ webPlay(vol,id,startAt+delay,queue,test,recorded);
  }
  const show=()=>{if((test&&popup==='bench')||(!pref.subs&&!test))return;let a=$('callout');a.hidden=false;a.textContent=(test?'TEST':recorded?'CVR':channel(id))+'  /  '+subtitle(id);a.className=ghost?'whisper':''};
  if(delay===0)show();else speechJobs.push(setTimeout(show,delay*1000));
  delay+=len+.11
 }
 if(!recorded){
  audibleAlarm=ids.some(i=>channel(i)==='GPWS')?1:ids.some(i=>['traffic','climb','descend'].includes(i))?2:0;
  alarmUntil=clock+delay;dirty=true
 }
 speechJobs.push(setTimeout(()=>{$('callout').hidden=true;audibleAlarm=0;dirty=true},delay*1000+580))
}
function audioBench(){
 let list=['GPWS','RA','FWS','FIRE','T/O','TCAS'].map(ch=>{
  let entries=Object.keys(soundbank).filter(id=>channel(id)===ch);
  if(ch==='RA')entries.sort((a,b)=>(+aircraftSamples[b][0].slice(5)||0)-(+aircraftSamples[a][0].slice(5)||0));
  let title={GPWS:'近地警告|Ground proximity',RA:'无线电高度|Radio altitude',FWS:'飞行告警|Flight warnings',FIRE:'火警与测试|Fire & tests','T/O':'起飞构型|Takeoff configuration',TCAS:'空中防撞|Traffic alerts'};return '<h3>'+ch+'　<small class="dim">'+T(title[ch])+'</small>'+'</h3><div class="samples">'+entries.map(id=>btn('try:'+id,I('play')+((ch==='RA'&&/^Radio[0-9]/.test(aircraftSamples[id][0]))?aircraftSamples[id][0].slice(5):subtitle(id)),'minor',subtitle(id)+' · '+clipTime(id).toFixed(2)+' s')).join('')+'</div>'
 }).join('');
 modal('bench',e('声响测试','Audio test'),tag('FX 071　/　MD-11F　·　AURAL TEST')+list+row(btn('prefs',e('返回设置','Settings'))+btn('close',e('完成','Done'),'primary')),true);
 const dialog=overlay.firstElementChild,head=dialog.querySelector('.head');
 dialog.classList.add('audioTest');
 head.lastElementChild.insertAdjacentHTML('beforebegin','<div class="audioCue"><span id="clipline" aria-live="polite">'+e('选择一条告警试听','Select a callout')+'</span>'+btn('stopSample',e('停止','Stop'),'minor')+'</div>')
}
function markSample(v){
 let el=$('clipline');if(!el)return;
 el.textContent=channel(v)+'  /  '+subtitle(v)+'　·　'+clipTime(v).toFixed(2)+' s';
 for(let b of overlay.querySelectorAll('.samples button'))b.classList.toggle('on',b.dataset.act==='try:'+v)
}

function cueNode(resume){
 if(resume)return;
 if(['linehold','a2','origin','underlay'].includes(g.node)&&!pref.soft){
 for(let j=0;j<5;j++){acoustic(1250,.11,.10,-.42,.08+j*.083);beep(253+j*6,.097,.037,'triangle',.08+j*.083,114)}acoustic(560,.4,.19,-.36,.47)}
 if(g.node==='d8'&&!pref.soft){
 let t=0;for(let n of [2,2,9]){for(let j=0;j<n;j++){beep(124,.18,.054,'sine',t,76);t+=.15}t+=.37}}
 if(onJob()&&!pref.soft&&g.node==='repeat714')tapSequence([0,.41,.82,1.43],-.55);
 let calls={fireLog:['Level3Tritone'],fireSight:['ENG3Fire'],c2tear:['CabinAltitude'],highPull:['Altitude'],d2echo:['APDisconnect'],watch714:['Level3Tritone'],speed714:['APDisconnect'],sink714:['Altitude'],traffic:['traffic'],drift:['monitor'],pitch:['bank'],a4:['terrain','pull'],b6:['glide'],c2:['sink'],d2:['monitor'],reply:['home'],ghost:['count']};
 if(calls[g.node]&&!['ghost','reply','a4'].includes(g.node))playList(calls[g.node]);
 
}
function replayConsole(k){
 const a={nd:'traffic',ndR:'clear',pfd:'terrain',pfdR:'pull',oh:'bank',radio:'monitor'};
 if(!a[k]||caseFor())return '';
 return '<div class="playStrip">'+btn('try:'+a[k],I('phones')+' TEST · '+subtitle(a[k]),'minor')+'</div>'
}
function acoustic(hz,dur,v,x,after=0){
 if(!ac||!pref.volume)return;
 let f=ac.createBiquadFilter(),s=ac.createBufferSource(),a=ac.createGain();s.buffer=whiteNoise;
 f.type='bandpass';f.frequency.value=hz;f.Q.value=2.3;s.connect(f);f.connect(a);
 if(ac.createStereoPanner){let p=ac.createStereoPanner();p.pan.value=x;a.connect(p);p.connect(bus)}else a.connect(bus);
 let t=ac.currentTime+after;a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v*(pref.soft?.4:1),t+.013);a.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.start(t);s.stop(t+dur+.016)
}
function tapSequence(times,pan=-.8){
 for(let [i,t] of times.entries()){
 acoustic(320+i*46,.34,.8,pan,t);acoustic(1400,.108,.29,pan,t);
 beep(131,.31,.19,'sine',t,61)
 }}
function penaltyCue(){
 if(!g.tries)return;
 if(!pref.safe&&!pref.soft&&g.tries%2===0)playList(['count'],false,false,.88);
 else tapSequence([0,.36],-.86)
}
function buttonClick(a){
 if(!a)return;
 if(a[0]==='i'){beep(433,.065,.075,'square',0,89);acoustic(1166,.088,.49,.17,.052)}
 else if(a.startsWith('hi')||a.startsWith('lo')){for(let i=0;i<3;i++)acoustic(2813,.043,.49,a.endsWith('1')?.3:-.58,.029*i)}
 else if(a==='ap'||a==='nav'){acoustic(1291,.159,.93,.06);beep(712,.122,.061,'triangle',.12,489)}
 else acoustic(2104,.061,.53,0)
}


