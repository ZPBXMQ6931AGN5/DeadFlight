// 05 / Open work order 714. The test rack and its rules are fictional.
n('a8','07:09','cd3','一笔没有报销的工时|An unpaid hour',
 '余工　她们没有正本了。我这里有你没关掉的工单。念一下我上面写的工号，我就得解释当初为什么把设备借给 G。|YU　They lost the original. I have the ticket you kept open. Read my ID and I’ll have to explain why I lent G the rack.',
 '07:09　独立复核　／　WO 714\n证物 A　九秒门锁原声，存入独立序列。\n证物 B　领餐条与撤销单，齿痕吻合。\n证物 C　空速缺口未补写。\n~林澈　「她留了自己的工号。她知道你有可能念出来。」|07:09　Review　/　WO 714\nA　Local latch recording, nine seconds.\nB　Matching bite marks in ticket and cancellation slip.\nC　No invented airspeed in the gap.\n~LIN　“She left her ID knowing you might read it.”',
 '',[['由余工实名复核，公开借用记录|Name Yu and disclose the loan','a6',0,'witness yu714'],['保密，撤回复核|Withdraw to protect Yu','a6',0,'declined']]);
const secondary714=['latch714','rack714','port714','bunk714'];
const onJob=()=>g.node.endsWith('714');
const sealJob=seed=>{
 let base=315+seed%71,cycles=1+(seed%3),extra=1+Math.floor(seed/3)%2,total=cycles+extra;
 let ids=Array.from({length:total},(_,i)=>'K'+(53+((seed+17*i)%41)));
 ids.splice(1,0,ids[total-1]);ids.push(ids[0]);
 return {base,cycles,extra,ids}
};
function lights714(seed){
 let index=seed%24,permute=[0,1,2,3],frames=[];
 for(let n=4;n;n--){frames.push(permute.splice(index%n,1)[0]);index=Math.floor(index/n)}
 let read=mask=>frames.map(v=>v&mask?1:0);
 return {motor:read(1),tip:read(2),dark:frames.indexOf(0)+1,full:frames.indexOf(3)+1}
}
const dots714=a=>a.map(d=>d?'●':'○').join('　');
function handset714(seed){
 let delta=2+(seed%5),first=11+(seed%11),last=first+delta,idx=(seed+2)%3,
 codes=perm(seed+3).map(i=>['14','32','46'][i]),times=[last-1,last,last+1];
 return {delta,first,idx,codes,times:codes.map((x,i)=>times[(i-idx+4)%3])}
}
function series714(seed){
 let k=seed%3,serial=68+seed%17,a=237+seed%7,b=298+seed%11,dup=k!==0;
 return {a,b,serial,dup,left:'W'+serial,right:'W'+(serial+1),mirror:'W'+(serial+(dup?1:0)),v:dup?b:a}
}
function spliceRoute(from,to,labels){
 for(const [i,c] of scenes[from].opts.entries()){
  c[1]=to;
  if(labels)c[0]=labels[i]
 }
}
spliceRoute('manifest','watch714',['接下 714 工单，先看驾驶舱 SD 状态页|Take WO 714. Check SD STATUS on the flight deck']);
spliceRoute('seal','rack714',['拍下封签，去核对门袋黄签和货门纸轮|Photograph the seal. Check the door tags and cargo counter','敲回去，再查两张黄签和货门纸轮|Knock back, then compare the door tags and counter']);
spliceRoute('bio','port714',['留好地秤联，去 6R 观察窗数灯|Keep the scale copy. Count flashes at the 6R window']);
spliceRoute('return','bunk714',['记下发送时间，回前舱配餐台查交班记录|Log the transmission time. Check the galley handover']);
spliceRoute('drift','?frost');
films.splice(films.findIndex(f=>f[1]==='00:16'),0,['cases','00:12','待复查　／　714|Open item　/　714',
 '乔安用指甲刮了刮黄签。「货门的试验灯偶尔自己亮。换了灯泡，还是亮。今晚多带一卷打印纸吧。」\n马丁把黄签撕成三条。两条分别夹进前舱左右门的检查袋，最后一条放进了自己的衬衣口袋。\n「哪天要是我说忘了，你就搜我。」|Jo scratches a yellow tag. “The cargo test light comes on by itself. A new bulb did nothing. Take a spare roll of paper.”\nMartin tears the tag in three. Two pieces go in the forward door pockets. The last slips into his shirt.\n“If I ever say I forgot, search me.”']);
