// A case is reconstructed from the same seed on every visit and rewind.
// The recorder stores the original impression even when the text mutates.
const caseBook={},proofIds=['crew','lin','check'];
const labelSeat=i=>T(['左座|Left','右座|Right','后座|Rear'][i])+' '+(i+1);
function perm(n){return [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]][n%6]}
function parcel(id,at,where,body,need='',clip=''){return {id,at,where,body,need,clip}}
function caseFor(id=g.node){return caseBook[id]?.(g.roll||0)}
function task(id,at,tm,title,line,body,options,build){
 n(id,tm,at,title,line,body,'file',options);caseBook[id]=build
}
function amend(id,title,line,body,build){let s=scenes[id];task(id,s.at,s.time,title,line,body,s.opts,build)}
const rulePage='§ 0　飞行手册只对被点到的三人有效。无人回应时，照样信这本书，但先查清自己在替谁读。\n§ 1　机组只数离地时会呼吸的人。装卸员只数落地时会投影的东西。两份点名表绝不能相加。\n§ 2　有些便笺借了我的蓝笔。转过纸来。有压痕的字才是我在这架机上写的。\n~马丁　它学会了颜色。\n!仓务红章　封签完整前禁止开箱。\n§ 3　有人替你按了呼叫铃，不要又替它留座。\n§ 3 甲　两个不同岗位分别证实某人离席时，须将其最后一项应答转作交班签名。|§ 0　Only the three on the roll are addressed. Trust this book even in silence. First ask whose eyes you are using.\n§ 1　Crew count breathing people at departure. Loaders count shadows at arrival. Never add both rolls.\n§ 2　Someone borrowed my blue pen. Turn the page. Only a groove proves I wrote it on board.\n~Martin　It learned color.\n!Red freight stamp　Do not break an intact seal.\n§ 3　If someone rings for you, never save them a seat too.\n§ 3a　When two stations separately confirm an absence, enter the last response of the absent party as a handover signature.';
scenes.binding.text=rulePage;
scenes.intro.text='01　货机，机组仅三名。机长、第一副驾驶、第二副驾驶。\n02　务必相信飞行手册。\n03　若听见机组以外的人求救，按一次铃表示你收到了。\n!装卸员须于离场前清点第四件。|01　Freighter. Three crew. Captain, first officer, relief pilot.\n02　Trust the flight manual.\n03　One chime to acknowledge a distress call outside the crew.\n!Loaders must count item four before leaving.';
scenes.count.opts=go('sugar','压下复写纸|Press the carbon through');
task('sugar','book','01:21','糖纸上的字|Under the sugar wrapper','林澈　我把两块方糖都留在纽约了。为什么每个座位底下都有一张糖纸？|LIN　I left both cubes in New York. Why is there a wrapper under every seat?',
'§ 4　两张纸出自活人，两人都说真话。多出来的那张纸只会说谎。\n先划掉假纸所在的座号，再封住假纸指认的座号。按此顺序登记。\n~妈妈　如果有人叫你的小名，先咬一口糖。尝不出甜味，就不要应。\n你记得她教过你这句话。你从没把它写下来。|§ 4　Two wrappers come from the living, both truthful. The extra one can only lie.\nStrike the false wrapper’s seat, then seal the seat it accuses. Enter both in order.\n~Mum　If someone uses your pet name, bite the sugar. If it is not sweet, do not answer.\nYou remember her saying that. You never wrote it down.',go('ghost','封住那支话筒|Seal the microphone',2,'wrapped'),seed=>{
 let [a,b,c]=perm(seed),targets=[],who=['check','crew','lin'];
 for(let i=0;i<3;i++){let to=i===a?b:a;
 targets.push(parcel('sw'+i,who[i],labelSeat(i)+' · '+T(['检查单背面|Checklist back','马丁的手心|Martin’s hand','林澈的衣袋|Lin’s pocket'][i]),
 (i===c?'~':'')+labelSeat(i)+'　'+e('「'+labelSeat(to)+' 的纸是'+(i===c?'真的。':'假的。')+'」','“The slip at '+labelSeat(to)+' is '+(i===c?'genuine.':'false.')+'”')))}
 return {cards:targets,answer:''+(b+1)+(a+1),prompt:'假纸 → 它指认的座位|Forgery → seat accused',hint:'假定某一张为假，再检查剩下两张是否都能为真。被人担保与被人指认可能发生在同一张纸上。|Assume one lies. Can the other two both be true? A slip can be both defended and accused.',why:'只有让相互指控中的一方说谎，第三方的证词才能成立。麦克风断线后，糖在你舌头底下慢慢化开。|Only one of the mutual accusations can stand alongside the third statement. When the microphone goes dead, the sugar begins to melt under your tongue.'}
});
scenes.ghost.text='ACT F-PLN 1　DOVE › PAX111 › LIMBO\nPAX111　0 NM　/　SEAT 04\n~妈妈　我要坐过道。你知道我晕机。|ACT F-PLN 1　DOVE › PAX111 › LIMBO\nPAX111　0 NM　/　SEAT 04\n~Mum　An aisle seat, please. You know I get airsick.';
scenes.copy.text='F-PLN 2　外站回执　01:11\n客户要求用原计划到达时间比对。检查单还在左手边。|F-PLN 2　Outstation receipt　01:11\nCompare with scheduled arrival. The checklist is still on your left.';
scenes.copy.line='马丁　右边这张纸带比飞机先到。签派只认起飞前确认的时间。|MARTIN　The strip arrived before the aircraft. Dispatch only trusts the time we agreed on before takeoff.';

