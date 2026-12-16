// 2004 • Paper trail. A missing original stays missing after the preview.
function append10(id,cn,en){
 let s=scenes[id],parts=s.text.split('|');s.text=parts[0]+'\n'+cn+'|'+parts[1]+'\n'+en
}
function doorSlip(seed){
 let p=41+seed%47,l=seed%2===0;
 return {wrong:l?'L1':'R1',left:p+(l?1:0),right:p+(!l?1:0),number:p}
}
function nightNotes(id){
 const t=doorSlip(g.roll);
 switch(id){
 case 'latch714':return g.job.heard?
 '~录音已封存。马丁用两短一长回应。在你跨过门槛后，他会从里面复锁。|~Recording filed. Martin answers short, short, long. He will lock up behind you.':
 '!录音空白。可以直接离开。没有那九秒，谁先回到左座就由门外的人说了算。|!Tape blank. You may leave. Without those nine seconds, the first one back wins the left seat.';
 case 'traffic':return has('intrusion')?
 '!门锁　无录音　／　高度预选 45000　写入人 04。马丁的手还在图板上。|!LOCK　NO TAPE　/　45000 preselected by 04. Martin still has both hands on the chart.':
 '~左座预选仍为 35000。04 的新高度只出现在纸上。|~The selector still reads 35000. The new altitude exists only on paper.';
 case 'fireLog':return has('seen3')?'~林澈把你在右窗留下的照片贴在工单上。第一张上，熏痕刚过铆钉。签字后拍的那张，黑线又长了两指宽。|~Lin staples your window photo to the ticket. The streak above the old rivets has grown by two fingers since the sign-off.':'~林澈把吊架底片举到顶灯下。你们当时在数灯，忘了看灯后面的东西。|~Lin holds up the pylon negative. You had been counting lamps. Neither of you looked behind them.';
 case 'c2audit':return '留底　／　L1  '+t.left+'　　R1  '+t.right+'　　货门底联  '+t.number+'\n~只撤销和底联不同的那一张。|Counterfoils　L1  '+t.left+'　　R1  '+t.right+'　　MASTER  '+t.number+'\n~Void only the copy that differs from the master.';
 case 'c2tear':return '!'+t.wrong+'　／　门框还在。门中间那一整块空气，连同你们的耳鸣，已签收。|!'+t.wrong+'　/　The frame remains. The air inside it, including the ringing in your ears, has been delivered.';
 case 'd9last':return has('page8')?'~第八页末，米拉写道「我证明他当时坐在这里。我没替他答应任何事。」|~Mira’s dissent reads “I attest that he sat here. I consent to nothing on his behalf.”':'~第七页的订孔撕开了一点。露出来半句「……只证明他在这里」。|~A torn staple hole on page seven reveals half a sentence. “…only attest he was here.”';
 case 'd8':return has('damped')?'~三次试验里，只有最后一次，敲击声停下来等你写完。|~Only on the last test did the knocks pause to let you finish writing.':'';
 default:return ''
 }
}
append10('sugar','糖纸背面是餐馆的取餐单。母亲在「经手」栏画勾，在「取走」栏等你自己签。她把两截纸分开收。','It’s an order slip from the café. Mum ticked SEEN, then waited for you to sign COLLECTED. She filed the halves separately.');
append10('manifest','两箱各有发票。合订以后，收件联却只剩一张。压在订脚下面的 G，很像有人没画完的数字 6。','Separate invoices, just one receipt after binding. The G beneath the staple looks like a half-written six.');
append10('underlay','乔安把打印机拔了电。衬纸还在往前走，一次一齿。每一齿正好是签一个名字的宽度。','Jo unplugged the printer. The backing advanced another notch. Just enough room for a name.');
append10('d2','~余工　「别把两张表对齐。空着半行，对着灯看。」\n两个 G 隔着纸重合了。一个写在六周前借用栏里，另一个写在明年的签收栏里。','~YU　“Offset them half a line. Hold them up to the light.”\nTwo Gs meet through the paper. One borrowed the form six weeks ago. The other signs for delivery next year.');
append10('traffic','飞行手册页边　MAX ALT　43,200 ft。\n!热敏纸另印一行　「爬升至 45,000。那里没有别的飞机。」下方印着货站的秤号。','Aircraft limitation　MAX ALT　43,200 ft.\n!Thermal strip　“Climb to 45,000. No other traffic there.” A depot scale number follows.');
append10('e1','~门边的排号从 03 直接跳到 07。乘务长把手指停在两块牌子之间。她一直站在那儿给谁让路。','~The row numbers go from 03 straight to 07. The purser holds a finger in the gap. She’s been making room for someone.');
append10('e2','~椅背上没有姓名。04 的牌子背面有魔术贴，粘着一小撮从前舱帘子上扯下来的红线。','~No name. The back of the loose 04 placard has snagged a few red threads from the forward curtain.');
// Both slip numbers are available in the folio as soon as the player handles the yellow tags.
const rack10=caseBook.rack714;
caseBook.rack714=seed=>{
 const f=rack10(seed),d=doorSlip(seed);
 [d.left,d.right,d.number].forEach((n,i)=>{
  let c=f.cards[i],p=c.body.split('|');
  c.body=p[0]+'\n~'+(i<2?'移交联':'底联')+' № '+n+'　／　不同号作废，切勿移交。|'+p[1]+'\n~'+(i<2?'TRANSFER':'MASTER')+' № '+n+'　/　Void a mismatch before transfer.'
 });
 return f
};
amendStory('latch714','门槛上的九秒|Nine seconds at the threshold',
 '马丁　我看着飞机。想听九秒原声就先锁门，再按通话。也可以直接核验，把门留给我。|MARTIN　I have the aircraft. Lock and listen if you want the nine seconds. Or review now and leave me the door.',
 '门内有三个人。门外有人用你的声音喊林澈开门。林澈伸手捂住你嘴，那句话还是说完了。\n余工　「门锁录音走本机。消音只会撤掉那行告警。右侧那笔工单，库房至今没发料。」\n~听过通话，马丁会在你离开后复锁。没听就走，他会替你留门。|Three people inside. Outside, your voice begs Lin to open up. He covers your mouth. The sentence finishes anyway.\nYU　“The lock records locally. Acknowledging only clears the line. Stores never issued anything for the right side.”\n~Listen now and Martin will lock up after you. Otherwise he will leave the door for you.',
 [['保留未决单和现有证物|Preserve the open ticket and available evidence','seal',0,'open714'],['把告警登记成灯泡误报，按消音|Write it off as a bulb and silence it','seal',0,'muted714']]);
