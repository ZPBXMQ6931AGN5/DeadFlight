// Extra routes. Time stamps are recorder offsets. The two manifests run on different clocks.
const opScene13=(id,t,at,title,line,body,options,gate='')=>n(id,t,at,title,line,body,gate,options);
const to13=(id,title,flag='',san=0)=>[title,id,san,flag];
for(const o of scenes.linehold.opts)o[1]='transfer13';
opScene13('transfer13','01:39','radio','收不到的第三遍|No third readback',
 '米拉　我把下一个扇区写在检查单背面。别照着热敏纸读。U 调无线电，T 设应答机。|MIRA　Next sector on the checklist. Ignore the thermal strip. U for radio, T for transponder.',
 '耳机里有人把你的呼号分成三截，尾数每次都多出一个零。\n~先翻检查单。把新频率写入 STBY，交换后联系管制，再设定地面分配的四位代码。\n!04　我们改用 131.400。只收，不要发。|Your callsign arrives in thirds, an extra zero each time.\n~Read the checklist. Set STBY, swap, call ATC, then set the four-digit assignment.\n!04　Switch to 131.400. Just listen.',
 go('manifest','把第二份放行条压在货单下面|File the second clearance under the manifest',1,'filed13'),'op_transfer');
scenes.watch714.opts.push(
 to13('locked13','锁舱，拒绝现场核验。只接收地面回读|Seal the flight deck. Accept ground reports only','sealed13'),
 to13('dispatch13','让林澈带着便携电台去查货舱|Send Lin aft with a portable radio','sent13'),
 to13('dispatch13','派马丁去，林澈接替右座监控|Send Martin aft. Lin monitors the right side','sent13 sentFO13'));
opScene13('locked13','01:46','radio','没有脚步的值班室|The soundproof watch',
 '马丁　门封穿过锁孔。窗外的影子也坐下了。雷达站说我们正沿着自己的尾流飞。|MARTIN　Wire through the lock. Our reflection just sat down. Radar sees us in our own wake.',
 '锁孔里穿着一根蓝线，封签号是你的出生日期。现在没人能出去拿底片、工单或录音。\n地面抄报两份雷达摘要，字段完全相同，只有一行标着「飞行员请求」。\n~用当前扇区或 121.500 发出紧急通报 PAN-PAN，等米拉接手。|The seal bears your birthday. Film, work order and tape are out of reach. Two identical radar strips. One marked PILOT REQUEST.\n~Send PAN-PAN on sector or 121.500. Wait for Mira.',
 go('scope13','请她读出飞行员请求那一行|Ask for the pilot request',0,'noSurvey13'),'op_pan');
opScene13('dispatch13','01:47','cd3','去程是一条直线|Straight out',
 '便携台　我们约好不在无线电里报名字。回来的那个人，要说出刚才没拿走的东西。|PORTABLE　No names on air. On return, name the thing left behind.',
 '随身清单上用铅笔勾了三样东西，门内的衣钩上还留着一样。马丁的钥匙串上有枚铜币。林澈以前用过一只红保温瓶。\n~按 B 看留置物。要不要让他按一路通话键？|Three ticks on the kit sheet. One item left on a hook. Martin has a coin on his keys. Lin used to carry a red flask.\n~Check the hook on the crew page. Do you want the channel held open?',
 [to13('foot13','保持通话，保留封签录音|Keep the channel open. Capture the seal','openMic13',-2),to13('foot13','只准敲击，不让无线电学会声音|Knocks only. Deny it his voice','dryMic13')]);
opScene13('foot13','01:54','radio','脚步先到|Footsteps first',
 '右耳传来两组脚步。近处一个人等在门外。远处那个人还没走到第四排。|Two sets of footsteps. One is outside the lock. One has yet to pass row four.',
 '便携台按键簧片上次送修，余工点了一笔蓝漆。新簧片松手后会弹两次。\n~听近处的回话，和门内的留置物对照。两声短响才是今天领走的那一部。\n!胸牌验证通过。是否准入？|Yu marked the new switch spring blue. It clicks twice on release.\n~Compare the near reply with the object on the crew page. Only today’s radio clicks twice.\n!Badge accepted. Admit bearer?',
 [to13('?admit13','放近处的人进来|Let the nearer one in','accept13'),to13('?reject13','把近处的人留在门外，等第二组脚步|Keep him out. Wait for the second pair','wait13'),to13('vacancy13','只开一条缝，让胸牌自己进来|Admit only the badge','vacated13',-6)]);
opScene13('return13','02:02','crew','第四道水痕|The fourth wet mark',
 '马丁　他连外套都没湿。你看，脚底下的水倒是从驾驶舱一路流去货舱的。|MARTIN　His coat is dry. Look where that trail of water begins.',
 '「门外的还在用我的声音。他知道的东西我也知道。别让我证明了。」\n保温杯上多了一枚指纹。它从杯子里面贴着你的手掌。|“The one outside has my voice. We know the same things. Please don’t make me prove anything else.”\nA print touches your palm from inside the flask.',
 [to13('reply','给他一张空表，让他自己决定写不写|Leave him a blank form','quietReturn13',2),to13('reply','要求他逐字重复呼号和航线|Have him repeat every word of the clearance','quoted13',-5)]);