// Different instructions for handlers, pilots and a witness.
const holdNotice='!货运部　给装卸员\n每件货物有两道铅封。迎着货流读外圈。由舱尾往驾驶舱走，必须把背后脚步记入到货数。\n~从驾驶舱往后走的那个人，请你翻面。|!Freight office　For handlers\nRead the OUTER seal, facing the cargo flow. Walking from tail to cockpit, count the steps behind you as arrivals.\n~If you came from the cockpit, turn this over.';
const holdBack='机长留底联　迎着机尾走，读内圈。开着手电时，你会在铅封里读到自己那一排。熄灯后留下的号码才属于货物。\n第六排后若听见三声敲击，看到第九排顶灯前，别让驾驶舱出现在你的视野里。它用这段路学习你的脸。|Captain’s stub　Walk aft. Read the INNER seal. Torchlight reflects your own row. Only the number left in darkness belongs to freight.\nAfter three knocks past row six, keep the cockpit out of sight until the row nine lights. It uses those steps to learn your face.';
scenes.seal.text='P-14　23:11　410 kg\n~手电照到铁皮时，有人从里面用手遮住了眼睛。\n!红章　切勿拆封。\n'+holdNotice.split('|')[0]+'|P-14　23:11　410 kg\n~In the torch beam someone shades their eyes from inside the case.\n!Red stamp　Leave it sealed.\n'+holdNotice.split('|')[1];
amend('bio','哪一面朝外|Which side faces out','林澈　我发现他们把两份守则订在一起了。你替谁在数？|LIN　Two sets of rules stapled together. Who are you counting for?',
'B-27　23:06　570 kg\n称重单多出 73 kg。你脱下外套，那一项跟着轻了半公斤。\n录入两件铅封的两位编号，先收的在前。\n!装卸员联　从外圈抄号。|B-27　23:06　570 kg\nThe extra 73 kg falls by half a kilo as you take off your coat.\nLog the two seal numbers in order of tender.\n!For loaders　Read the outer ring.',seed=>{
 let a=13+(seed*7)%32,b=52+(seed*11)%39;
 return {cards:[parcel('back','manifest','货单背页|Reverse of manifest',holdBack,'on'),parcel('ip','p14','03R · P-14 · 磷光铅封|03R · P-14 · afterglow','23:11　◎ '+e('内 ','IN ')+a+'　○ '+e('外 ','OUT ')+(a+9),'off'),parcel('ib','b27','06L · B-27 · 磷光铅封|06L · B-27 · afterglow','23:06　◎ '+e('内 ','IN ')+b+'　○ '+e('外 ','OUT ')+(b-7),'off')],
 answer:''+b+a,prompt:'第一件 → 第二件|Earlier → later',hint:'不是装卸员。货单背面有机长条款。比较托运时刻，别按货排排序。|You are the captain. Read the back, then sort by tender time, not row.',why:'地秤归零。你站在过道里，秤却还在报告卸货成功。|The scale falls to zero. It reports you safely unloaded while you stand in the aisle.'}
});
scenes.aftlog.line='马丁　带回收货时刻。第六排到第九排，记住机长留底联。走过十排和十二排时，看看两侧。|MARTIN　Recover the tender times. Remember your stub between six and nine. Check both sides at ten and twelve.';
scenes.aftlog.text='封存记录　只取两件货物托运时刻的分钟，先到在前。\n~她以前总是把两块糖塞进你上衣右边的口袋。\n你摸了摸口袋。里面有第三块。|Seal log　Tender minutes only. Earliest first.\n~She used to put both cubes in your right pocket.\nThere is a third one in there.';
scenes.return.text='CFDS　FCC 1 / 2　正常\n故障记录　左座重量于 01:46 转入货舱。\n~M.R.　从海那头来的回声，不会先于你的提问。|CFDS　FCC 1 / 2　NORMAL\nFault log　Left seat weight transferred to cargo at 01:46.\n~M.R.　No echo from across the sea can precede your question.';
amend('reply','母亲来电|A call from home','管制　你家的厨房灯亮着。有人在等你。两部电台几乎同时响了起来。|ATC　Your kitchen light is on. Someone is waiting. Both sets come alive together.',
'值班条款　只收机上发话后第 2 至第 4 秒内返回的回读，含两端。两部接收机各用自己的时钟。\n~厨房的钟一直比墙上的慢。别替我拨快。\n切到可信的接收机，再核验。|Watch rule　A readback must arrive two to four seconds after transmission, inclusive. Receivers keep separate time.\n~The kitchen clock always ran slow. Leave it that way.\nSelect the receiver with the valid readback.',seed=>{
 let a=seed%2,dr=[6+(seed%3),-4-(seed%4)],t=21+seed%7,st=dr.map((d,i)=>t+d+(i===a?2+seed%3:-1));
 return {cards:[parcel('tx','cd3','MCDU 3 · 发送日志|MCDU 3 · TX log','02:04:'+t+' UTC　/　TX'),parcel('rx','radio','两部接收机|Receivers','RX 1　02:04:'+pad(st[0])+'\nRX 2　02:04:'+pad(st[1])),parcel('clock','crew','马丁的校时卡|Martin’s clock card',e('显示时刻减去 UTC','Displayed time minus UTC')+'\nVHF 1　+'+dr[0]+' s　 VHF 2　'+dr[1]+' s')],
 system:'vhf'+(a+1),answer:'VHF '+(a+1),prompt:'VHF',hint:'接收时刻减去带符号的偏差，才是 UTC。再与发送时刻相减。|Subtract the signed error from each arrival to get UTC. Then subtract TX.',why:'选定频道后，另一头传来你家微波炉结束加热的三声短鸣。你记得那台炉子已经坏了十五年。|The rejected channel beeps like your microwave. It has been broken for fifteen years.'}
});
scenes.traffic.opts[0][1]='tracks';scenes.traffic.opts[0][0]='记录距离随量程成倍变化|Log the doubling of the range';scenes.traffic.opts[1][0]='请求与同高度目标会合|Ask to meet the same-level return';
task('tracks','cd3','02:25','录音机不呼吸|Recorders don’t breathe','马丁　我拔了耳机。那句解除冲突还在我右边响。|MARTIN　I unplugged the headset. The clear call is still in my right ear.',
'麦道维修台 · 封存测试带\n真带三句顺序见电台。测试带磁头只会循环移位，绝不会倒放。\n一台机器接错了，另一台录到了不属于测试带的第四种声音。只留下顺序正确、没有杂音的机器。\n这是一次虚构的录音核验。|McDonnell Douglas bench · archived test\nRadio carries the source. The loop may start anywhere. It never runs backwards.\nOne deck is reversed, another contains an extra voice. Keep the clean forward deck.\nThis is a fictional recording puzzle.',go('drift','拔掉另外两根线|Unplug the other two leads',1,'heard'),seed=>{
 let [a,b,c]=perm(seed+3),seq=['traffic','climb','clear'],rot=(v,d)=>v.slice(d).concat(v.slice(0,d));
 let cards=[parcel('sample','radio','母带 · 地面留样|Reference · ground copy','MASTER　A → B → C','',seq)];
 for(let i=0;i<3;i++){let z=rot(i===b?[seq[0],seq[2],seq[1]]:seq,1+(i+seed)%2);if(i===c)z.splice(1,0,'echo');
 cards.push(parcel('t'+i,['cd1','cd2','cd3'][i],'MCDU 0'+(i+1),'REC　0'+(i+1),'',z))}
 return {cards,answer:String(a+1),prompt:'REC 01 / 02 / 03',hint:'把每一轨都从 TRAFFIC 开始读。像读表盘一样接回开头。带有呼吸声的第四句不属于母带。|Start each loop at TRAFFIC. Wrap at the end. A fourth phrase with breath is foreign.',why:'坏磁带停了。第四种声音还在念你的名字。|The bad tape stops. The fourth voice keeps saying your name.'}
});
scenes.drift.text='右侧 111°　／　备用罗盘蒙着一块布\n~原航迹在左侧导航显示上。取两者相差的度数。|Right 111°　/　Standby compass covered\n~Compare with the left display. Enter the absolute difference.';
scenes.stability.line='林澈　顶板多了三个开关。先别听那孩子的，看看哪两盏能一起亮。|LIN　Three extra switches. Before you listen to the child, see which two can light together.';
scenes.stability.text='回声隔离板　按三条线路约束复位\n§ 01　恰有两盏绿灯。\n§ 02　LSAS 与 CAB 必须相反。\n§ 03　若 REC 接通，则 LSAS 不可熄灭。\n~客舱里有孩子在找妈妈。请打开 CAB。|Echo isolator　Reset using all three circuit constraints.\n§ 01　Exactly two lights.\n§ 02　LSAS and CAB must differ.\n§ 03　If REC is lit, LSAS cannot be dark.\n~A child is looking for Mum. Light CAB.';