spliceRoute('bunk714','threshold');
n('threshold','02:08','door','谁先回来了|First one back',
 '林澈　停在门外。马丁在左座旁边，左座上还有一个你。把过门那九秒的事再说一遍。|LIN　Stay outside. Martin is beside the left seat. You’re already in it. Tell me what happened at the door.',
 '防滑条上压着两枚同样的鞋印。一枚鞋尖向里，一枚鞋尖向外。两枚之间有一道窄窄的干痕，刚好能放下一张糖纸。','',[]);
function threshold10(){
 const secured=has('sealedFD');
 amendStory('threshold',null,secured?
 '马丁　门从里边锁了。我听见两个你。让刚才守门的那个人回敲一遍。|MARTIN　Bolted from inside. I hear two of you. Ask whoever kept watch to knock back.':
 '林澈　我给你留了门。刚才进来那位说你还得晚九秒。他把衬衫挂在你的位置上了。|LIN　I left the door for you. The one who came in said you’d be nine seconds late. His shirt’s on your seat.',
 secured?'你隔着门把录音放给他们听。门外的你还没开口，里面的那一个就说出了暗号。\n~马丁总是在你说完后才敲，两短一长。\n!「你也有钥匙。让先说对的那个人值班。」|You play the tape through the door. Before you speak, the other you gives the password.\n~Martin always waits until you finish. Short, short, long.\n!“You have a key too. Let the first one who answers take the watch.”':
 '你从门缝里抽出两张领餐条。较早那张压在湿衬衫下，墨迹还没干。另一张被林澈攥成一团，他的拇指正按在你的名字上。\n!高度预选窗的数字自己跳了一格。|Two meal tickets slide under the door. The earlier one lies under the damp shirt, ink still wet. Lin is crushing the other with his thumb over your name.\n!A digit changes in the altitude selector.',
 secured?[['等马丁回敲两短一长，再进去|Wait for Martin’s return knock','reply',2,'answered'],['承认先答对的人，自己留在门外|Recognize the first reply and stay outside','#17',0,'lockedOut']]:
 [['请林澈实名确认，封存另一张领餐条|Have Lin identify you and file the other ticket','reply',0,'intrusion'],['给衬衫的主人签发第四张证件|Issue a fourth badge to the owner of the shirt','#25',0,'receiver04 badge04']])
}
scenes.traffic.opts.push(['接收秤号发来的 45,000 英尺指令|Accept 45,000 ft from the scale','highStrip',-1,'highSheet']);
n('highStrip','02:23','fcp','纸上的天空|A paper sky',
 '马丁　读一遍高度上限。然后告诉我，刚才是谁准许我们离开这张图的。|MARTIN　Read the limit. Then tell me who cleared us off the chart.',
 '当前　35,000 ft　／　机型上限　43,200 ft\n请求　45,000 ft　／　签发台　仓储 04\n~米拉在电话里一张张翻航路纸。「我这里最高那张，到不了你说的地方。」|Current 35,000 ft　/　Limit 43,200 ft\nRequested 45,000 ft　/　Issued by STORE 04\n~Mira turns charts one at a time. “My last sheet doesn’t go that high.”','',
 [['划掉货站指令，保持原高度|Strike the order and hold the original level','tracks',1,'heldLevel'],['跟随 04，越过限制线|Follow 04 beyond the limit','highPull',-4,'overLimit']]);
