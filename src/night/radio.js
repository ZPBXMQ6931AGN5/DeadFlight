let opsPage13='';
function ob13(v,label,c='',off=false){return btn('ops13:'+v,T(label),c||'outline','',''+(off?'disabled':''))}
const stepBox13=(tag1,contents,style='')=>'<section class="box13 '+style+'"><h4>'+tag1+'</h4>'+contents+'</section>';
// Each command addresses one piece of equipment, including on touch screens.
const units15={
 radio:['U','无线电|Radio','VHF'],xpdr:['T','应答机|Transponder','ATC'],lever:['Y','推力手柄|Thrust','N1'],
 crew:['B','机组通话|Crew','INT'],fire:['Z','引擎灭火|Engine fire','FIRE'],oxygen:['O','应急供氧|Oxygen','OXY'],
 altitude:['P','高度保持|Altitude hold','FCP'],ra:['Q','避撞指令|Resolution advisory','TCAS'],food:['','配餐台|Galley','GAL']
};
function unitLink15(page,style='outline'){
 const [key,title,label]=units15[page];
 return btn('ops13:'+page,T(title)+kbd(key),style)
}
function taskUnit15(){
 let a=g.ops;
 if(g.node==='ra13')return 'ra';
 if(g.node==='srCross13'||g.node==='transfer13'&&a.sector&&!a.squawked)return 'xpdr';
 if(g.node==='vacancy13'&&!has('voidCall13'))return 'xpdr';
 if(['vacancy13','dispatch13','foot13'].includes(g.node)||a.warning>=2)return 'crew';
 if(g.node==='highPull'||g.node==='highSafe13')return 'altitude';
 if(a.fire)return a.engine[2]?'lever':'fire';
 if(cant13()&&!a.oxygen)return 'oxygen';
 return 'radio'
}
function inspectLink13(k){
 let links=[];
 if(k==='radio')links.push('radio');
 if(k==='crew'||k==='lin')links.push('crew');
 if(k==='oh'||k==='ead')links.push('fire','oxygen');
 if(k==='fcp')links.push('altitude');
 if(g.node==='ra13'&&['nd','ndR','pfd','pfdR'].includes(k))links.push('ra');
 if(k==='cd1'&&g.pax)links.push('xpdr');
 return links.map(key=>unitLink15(key)).join('')
}
function stationLinks13(k){
 if(k==='galley')return '';
 if(k==='rest')return ob13('rest','拉上帘子，长休九分钟|Draw curtain. Rest nine minutes','outline',!!g.aux.napped);
 if(k==='latch'&&!g.ops.sealed&&!g.ops.seat)return ob13('crew','查看门外的第四人|Interphone · fourth caller');
 return ''
}
function live13Text(){
 let a=g.ops,eta=Math.ceil(max(0,a.limit-a.elapsed));
 let r=[
  a.limit?'T−'+String(eta).padStart(2,'0')+' s':'',
  g.node==='ra13'?(raUp13()?'TCAS ↑ CLIMB':'TCAS ↓ DESCEND'):a.fire?'ENG 3 FIRE':cant13()&&!a.oxygen?'CABIN ALT':isX13()?'GPWS FAIL  /  NULL':'',
  a.hold||a.recover||a.stick||a.lowAlarm||a.engine.reduce((x,y)=>x+y,0)<90?displayNumber17(a.ias,999)+' KT　'+displayNumber17(a.alt,99999)+' FT　'+a.pitch.toFixed(1)+'°':'',
  carrier13()?'131.400　/　'+(has('signal13')?'04　✓':'●'.repeat(min(4,Math.floor(a.heard/2)))):'',
  a.seat?'04 · '+seatLabel13()+'　'+('▮'.repeat(a.warning))+(a.warning>=2?'　T−'+Math.ceil(max(0,18-a.rx))+' s':''):a.requested&&!a.dismissed&&!g.pax?e('04 请求开门　B','04 CALLING　B'):'' ,
  g.up&&g.z>2.9&&!g.pax?e('离舱 ','AWAY ')+Math.floor(a.away)+'s':''
 ].filter(Boolean);
 return r.join('　·　')
}
function paintStatus13(){
 let el=$('status13');if(!el)return;
 let a=g.ops,info=live13Text();
 el.hidden=inLav18()||mode!=='play'||a.flying||a.pio||hiddenUI&&!critical13()||!!orbit||!!trial||!info;
 let status=info+(carrier13()?'　SAN '+g.san:'');
 if(!el.hidden&&el.textContent!==status)el.textContent=status;
 el.className=critical13()?'alert13':'';
 if(popup==='ops'&&$('clock13'))$('clock13').textContent=(info?info+'　/　':'')+'SAN '+g.san;
 if($('data13'))$('data13').textContent=displayNumber17(a.ias,999)+' KT　　'+displayNumber17(a.alt,99999)+' FT　　'+a.pitch.toFixed(1)+'°';
 if($('gauge13'))$('gauge13').style.width=clamp((a.ias-135)/155)*100+'%';
 if($('ra13'))$('ra13').textContent='SR111　◇　'+(raUp13()?'−':'+')+pad(Math.ceil(11*clamp(1-a.elapsed/a.limit)))+'　　'+max(0,6.8*(1-a.elapsed/a.limit)).toFixed(1)+' NM';
 if($('liveProbe13'))$('liveProbe13').textContent=status
}
function back13(){
 let id=node().at;if(g.node==='highSafe13'&&g.ops.ias<228){notice(opHint13('op_speed'));return}
 if(['cargo13','fireSight','c2tear'].includes(g.node)&&g.ops.help&&(!g.ops.fire)&&(!cant13()||g.ops.oxygen))return shortcut13(0);
 if(deck13()&&!stationStops.includes(id)&&hitBy(id)?.zone==='deck'&&(!['lin','manifest'].includes(id)||g.up)){inspect(id,true);return}
 closeBox();guide()
}
function openOps13(page,keep=false){
 if(!g?.ops||mode!=='play'||trial||orbit||shift)return;
 if(!Object.hasOwn(units15,page)||g.ops.pio||g.ops.flying&&!['radio','xpdr','lever'].includes(page))return;
 if(!deck13()&&!['radio','crew','food'].includes(page)){notice(e('请回驾驶舱操作。','Return to the flight deck.'));return}
 if(page==='ra'&&g.node!=='ra13')return;
 const [,title,code]=units15[page];
 const panel=({radio:radioPanel13,xpdr:xpdrPanel15,lever:leverPanel15,crew:crewPanel13,fire:firePanel15,oxygen:oxygenPanel15,altitude:altitudePanel15,food:foodPanel13,ra:raPanel13})[page];
 const task=!g.ops.flying&&inBrief13()&&page!=='food'&&page!=='ra';
 let html='<div class="ops13 unit15 '+page+'15"><div class="strip13"><b id="clock13"></b>'+btn('pause',e('暂停','Pause'),'minor')+'</div>'+panel()+
 row((task?ob13('task',e('返回任务 · ','Return to ')+nameOf(node().at),'primary'):'')+btn('close',e('返回舱内','Close'),'outline'))+'</div>';
 modal('ops',code+'　/　'+T(title),html,page==='crew'||page==='ra',keep);opsPage13=page;paintStatus13()
}
function entry13(id,v,len,cmd,lab,num=true){
 return '<div class="field13"><input autocomplete="off" spellcheck="false" id="'+id+'" aria-label="'+lab+'" maxlength="'+len+'" inputmode="'+(num?'decimal':'text')+'" data-send="'+cmd+'" value="'+v+'">'+ob13(cmd,lab)+'</div>'
}
function radioPanel13(){
 let a=g.ops,act=active13(),stby=a.vhf[2-g.vhf],label=carrier13()?'04':act===guardFreq13?'GUARD':act===sector13()?'CENTRE':'VHF '+g.vhf;
 let cue=g.node==='transfer13'?(has('check13')?'VHF 1　'+sector13()+'　/　'+(a.sector?assign13():'ATC'):'<span>'+e('移交频率在检查单背面。','Turn over the checklist.')+'</span> '+btn('track:check',nameOf('check'),'minor')):isX13()?T(voice13(scenes.xDesk)):'';
 let link=stepBox13(call13()+'　/　'+label+'　·　MHz','<div class="digits13"><div><small>ACT</small>'+act+'</div>'+ob13('swap','⇄　交换|⇄ Swap','swap13')+'<div><small>STBY</small>'+stby+'</div></div>'+
 entry13('tune13',stby,7,'set','STBY')+row(ob13('v1','VHF 1',g.vhf===1?'on':'outline')+ob13('v2','VHF 2',g.vhf===2?'on':'outline')+ob13('guard','121.500　GUARD')+ob13('centre',has('check13')?sector13():'回原频|Restore'))+
 row(ob13('atc','呼叫管制|Call ATC','primary')+ob13('pan','PAN-PAN')+ob13('mayday','MAYDAY','danger13'))+
 '<p class="dim">'+e('118.000–136.975 · 25 kHz。预计有危险用 PAN-PAN，遇险需立即援助用 MAYDAY。','25 kHz. PAN-PAN for urgency. MAYDAY for distress.')+'</p>');
 return (cue?'<p class="note">'+cue+'</p>':'')+link+'<div class="ticker13" id="ticker13">'+tape13()+'</div>'+
 (g.node==='transfer13'&&a.sector&&!a.squawked?unitLink15('xpdr','primary'):'')
}
function xpdrPanel15(){
 let a=g.ops,sys=({'7500':'SECURITY','7600':'COM LOST','7700':'EMERGENCY'})[a.code]||'MODE S';
 let display='<div class="digits13"><div><small>ATC　1　／　'+sys+'</small>'+a.code.split('').join(' ')+'</div><div><small>TCAS</small>TA / RA</div></div>';
 let receipt=a.sector?'<p class="note">GANDER　·　SQ '+assign13()+(a.squawked?'　✓':'')+'</p>':'';
 let key=v=>btn('xpKey:'+v,v,'minor');
 return stepBox13(call13()+'　/　XPDR',display+receipt+entry13('xpdr13',a.code,4,'squawk',e('设定','Set'))+
 '<div class="keypad15">'+[0,1,2,3,4,5,6,7,'CLR','⌫'].map(key).join('')+'</div>'+
 row(ob13('7500','7500 · 非法干扰|7500 · Security')+ob13('7600','7600 · 通信失效|7600 · Comms')+ob13('7700','7700 · 遇险|7700 · Emergency'))+
 '<p class="dim">'+e('四位数字，限 0 至 7。所有通信仅在游戏内模拟。','Four digits, 0–7. Offline simulation.')+'</p>'+
 (g.pax?entry13('band13',a.call,5,'band','FLT ID',false)+'<small>SR + 3　/　'+e('仅变更腕带','Transit band only')+'</small>':'')+
 (a.atc.length?'<p class="note">'+T(a.atc[0][1])+'</p>':'')+
 (g.node==='vacancy13'&&has('voidCall13')?unitLink15('crew'):''))
}
function codeKey15(value){
 if(popup!=='ops'||opsPage13!=='xpdr')return;
 let field=$('xpdr13');
 if(value==='CLR')field.value='';
 else if(value==='⌫')field.value=field.value.slice(0,-1);
 else if(/^[0-7]$/.test(value))field.value=(field.value.length===4?'':field.value)+value
}
function tape13(){
 let a=g.ops;
 return a.atc.map(([f,v])=>'<div><b>'+f+'</b>　'+T(v)+'</div>').join('')||e('载波静默。','Carrier idle.')
}
function leverPanel15(){
 let a=g.ops,access=deck13(),power=stepBox13('01　/　THRUST　·　N1',a.engine.map((v,j)=>{
 let id=j+1,hot=j===2&&a.fire;
 return '<div class="thr13"><span class="'+(hot?'warn13':'')+'">ENG '+id+'　'+(hot?'FIRE':a.isolated[j]?'OFF':'')+'</span><b>'+v+'%</b>'+ob13('minus'+j,'−','minor',!access||a.isolated[j])+ob13('plus'+j,'+','minor',!access||a.isolated[j])+ob13('idle'+j,'慢车|IDLE','minor',!access||a.isolated[j])+'</div>'+
 '<div class="rail13"><i style="width:'+v+'%"></i></div>'
 }).join('')+row(ob13('sync','同步巡航|Sync cruise','outline',!access))+
 '<div class="tape13" id="data13"></div><div class="rail13"><i id="gauge13"></i></div>');
 return power+(a.fire?'<p class="warn13">'+e('三号火警。该路回慢车后，转入灭火面板。','Engine three fire. Set idle, then open fire controls.')+'</p>'+unitLink15('fire','danger13'):'')
}
function firePanel15(){
 const a=g.ops;
 return stepBox13('FIRE　/　EXT',a.engine.map((n,i)=>'<p class="'+(a.fire&&i===2?'warn13':'')+'">ENG '+(i+1)+'　　'+(a.isolated[i]?'ISOL':'N1　'+n+'%')+'　'+(i===2&&a.fire?'FIRE':'')+'</p>').join('')+
 (a.fire?row([1,2,3].map(n=>ob13('arm'+n,'ENG '+n,a.arm===n?'on':'minor')).join(''))+
 row(ob13('xfeed',a.arm?'隔离 '+a.arm+'|Isolate '+a.arm:'选择隔离|Isolate','outline',!a.arm)+ob13('bottle','灭火瓶 ×'+a.bottles+'|Discharge ×'+a.bottles,'danger13',!a.bottles))+
 '<p>'+e('先在推力手柄页回慢车。核对火警，选择、隔离、释放灭火瓶。','Set idle on the thrust panel. Match the warning, select, isolate and discharge.')+'</p>'+unitLink15('lever'):
 '<p>'+(has('usedBottle13')?'FIRE OUT':'TEST　/　NORMAL')+'　　'+a.bottles+' BTL</p>')+
 (g.node==='fireSight'?emergencyLink15():''))
}
function emergencyLink15(){
 return '<p>'+e('遇险回执','Distress receipt')+'　'+(g.ops.help?'✓':'—')+'</p>'+unitLink15('radio')
}
function oxygenPanel15(){
 const a=g.ops;
 return stepBox13('OXYGEN　/　CREW','<p>'+(cant13()?'CABIN ALT　⚠':'NORMAL')+'</p>'+ob13('oxy',a.oxygen?'供氧已接通|Oxygen on':'应急供氧|Oxygen','primary',!cant13()||a.oxygen)+(cant13()?emergencyLink15():''))
}
function altitudePanel15(){
 const a=g.ops,high=g.node==='highPull'||g.node==='highSafe13';
 return stepBox13('ALT HOLD　/　'+(high?'45000':g.pax?'33000':'35000'),'<div class="tape13" id="data13"></div><div class="rail13"><i id="gauge13"></i></div>'+
 (high?'<p>'+e('04 正在维持超限高度。速度下降使抬头更严重。交接、撤销、稳定后才能返回。','04 holds the false target. Falling speed increases pitch. Hand over, cancel, then stabilise.')+'</p>'+row(ob13('handover',a.release?'已交接|Handed over':'马丁接手|Hand over','outline',a.release)+ob13('cancel',a.hold?'撤销 04|Cancel 04':'已撤销|Cancelled','outline',!a.release||!a.hold)+ob13('level','恢复趋势|Stabilise','primary',a.hold||a.recover)):
 '<p>'+e('高度保持中。入座后按回车或单击操纵盘接管。','Holding altitude. Press Enter while seated for manual flight.')+'</p>'))
}
function seatLabel13(){return T(({jump:'观察员跳椅|JUMP',fo:'右座|F/O',lin:'替班位|RELIEF',capt:'左座|CAPT'})[g.ops.seat]||'—')}
function crewPanel13(){
 let a=g.ops,away=!!a.awayWho;
 let x=stepBox13('01　/　'+e('占用与交班','Roster'),'<p>'+e('机长','Captain')+'　'+(deck13()?'●':'○')+'　　'+e('马丁','Martin')+'　'+(a.awayWho==='fo'?'○':'●')+'　　'+e('林澈','Lin')+'　'+(a.awayWho==='lin'?'○':'●')+'</p>'+
 '<p>'+e('舱门','Door')+'　'+(a.sealed?'SEALED':g.open?'OPEN':g.bolt?'LOCK':'CLOSED')+'　／　04　'+seatLabel13()+'</p>'+
 (away?'<p class="note">'+e('门内的衣钩上还留着','Still on the hook · ')+T(hooked13())+'</p>':'')+
 row(ob13('lock',g.bolt?'解除门锁|Unlock':'关闭并上锁|Close and lock','outline',!deck13()||a.sealed||g.pax)+ob13('assign','确认有人值守|Confirm cover',a.watch?'on':'outline',!deck13()||away||echoSeat13()))+
 '<p class="dim">'+e('有回读才能放心短休。独处、未交接、告警未决都会增加离舱风险。','Confirm cover before resting. Absence, open faults and unconfirmed cover increase risk.')+'</p>');
 let y=stepBox13('02　/　INTERPHONE',a.seat?'<p class="warn13">'+e('04 正在','04 in ')+seatLabel13()+'　/　'+a.warning+' · 3</p><p>'+e('马丁把便笺扣在你膝盖上。「别转头。别搭话。它在替谁值班，就把那一格留空。」','Martin slips a note onto your knee. Don’t turn. Don’t reply. Leave the borrowed position blank.')+'</p>'+
 row(ob13('ignore','保持沉默，面向前方|Face front in silence','primary')+ob13('speak','问 04 的姓名|Ask its name')+ob13('stare','盯住 04|Watch 04')+ob13('axe','取下消防斧|Take the fire axe','danger13'))+
 (echoSeat13()?'<p>'+e('非法干扰回执 + 保持沉默，可注销冒用席位。','Security code and silence can void the stolen position.')+'</p>':''):
 '<p>'+e('门外　「腕带是 04。你们都在的话，我可以坐跳椅。少谁，我就坐谁的位置。」','“Band four. If all are present I’ll take the jump seat. Otherwise I’ll cover the vacancy.”')+'</p>'+
 row(ob13('admit','允许 04 进入|Admit 04','danger13',!deck13()||a.sealed||g.pax||g.bolt||a.dismissed)+ob13('deny','拒绝开门|Deny access','primary',!deck13()||g.pax)));
 return '<div class="twocol13">'+x+y+'</div>'+stepBox13('CVR　／　'+e('最近三条','Latest'),'<p>'+a.memo.slice(-3).map(([t,s])=>t+'　'+T(s)).join('\n')+'</p>')
}
function raPanel13(){
 let up=raUp13();
 return '<div class="twocol13">'+stepBox13('TCAS II　/　RA','<div class="radar13"><strong id="ra13"></strong><span>✈</span></div><h3 class="green13">'+(up?'↑ CLIMB, CLIMB':'↓ DESCEND, DESCEND')+'</h3><p class="warn13">'+e('第二管制席','SECOND ATC')+'　'+(up?'DESCEND':'CLIMB')+'</p>')+stepBox13('V/S　/　FX 071','<p>'+T(node().text)+'</p>'+row(node().opts.map(([s],i)=>ob13('ra'+i,s)).join('')) )+'</div>'
}
const menu13=[
 ['A · 原封燕麦饼|A · Sealed oatcakes','签领　01　／　包装日期是昨天。|01　/　Packed yesterday.'],
 ['B · 马丁的苦咖啡|B · Martin’s coffee','杯把上挂着他的名字。杯底用铅笔写着「还给我」。|His name on the handle. Return it, in pencil.'],
 ['C · 过境旅客的白水|C · Transit water','无姓名。杯底画了盏熄灭的灯。|No name. A dark lamp under the cup.'],
 ['D · 尚未供应的热餐|D · Unserved entrée','04　／　生产日期在明天。净重恰好等于你。|04　/　Packed tomorrow. Your exact weight.']
];
function foodPanel13(){
 return '<p>'+e('备餐员只承认昨天装上的食物。旅客喝完白水，请关掉手电，按 K 把面板灯调到最暗，再把杯子带到锁扣前。','The caterer recognises only yesterday’s stock. Transit passengers, finish your water. Torch off, K to dim panel, bring your cup to the latch.')+'</p><div class="twocol13">'+menu13.map(([t,d],j)=>stepBox13(T(t),'<p>'+T(d)+'</p>'+ob13('eat'+j,g.ops.ate.includes(j)?'已领取|Taken':'食用|Consume','outline',g.ops.ate.includes(j)))).join('')+'</div>'+ob13('galley','返回配餐台|Return to galley')
}
function radioCmd13(v){
 const a=g.ops,f=active13(),guard=f===guardFreq13,normal=f===sector13()||!has('filed13')&&f==='128.350',open=guard||normal;
 let reply=m=>{atc13(m);sound13('static',1.32)};
 function tune(f){a.vhf[g.vhf-1]=f;a.hiss=0;if(f===foldFreq13){reply('04　「再留八秒。我刚学会你不说话时的声音。」|04　“Eight more seconds. I learnt your silence.”');if(!pref.soft)playList(['captain'],true,false,-.45)}else reply(f===guardFreq13?'守听　121.500　／　发送呼号。|GUARD　121.500. Send callsign.':f===sector13()?'扇区就绪，等待联络。|CENTRE　Standing by.':'载波静默。|Carrier idle.')}
 if(v==='v1'||v==='v2'){g.vhf=+v[1];tune(active13());return}
 if(v==='guard'||v==='centre'){tune(v==='guard'?guardFreq13:has('check13')?sector13():'128.350');return}
 if(v==='swap'){let old=a.vhf[2-g.vhf];a.vhf[2-g.vhf]=f;tune(old);return}
 if(v==='set'){
   let raw=$('tune13').value.trim();if(/^\d{6}$/.test(raw))raw=raw.slice(0,3)+'.'+raw.slice(3);
   let khz=Math.round(Number(raw)*1000);
   if(!/^\d{3}(\.\d{1,3})?$/.test(raw)||khz<118000||khz>136975||khz%25){notice('118.000 – 136.975  /  +0.025 MHz');return false}
   a.vhf[2-g.vhf]=(khz/1000).toFixed(3);return
 }
 if(v==='band'&&g.pax){
  let x=$('band13').value.trim().toUpperCase();if(/^\d{3}$/.test(x))x='SR'+x;
  if(!/^SR\d{3}$/.test(x)){notice('SR + 3');return false}
  if(x==='SR139'){a.call=x;reply('过境登记通过　SR139。档案号不变。|TRANSIT SR139. Archive unchanged.')}
  else{cost13(3);reply('号码已占用。听三次，数一排。|Already occupied. Listen three times. Count a row.')}return
 }
 if(v==='squawk'||/^7[567]00$/.test(v)){
   let x=v==='squawk'?$('xpdr13').value.trim():v;
   if(!/^[0-7]{4}$/.test(x)){notice(e('四位八进制代码，限 0–7。','Four digits, 0–7 only.'));return false}
   a.code=x;a.squawked=a.sector&&x===assign13();
   if(x==='7500'&&echoSeat13()){flag13('voidCall13','地面拒收 04 的机组代码。|Ground rejects the fourth crew ID.');a.warning=1}
   if(x==='7700'&&a.mayday)a.help=true;
   if(x==='7600'&&g.node==='xDesk'&&guard)a.guard=true;
   reply(({'7500':'非法干扰　／　地面单独核对占用席。|Security　/　Ground verifies roster.','7600':'通信失效　／　米拉改用灯光回读。|Comms lost. Mira signals with lamps.','7700':'紧急代码　／　救援席正在守听。|Emergency code. Rescue standing by.'})[x]||'XPDR　'+x+(a.squawked?'　✓':''));return
 }
 if(carrier13()){cost13(4);reply('04　「你按下发话键之前，我就听见你松开了。」|04　“I heard you release the key before you pressed it.”');return}
 if(!open){reply('没有回读。检查当前扇区或守听频道。|No reply. Check sector or guard.');return}
 if(v==='pan'){a.pan=true;reply('PAN-PAN　／　米拉　保留未检查区域。我给你们留一部接收机。|PAN-PAN acknowledged. I’ll keep one receiver open.');return}
 if(v==='mayday'){
   a.mayday=true;a.help=a.code==='7700'||guard;
   reply(a.help?'MAYDAY　／　救援接引已确认。|MAYDAY received. Rescue standing by.':'MAYDAY　／　两架重码。游戏校验需 7700 或在 121.500 重发。|Duplicate track. Game check requires 7700 or repeat on guard.');return
 }
 if(guard){a.guard=true;reply(isX13()?'米拉　看不见你。但我看见天上有一只水杯。|MIRA　I can’t see you. I can see a cup in the sky.':'守听收到。请报告情况。|GUARD　Go ahead.');return}
 if(f===sector13()&&g.vhf===1&&has('check13')){
   a.sector=true;reply('甘德　应答机设 '+assign13()+'，请核对。|GANDER　Squawk '+assign13()+'. Confirm.')
 }else reply('米拉　「下一扇区在检查单背面，用一号台。」|MIRA　“Back of the checklist. Use VHF 1.”')
}

