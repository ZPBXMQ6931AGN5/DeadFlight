// The supervisor's pouch is optional. Records travel with the flight, including on rewind.
function stationInit(){
 g.aux??={};g.aux.notes??={};g.aux.code??='';
 lavSlide=g.aux.lav?1:0;
 if(inLav18()&&g.up&&!g.pax)return;
 delete g.aux.lock18;
 if(g.open||g.pax)g.bolt=false;
 if(g.pax)[g.x,g.z]=memoryWalk(g.x,g.z,g.z,0);else if(g.up)[g.x,g.z]=compartmentWalk(g.x,g.z,g.z,0)
}
const cabinSeen=k=>!!g.aux?.notes?.[k],cabinKey=k=>k==='lavatory'?'mirror':k;
function pouchEvidence(){
 let seed=g.roll||0,items=['latch','rest','port'],sort=perm(seed+2).map(i=>items[i]),single=(Math.floor(seed/5)+2)%3,innerCount=seed%2+1,pair=[0,1,2].filter(i=>i!==single);
 let short=k=>T({latch:'门锁|LOCK',rest:'座席|SEAT',port:'舷窗|WINDOW'}[k]);
 let values={};items.forEach((k,i)=>{if(k==='port'){values[k]=windowDigits11(seed);return}let n=1+((seed*7+5*i)%9);values[k]=[n,1+(n+2+(seed+i)%5)%9]});
 let ans=sort.map((key,i)=>values[key][i===single?innerCount===1?0:1:innerCount===2?0:1]).join('');
 let showNumbers=k=>short(k)+'　'+e('内圈 ','IN ')+values[k][0]+'　/　'+e('外圈 ','OUT ')+values[k][1];
 let entries={
  entryL:e('交接顺序','Sequence')+'　'+sort.map(short).join(' → '),
  entryR:e('恰有 '+innerCount+' 处读内圈。','Read the inner digit exactly '+innerCount+(innerCount===1?' time.':' times.')),
  mirror:e('按交接顺序，第 '+(pair[0]+1)+' 处与第 '+(pair[1]+1)+' 处读同一圈。','Positions '+(pair[0]+1)+' and '+(pair[1]+1)+' in the sequence use the same ring.'),
  freightDoor:e('每处只取一个数，依照 L1 的顺序拼接。','Use one digit per location in the L1 sequence.'),
  latch:showNumbers('latch'),rest:showNumbers('rest'),port:showNumbers('port')
 };
 let fields=Object.keys(entries),found=fields.filter(cabinSeen).length;
 return {entries,fields,found,ans,pair,single,sort,innerCount,short}
}
function fieldLog(){
 let {entries,fields,found}=pouchEvidence();
 return '<div class="svcClues">'+tag(e('机务袋　/　留底','Crew pouch　/　Evidence')+'　'+found+' / 7')+fields.map(k=>'<div class="'+(cabinSeen(k)?'known':'')+'">'+(cabinSeen(k)?'✓  '+entries[k]:'○  '+nameOf(k))+'</div>').join('')+'</div>'
}
function openStations(){
 if(mode!=='play'||trial||orbit||popup==='warning')return;
 if(g.pax){notice(e('这些隔间已经变成了座位。','The compartments are seats now.'));return}
 let q=pouchEvidence(),sector=g.z<=2.8?'FD':g.z<7.41?'01—02':g.z<(loadZ[3]+loadZ[4])*.5?'03—04':g.z<(loadZ[6]+loadZ[7])*.5?'05—07':g.z<(loadZ[11]+loadZ[12])*.5?'08—12':'13C—14C';
 let cell=(k,code)=>btn('seek:'+k,'<b>'+code+'</b><span>'+nameOf(k)+(k==='lavatory'&&!has('lavDone18')?e(' · 反锁',' · Bolt'):'')+'</span><em>'+(cabinSeen(cabinKey(k))||k==='galley'&&has('wingproof')?'✓':'›')+'</em>','stopKey'+(k===objective714()?' want714':''));
 let deck='<div class="stationsMap">'+cell('latch','FD')+cell('entryL','L1')+cell('entryR','R1')+cell('lavatory','01')+cell('rest','02')+cell('galley','GAL')+cell('freightDoor','03L')+cell('port','06R')+'</div>';
 modal('stations',e('货机舱段图','Freighter deck plan'),tag('N671FX　/　'+sector+'　/　'+(g.bolt?'LOCKED':g.open?'OPEN':'CLOSED'))+
 '<p>'+e('点选位置自动引路，到达后按 E 或点击实物。经过驾驶舱门需亲自开门，再按 R 继续。再次按 M 可更换目标。','Pick a stop for directions. Press E or click the object on arrival. Open the flight deck door yourself, then press R. M changes stops.')+'</p><div class="stationFlex"><div><div class="svcWay">▲　'+e('机首','NOSE')+'</div>'+deck+'<div class="svcWay">▼　'+e('主货舱','MAIN DECK')+'</div></div><div>'+fieldLog()+
 '<p class="dim">'+(has('wingproof')?e('已查明第四次敲门的来源。','Fourth knock identified.'):e('支线「第四次敲门」　核查七处留底，到配餐台开启机务袋。解开后可在冰岛线补证。','Side case · The fourth knock. Gather seven traces and open the galley pouch for another appeal in Iceland.'))+'</p></div></div>'+
 row(btn('seek:task',I('aim')+e('回到剧情目标','Story objective'),'primary')+btn('close',e('返回','Back'))),true)
}
function seekStation(k){
 if(mode!=='play'||trial||g.pax||orbit||k!=='task'&&!stationStops.includes(k))return;
 stopGuide();tracking=k==='task'?'':k;closeBox();updateHUD();guide()
}
function rememberStation(k){
 if(!cabinSeen(k)){g.aux.notes[k]=true;sound('good');save()}
}
function stationName(){
 if(g.pax)return g.z<2.79?e('驾驶舱','Flight deck'):g.z<5.49?e('前登机区','Forward entry'):g.z<10.087?e('头等舱','First class'):g.z<20.997?e('商务舱','Business class'):g.z<45.457?e('经济舱','Economy'):e('后服务区','Aft galley');
 if(g.z<2.79)return e('驾驶舱','Flight deck');
 if(g.x>1.15&&abs(g.z-windowZ)<.88)return e('06 排　／　观察窗','Row 06　/　Window');
 return g.z<4.51?e('前登机区','Entry vestibule'):g.z<7.4?(g.x<-.73&&g.z<6.23?e('盥洗室','Lavatory'):e('前舱 · 随行员区','Forward crew area')):e('主货舱','Main deck')
}
function stationPanel(k){
 let a=g.aux,q=pouchEvidence(),label=nameOf(k),txt='',keys='',mark='',stamp='',back=()=>btn('close',e('返回舱内','Back inside'));
 if(k==='latch'){
  stamp=g.open?'OPEN':g.bolt?'LOCKED':'CLOSED';
  txt=g.open?e('门沿滑轨收在右侧。门打开时不能上锁。','Door stowed in the pocket. Close it to engage the lock.'):g.bolt?e('锁指示亮起。门后传来第四次敲门。按下通话键，只听见铅笔在纸上画圈。','Lock indicator on. A fourth knock. Press the interphone. A pencil is circling a number.'):e('舱门已合拢。夜航交接条写着「锁上后，才看得清内圈」。','The door is shut. The handover note reads “Lock before reading the inner ring.”');
  keys=btn('sduty:door',g.open?e('合上驾驶舱门','Close door'):e('开门','Open door'),'outline','',g.bolt?'disabled':'')+
   btn('sduty:bolt',g.bolt?e('解除门锁','Release lock'):e('锁上驾驶舱门','Lock door'),'primary','',g.open?'disabled':'')+
   (g.bolt?btn('sduty:talk',e('听门外通话','Listen outside')):'')
 }else if(k==='entryL'||k==='entryR'){
  let left=k==='entryL';stamp=(left?'L1':'R1')+'　/　FL350　/　SEALED';
  txt=left?e('登机门的机械指示停在关闭位。机长的行李牌挂在内侧，有人按接班先后，给三处地方编了号。','The entry door indicates closed. The captain’s luggage tag lists three handover stations in sequence.'):e('勤务门旁的第一排座垫上有一道扣带压痕。纸条写着「三个数分内外两圈，每个位置只读一圈。」','A belt has creased the first seat cushion by the service door. “Three places. Inner or outer. Read one ring per place.”');
  keys=btn('sduty:'+k,e('核对门位，取下纸条','Check indication and file note'),'primary')+btn('sduty:flight',e('检查舱门手柄','Inspect handle'))
 }else if(k==='lavatory'){
  stamp=a.lav?'OPEN':'CLOSED';
  txt=a.lav?e('隔间里很冷。可以走进去查看镜面，或在这里俯身检查。','It is cold inside. Walk in to inspect the mirror or lean in from here.'):e('水龙头滴了两声，门牌在「无人」和「使用中」之间晃动。把手上留着半枚湿指印。','Two drips from the tap. The sign rocks between vacant and occupied. Half a wet fingerprint marks the handle.');
  keys=btn('sduty:slide',a.lav?e('拉上移门','Close partition'):e('拉开移门','Slide door open'),'primary')+(a.lav?btn('sduty:lean',e('俯身看镜子','Examine mirror')):'')
 }else if(k==='mirror'){
  stamp='LAV　/　01';
  txt=cabinSeen('mirror')?e('你擦掉了水汽。字却留在镜子的另一面。','You wipe off the mist. The letters stay on the far side of the glass.'):e('镜中能看见你身后的门锁。有人从里面往玻璃上哈了一口气，写了几个反字。','In the glass you see the lock behind you. Someone breathes on the far side and writes backwards.');
  keys=btn('sduty:mirror',e('擦净镜面，抄下反字','Clear glass and copy writing'),'primary')+btn('sduty:exitlav',e('退回通道','Step outside'))
 }else if(k==='rest'){
  stamp='COURIER　/　02';
  txt=e('折好的毯子下面压着一本轮班簿。林澈本该在 01:30 休息，签退那栏却印着 01:11。后排的耳机还带着体温。','A log is pressed flat beneath the blanket. Lin was due for a break at 01:30. Someone signed him out at 01:11. The headset on the seat behind it is warm.');
  keys=btn('sduty:rest',e('翻看轮班簿','Read watch log'),'primary')+btn('sduty:nap',a.napped?e('已轮休','Break taken'):e('请林澈接班，闭眼两分钟','Brief rest with Lin on watch'),'outline','',a.napped?'disabled':'')
 }else if(k==='freightDoor'){
  stamp='MAIN DECK　/　CLOSED';
  txt=e('左侧主货舱门，内衬上横着一道旧磨痕。两盏绿灯旁边，纸轮停在 '+doorCount11()+'。黄签背面有一行铅笔字——「第四次敲门。」','Main deck cargo door. A scar runs across the lining. Both latch lights are green. The counter reads '+doorCount11()+'. On the back of the yellow tag, in pencil, “Fourth knock.”');
  keys=btn('sduty:freightDoor',e('核对指示灯和封签','Inspect indicators and seal'),'primary')+btn('sduty:flight',e('查看舱门状态','Door status'))
 }else if(k==='port'){
  stamp='STA　06　/　R';
  txt=e('06R。窗框左下角贴着两圈数字，按机务袋的顺序抄下。低头能看见三号发动机，往后看是右翼尖。','06R. The paired numbers below the pane belong to the pouch. Look down for engine three, then aft for the tip.');
  keys=btn('sduty:wing',e('贴近观察窗','Look through window'),'primary')
 }else if(k==='galley'){
  stamp='GAL　/　04';
  txt=has('wingproof')?e('机务袋里有第四次敲门的原带。门锁开关声和敲击声隔了九秒。米拉的原始备注写着「机上始终只有三个人。第四次是放了一遍录音。」\n她的字到这里就断了。袋子里有一粒还带体温的牙齿。','Inside is the fourth knock. It follows the lock by nine seconds. Mira wrote “Only three aboard. The fourth was a playback.”\nHer note ends there. A single tooth in the pouch is still warm.'):e('配餐台有三杯咖啡，四只留下咖啡渍的杯垫。机务袋上缝着三个转盘。\n核对七处留底，按登机门上的顺序各读一位。','Three coffees. Four stained coasters. The pouch has three wheels.\nCollect seven traces. Take one digit at each position in the entry door sequence.');
  if(!has('wingproof')){
   mark=fieldLog()+'<div class="pouchCode">'+(a.code||'').padEnd(3,'–').split('').join('　')+'</div>';
   keys='<div class="pouchKeys">'+['1','2','3','4','5','6','7','8','9','CLR','0','⌫'].map(n=>btn('pin:'+n,n,'minor')).join('')+'</div>'+
    btn('sduty:solve',e('开启机务袋','Open pouch')+'　'+q.found+'/7','primary','',q.found<7?'disabled':'');
   if(g.level===0&&q.found===7||a.failed>=2&&g.level===1)mark+='<p class="dim">'+e('镜子里成对的两处必须选出现两次的那一圈。','The pair in the mirror must use the ring that occurs twice.')+'</p>'
  }else mark='<div class="svcProof">'+e('✓　独立录音已归档　·　可用于冰岛复核','✓　Independent recording filed for Iceland review')+'</div>'
 }
 let z=cabinKey(k);if(cabinSeen(z)&&q.entries[z])mark+='<div class="svcProof">'+q.entries[z]+'</div>';
 if(k==='lavatory'||k==='mirror'){
  if(!has('lavDone18'))keys+=btn('sduty:hide18',e('把自己反锁在里面','Step in and lock yourself inside'));
  else txt+=e(' 门闩已经推不动了。内侧新添了九道划痕。',' The bolt sticks. Nine fresh notches run along its edge.');
 }
 keys+=stationLinks13(k);let tools=row(btn('stations',e('舱段图','Deck plan')+kbd('M'))+back());
 modal('station',label,(k==='galley'?row(ob13('food','打开餐车 · 领取餐食|Open the meal cart','primary')):'')+tag('FX 071　/　'+stamp)+stationCard714(k)+'<p>'+txt+'</p>'+(k==='galley'&&g.node==='bunk714'&&!has('wingproof')?'<details><summary>'+e('支线　／　第四次敲门','Optional　/　Fourth knock')+'</summary>'+mark+row(keys)+'</details>':mark+row(keys))+tools,false,popup==='station'&&selected===k);
 selected=k;save()
}
function stationDuty(v){
 if(popup!=='station'||g.pax)return;
 let k=selected,a=g.aux,q=pouchEvidence();
 if(v==='hide18'&&(k==='lavatory'||k==='mirror'))return lockIn18();
 if(v==='bolt'){
  if(g.open||g.ops.sealed)return;g.bolt=!g.bolt;sound('latch');dirty=true
 }else if(v==='door'){
  if(g.bolt||g.ops.sealed)return;closeBox();toggleDoor();return
 }else if(v==='talk'){
  if(!g.bolt)return;
  tapSequence([0,.42,.81,1.45],-.35);rememberStation('latch');collect714('latch')
 }else if(v==='slide'){
  if(g.x<-.53){notice(e('先退回中间通道','Step into the aisle first'));return}
  a.lav=!a.lav;sound('latch');save();closeBox();return
 }else if(v==='lean'&&a.lav){stationPanel('mirror');return}
 else if(v==='exitlav'){closeBox();walkTo(5.39,'lavatory');return}
 else if(v==='flight'){notice(e('巡航中　／　舱门保持关闭','Cruising　/　Door remains secured'));return}
 else if(v==='wing'){rememberStation('port');windowView();return}
 else if(v==='nap'&&!a.napped){handle13('nap');return}
 else if(v==='solve'&&q.found===7){
  if(a.code===q.ans){g.flags.wingproof=true;changeSan(7);sound('chime');notice(e('机务袋开启　SAN +7','Pouch open　SAN +7'))}
  else{a.failed=(a.failed||0)+1;a.code='';sound('error');notice(e('锁舌没有动。再看一次内外圈。','Still locked. Compare the rings again.'))}
 }else if(q.fields.includes(v)&&v===k){rememberStation(v);collect714(v)}
 stationPanel(k);updateHUD()
}
function pouchKey(k){
 if(popup!=='station'||selected!=='galley'||has('wingproof'))return;
 let a=g.aux;
 if(k==='CLR')a.code='';else if(k==='⌫')a.code=a.code.slice(0,-1);else if(a.code.length<3&&/^\d$/.test(k))a.code+=k;
 stationPanel('galley')
}