n('watch714','01:43','sd','谁在看高度|Who has the watch?',
 '马丁　货门灯亮了。林澈的手已经伸到我这边来了。机长，我们三个到底谁看着飞机？|MARTIN　Cargo light. Lin is leaning across me. Captain, which of us is watching the aircraft?',
 'SD　／　STATUS　·　714　试验架 K4\n三路同时报「主货舱门开」。座舱没有气流变化，三个回执都掉了同一个小数点。\n林澈　「它们全都在叫我过去。我没松手，你先说，谁接替谁？」\n~手册内侧　每次交接，要等接班人重复自己的任务。\n!04　已接管飞行。请全员查看灯泡。|SD　/　STATUS　·　714　Test rack K4\nThree reports of a cargo door opening. No change in airflow. The same decimal point is missing on every report.\nLIN　“They all want me over there. My hands are still here. Who takes over from whom?”\n~Bound manual　Wait for the relief pilot to repeat the assignment.\n!04　I have the aircraft. Everyone inspect the bulb.',
 'status714',[['马丁保持监控，等他复述后再检查|Wait for Martin to read back the watch','latch714',1,'watch'],['接受 04 的交接，三人核查灯泡|Accept 04 and have everyone check the bulb','sink714',-6,'headsDown']]);
n('sink714','01:44','pfd','六百英尺|Six hundred feet',
 '林澈　我摸到灯座了。等等，窗外的星星怎么都跑到头顶上去了？|LIN　Found the socket. Wait. Why are the stars overhead?',
 '高度记录　35,000 → 34,760 → 34,400 ft\n右座录音　「谁在飞？」静默。三人都能在底噪里听见自己的呼吸。\n!灯光组　请再等一分钟。我们正在寻找第四双手。\n~指派一个人。听他复述。|Altitude strip　35,000 → 34,760 → 34,400 ft\nRight seat　“Who has it?” Silence. Three people can hear themselves breathing.\n!Lamp unit　Wait another minute. We are looking for a fourth pair of hands.\n~Assign someone. Hear the readback.',
 '',[['叫回马丁，等他报出高度趋势|Recall Martin and hear him read the trend','latch714',0,'watch recovery'],['没人抬头，继续等待 04 的回话|Keep everyone on the lamp and wait for 04','#16',0,'unwatched']]);
n('latch714','01:45','latch','一扇需要证人的门|A door needs a witness',
 '马丁　我监控飞机。你关门、上锁，用门上通话器听一次。先数人，再数声音。|MARTIN　I have the watch. Close and lock the door. Listen on the interphone. Count people before you count voices.',
 '门锁的本地录音　01:44:51　咔哒。01:45:00　第四声敲门。\n你明明还没离开驾驶舱。耳机里，你的声音却在门外求林澈开门。门内的副驾驶伸手捂住你嘴，门外那句话还是说完了。\n余工　「K4 借的是我们的试验架。你按消音只能撤掉那行字。保留未决单，我才敢把你们的履历交给调查组。」\n~两种处理均会解除门锁，实物封签仍需核对。|Local recording　01:44:51 latch. 01:45:00 fourth knock.\nYou have yet to leave the flight deck. Outside, your voice begs Lin to open up. Lin covers your mouth. The sentence finishes anyway.\nYU　“K4 is our loaned test rack. Acknowledging clears the line only. Keep the discrepancy open and I can submit the history.”\n~Both choices release the lock. Check the physical seals next.',
 '',[['保留工单和九秒原声，交给余工|Preserve the open item and nine seconds of audio','seal',0,'open714'],['按签派要求消音，登记成灯泡误报|Acknowledge it as a bad bulb for dispatch','seal',0,'muted714']]);
