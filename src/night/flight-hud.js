function deckButtons15(){
 const a=g.ops,deck=deck13();
 const transfer=!g.up&&a.seat!=='capt'&&!a.limit&&!a.hold&&!a.recover&&!isX13();
 let buttons=transfer?btn('fly15',e('操纵盘','Yoke')+kbd('↵'),'helm15'):'';
 if(a.limit||a.recover)buttons+=unitLink15(taskUnit15(),'danger13');
 for(let key of ['radio','xpdr','lever','crew']){
  if(!deck&&(key==='xpdr'||key==='lever')||(a.limit||a.recover)&&taskUnit15()===key)continue;
  let [hot,title,label]=units15[key];
  buttons+=btn('ops13:'+key,e(({radio:'电台',xpdr:'应答机',lever:'推力',crew:'机组'})[key],key==='xpdr'?'XPDR':label)+kbd(hot),'')
 }
 return buttons
}
function flightHud15(){
 const a=g.ops,m=a.pio;
 hud.className='flying15'+(hiddenUI?' clean':'');
 $('pilot15').hidden=false;
 $('guide').innerHTML='';
 $('status13').hidden=$('pointer').hidden=$('aim').hidden=true;
 $('story').innerHTML='<div class="row" id="pilotTitle15"></div><div id="pilotNote15"></div>';
 $('pilot15').innerHTML='<div class="strip15"><span id="mode15"></span><span id="airspeed15"></span></div>'+
 '<div class="strip15"><strong id="pitch15"></strong><strong id="roll15"></strong><b id="g15"></b></div>'+
 (m?'<canvas id="pen15" width="650" height="148"></canvas><div class="strip15 legend15"><span>θ　'+e('机头','PITCH')+'</span><span>'+e('左座','YOKE')+'</span><span>04　+0.46 s</span></div>':'')+
 '<div class="input15"><span>W</span><div class="axis15"><i id="rod15"></i></div><span>S</span></div>'+
 '<div class="input15"><span>A</span><div class="axis15"><i id="bank15"></i></div><span>D</span></div>';
 $('actions').innerHTML=(!m&&!drill15?unitLink15('lever')+unitLink15('radio')+unitLink15('xpdr'):'')+btn('fly15',(a.flying?m?e('松手','Release'):e('交还','Hand back'):e('立即接管','Take control'))+kbd('↵'),'helm15')+btn('centre15',e('看前方','Forward')+kbd('Space'),'')+btn(drill15?'drillPause':'pause',I('pause')+e('暂停','Pause'),'');
 foldActions17();
 $('top').innerHTML='<span class="inline mono">'+I('logo')+call13()+'</span>'+tag(m?'LSAS　/　04':'MANUAL')+tag(node().time+' UTC')+btn('log',e('记录','Log')+kbd('J'),'minor')+icon('how','help','操作指南|Controls');
 if(drill15)$('top').innerHTML=tag(e('练习','PRACTICE')+'　/　'+(m?'LSAS':'MD-11'))+btn('againDrill',e('重置','Reset'),'minor')+btn('otherDrill',m?e('自由手飞','Free flight'):e('震荡练习','LSAS'),'minor')+btn('exitDrill',e('退出练习','Exit'),'minor');
 lastMessage='!';screen3.style.cursor='';drawFlight15()
}
function trace15(canvas,trace){
 if(!canvas||!trace)return;
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 c.clearRect(0,0,w,h);
 const path=(color,wide,make)=>{c.lineWidth=wide;c.strokeStyle=color;c.beginPath();make();c.stroke()};
 path('#324454',1,()=>{
  for(let i=0;i<=8;i++){c.moveTo(i*w/8,0);c.lineTo(i*w/8,h)}
  for(let i=1;i<=5;i++){c.moveTo(0,i*h/6);c.lineTo(w,i*h/6)}
 });
 for(const k of [2,1,0]){
  path(['#f7f7e2','#62dabd','#ff985c'][k],k?3:4,()=>{
   for(let i=0;i<trace.length;i++){
    let x=canvas.id==='paper15'?i*(w-2)/(trace.length-1)+1:w-(trace.length-i)*w/84,y=h*(k?.795:.38)-clamp(trace[i][k]/(k?1:14),-1,1)*h*(k?.149:.34);
    if(i)c.lineTo(x,y);else c.moveTo(x,y)
   }
  })
 }
}
function drawFlight15(){
 const a=g.ops,m=a.pio;
 if(!$('mode15'))return;
 const put=(id,v)=>{let el=$(id);if(el&&el.textContent!==v)el.textContent=v};
 const sign=n=>(n>=.05?'+':'')+n.toFixed(1)+'°';
 put('mode15',a.flying?'MANUAL':m?'LSAS 04':'AP '+g.ap);
 put('airspeed15',displayNumber17(a.ias,999)+' KT　 '+displayNumber17(a.alt,99999)+' FT');
 put('pitch15','PIT '+sign(a.pitch));put('roll15','BNK '+sign(a.bank));put('g15',a.loadG.toFixed(2)+' G');
 $('rod15').style.left=50+49*a.elevator+'%';$('bank15').style.left=50+49*a.aileron+'%';
 const keys=e('W 压低　S 拉起　A / D 横滚　鼠标环顾','W down　S up　A / D bank　Mouse look');
 let title=keys,note=e('松键回中。飞机仍保留惯性。按回车交还操纵。','Release to centre the yoke. The aircraft retains momentum. Enter hands back.');
 if(!m&&!a.flying){
  title=e('回车、X 或单击操纵盘接管','Enter, X or click the yoke to fly');
  note=e('W / S 俯仰　A / D 横滚。按空格看前方。练习不会写入航班存档。','W / S pitch, A / D bank. Space looks forward. Practice does not affect your save.')
 }
 if(m){
  trace15($('pen15'),m.trace);
  const wait=m.wait.toFixed(1);
  title=!a.flying?e('LSAS 污染　回车 / X 接管','LSAS contaminated　Enter / X to fly')+'　+'+wait+' s':keys;
  note=!a.flying?e('余工　「它把你上一笔接回了增稳通道。再等下去，下一道弧会更深。」','YU　“Your last input is feeding back into LSAS. Each arc will grow.”'):
   m.phase===0?e('马丁　「我松手了。橙色那支笔还在动。」','MARTIN　“Hands off. The amber pen is moving.”'):
   m.phase===1?e('04　「跟住我。反过来，再反过来。」','04　“Follow me. Reverse. Reverse again.”'):
   abs(m.bias)>=.57?(m.bias>0?e('零点偏高。短按 W 压低后松手，看白线回落。','False neutral high. Tap W, release and watch the white trace.'):e('零点偏低。短按 S 拉起后松手，看白线回升。','False neutral low. Tap S, release and watch the white trace.')):
   abs(a.bank)>=3.2?(a.bank>0?e('右机翼偏低。轻点 A，留意横滚惯性。','Right wing low. Tap A, then allow for roll inertia.'):e('左机翼偏低。轻点 D，留意横滚惯性。','Left wing low. Tap D, then allow for roll inertia.')):
   e('保持接管，减小修正，让白线稳定三秒。','Stay on the controls. Ease the corrections. Settle the white trace for three seconds.')+'　'+m.steady.toFixed(1)+' / 3 s';
  if(m.phase>=2&&a.flying)title='LSAS　/　04　　'+e('偏差 ','BIAS ')+(m.bias>=0?'+':'')+Math.round(m.bias*100)+'%'+'　　T−'+max(0,Math.ceil(32*level13()-m.seconds))
 }else if(a.excess>.12){title='⚠　'+(abs(a.bank)>53?'BANK ANGLE':a.pitch>0||a.ias<163?'LOW SPEED':'DIVE');note=e('姿态超限。回车交还，或及时修正。','Outside limits. Correct now or press Enter to hand back.')}
 if(a.flying&&(abs(cam.a)>.88||abs(wrap(cam.y))>1.1))title=e('空格　看前方','Space　Forward view')+'　·　'+title;
 put('pilotTitle15',title);put('pilotNote15',note);
 $('pilot15').classList.toggle('caution15',a.excess>.12||!!m&&(!a.flying||m.gain>1))
}