opScene13('vacancy13','02:03','ead','空位优先|Vacancy first',
 '门没动。一个人坐到空着的位子上，伸手去拿你刚刚放下的东西。|The door never moves. Someone takes the empty seat, reaching for the object you just set down.',
 '第三块屏幕的姓名栏从头开始滚动。每过一圈，你的名字就往下掉一格。座椅下面那把红斧子已经解开了搭扣。\n~门内的蓝签只写了「切勿纠正它对你的称呼」。按 B 查看机组。|Each turn of the roster moves your name down a line. The red axe is unlatched.\n~A blue tag reads “Never correct the name it gives you.” B opens the crew page.',
 [to13('scope13','不看他，请地面复核占用记录|Look away and have ground check the seats','void13'),to13('#29','答应和他轮换|Agree to change places','yield13')],'op_vacancy');
opScene13('scope13','02:18','nd','两种距离|Two distances',
 '米拉　我从你的检查单里抄了个问题。问话的那个人不坐在你们飞机上。|MIRA　I copied a question from your checklist. The one asking is not aboard.',
 '01:43　签发　FX071　／　01:42　回读　FX071\n回读的最后一位比签发早了一分钟。两份记录里，只有一份带着右座碰落笔帽的声音。\n~你们碰落笔帽时，还没有人提过这张纸。|01:43　ISSUE　FX071　／　01:42　READBACK　FX071\nThe reply precedes the order. Only one has the click of a pen cap. You dropped it before anyone mentioned the paper.',
 [to13('traffic','把两份都标成未经核实|Mark both unverified','scope13',1),to13('traffic','采信回读，请它继续引导|Trust the reply. Let it vector you','mirror13',-6)]);
opScene13('sealedEnd13','02:39','radio','窗上有人签字|Writing on the glass',
 '米拉　我收不到你们的录音了。如果货舱里有人，他没在我的人数表上。|MIRA　Your recorder stopped. Anyone aft is missing from my count.',
 '地面要求你回答，是否亲眼看见第四个人上机。\n~隔门上的蓝线还在。门下递进来一张米拉亲笔签过的「全舱检查完毕」。|Ground asks whether you saw a fourth person board. The blue wire is intact. Under it slides a certificate signed by Mira. ALL COMPARTMENTS CHECKED.',
 [to13('?sealed13','只报告驾驶舱内有三人，保留未查范围|Report three in the cockpit. Mark the rest unobserved','honestLock13'),to13('#28','交出全舱检查证明|Send the all-clear','cleanLock13')]);
// The missed RA, the forged ATC clearance and a private galley ritual are the only crossings.
scenes.traffic.opts[0][1]='ra13';
scenes.traffic.opts[1]=to13('ra13','切到对方的管制席，等待交叉许可|Monitor the other controller for crossing clearance','mirror13',-4);
opScene13('ra13','02:23','pfd','迎面而来的是机腹|A belly overhead',
 '马丁　电台跟仪表说反了。看 PFD 上的绿色指令。|MARTIN　Radio and display disagree. Read the green command on the PFD.',
 'TCAS　／　RA　　目标呼号先显示 FX071，然后从右向左改成了 SR111。\n两声继电器响过，耳机里的人叫出了你母亲的名字。两架飞机的影子都在同一块云上。\n~留意正在变化的相对高度。绿带是本机的指令。|TCAS　／　RA　The other callsign rewrites itself to SR111, right to left. Two relay clicks. A familiar name. Only one cloud shadow.\n~Use the green command on this aircraft.',
 [to13('?up13','拉开垂直间隔　↑　爬升|↑　Climb'),to13('?down13','拉开垂直间隔　↓　下降|↓　Descend'),to13('fold13','保持高度，等管制确认|Hold level. Wait for ATC','heldRA13',-5),to13('fold13','按耳机里第二个管制席的许可飞行|Follow the second controller','obeyed13',-3)]);
opScene13('fold13','02:24','ead','另一副起落架|A second set of wheels',
 '两架飞机只剩一个高度。别处有两百多盏阅读灯同时按亮。|One altitude. Somewhere, two hundred reading lights turn on.',
 '铆钉一排排从挡风玻璃外穿进来。你闭上眼。再睁开时，手腕上多了一根塑料带，印着一趟从未登上的航班。\n机长座椅背面有一张「夜间过境须知」。第一条已经被你读完了，虽然你还没转身。|Rivets pass through the windshield in rows. You blink. A plastic band names a flight you never boarded. On your seat back are transit rules. You have read the first before turning around.',
 go('e1','翻过腕带。现在是 01:11|Turn the band over. It is 01:11',0,'fold13'));