task('rack714','freightDoor','01:49','门没有开过|The door never opened',
 '林澈　把前舱 L1 和 R1 两片黄签读给我听。再去左侧货门，对照纸轮。不要动门。|LIN　Read me the two yellow slips at L1 and R1. Then check the paper counter at the main cargo door. Leave the door alone.',
 '工单 714　／　纽约装载期间，23:00 至 23:40\n每发生一次实际复锁，纸轮加一，K4 必留一个新尾号。转发保留旧尾号。试验架也能凭空发出新尾号。\n录入两位。先写实际复锁次数，再写多出来的独立尾号数。\n!三个屏幕不会一起说谎。|Work order 714　/　JFK loading, 23:00–23:40\nEach physical relock advances the paper counter once and produces a new K4 suffix. Repeats keep the same suffix. The test rack can fabricate new ones.\nEnter two digits. Actual relocks, then the number of excess unique suffixes.\n!Three screens cannot all be lying.',
 go('bio','把三段黄签拼在一起|Rejoin the yellow tag',2,'tags714'),seed=>{
 let {base,cycles,extra,ids}=sealJob(seed),chunks=ids.join('  ');
 return {answer:''+cycles+extra,cards:[
 parcel('left714','entryL','L1　／　第一段|L1　/　Part one','23:00　主货门起始纸轮　'+base+'\n乔安　「这是我摸过的数。别往上加机组。」|23:00　Initial counter　'+base+'\nJO　“I touched this one. Don’t add the crew.”'),
 parcel('right714','entryR','R1　／　第二段|R1　/　Part two','同一时段　所有复锁电报尾号\n'+chunks+'\n重复尾号只算一次。|All relock suffixes in the interval\n'+chunks+'\nCount each distinct suffix once.'),
 parcel('paper714','freightDoor','主货门　／　第三段|Cargo door　/　Part three','23:40　纸轮　'+(base+cycles)+'。离地铅封完整，之后没有转动。\n马丁从衬衣兜里掏出第三张。「你看，试验架给影子也开关了一遍门。」|23:40　Counter '+(base+cycles)+'. Departure seal intact. No movement since.\nMartin pulls out the third piece. “See? The test rack opened a door for a shadow.”')],
 prompt:'实际次数　／　多报的不同尾号数|Physical cycles　/　Excess distinct suffixes',
 hint:'先相减。把相同的 K 号划掉，再减去真实次数。|Subtract the two counter readings. Deduplicate the K codes, then subtract actual cycles.',
 why:'马丁　「纸轮从未在空中走过。三条线最后都进了 K4。谁又把我的第三张黄签放回兜里了？」|MARTIN　“The wheel never moved in flight. All three lines run to K4. Who just put the third slip back in my pocket?”'}
});
task('port714','port','01:55','黑暗里的投影|Shadow without light',
 '林澈　第六排右窗。贴窗分别对准吊架和翼尖，采集试验灯的四拍。再看看三号发动机上面那条黑线。|LIN　Row six, right window. Capture four beats at the pylon and wingtip. Check the dark streak above engine three as well.',
 '黑山装载试验　／　纸带同起点，左至右 1—4\n● 亮　○ 灭。两枚试验灯各自留下四拍，只有一拍全暗，一拍全亮。\n!K4　每一拍都有人影。人员到齐。\n~雷耶斯　「影子需要光。先写根本不可能投影的那拍，再写两灯都亮的那拍。」|Black Mesa loading test　/　Aligned strips, left to right 1–4\n● lit　○ dark. One beat is fully dark and one fully lit.\n!K4　A human shadow on every beat. All present.\n~REYES　“A shadow needs light. First the beat with no possible shadow, then the one with both lamps on.”',
 
 go('aftlog','把没有光的那一拍留给记录员|Leave the dark beat for the recorder',2,'dark714'),seed=>{
 let q=lights714(seed);
 return {answer:''+q.dark+q.full,cards:[parcel('motor714','port','03　／　吊架反光片|03　/　Pylon strip',dots714(q.motor)),parcel('tip714','port','R　／　翼尖反光片|R　/　Wingtip strip',dots714(q.tip))],
 prompt:'全暗拍号 ＋ 全亮拍号|Dark beat followed by bright beat',hint:'上下对齐。先找两行都是空圈的那一列，再找都是实心的。|Align both rows. Take the column with two empty circles, then two filled circles.',
 why:'第 '+q.dark+' 拍的底片。全黑。背面的称重条却印着「73 kg」。你把底片翻了两次。黑色里，你的手一直没翻过来。|Frame '+q.dark+' is black. Its backing reads “73 kg”. You turn it over twice. The hand in the negative never turns.'}
});
task('bunk714','galley','02:06','交班人的牙印|The relief pilot’s bite',
 '林澈　我没轮休。翻一下随行员座席上的轮班簿，看看盥洗室的镜子。配餐台上有三张领餐条，只有一张是我咬着撕下来的。|LIN　I never went off watch. Check the log on the courier seat and the lavatory mirror. I tore one galley ticket off with my teeth.',
 '轮班簿用 UTC。配餐台的钟走得快。镜上贴了一张校时单。\n林澈　「撕下有齿痕的那张时，我刚把笔搁下。趁他们查我，把印着我名字的那张撤了。」\n~只选与签字同时发生的那张。|Watch log in UTC. The galley clock runs fast. A clock check is on the mirror.\nLIN　“I tore mine off the second I put the pen down. They’re after me. Strike the slip they stamped with my name.”\n~Select only the ticket simultaneous with his signature.',
 [['把齿痕原件留在机上，附入未决单|File the bitten original with the discrepancy','reply',2,'bite714'],['让林澈保管，不写进公司记录|Leave it with Lin and off the company record','reply',0,'protect714']],seed=>{
 let {delta,first,idx,codes,times}=handset714(seed),labels=codes.map((c,i)=>'№ '+c+'　01:'+pad(times[i])+'　'+(i===(idx+1)%3?'LIN':'—'));
 return {answer:String(idx+1),picks:labels,cards:[
 parcel('watchLog714','rest','随行员座席　／　轮班簿|Courier seat　/　Watch log','林澈本人的笔迹　01:'+pad(first)+' UTC　在岗。01:11 的签退只印在正面，没有压痕。|Indented signature　01:'+pad(first)+' UTC　Lin on duty. The printed 01:11 checkout left no groove.'),
 parcel('glass714','lavatory','盥洗室　／　擦掉哈气|Lavatory　/　Clear the glass','镜中校时单（已转正）　UTC 00:00　／　配餐台 00:'+pad(delta)+'\n~玻璃另一面的纸条上，林澈已经休息了六年。|Clock check, corrected for reflection　UTC 00:00　/　Galley 00:'+pad(delta)+'\n~On the far side Lin has been asleep for six years.'),
 parcel('gal714','galley','配餐台　／　三张领餐条|Galley　/　Three tickets',labels.join('\n'))],
 prompt:'选择林澈亲手撕下的领餐条|Which slip did Lin tear off?',hint:'把配餐台快的分钟数加在签字时刻上。不要用打印的名字。|Add the fast minutes to the signature time. Ignore printed names.',
 why:'齿痕和下面一张纸的缺口对上了。缺口正好咬掉一个「已」字。原文露了出来。工单 714，未完成。|His bite matches a notch in the sheet below. It took out the word CLOSED. Under it, the original reads WORK ORDER 714 OPEN.'}
});