n('highPull','02:24','pfd','最后一张航图|The last chart',
 '林澈　左侧过了四万三。纸带在往上走，真正的星星还在原处。|LIN　Left side above forty-three. The strip keeps rising. The real stars haven’t moved.',
 '43,800　↑　／　目标　45,000\n地平线压在你膝盖上。头顶的阅读灯灭了一盏，随即又亮起来。灯罩里有一座城市，所有的马路都通向一张空椅子。\n~马丁攥住你的袖口。「看我。别看那把椅子。」|43,800　↑　/　Target 45,000\nThe horizon is in your lap. A reading light goes out and comes back. Inside the lens every road of a city ends at one empty chair.\n~Martin grips your sleeve. “Look at me. Leave the chair.”','',
 [['听马丁的声音，交还操纵，终止飞行|Follow Martin’s voice and abort the flight','#22',0,'highBack'],['让数字继续走到 45,000|Let the numbers run to 45,000','?high',0,'ceiling450']]);
n('fireLog','02:31','sd','零件没有出库|No part issued',
 '余工　右发那一行是谁关的？把状态页上完工栏和领料栏放到一起。|YU　Who closed the right engine item? Line up the completion and issue columns.',
 '714-R　／　完成　签名同机长　／　领用　0\n林澈　「我把两张底片对过了。吊架后面那道黑线变长了。我们当时还在猜它是哪一拍。」\n~余工　「有人拆走了封存袋。袋口还热着。你现在追问，我还来得及把异议送进站里。」|714-R　/　COMPLETE　Captain signed　/　ISSUED 0\nLIN　“The dark streak has grown between the two negatives. We thought it was a lamp beat.”\n~YU　“The bag is gone. The seal is still warm. Challenge it now and I can still file.”','',
 [['要求余工追回原件，中止试验|Demand the original and stop the test','ground',-2,'stopTest'],['维持完工，继续交付|Leave it closed and continue delivery','fireSight',-3,'fire3']]);
n('fireSight','02:32','ead','右翼下的白光|White under the wing',
 '林澈　右窗一片白。三号发动机报警了。04 还在读一张已经作废的放行单。|LIN　White flash to the right. Engine three alarm. 04 is reading an expired release.',
 '机身向右猛地一沉。隔着两副耳机，你听见马丁吸气。警告盖过了后半句，开头三个字倒是很清楚。\n~「我接手。」\n!G　「落地前请勿打断交接。第三台的声音，我这边还有。」|The airframe lurches right. You hear Martin inhale through two headsets. The alarm buries everything after his first words.\n~“I have it.”\n!G　“Do not interrupt delivery. We still have the sound of the third engine.”','',
 [['回应马丁，结束任务并返航|Acknowledge Martin and return','#19',0,'twoBack'],['让录音代替失去的第三声|Accept the recording for the missing third voice','#18',0,'fireEcho']]);