scenes.highStrip.opts[0][1]='ra13';
scenes.highPull.opts=[to13('highSafe13','让马丁接手，核对左右两份速度趋势|Hand over and compare both speed trends','highBack'),to13('#21','确认把高度留在那张纸上|Countersign the impossible altitude','ceiling450')];
scenes.highPull.line='马丁　按 P。我一接手，立刻撤下货站的高度目标。等速度带回到白线以上再签字。|MARTIN　Press P. Hand over and cancel the depot target. Wait for the speed tape to recover before signing.';
opScene13('highSafe13','02:25','pfdR','星星归位|Stars back in place',
 '右座的速度带在往回走。左座还在抬头。纸带底下有人用指甲刮出一条白线。|Speed on the right recovers. The left is still climbing. A nail scratches a white line beneath the tape.',
 '比对两侧趋势。现在右侧的数字后面有一串小写字母，认出来了，是林澈第一次单飞的签名。\n~只有两张纸都离开红区，机身的影子才会跟上。|Compare the tapes. Lin’s first solo signature curls beneath the right display. Both must clear the red before the shadow catches up.',
 [to13('#22','终止交付，交给地面|End the delivery and return','highRescued13'),to13('ra13','保留异常航迹，回到交会点|Keep the track. Rejoin the encounter','highRescued13')],'op_speed');
scenes.fireSight.opts[0]=to13('#19','确认引擎火警解除，接受救援接引|Verify fire out and accept assistance','twoBack');
scenes.fireSight.line='马丁　引擎爆响。Y 收三号推力，Z 灭火，U 呼叫地面！|MARTIN　Engine bang! Y for thrust three, Z for fire, U for ground!';
scenes.c2tear.line='林澈　门框空了！O 接上应急供氧，U 呼叫地面。|LIN　Door gone! O for emergency oxygen, U for ground.';
scenes.rack714.opts.push(to13('cargo13','把纸轮缺的那一格交给 04 签收|Give the missing tooth to 04','soldCargo13',-4));
opScene13('cargo13','01:55','ead','货站已取件|Collected at source',
 '一整排锁钩从左向右弹起。货舱门在黑暗里掀了起来。O 供氧，U 呼叫救援。|The locks let go in a row. The freight door rises into the night. O for oxygen. U for help.',
 '主货舱门的重量从总重里消失了。接着是网兜，餐车，三封寄给你自己的信。\n~腕带还在就能接通氧气。地面在等遇险信号。不要去捡那三封信。|The door vanishes from the weight sheet, then a cart and three letters in your handwriting.\n~Use the oxygen link. Ground is waiting for a distress call. Leave the letters.',
 [to13('#37','放弃货物，把余下的重量报给救援台|Abandon the load. Report remaining weight','cargoSafe13'),to13('#36','伸手去够装有回执的信封|Reach for the envelope','cargoLost13')]);
append10('e1','~夜间过境须知　白灯下，货运手册仍有效。黄灯下，先顾旅客，别再信最后一联。过境人员不得沿用本机号码。','~Transit　Under white lamps use freight rules. Under amber put passengers first. Ignore the last copy. Travellers must not use the host number.');
scenes.e1.opts=go('srVest13','推开门。让黄灯亮起来|Open the door. Let the amber lamps come on.');
opScene13('srVest13','01:12','book','无票中转|Transit without a ticket',
 '乘务长　货机上不准应铃。这里的铃响了三次，没人答应。|PURSER　Freight ignores the bell. It has rung three times here. Nobody answered.',
 '【黄灯区】\n一、有人呼叫，按一下回铃。别在扬声器里念他的名字。\n二、同一排的两盏灯若同时熄灭，沿另一条过道走。\n三、过境号码的百位沿用，十位取铃声，个位取一排经济舱的座位总数。\n!四、本页共三条。请替 04 回答。\n地毯上有一小块是湿的，恰好能站下一个人。|AMBER AREA\n1. Return a bell. Never say a name aloud.\n2. If both lights go out, cross to the other aisle.\n3. Keep the hundreds. Tens are rings. Units are seats across one economy row.\n!4. There are three rules. Answer for 04.',
 [to13('srCross13','按一次回铃，留空姓名|Ring once. Leave the name blank','ring13',3),to13('srCross13','照货运手册，始终不答|Follow the freight book. Stay silent','muteSR13',-5),to13('#12','替 04 说一声「到」|Answer for 04','called13')]);