n('repeat714','02:29','cd3','亮过两次的灯|The light comes back',
 '余工　我这儿刚收到一张完工照。照片里的维修员穿着你的制服。把维护台屏幕下沿的编号读一遍。|YU　A completion photo just arrived. The mechanic is in your uniform. Read the number at the foot of the panel.',
 'CFDS　／　试验架 K4　　714 REPEAT\n声响回执　已确认　　换件单　无\n!签名即视为完成维修。黑山将为您补齐工时。\n~机务记录　重复故障沿用旧编号。销音后出现同一编号时，保留原件，交给落地检查组。|CFDS　/　Test rack K4　　714 REPEAT\nAlert acknowledged　　Parts issued　NONE\n!A signature constitutes repair. Black Mesa will provide the hours.\n~Repeated faults keep their original numbers. Preserve the trace for ground inspection.',
 '',[['恢复未决状态，冻结日志|Reopen the ticket and freeze the trace','speed714',1,'reopened714'],['把工时签在自己名下|Sign for the hours yourself','speed714',-5,'signed714']]);
task('speed714','sd','02:30','三张选票|Three votes',
 '马丁　空速分歧，自动驾驶脱开。飞机交给我和林澈。你看两边 PFD 和 SD 的记录尾号，别让黑山替我们填缺口。|MARTIN　Airspeed disagree. Autopilot disconnected. Lin and I have the aircraft. Compare the two PFD tags and SD. Don’t let G fill the gap.',
 '事故重建　／　02:29:58　试验记录的冻结帧\n同一后缀来自同一条原始电文。余工要求标出 SD 究竟抄了哪边。重复值不能补作第三份独立观测。\n!04　多数已经同意，允许我代填真实空速。\n~机组已接管。这里只鉴别证据来源。|Reconstruction　/　02:29:58　Frozen test frame\nIdentical suffixes denote the same packet. Yu wants to know which side the SD copied. Repeats cannot act as independent observations.\n!04　Majority confirmed. I can supply the true airspeed.\n~The crew has control. Identify the source of the record only.',
 [['保留两份矛盾的原件，真值留空|Keep both reports. Leave true speed blank','ground',1,'honest714'],['让 04 代写第三份观测|Let 04 supply a third observation','release714',-4,'fill714']],seed=>{
 let q=series714(seed);
 return {answer:q.dup?'2':'1',picks:['左座 PFD|Captain PFD','右座 PFD|First officer PFD','第三个独立探头|Third independent probe'],
 cards:[parcel('pfd714','pfd','左座　／　冻结帧|Left　/　Freeze','IAS　'+q.a+'　KT　/　'+q.left),parcel('pfdR714','pfdR','右座　／　冻结帧|Right　/　Freeze','IAS　'+q.b+'　KT　/　'+q.right),parcel('sd714','sd','SD　／　演示缓存|SD　/　Demo buffer','K4　'+q.v+'　KT　/　'+q.mirror+'　　COPY')],
 prompt:'演示缓存抄了哪一侧？|Which source did the demo copy?',hint:'看 W 编号。两个显示器共用一条电文时，只能算一次。|Match W codes. Count displays sharing a packet only once.',
 why:'两组空速后来重新一致。先前的真值依旧未知。马丁把话筒放下。「你听见了吗？我的那一份电文里，有人在替我吞口水。」|The speeds later converged. The earlier value is still unknown. Martin lowers the mic. “Did you hear it? Somebody swallowing for me, inside my own packet.”'}
});
n('release714','02:30','ead','签名预览|Signature preview',
 '余工　先别发。底下那个空栏原来叫「数值」。它刚变成了「当班人」。|YU　Hold it. The empty field used to say VALUE. It now says PERSON ON WATCH.',
 '替补记录　04　／　真实空速　已补齐\n自动附加条款　由提供缺失数据者接替记录缺失期间的全部职务。起点 01:11。终点　未填。\n~林澈　「我还能把塞纸口拉住。给我一句话。」|Replacement 04　/　Missing value supplied\nRider　The provider of missing data assumes all duties throughout the gap. Starts 01:11. End unspecified.\n~LIN　“I can still hold the paper back. Say the word.”',
 '',[['撤回预览，留下两条原始数据|Withdraw preview and keep the raw pair','ground',-1,'withdraw714'],['同意替补人接班|Approve relief','#17',0,'supplanted714']]);