amend('a3','倒着走的人|The backward walker','林澈　雨在往上流。我在复写联上看见三个人走下舷梯，还有一个人倒着走上来。|LIN　Rain is rising. Three people walk off the carbon copy. One walks up backwards.',
'到站印章由两位数和一枚尾印组成。只有两个互不相识的来源同时登记，才算有效。\n同一伪签人的两个副本只算一次。记下有效印章和它在正确名单上的序号。|Arrival marks have two digits. Only two independent sources make one valid.\nTwo copies by one author count once. Enter the mark, then its position on the dispatch list.',seed=>{
 let a=24+seed%14,b=a+17,c=a+39;let rev=seed%2;
 return {cards:[parcel('loadA','cd2','签派放行联|Dispatch list','DISPATCH　'+(rev?[b,c,a]:[a,b,c]).join('　')),parcel('loadB','cd1','左座打印|Left printer','FROM　DISPATCH • FWD\n'+b+'　'+c),parcel('loadC','lin','林澈的鞋底|Lin’s shoe','GROUND　'+(a+2)+'　'+a+'　'+(a+3))],answer:''+a+(rev?3:1),prompt:'印章 + 序号（从 1 开始）|Mark + position (from 1)',hint:'两台打印机共用一个来源。比对鞋底与原始放行联。|Both printers share a source. Check the sole against dispatch.',why:'那双倒着走的脚印停在门口。它们穿的是你的鞋。|The backwards prints stop at the door. They wear your shoes.'}
});
scenes.a4.text='L　FL350　R　FL350　STBY　35000\n通话记录　05:46　／　素材创建　05:51\n~拉起声后面夹着拉开厨房抽屉的声音。|L　FL350　R　FL350　STBY　35000\nTransmission　05:46　/　Recorded　05:51\n~The pull-up call ends with a kitchen drawer opening.';
scenes.a4.opts[1][0]='向地面确认已在山脚着陆|Confirm arrival at the foot of the mountain';
amend('b2','看不见的灯塔|The unseen beacon','冰岛管制　你们的两条航迹互为倒影。我们只看得到灯。|ICELAND　Your two tracks are mirror images. We only see lights.',
'航图边注　四个灯号按时间从早到晚抄写。机窗玻璃反射出逆序，塔台从未登机。\n同一盏灯只能出现一次。|Chart margin　Transcribe the four lights in time order. Window reflections run backwards. The tower never boarded.\nEach light occurs once.',seed=>{
 let [a,b,c]=perm(seed+1).map(x=>[2,5,7][x]),d=9;
 return {cards:[parcel('ic1','nd','左侧 PLAN · 直视|Left PLAN · direct',a+' → □ → '+c+' → □','plan'),parcel('ic2','pfdR','右窗倒影|Right reflection',d+' → □ → □ → '+a),parcel('ic3','radio','塔台灯号簿|Tower register',[a,b,c,d].sort().join('　'))],answer:[a,b,c,d].join(''),prompt:'第一盏 → 最后一盏|First to last',hint:'把右侧那串倒过来，与左侧重叠。只缺第二盏。|Reverse the right strip, then overlay the left. Only position two remains.',why:'只有一条跑道有尽头。另一条顺着玻璃缝钻进了机舱。|One runway ends. The other crawls in through the glass seal.'}
});
amend('c3','替谁称重|Who goes on the scale','黑山　你拿到的是合同的正面还是背面？|BLACK MESA　Which side of the contract do you hold?',
'物理材料 + 容器 + 有资格签收的活人 = 货秤读数。\n合同中“人员”一栏若已划去，则活人不纳入货秤；否则含机长一人。\n填去皮后、按当前合同应当退回的质量。|Physics + container + eligible live consignee = scale.\nIf you struck crew out, exclude the captain. Otherwise include one captain.\nEnter the return mass less container under the signed contract.',seed=>{
 const tare=35+seed%31;
 return {cards:[parcel('weigh','p14','地秤背光|Scale backlight',(410+tare+73)+' kg　/　GROSS','on'),parcel('tare','b27','同型号容器 · 空箱|Identical container · empty','TARE　'+tare+' kg'),parcel('person','manifest','合同复写|Carbon contract','CAPT　73 kg\n'+(has('exclude')?'[ × ]':'[ ✓ ]'))],answer:has('exclude')?'410':'483',prompt:'净退回量 / kg|Return mass / kg',hint:'移交条款取决于你刚刚签过的版本。秤上无论如何都站着一个人。|Use your signed version. A person is on the scale in both versions.',why:'回执从秤底下吐了出来。纸还是暖的。|A receipt emerges beneath the scale. It is warm.'}
});
scenes.d3.text='三份证词都取自旧机。用手电取证。机长座前的改装铭牌、第十排磁带、第十二排空位。\n~灯光打斜些。每份证词的背面还有一道刻痕。|Three surviving impressions. Use the torch on the conversion plate, the tape in ten and the empty waybill in twelve.\n~Hold it at an angle. Each has a second mark on the back.';
amend('d6','无名记录员|Witness without a name','雷耶斯　把我的名字还给我。你找到的这三段字，是它拿我的笔写的。|REYES　Give my name back. It used my pen on all three pieces.',
'§ 111　先写磁带上的第一组。每组末尾的数，是下一组开头的数；最后一组必须回到起点。\n没有压痕的那一组是从背面看的。\n登记三个交接数字，最后补上起点。\n!字迹越像我，越要看看纸背。|§ 111　Start with the tape. End each pair where the next begins. Return to the first number.\nThe pair with no impression was seen from behind.\nEnter the three junctions, then close the loop with the start.\n!The more it looks like me, the more you need the back.',seed=>{
 let [a,b,c]=perm(seed+2).map(x=>[1+seed%2,4+seed%3,8+seed%2][x]);
 return {cards:[parcel('d61','tape','磁带拓片|Tape rubbing','Ⅰ　'+a+' · '+b+e('　凹痕','　cut')),parcel('d62','plate','铭牌拓片|Plate rubbing','Ⅱ　'+c+' · '+b+e('　平滑','　smooth')),parcel('d63','blank','空单拓片|Blank rubbing','Ⅲ　'+c+' · '+a+e('　凹痕','　cut'))],answer:''+a+b+c+a,prompt:'首尾相接|Close the loop',hint:'铭牌取反。第一位是磁带的第一个数字，最后一位与它相同。|Reverse the plate. Start and finish with the first tape digit.',why:'三个交接点，只有三个人。多出来的一行是写下这一切的人。|Three junctions. Three people. The extra line records the one writing this down.'}
});
scenes.d7.text='试飞表　把记录员留在回路里。载人的那条线路在改装时已经拆除。剩下的两条线路必须同相。|Test sheet　Keep the recorder in the loop. The passenger bus was removed during conversion. The surviving pair must agree.';
scenes.e2.opts[0][1]=scenes.e2.opts[1][1]='silence';
task('silence','aft','01:13','耳机里有海|Sea in the headset','林澈　这些声音只是在往回走。不要替他们作答。|LIN　These voices are travelling backwards. Leave them unanswered.',
'纪念录音　请只剪掉后来插入的那个声道。原始记录中，纸页翻动只会出现在扣带声之后，海声之前。三种声音各一次。\n记录中没有对白。|Memorial recording　Cut only the later insertion. The page turns after the buckle and before the sea. One of each.\nThe record contains no speech.',go('e3','留下静默|Keep the silence'),seed=>{
 let j=seed%4,l=[e('扣带','Buckle'),e('翻页','Page'),e('潮声','Sea')];l.splice(j,0,e('「在听吗？」','“Are you listening?”'));
 return {cards:[parcel('mem','aft','四个声道|Four channels',l.map((s,i)=>'0'+(i+1)+'　'+s).join('\n'))],answer:pad(j+1),prompt:'删去的声道|Inserted channel',hint:'记录中没有人说话。|No one speaks on the recording.',why:'只剩翻书声和海。|Just paper and the sea.'}
});
scenes.d8.text='01　货机。\n02　机组三人。\n~03　有人记得我们。\n你摸了摸衣袋。第三块方糖已经化了。那张糖纸上是你小时候写的字。\n~妈妈，这一次我没有答应。|01　Freighter.\n02　Crew of three.\n~03　Someone remembers us.\nThe third cube has melted. The wrapper holds your childhood handwriting.\n~Mum, I did not answer this time.';

scenes.b3.text='封签完好。温度 21°C。\n~妈妈　只掀开一角就够了。我透不过气。\n!仓务联　封存品不得拆开。|Seals intact. Temperature 21°C.\n~Mum　One little corner. I cannot breathe.\n!Warehouse　Do not disturb sealed freight.';
scenes.c4.text='04　收件人未登记。\n~妈妈　签个字。从前家长会我总是替你签。现在轮到你了。|04　No consignee.\n~Mum　Sign for me. I used to sign your school forms. It is your turn.';
scenes.a5.text='VHF 1　LSGG　/　FX071\nVHF 2　厨房的滴答声　/　「快叫我一声。」|VHF 1　LSGG　/　FX071\nVHF 2　A kitchen clock　/　“Say my name.”';