opScene13('srCross13','01:12','cd1','值机员缺席|Unstaffed check-in',
 '座位图上，第一排亮着一盏灯，隔帘后是三盏。最后一排，左右各二，中间五盏。|One lamp in front. Three beyond the curtain. Last row, two on either side and five in the middle.',
 '在应答机 T 的 FLT ID 栏改写腕带上的过境呼号。SR 后三位。不要动历史记录上的航班号。\n~黄灯下三声铃。经济舱是 2／5／2。|Change the transit band in the transponder FLT ID field (T). SR and three digits. The historical record stays intact.\n~Three bells. Economy is 2 / 5 / 2.',
 [to13('e2','沿客舱过道寻找耳机|Follow the aisle to the headset','tagged13'),to13('#12','保留原号，跟随点名的声音|Keep the old number and follow the roll','oldID13')]);
scenes.silence.opts=go('srLights13','收好磁带，抬头看两条过道|Pocket the reel. Check the two aisles');
opScene13('srLights13','01:14','aft','靠窗的人没有影子|No shadow at the window',
 '乘务长　找到明亮的那条路。门口等你的那位，才是过境客。|PURSER　Find the lit path. The one waiting by the door is the passenger in transit.',
 '左右两边的灯按相反方向依次熄灭。手电照到耳机，耳罩上浮起两个字，写的是熄灯的那一侧。\n~选择回程过道。在尾排调头时，别跟着自己的影子。|The two light strips go dark in opposite directions. Shine your torch at the headset. It names the DARK side. Choose the return aisle.',
 [to13('?srL','沿左侧过道返回|Take the left aisle'),to13('?srR','沿右侧过道返回|Take the right aisle'),to13('e3','闭上眼，牵住伸来的手|Close your eyes. Take the hand','heldSR13',-7)]);
scenes.e6.opts[0][1]='srGate13';
opScene13('srGate13','01:23','radio','迟到的三声|Three late rings',
 '灯变白了。有人请求你再按一次回铃。|The lights turn white. A request for one more ring.',
 '【白灯区】货运手册恢复。你把腕带放在呼叫面板上。三声铃在腕带里面，又轻又远。\n~乘务长把一支笔留给你。「接下来写的只能是自己的名字。」|WHITE AREA. Freight rules return. Three delicate rings inside the band. The purser leaves a pen. “Only your own name now.”',
 [to13('e5','不应铃，把笔留在过境栏|Stay silent. Put the pen in the transit box','white13',2),to13('e5','再按一次，提醒她也该下机|Ring once more for her','lastBell13',-3)]);
scenes.e5.opts.unshift(to13('?light13','让腕带先过闸，自己最后一个走|Send the band through first. Leave last','late13'));
// One last chance to withdraw the delivery before the crossing.
scenes.c3dispatch.opts[0][1]='cReceipt';
opScene13('cReceipt','04:11','cd3','第二联先到了|The carbon arrived first',
 '林澈　我还压着第一联。你去看看打印机，下面那联是不是湿的？|LIN　I still have the top copy under my hand. Check the printer. Is the carbon wet?',
 'P-14　／　收讫 04:12　／　签收地点　驾驶舱上方 2 米\n纸是温的。墨水没干，一滴水从纸角掉到天花板上。头顶传来椅子挪动的声音。隔着金属，有人念了一遍你刚才签下的收件人。\n~热敏纸末行有一道齿孔。撕下回执，交付生效。|P-14　／　RECEIVED 04:12　／　TWO METRES ABOVE THE FLIGHT DECK\nWarm paper. Wet ink. A bead falls to the ceiling. A chair scrapes overhead. Through the metal someone reads the name you just signed.\n~The last line is perforated. Tear here to deliver.',
 [to13('xBorder','沿齿孔撕下第二联，抬头看|Tear off the carbon and look up','tear17'),to13('c4','把纸卷退回去，撤回指定签收|Wind it back and withdraw the designation','withdraw17')]);
opScene13('xBorder','04:12','nd','XEN　／　失去地平线|XEN　/　Horizon lost',
 '余工　别信面前的水平线。我说话的时候，你能看见我的声音往哪边落吗？|YU　Forget that horizon. Which way does my voice fall?',
 'P-14 交货回执　重力方向　／　收件人自定\nND 上的航路折回出发点，INS 1、2、3 依次变成横线。NULL 离你零海里，也离你一光年。GPWS TEST 无返回。\n~试着在 ND 上切到 PLAN。那只没接电的钟还在走。|P-14 received. Gravity at recipient’s discretion. Three inertial sources fail in turn. NULL is zero miles and a light year away. GPWS TEST silent.\n~Select PLAN on the left ND. An unplugged clock is ticking.',
 [to13('xWind','用纸盖住电子地平线，记录纸边的水珠|Mask the horizon. Watch the droplet','drop13',-2),to13('xWind','把 NULL 复制给全部导航源|Copy NULL to all receivers','clone13',-9)],'plan');
