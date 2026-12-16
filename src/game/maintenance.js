// One airframe history. Loading, replaying and rewinding do not consume another cycle.
function aircraft714(){
 return read('airframe.05',{cycle:0,wear:[59,63,42],receipts:[],last:'',rev:0})
}
function bind714(){
 if(!g.job){
  let h=aircraft714();
  g.job={uid:String(Date.now())+'-'+g.roll,cycle:h.cycle+1,rev:h.rev,wear:h.wear.slice(),tick:{},notes:[],heard:false,lamps:0}
 }
}
function log714(key,delta,message){
 let j=g.job;if(!j||j.tick[key])return;
 j.tick[key]=true;j.wear=j.wear.map((n,i)=>clamp(n+delta[i],0,100));
 j.notes.push([node().time,message]);dirty=true
}
function commit714(){
 let j=g.job,h=aircraft714();
 if(!j||!j.tick.watch714||h.last===j.uid||j.cycle<=h.cycle||h.rev!==j.rev)return;
 h.cycle=j.cycle;h.wear=j.wear.slice();h.last=j.uid;
 h.receipts.unshift(['#'+pad(h.cycle)+'　'+node().time+' Z',has('signed714')?'G 代发完工单，未领用备件|Completion filed by G, no parts issued':has('reopened714')?'重复报障，恢复原件|Recurrent fault. Original restored':has('muted714')?'已消音，待复查|Acknowledged. Inspection pending':'试验架信号异常，待复查|Abnormal test rack. Inspection pending']);
 h.receipts.length=min(5,h.receipts.length);write('airframe.05',h)
}
function event714(){
 let j=g.job;if(!j||g.pax)return;
 let entries={
  watch714:[[4,1,0],'试验架 K4 自动报门开。三个通道共用同一插页。|Test rack door alert. Three channels share one insert.'],
  sink714:[[0,2,1],'高度趋势无人复述。|Altitude trend unacknowledged.'],
  latch714:[[0,0,1],'马丁读回监控任务。门锁本地录音可保留九秒。|Martin reads back the watch. Local tape holds nine seconds.'],
  seal:[[has('muted714')?7:2,0,1],has('muted714')?'告警已消音。无更换记录。|Alert cleared. No replacement logged.':!j.heard?'714 挂起，门锁录音缺失。|714 open. Local tape missing.':'714 挂起，录音交余工。|Open item. Audio retained for Yu.'],
  bio:[[1,0,1],'黄签重合，纸轮与电子记录相差 '+sealJob(g.roll).extra+' 次。|Mechanical and electronic counts differ by '+sealJob(g.roll).extra+'.'],
  aftlog:[[0,1,1],'第 '+lights714(g.roll).dark+' 帧无光。底片仍被称重。|No light in frame '+lights714(g.roll).dark+'. An image was still weighed.'],
  reply:[[1,1,1],has('bite714')?'领餐条已归档，揭出原工单。|Ticket filed. Original work order exposed.':'林澈保留了领餐条。|Meal ticket stays with Lin.'],
  drift:[[1,4,1],'进入冰晶区。数据记录支路进入比对状态。|Ice crystals. Independent data comparison armed.'],
  repeat714:[[3,1,2],'相同故障再现。记录缓冲区沿用旧签名。|Repeat alert. Recorder buffer reused a signature.'],
  speed714:[[1,4,0],'两边空速短时分歧。演示缓存保留冻结帧。|Transient airspeed mismatch. Demo buffer frozen.'],
  ground:[[0,0,1],has('withdraw714')?'已撤回替补预览。原始数据有缺口。|Relief preview withdrawn. Gap retained.':'空速重新一致。原始空段封存。|Speeds agree again. Original gap sealed.'],
  cross:[[1,0,1],'交接待决，原始黄签由机长保管。|Handoff pending. Captain holds the tag.']
 };
 let entry=entries[g.node];if(entry&&(onJob()||j.tick.watch714||g.node==='drift'||g.node==='ground'))log714(g.node,...entry);
}
function jobSummary714(j,flight){
 let caps=['K4　试验架触点|K4　Test contacts','DR　数据记录支路|DR　Recorder path','PR　纸带机构|PR　Paper transport'];
 return '<div class="job714"><header><b>N671FX</b><span>'+e('履历','CYCLE')+'　'+pad(j.cycle)+'</span><span>WO　714</span></header>'+
 '<div class="wear714">'+caps.map((k,i)=>'<div class="'+(j.wear[i]>=75?'hot':'')+'">'+T(k)+'<strong>'+j.wear[i]+'%</strong><i><u style="width:'+j.wear[i]+'%"></u></i></div>').join('')+'</div>'+
 '<small>'+e('百分比表示模拟磨损。K4 达 75% 或只做消音，进入冰晶区后原告警会复发。','Simulated wear. At 75% K4 wear or after a simple acknowledgement, the alert returns in ice crystals.')+'</small>'+
 '<div class="strip714">'+(flight?j.notes.slice().reverse():j.receipts).map(([time,caption])=>'<div><b>'+time+'</b><span>'+T(caption)+'</span></div>').join('')+'</div></div>'
}
function hangar714(){
 if(mode!=='home')return;let h=aircraft714();
 modal('hangar',e('机务履历　／　纽约','Maintenance　/　JFK'),jobSummary714(h,false)+
 '<p>'+e('同一架货机完成一次有工单记录的故事后，磨损会留给下一次新航班。每次飞行只结算一次，回溯和观看已解锁结局均不增加磨损。','A run with an active work order passes its wear to the next new flight. Each run counts once. Rewinds and replays add no wear.')+'</p>'+
 '<p class="dim">'+e('航前可以请地勤检查并更换磨损件，仅改变下一个新航班。已存的航班和黑山的演示数据不受影响。','Ground servicing renews worn parts for the next new flight. It leaves your current save and the Black Mesa overlay intact.')+'</p>'+
 row(btn('ground714',e('安排地面检修','Request service'),'outline','',h.wear.every(x=>x===0)?'disabled':'')+btn('new',e('返回航前准备','Preflight'),'primary')))
}
function service714(){
 if(mode!=='home'||popup!=='hangar')return;
 let h=aircraft714();if(!h.wear.some(Boolean))return;
 h.wear=[0,0,0];h.rev++;h.receipts.unshift(['JFK　00:08','地勤签收。三项磨损件已更换。试验数据保留。|Ground crew replaced three worn parts. Test data retained.']);
 h.receipts.length=min(5,h.receipts.length);write('airframe.05',h);hangar714()
}
function supplemental714(){
 let j=g.job;
 return jobSummary714(j,true)+'<p class="dim">'+e('飞行中只读。更换部件可在下一次航前准备中安排。','Read-only in flight. Service is available before the next new flight.')+'</p>'+
 (!g.pax&&onJob()?row(btn('track:'+objective714(),I('aim')+e('定位当前核验','Locate check')+'　'+nameOf(objective714()),'primary')):'')
}
function objective714(){
 let id=node().at;if((g.node==='d9last'||g.node==='booth')&&!g.solved)return caseFor().cards.find(c=>!collected(c))?.at||id;if(!onJob()||g.solved)return id;
 let c=caseFor()?.cards.find(c=>!collected(c));return c?c.at:id
}
function ready714(k){
 if(k==='latch')return !g.open;
 return !!caseFor()?.cards.every(collected)
}
function activeStation714(k){
 let p=k==='mirror'?'lavatory':k;
 return secondary714.includes(g.node)&&(node().at===p||caseFor()?.cards.some(c=>c.at===p))
}
function stationCard714(k){
 if(!activeStation714(k))return '';
 let loc=k==='mirror'?'lavatory':k,s=node(),done=ready714(loc),next=objective714(),f=caseFor();
 let found=f?.cards.filter(c=>c.at===loc&&collected(c)).map(c=>'<div class="slice714"><b>'+T(c.where)+'</b>'+reveal(c)+'</div>').join('')||'';
 let tips={latch:'关门后可核验。锁门再按通话可留证。|Close to review. Lock and listen to keep the tape.',entryL:'取下前门黄签。|Take the L1 slip.',entryR:'取下勤务门黄签。|Take the R1 slip.',freightDoor:'核对指示灯和封签。|Check indicators and seal.',rest:'翻看轮班簿的原件。|Read the original watch log.',lavatory:'拉开隔间，俯身看镜子，擦去雾气。|Open the partition, examine and wipe the mirror.',galley:'取出三张领餐条。|Collect all three meal tickets.',port:'贴窗对准两处试验灯，各记录一次。|Aim at both test lamps and record each strip.'};
 let action=loc===s.at&&done?btn('open714',e('查看原件并核验','Review and verify')+I('arrow'),'primary'):
 next!==loc?btn('track:'+next,I('aim')+e('继续调查','Continue')+'　'+nameOf(next),'primary'):'';
 let lead=loc===next&&(!done||loc==='latch'&&!g.job.heard)?'<p>'+T(tips[loc])+'</p>':'';
 if(k==='galley'&&!g.files.gal714)action+=btn('collect714',e('取出三张领餐条','Collect meal tickets'),'primary');
 return '<section class="yellow714"><small>WO　714　　'+(f?f.cards.filter(collected).length+' / '+f.cards.length:'FD')+'</small><strong>'+T(s.title)+'</strong>'+lead+found+row(action)+'</section>'
}
function collect714(k){
 if(!activeStation714(k))return;
 if(k==='latch'){g.job.heard=true;log714('heardDoor',[0,0,0],'门锁录音存档。末尾有人用指甲敲了两短一长。|Tape saved. Short, short, long on the lock.');g.files.latch714=true}
 else record(k==='mirror'?'lavatory':k);
 save();updateHUD()
}
function open714(){
 if(popup!=='station'||selected!==node().at||!activeStation714(selected)||!ready714(selected))return;
 inspect(selected)
}
function notes714(id){
 if(!g.job)return '';
 let q=lights714(g.roll);
 switch(id){
 case 'latch714':return has('recovery')?'~马丁　「我已经把六百英尺的偏差写进记录。别删掉。」|~MARTIN　“I recorded the six hundred feet. Leave that in.”':'';
 case 'bunk714':return has('muted714')?'!上次消音时刻被抄进了领餐簿。|!The last alert acknowledgement is in the meal log.':'';
 case 'repeat714':return has('muted714')?'!01:45 仅消音，磨损没有消失。|!01:45 Acknowledgement only. Wear remained.':'!触点磨损 '+g.job.wear[0]+'%。之前的原带还在。|!Contact wear '+g.job.wear[0]+'%. Original trace retained.';
 case 'ground':return has('signed714')?'!马丁　「你刚才替余工签的那张单子，和我六周前那张一模一样。」|!MARTIN　“You just signed the very same slip I signed six weeks ago.”':'';
 case 'origin':return has('tags714')?'~余工　「跟货门一样，先查那几个尾号。」|~YU　“Like the cargo door. Check the suffixes.”':'';
 case 'a6':return has('bite714')?'~日内瓦地勤要求林澈亲自带走有齿痕的那张领餐条。|~Geneva asks Lin to carry out the bitten ticket himself.':'';
 case 'b4':return has('wingproof')?'~另可凭配餐台机务袋里的原带复核。|~The original galley pouch tape also permits review.':'';
 case 'c5':return has('protect714')?'~林澈　「那张纸一直在我兜里。回收组没在清单上找到它。」|~LIN　“The ticket is still in my pocket. Recovery missed it on their list.”':'';
 case 'd4':return has('dark714')?'~第 '+q.dark+' 拍。黑暗中，那只没跟着底片翻转的手又碰了碰你的手心。|~Beat '+q.dark+'. The hand that never turned touches your palm again.':'';
 case 'e5':return has('honest714')?'~林澈　「就跟那两份空速一样。没记下来的地方，别猜。」|~LIN　“Like those speed records. Don’t guess at a gap.”':'';
 default:return ''
 }
}