scenes.ground.time='02:33';
// The transfer copy describes a different door on different flights.
spliceRoute('c2','c2audit');
n('c2audit','03:48','manifest','黄签背面|The yellow backs',
 '马丁　我把三截黄签拼好了。两扇门都关着。哪一扇已经被人当成货交走了？|MARTIN　I’ve pieced the slips together. Both doors are shut. Which one has been shipped?',
 '纸轮只记录金属的动作。黄签却有两层，背面那层记的是所有权。\nG 刚送来一张出库申请。货名那一格画了一块长方形，四角有弧度。林澈举起来，严丝合缝地套在门框上。|The counter records metal moving. The second layer of each slip records title.\nG sends a release. A rectangle with rounded corners replaces the description. Lin holds it up. A perfect fit for the door.','',
 [['撤销 L1 的移交联|Void the L1 transfer','?seal',0,'voidL'],['撤销 R1 的移交联|Void the R1 transfer','?seal',0,'voidR'],['两张都盖同意章|Approve both transfers','c2tear',-2,'soldDoor']]);
n('c2tear','03:49','ead','缺了一扇门的重量|The weight of a missing door',
 '林澈　纸上的门被撕下来了。别签第二张！|LIN　Somebody tore the door out of the paper. Don’t sign the second one!',
 '餐巾纸齐齐贴上隔门。耳机里只剩一阵没完没了的白噪声。你看见马丁在说话，听见的却是叉车倒车的声音。\n~交接台只肯退还整件货物。撤销整份合同，这一趟就到此为止。\n!「单独补发门框即可。包装内人员已登记。」|Napkins flatten against the partition. White noise fills the headset. Martin’s lips move. You hear a reversing forklift.\n~The desk accepts whole returns only. Cancel the entire contract and the run ends here.\n!“Resend frame only. Persons inside packaging already listed.”','',
 [['撤销整单，终止飞行，交地面救援|Cancel delivery. End the flight and call for help','#24',0,'cancelledDoor'],['只补发门框，保留包装清单|Replace the frame and keep the packing list','#23',0,'emptyFrame']]);
scenes.c3.opts.push(['沿用新版表头，由 04 代收物理材料|Use the new header and assign 04 to the physics case','c3dispatch',0,'receiver04']);
append10('c3','P-14 的磅单后另附一张空单。退回只需填重量。要改收件人，必须另签一联。','A blank waybill follows the weight ticket. Weight alone returns P-14. A new consignee needs a separate signature.');
n('c3dispatch','04:11','blank','没有街道的地址|An address without a street',
 'G　先报品名。等那边回答了，再报收件人。别把两句话连起来念。|G　Name the article. Wait for an answer before you read the consignee. Keep those sentences apart.',
 '04　RECEIVER　／　承运人自行选择移交范围\n第一联　全部货物，含未列出的包装。\n第二联　仅 P-14，退回地址处只有一组重力读数。\n~你念了一声「物理材料」。尾舱的滚轮开始往上滚。|04　RECEIVER　/　Carrier to specify scope\nCopy 1　All contents, including unlisted packing.\nCopy 2　P-14 only. The return address is a set of gravity readings.\n~You say “Physics material.” The aft rollers start rolling uphill.','',
 [['只签 P-14，指定收件人 04|Sign P-14 alone over to 04','?outside',0,'p14to04'],['允许 04 签收整架货机|Allow 04 to receive the aircraft','#25',0,'allTo04'],['作废新表头，按原件办理|Void the new form and return to the original','c4',1,'cancel04']]);
spliceRoute('d2','?swing');
n('d2echo','04:03','fcp','回来的第三笔|A third stroke returns',
 '余工　你们让 04 补过一次空速。预览撤了，试验架却把那一刻当成了零点。看这三条笔迹。|YU　You let 04 fill a speed gap. The preview is gone. The test rack still treats that instant as zero. Watch the three pens.',
 '第一支笔记录抬头，第二支笔描一遍。等第三支笔压下去，第一支已经在写低头。每来一张复写纸，弧线就深一点。\n马丁用手压住两只空杯子。桌面上第三只杯底的水圈却在往上爬。\n~余工　「我能把长滩那块演示板接回来。你得认得哪一路已经拆了。」|The first pen records a rise. The next traces it. When the third touches down the first has started a descent. Each copy deepens the curve.\nMartin holds two cups still. The ring of a third climbs the wall.\n~YU　“I can restore the exhibit. You need to know which circuit was removed.”','',
 [['接回长滩演示板，分离复写信号|Restore the exhibit and separate the copies','d2check',0,'takeRack'],['批准每一笔修正，等待曲线相抵|Sign off each correction and wait for cancellation','#20',0,'echoPitch']]);