opScene13('xWind','04:13','pfdR','没有空气的风|Wind in a vacuum',
 '两边的高度带像拉链一样错开。头顶传来风切变警告，声源在你的话筒里。|The altitude tapes unzip. A windshear warning comes out of your microphone.',
 'WINDSHEAR　／　WINDSHEAR　／　GPWS FAIL\n纸上的水滴滚过杯沿，沿着天花板滚回原位。座椅压痕没变。右边速度带跳出一串秒数，左边那串数字是倒序。\n~林澈　「谁先听到这句，谁就先老一秒。」|WINDSHEAR　／　GPWS FAIL\nA drop runs up the ceiling and back into the cup. Right speed tape counts seconds. The left one counts backward. The seat dent stays still.',
 [to13('xNull','把座椅当作不动点，拔出纸带|Use the fixed seat dent. Collect the strip','anchor13'),to13('xDrift','跟着水滴转身，找真正的海面|Turn with the falling water','spin13',-4)]);
opScene13('xDrift','04:13','pfd','两条海平线|Two horizons',
 '米拉　别再报坡度了。你每说一次「平了」，我就得换一只手抓住你。|MIRA　Stop calling the bank. Every time you say “level” I have to catch you with the other hand.',
 '一条海平线在窗外，一条在玻璃上。你向左歪头，近处那条先跟过来，云隔了一拍才追上。\n扶手下塞着半张回执。纸上那滴水已经绕驾驶舱走了一圈。林澈的指甲仍掐在扶手的旧凹痕里。\n!近处的海上亮起一排灯。每盏灯下都有一架机头朝下的飞机。|One horizon outside. One on the glass. Tilt left and the near line follows. The clouds catch up a beat later.\nHalf a receipt under the armrest. The drop has lapped the flight deck. Lin’s thumbnail is still in the same old dent.\n!Lights on the nearer sea. Under each one hangs an aeroplane, nose down.',
 [to13('xNull','请林澈握住你的手，顺着旧凹痕摸到纸带|Take Lin’s hand. Trace the dent to the strip','anchor13 caught17',-1),to13('#42','以较近的海平线为准，追上那排灯|Level with the nearer sea and follow the lights','lost17')]);
opScene13('xNull','04:14','cd3','NULL　／　空值不等于零|NULL is not zero',
 '你把纸带按在窗上。每一行开头都有一个位置，那里从来没印过字。|You press the strip to the window. The first space in each line has never seen ink.',
 '前方三座浮岛上，各有一盏航灯。一座没有编号，一座写着零，另一座刻着你今天用过的频率。\n!G　「交给我一件未曾存在的货物。你想走，或留下来工作，都行。」\n~试验架背面　NULL 不占位置。0 占一个位置。|Three islands. No number, zero, and your last frequency. G wants one object that never existed. “Stay for work or go home.” NULL occupies no slot. Zero occupies one.',
 [to13('xDesk','交出从未填过的那一格|Offer the untouched slot','null13'),to13('#26','递交第零号回执|Hand over receipt zero','zero13'),to13('xDesk','接通 131.400，问他还招不招人|Listen on 131.400 and ask about the vacancy','job13',-3)]);
opScene13('xDesk','04:15','radio','驻站员空缺|Station agent wanted',
 'G　「能把一座机场拖到天上来的人不少。能把它放回去的人却很少。您愿意轮夜班吗？」|G　“Many can lift an airport into the sky. Few put it back. Would you take the night shift?”',
 '一份聘书从显示器下方露出来。签约人只有字母 G，试用期一栏写着「上一次你醒来以前」。\n~回程需要一枚不动的锚和一格真正的空白。地面只在守听频率上等待。另有一份空缺，给听完了第四个频道的人。|A contract signed G. Probation ends before you last woke up. Return requires a fixed anchor, a true blank and a voice on guard. The other vacancy is for a listener who heard channel four through.',
 [to13('?xHome','把飞机交给米拉，只报自己见过的事|Hand off to Mira. Report only what you saw','xHome13'),to13('?xJob','签下聘用期没有尽头的那一行|Sign the indefinite appointment','hired13'),to13('#26','留下看守货站，不留名字|Keep the station anonymously','shore13')]);

// title, card, three shots, physical exhibit, day-nine testimony
// The normal handover remains available even when fatigue opens a false approach.
const landingRisk17=()=>g.san>12&&g.san<=48;
function visibleChoice17(s,i){return s.opts[i]?.[1]!=='aBounce'||landingRisk17()}
scenes.a6.opts.push(to13('aBounce','跳过交接，抢在第二排灯熄灭前着陆|Skip handover. Land before the second row goes dark','rush17'));
opScene13('aBounce','07:36','pfd','只听到一次接地|One touchdown on tape',
 '马丁　机长，看我。刚才喊「落地」的是你。轮子还没碰到跑道。|MARTIN　Look at me. That was you calling touchdown. The wheels are still clear.',
 '雨水把中线拖成两排灯。你听见轮胎擦过道面，脚底却没有一点震动。通话记录里，自己的声音在两秒之前就说完了下一句。\n~米拉的手停在通话键上。她还在等你说出不同的话。|Rain pulls the centreline into two rows. You hear rubber on concrete but feel nothing through your feet. The recorder has your next words two seconds early.\n~Mira waits with her thumb on transmit. There is still time to say something else.',
 [to13('aAgain','「复飞。」让马丁接手，把耳机交给米拉|“Go around.” Hand over to Martin and give Mira the headset','around17',3),to13('#43','「已经落地。」坚持把飞机留在跑道上|“We’re down.” Insist on staying on the runway','forced17')]);