ends.push(
 ['坏结局 · 无人抬头|Lost · Heads down','crash','灯泡亮了。三张脸一起映在小小的玻璃上。|The bulb comes on. Three faces fit in its glass.','没有人看见高度窗里最后一次翻动的数字。|Nobody sees the last turn of the altimeter.','海面熄掉了所有灯。值班簿的第四行从头到尾都是空的。|The sea puts out every light. Line four was empty all along.'],
 ['坏结局 · 值班到永远|Lost · Permanent relief','cases','舱门合上了。门锁里传出你刚才说过的那句「同意」。|The door shuts. The latch repeats your approval.','一架没有机组的货机按时到达。三个人还在大西洋上核对时间。|A freighter arrives on time without a crew. Three people are still checking the time above the Atlantic.','每隔九秒，三个人里的一个会走到观察窗边，给下面那片海签字。|Every nine seconds one of them signs for the sea below the window.']
);
findings.push('争论持续了很久。调查员把录音里每个人最后一次报告高度的时刻圈起来，剩下整整一页空白。|The argument lasted a long time. The last altitude call from each pilot was circled. The rest of the page was blank.',
 '三份空速记录只有两个来源。第四个人在第三张纸上签到，他的离岗时刻每次翻页都往后推九秒。|Three records came from two sources. On the third sheet a fourth person signed in. Each turn of the page pushes his checkout nine seconds later.');