n('d2check','04:05','oh','空座不通电|The empty seats stay dark',
 '雷耶斯　抬头看三盏小灯。这是纪念装置的接线图。让笔尖继续走，把那排拆掉的座椅留在黑暗里。|REYES　Three lamps above you. The memorial wiring. Keep the pen moving. Leave the removed seats in darkness.',
 '长滩展架　／　记录回路\nLSAS　纵向轨迹　原件留存\nCAB　客舱信号　已拆除\nREC　独立记录　原件留存\n~让两份原件同时发亮。只留下那一处空白。|Long Beach exhibit　/　Recording circuit\nLSAS　Pitch trace　retained\nCAB　Cabin signal　removed\nREC　Independent record　retained\n~Light both original traces. Keep the gap dark.','iso',go('d3','收下停稳后的第一张纸带|Keep the first steady trace',2,'damped'));
spliceRoute('d9','d9last');
task('d9last','book','05:11','餐馆最后一单|Last order at the café',
 '林澈　你母亲为什么还在等？翻开手册。检查单订脚和维护终端上也有半截纸。|LIN　Why is your mother still waiting? Open the manual. Check the staple on the checklist and the roll at MCDU 3.',
 '餐馆打烊，母亲在门口喊一个早就回家的人。你问她为什么。她把挂单翻过来给你看。每份外带都要两个人经手。少一笔，她就得一直等。\n~今夜机长手册里也夹着三张窄纸。按发生的先后排好，千万别替等在门口的人回答。|Closing time. Mum calls after someone who went home hours ago. You ask why. She turns over the order. Every parcel needs two hands. Miss a mark and she must wait.\n~Three slips in the manual tonight. Put them in time order. Never answer for the one at the door.',
 go('d7','对齐订孔，归还两截糖纸|Match the holes and return both halves',2,'lastOrder'),seed=>{
  const pieces=[
   ['厨房存根　／　叫号|Kitchen　/　Called','订单 04　有人叫了号。纸边完整，墨迹未干。|Order 04 called. Wet ink. The edge is whole.'],
   ['门口底联　／　见证|Door　/　Seen','圆孔切掉半个号码。孔里粘着蓝墨，缺口还没撕开。|A round hole cuts through wet blue ink. The edge remains attached.'],
   ['柜台签条　／　取走|Counter　/　Collected','撕口穿过圆孔。签收处是空白。别替我写。|The tear divides the punched hole. The signature is blank. Don’t write for me.']
  ],order=perm(seed+5);
  return {picks:order.map(i=>pieces[i][0]),answer:[0,1,2].map(i=>order.indexOf(i)+1).join(''),
   cards:[parcel('cafe10','book','糖纸内层|Inner wrapper',pieces[2][1]),parcel('binder10','check','检查单订脚|Checklist staple',pieces[1][1]),parcel('galley10','cd3','复写带起点|Carbon roll',pieces[0][1])],
   prompt:'哪一笔先落下？|Which mark came first?',hint:'先有蓝字，后有孔，最后撕开。|Ink, hole, tear.',
   why:'母亲一直等到那个孩子自己跑回来，举起沾着糖的手。「妈，我拿了。」机身这回没有跟着学。|She waited for the child to run back holding up a sticky hand. “Mum, I got it.” This time the airframe didn’t repeat it.'}
 });
scenes.d8.opts.push(['把空行交给 04，授权它签收|Authorize 04 to sign for delivery','#25',0,'receiver04']);
function state10(){
 if(g.node==='threshold')threshold10();
 if(g.node==='traffic'){
  scenes.traffic.opts[0]=has('intrusion')?
   ['取消 04 预选的 45,000，记下量程变化|Cancel 04’s 45,000 preset and log the range','tracks',3,'refused04']:
   ['记录距离随量程成倍变化|Log the doubling of the range','tracks',3]
 }
 if(g.node==='latch714'&&g.job.heard)g.flags.sealedFD=true;
 if(g.node==='c2tear')log714('doorGap',[0,0,3],doorSlip(g.roll).wrong+'  04　／　移交已生效|'+doorSlip(g.roll).wrong+'  04　/　Transferred');
 if(g.node==='fireSight')log714('rightBurn',[0,4,2],'右发警报盖过交接读回。|The right engine alert obscured the handover.');
}