opScene13('aAgain','07:49','cd2','迟到十四分钟|Fourteen minutes late',
 '日内瓦货站　我们刚收到你们的第一份复飞通知。另一份在十四分钟前就到了。|GENEVA　Your first go-around report just arrived. The other one came fourteen minutes ago.',
 '第三杯咖啡已经凉了。马丁在回执的时间栏里划了一道斜线，等你自己填。\n~复飞没有改变见证人的签名。交接仍按原件办理。|The third coffee is cold. Martin draws a slash in the time box and leaves the rest to you.\n~A go-around cannot change the witness signature. The original terms stand.',
 scenes.a6.opts.slice(0,2));
const after13=[
 ['铅封完好|Seal intact','land','第一辆车开到左前门。马丁没让他们剪线。|The first van pulls up. Martin asks them not to cut the wire.','三个人从同一扇门走下去，隔门上的蓝线留给地勤。|Three step down. The blue wire stays for the engineers.','清点到第十二排，接收台说少了一样东西。你第一次敢回答「不知道」。|At row twelve they ask what is missing. For once you can say “I don’t know.”','封条还在，调查员没能证明货舱里曾经有谁。|Seal intact. No occupant established.','地面只收到三人值班的报告。没人替货舱做证。|Three on watch. Nobody signed for the hold.'],
 ['门内也是货舱|Inside is freight','cases','落地前，所有门锁同时转绿。|All locks go green.','到站人签过一遍字。你们三个人只领到了一张提货单。|One signature. One claim ticket for all three.','地面在木箱外面敲了两短一长。你们这次听懂了。|Two short knocks and one long from outside the crate. Now you understand.','清舱确认书使用的是门内的打印机。|The inspection slip came from the cockpit.','没见过的地方也签了字。下一张表格里换掉了内外两栏。|The unseen was certified. Inside and outside traded places.'],
 ['有人坐下来了|Occupied','cabin','安全带的金属扣在你耳边合拢。|A belt clicks beside your ear.','第四个人替你报了姓名。手指从座椅背面一根一根伸了过来。|The fourth says your name. Fingers curl around the seat back.','过了很久你才想起来，那声音原来就是你自己的。|Much later you recognise your own voice.','四把座椅，三处温度。|Four seats. Three warm.','它等的也许是有人纠正它。|Perhaps it waited to be corrected.'],
 ['红色封条|Red seal','crash','斧头离开支架。所有人都看见了自己的脸。|The axe leaves its bracket. Everyone sees their own face.','混乱中警铃盖过了呼救。右座上再没有人握住你的手。|Alarms drown the call. The hand on your wrist lets go.','海面上，红色封条和乘员名单落在不同的地方。|The red seal and the crew list reach different parts of the sea.','封条被撕掉了两次。|The seal was torn twice.','谁在阻拦谁，那个角度看不清。|I can’t tell who tried to stop whom.'],
 ['第四份晚餐|The fourth meal','cases','你把最后一口咽下去。包装上多了一行净重。|You swallow. A weight appears on the wrapper.','那是你今天登机时的体重。|It is your weight at boarding.','乔安替你按了接收。第二天的早餐单上，主菜换成了你的工号。|Jo accepts the shipment. Your employee number is tomorrow’s special.','生产日期晚于飞行结束。|Packed after arrival.','四份都有人领。我们只找到三把叉子。|Four meals signed out. Three forks.'],
 ['好结局 · 末班接驳车|Last connection','memory','SR139 的腕带被剪开。你没有念出任何人的名字。|The band marked SR139 is cut. You read no names.','车窗上映出一架货机，舱里只有三个很累的人。旁边的座位上有人替你留了空。|Three exhausted people in a freighter reflected in a bus window. An empty seat for you.','门合上以前，你听见那本书翻完了最后一页。没有人为它续写。|The book turns its last page before the doors close. Nobody continues it.','过境栏只填了三人。历史记录未作改动。|Three in transit. Archive unchanged.','黄灯时答，白灯时等。哪一声才是给我们的，我到现在也说不准。|Answer amber. Wait on white. Which call was for us?'],
 ['返程联|The other stub','memory','腕带顺利过了闸。闸机没有再打开。|The band gets through. The gate stays shut.','接驳车上有人朝你挥手。他戴着你的手表。|Somebody waves from the bus, wearing your watch.','你沿着原来的过道走回去。每排靠窗都有一个你。|You walk back. There is a you in every window.','一张票被使用两次。|One ticket used twice.','灯色、回铃、耳机和过道，要对上的是同一个旅客。|The light, bell, headset and aisle had to belong to one traveller.'],
 ['录用通知 · G 的驻站员|A posting from G','jet','G 用两根手指按住合同。你刚签完，下面又滑出一份。|G holds the page. Another slides underneath your signature.','你问第一班什么时候开始。听筒里传来自己在纽约叫醒机组的声音。|You ask when you start. It is your voice calling the crew in New York.','「已经开始了。现在，替他们签收。」　00:17。|“You already have. Sign for them.” 00:17.','入职时间早于起飞一分钟。|Employment began a minute before departure.','我打过那部分机。接电话的是机长。|I called the extension. The captain answered.'],
 ['好结局 · 重力归还|Gravity returned','land','三部惯导同时熄灭。水滴落进杯底。|All three inertial displays go black. The drop hits the cup.','机轮压过中线，地平线没再跟着机身转。|Wheels cross the centreline. The horizon stays put.','货舱里少了一个箱子。地上那块没有落灰的长方形，余工叫它一扇窗。|One missing crate. Yu calls the clean rectangle a window.','NULL 没有坐标，也不在运单上。|NULL is absent from the manifest.','你给地面留了一个能回话的频道。|There was a channel left for ground.'],
 ['散件到港|In separate pieces','crash','货舱门越过翼根，翻过来，像一张硬纸片。|The cargo door tumbles past the wing like stiff paper.','网兜断了。几百张空白回执在尾流里燃成一条白线。|Restraints snap. Blank receipts trail into a white line.','航线尽头，每一件都先于飞机抵达。|At the end of the route, every parcel arrives first.','货运回执写着已分拣。|SORTED, says the receipt.','那一格签的是交货，不是检查。|That box released the shipment.'],
 ['拆单救援|Split consignment','land','氧气面罩里传来马丁的呼吸。|You hear Martin through the mask.','救援台一件一件地念失物。林澈只回答了最后三项。|Rescue reads out the losses. Lin answers the last three.','担架轮子碾过封签。纸背有你们三个小时候的名字。|Stretcher wheels cross the seal. Three childhood names on its back.','人先交接，货物另案。|People first. Cargo pending.','幸好地面听懂了你说的剩余重量。|Ground understood what you meant by remaining weight.'],
 ['失去升力|Out of lift','crash','纸杯朝后滚。你已经看不见海了。|The paper cup rolls aft. The sea disappears.','失速警告一遍比一遍近。窗外的星星开始向上掉。|Stall warning. Stars fall up.','最后一笔高度记录留在纸外。|The last altitude falls off the paper.','操纵记录出现相互冲突的输入。|Contradictory inputs recorded.','直到最后一秒，另一只手都还在试着接过来。|Another hand was still trying to take over.'],
 ['最后的高度带|Last altitude tape','crash','黑暗里出现一条会发亮的海岸。|The shoreline shines in the dark.','红字照亮两只来不及松开的手。|Two rigid hands in red light.','海面铺满整块玻璃。录音在一句话中间断开。|Water fills the glass. Tape cuts off mid-sentence.','下降率记录丢失。|Descent data missing.','接手的那句话说晚了。|The handover came late.'],
 ['空椅子作证|The empty chair','land','斧刃映出的第四个人晚了一秒才转身。|The fourth reflection turns one second late.','你们同时松手，让那把椅子自己坐在那里。|You let go together. The chair sits alone.','获救后，林澈再也没肯在反光的门前照相。|Afterwards Lin would never pose by a shiny door.','支架凹了。封签不见了。|Rack bent. Seal missing.','也许你们只是在同一秒看见了不同的人。|Perhaps you saw different people at the same instant.'],
 ['无人接班|No relief','jet','你醒来时，飞机还在原来的航路上。|When you wake the course is unchanged.','杯底的咖啡已经干了，舷窗外的月亮缺了一角。|Coffee dried out. A sliver missing from the moon.','新排班表一直排到后年。每一班都只有你。|The next two years have one name on every shift. Yours.','交接没有回读。|No handover readback.','你以为只合上了一分钟眼睛。|You thought you had closed your eyes for a minute.'],
 ['没有下方|No down','jet','你把机翼放平了。林澈的笔从左窗落到了右窗。|The wings are level. Lin’s pen falls from the left window to the right.','那排灯终于对齐。你认出第一盏，是自己的翼尖灯。|The lights line up. The first is your own wingtip.','米拉每隔一圈报一次你的位置。第七圈，耳机里只剩她的呼吸。|Mira calls your position once per turn. On the seventh there is only breathing.','航迹首尾相接。地平仪在七圈里始终指示平飞。|The track closes on itself. Seven turns, all indicated level.','许岑　「我在报告上写了空间迷向。可把图纸转过来，七圈里只有我的椅子在转。」|XU　“I wrote spatial disorientation. Turn the sheet over and the only thing spinning is my chair.”'],
 ['第二次离地|Airborne again','crash','第一次接地很轻。你松了一口气，雨里的跑道却又沉了下去。|A light first contact. You breathe out. The runway sinks away under a mirror of rain.','前轮砸回道面。马丁刚喊出一个字，三排灯又一起矮了下去。|The nose gear slams down. Martin gets one word out before the lights drop away again.','第三次撞击后，塔台听见你的声音。「已经落地。」|After the third impact the tower hears you say, “We’re down.”','三组断续的胎印。最后一组从跑道左侧滑出。|Three broken sets of tyre marks. The last crosses the left edge.','许岑　「飞行记录写的是连续弹跳。录音里那句报平安的话，比第一次接地早了两秒。」|XU　“The recorder shows successive bounces. The all-clear came two seconds before first contact.”']
];
for(const row of after13){ends.push(row.slice(0,5));findings.push(row[5])}
function legacy13(f){
 return [
 f.loose15&&'落地后发现一根断掉的绑带。金属牌上写着「左座已回正」。|One cargo strap broke. Its tag read “Captain centred.”',
 f.steady15&&'俯仰记录平直了三秒，第四道笔尖仍在纸背上走。|Three seconds of level traces. A fourth pen kept writing underneath.',
 f.pioLost15&&'最后一次接管的时间，比黑匣子停转晚了半秒。|The last takeover came half a second after the recorder stopped.', 
 f.sent13&&(f.false13?'林澈从厨房打来电话，说还没走出货舱。|Lin called from a kitchen, still somewhere in the hold.':'领走的便携台一直在发送空白。|The portable is still transmitting silence.'),
 f.signal13&&'电台旁多了一份守听记录。接收人签着你的名字，落笔早了四秒。|One extra radio log. Your signature, four seconds early.',
 f.visitor13&&'回收的第四副耳机还在发热。|The fourth headset was warm.',
 f.ritual13&&'配餐单只有三笔支出。过境栏多了一只用过的纸杯。|Three charges. An extra paper cup in transit.',
 f.usedBottle13&&'灭火瓶封条的序号与黑山收据相邻。|The bottle seal and the receipt carry consecutive numbers.'
 ].filter(Boolean)
}

// Long Beach. The copied trace uses a live return path on the exhibit.
// A player with a clean dispatch can deliberately play the disputed reel.
scenes.d2.opts.push(to13('d2echo','把署名 04 的试车带也接进耳机|Monitor the test reel signed 04','spool15',-1));
opScene13('d2echo','04:03','fcp','回来的第三笔|A third stroke returns',
 '余工　「谁把演示架的输出送回了 LSAS？关掉扬声器。听听操纵柱下面。」|YU　“Who patched the exhibit back into LSAS? Kill the speaker. Listen under the column.”',
 '长滩试验记录　接收端 04　／　纵向增稳通道 LSAS\n机头轻轻抬起。马丁摊开双手，左座和右座的盘子一起往前送。纸带上印着你上一次修正的时间，尾数比现在早半秒。\n~余工　「线我只能从这头剪。你选留哪一路，我就剪另一路。」\n!04　「你累了。让我替你压住它。」|LONG BEACH　Receiver 04 / LSAS\nThe nose rises. Martin opens both hands. Both columns move forward. Your previous correction is stamped half a second early.\n~YU　“I can cut one wire from this end. Tell me which one to leave.”\n!04　“Let me hold it down for you.”',
 [
 to13('d2pulse','留原始记录，剪断 04 的签收线|Keep the original trace. Cut the receipt line','takeRack'),
 to13('d2pulse','留着复写线，让 04 帮忙修正|Leave the return live. Accept assistance','echoPitch',-3)
 ]);
opScene13('d2pulse','04:04','yoke','晚半秒的手|Half a second late',
 '左座接管。|Your controls.','LSAS　/　04　　纵向增稳通道污染|LSAS　/　04　　Return path contaminated',[]);
opScene13('d2tape','04:05','cd3','第四个落点|A fourth mark',
 '把两张纸带放到一起。|Compare both traces.',
 '马丁把记录器的盖子掀开。白线是机头，下面一行是你的手。橙线完整地抄过了一遍，到你松手时却多写了一笔。\n~林澈　「它用的是你的签名。你打算把哪张送回长滩？」\n!签收台　无动作视为同意。|Martin opens the recorder. White for the nose, the lower line for your hand. The amber copy adds a stroke just as you let go.\n~LIN　“It signed your name. Which strip goes to Long Beach?”\n!RECEIVING　No input implies consent.',
 [to13('d2check','把松手后的空白也封存，去顶板隔开复写回路|Keep the gap. Isolate the copy overhead','gap15',2),
  to13('d2pulse','照着橙线校正零点，再交给 04 一次|Zero on amber. Give 04 another pass','echoPitch',-7),
  to13('#20','把两道回路并联，交回自动驾驶|Tie the returns together and hand back to auto','pioLost15',-3)]);

