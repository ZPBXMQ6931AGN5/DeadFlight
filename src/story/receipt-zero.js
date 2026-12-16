// Receipt Zero. Keep all previous node IDs usable by existing flight logs.
films.unshift(['cases','D+09  14:20','第零号回执|Receipt Zero','纽约，事发后第九天。调查员许岑把一张白纸放到台灯下。\n「别看正面。把灯放倒。」\n斜光下，纸里浮出一行凹痕。零点十七分，已交付。那时飞机还在纽约。|New York, nine days later. Investigator Xu Cen slips a blank page under a desk lamp.\n“Lay the lamp on its side.”\nAn impression appears. Delivered at 00:17. The aircraft was still in New York.']);
films.splice(4,0,['crew','23:29','没带行李的人|Travelling light','林澈把一只空公文箱塞进座椅背后。马丁问他去欧洲怎么不带换洗衣服。\n「签派让我带回一张纸。」\n「乔安？」马丁把胸前的证件翻到了背面。|Lin stows an empty case behind the seat. Martin asks why he needs no clothes in Europe.\n“Dispatch wants me to bring back one sheet of paper.”\n“Jo?” Martin turns his badge face down.']);
films.splice(films.length-1,0,['crew','00:16','地面专线　／　末次通话|Last call on the ground line','乔安　「机长，六周前在长滩，你签的是哪一页？」\n你　「末页。地面测试那页。」\n对面传来复印机的声音。马丁把通话键松开了。|JO　“Captain, six weeks ago in Long Beach, which page did you sign?”\nYOU　“The last one. Ground tests.”\nA photocopier starts up at the other end. Martin lets go of the key.']);
films.at(-1)[1]='01:11';
films.at(-1)[3]='00:17 收到落地回执。00:18 离地。\n起飞五十三分钟后，第三块显示器上多了三行字。\n马丁盯着其中一行。「上次只写了两条。」|Arrival receipt at 00:17. Airborne at 00:18.\nFifty-three minutes into the flight three lines appear on display three.\nMartin stares. “There were only two last time.”';
function amendStory(id,title,line,body,opts){
 let s=scenes[id];if(title)s.title=title;if(line)s.line=line;if(body)s.text=body;if(opts)s.opts=opts
}
amendStory('copy','把日期折进去|A fold across the date','马丁　纸带是我折的。怕你看见日期。我以为把它撕了，这一趟就能飞完。|MARTIN　I folded the strip to hide the date. I thought we could finish the flight if I tore it off.',
'FX 071　GVA　／　ACK 000\n打印 00:17　离地 00:18　启用 01:11\n到站时间栏被折掉了。输入起飞前确认的计划到达时刻，解锁原始打印队列。检查单在左手边。\n~背面有两个订孔。跟六周前那页纸的一样。|FX 071　GVA　／　ACK 000\nPrinted 00:17　Airborne 00:18　Active 01:11\nThe arrival field is gone. Use the scheduled arrival on the left checklist to unlock the print queue.\n~Two staple holes. Just like the page six weeks ago.',
go('zero','调出未裁切的打印队列|Get the uncut spool'));
// Anonymous source strips are permuted separately from the time offsets.
function orderStrips(entries,seed){
 const chrono=entries.map((label,i)=>({label,i})),list=chrono.slice();
 let h=seed+13;
 for(let i=list.length-1;i>0;i--){h=h*73%997;let j=h%(i+1);[list[i],list[j]]=[list[j],list[i]]}
 if(list.every((x,j)=>x.i===j))list.push(list.shift());
 return {picks:list.map(x=>x.label),answer:chrono.map(x=>list.indexOf(x)+1).join('')}
}
task('zero','cd3','01:32','重建 01　／　谁先签收|Reconstruction 01　/　First to sign',
'林澈　乔安说她只按过预览。把三个钟拨到同一秒。先查回执能不能由这次预览生成。|LIN　Jo says she only hit Preview. Put the clocks in sync. Could that preview have produced the receipt?',
'维护缓存　JFK　／　事件发生前\n三只钟的误差在这两分钟内恒定。每台设备用自己的钟，校时脉冲在同一瞬间发出。按实际发生顺序依次选取四条记录。\n~马丁　如果她碰过发货键，公司就会把整件事算在她头上。|Maintenance spool　JFK　/　Before the incident\nThree clocks, constant offsets. A single pulse reached all three at the same instant. Put the four events in real time order.\n~MARTIN　If she touched Send, the company can pin it all on her.',
go('linehold','回拨签派的私人分机|Call dispatch on the private line',1,'synced'),seed=>{
 let x=14+seed%9,y=-8-seed%10;
 let stamp=s=>'00:'+pad(16+Math.floor(s/60))+':'+pad(s%60);
 return {...orderStrips(['装入教员档案|Load instructor file','签派按下预览|Dispatch hits Preview','回执落纸|Print receipt','机轮离地|Liftoff'],seed),
 cards:[parcel('zterm','cd2','签派键盘　／　A|Dispatch keypad　/　A','SYNC　'+stamp(30+x)+'\nPREVIEW　'+stamp(54+x)+'\nSEND　—'),
 parcel('zroll','check','打印机纸芯　／　B|Printer roll　/　B','SYNC　'+stamp(30+y)+'\nACK 000　'+stamp(63+y)+'\n04　CAPT　73 KG'),
 parcel('ztime','sd','机载时基　／　UTC|Aircraft reference　/　UTC','SYNC　'+stamp(30)+'\nLOAD　INSTRUCTOR　'+stamp(46)+'\nAIR　'+stamp(120))],
 prompt:'按发生顺序点选四条记录|Select the events in time order',
 hint:'以 SYNC 为零点，分别计算各事件过了几秒。装入、预览、打印、离地。|Count seconds since SYNC on each clock. Load, preview, print, lift off.',
 why:'00:16:46　装入机长档案\n00:16:54　乔安按下预览\n00:17:03　零号回执落纸\n00:18:00　离地\n九秒。乔安有时间生成这张回执。可她一次也没按「发送」。|00:16:46　Instructor file loaded\n00:16:54　Jo pressed Preview\n00:17:03　Receipt Zero printed\n00:18:00　Wheels up\nNine seconds. Plenty of time to produce a receipt. Jo never pressed Send.'}
});
n('linehold','01:37','radio','只能传一次|One transmission','乔安　把我名字刮掉。黑山要是看见我调了原始队列，日内瓦那边就没人能替你开门了。|JO　Scrape off my name. If Black Mesa finds out I pulled the spool, nobody will be there to open the door in Geneva.',
'联邦快递签派　乔安　「黑山的委托书上，G 先写明两箱得分开走。可他后来签的改单，偏把它们并到这架飞机上。我想试试并单以后，谁会替他签字。」\n甘德管制　米拉　「你们的航班号在屏幕上出现了两次。我能在独立值班簿上留一份，但要原件，连同经办人姓名。」\n~林澈　「我答应她保密了。给我保管，地面就没有这份备份了。」|FEDEX DISPATCH · JO　“The agent handling the Black Mesa order told me to keep the crates apart. His own amendment put both on your flight. I wanted to see who would sign for him.”\nGANDER · MIRA　“You appear twice on my board. I can log an independent copy. I need the uncut strip, names included.”\n~LIN　“I promised Jo. Give it to me and there’s no ground backup.”',
'',[['向米拉发原件，公开乔安姓名|Send Mira the original with Jo’s name','manifest',0,'aircopy'],['由林澈密封，保护乔安|Seal it with Lin to protect Jo','manifest',0,'escrow']]);
amendStory('manifest','同一架飞机|On the same aircraft','林澈　我接替你。去隔门边看改签的痕迹。先别告诉马丁箱子里装的是什么。|LIN　I’ll take over. Check the alteration by the door. Don’t tell Martin what’s in the case.',
'联邦快递　FX071　普通货邮 48,200 kg\nB-27　生物实验材料　570 kg　23:06\nP-14　物理实验材料　410 kg　23:11\n黑山基地保密托运。不得拆封。\n!G　23:14　撤销分运，指定 N671FX。原始记录随货交回。禁止留底。\n~货单上有两种红。记住两件各自托运的分钟，先到在前。|FEDEX　FX071　General freight 48,200 kg\nB-27　Biology　570 kg　23:06\nP-14　Physics　410 kg　23:11\nSealed Black Mesa cargo. Contents classified.\n!G　23:14　Cancel split. Use N671FX. Return all records with load. No copies.\n~Two shades of red. Remember the tender minutes, earliest first.');
scenes.return.line='林澈　我在推力手柄后的维护台等你。你座椅上有一道压痕，越来越深。|LIN　I’m by the maintenance unit behind the throttles. The dent in your empty seat is getting deeper.';
scenes.return.text='CFDS　FCC 1 / 2　正常\n01:46　左座重量转入货舱　73 KG\n~林澈　我坐上去试了试。秤上没多一个我。马丁让我别试第二遍。\n手册夹页　M. Reyes　海那头的回声不会先于你的提问。|CFDS　FCC 1 / 2　NORMAL\n01:46　Left seat weight to freight　73 KG\n~LIN　I tried sitting there. The scale never added me. Martin said not to try again.\nManual insert · M. Reyes　An echo from across the sea cannot precede the call.';
scenes.reply.opts=go('?H','把回读交给值班人核对|Ask the watch to check the reply');
n('mira','02:14','radio','值班簿第 48 页|Page 48 of the watch log','米拉　签派刚被换下去了。换班的人问我要那张纸。我说我的传真机坏了。|MIRA　Dispatch just changed hands. The new man wants that strip. I told him my fax was broken.',
'米拉　「我把你们传来的原件夹进了值班簿。G 说打印队列是商业机密，让我连这一页都抽掉。」\n你　「你为什么肯冒这个险？」\n「刚才我让两个目标各自报人数。你们回了三。另一个问我，你想要几个。」\n~米拉把值班簿交给冰岛的夜班管制。她在页边画了一个很小的灯泡。','',go('traffic','记下接班地点　／　凯夫拉维克|Log the handover to Keflavík',0,'groundbook'));
n('linbuf','02:14','lin','夹层里的复写纸|Carbon under the lining','林澈　她还在签派席上。她要我把箱子给你看。|LIN　Jo’s still at the dispatch desk. She says you should see the case.',
'公文箱里只有复写纸，上面压出了你刚说过的每一个字。\n林澈　「我第一次飞越洋，她挑中我，因为我没参加过长滩测试。她说这里总得有一个人的声音，是他们没录过的。」\n「刚才你去货舱的时候，有个电话找我。叫我乖儿子。」\n~他把话筒推得远远的。「我爸去世那年，我还不会说话。」','',go('traffic','把复写纸留在箱底|Leave the carbon under the lining',0,'lining'));
scenes.mira.text+='|MIRA　“I filed what you sent inside my watch log. G wanted that page pulled. Trade secrets.”\nYOU　“Why risk it?”\n“I asked each target how many on board. You said three. The other one asked how many I wanted.”\n~She sends the page to the night controller in Iceland. A tiny light bulb is sketched in the margin.';
scenes.linbuf.text+='|Carbon paper holds the indent of every word you just said.\nLIN　“Jo picked me for my first crossing because I missed Long Beach. She wanted one voice they’d never recorded.”\n“While you were aft someone called me son.”\n~He pushes the microphone away. “Dad died before I could speak.”';

scenes.traffic.text='TCAS　◇ 00　／　FX071\nMAP 40 NM → 12 NM　／　80 NM → 24 NM\n米拉　「地面的第二个点，连呼号里的拼写错误都跟你们的一样。先换量程。看它在玻璃上挪不挪地方。」\n!另一架机　下到我的高度。我把孩子带来了。|TCAS　◇ 00　／　FX071\nMAP 40 NM → 12 NM　／　80 NM → 24 NM\nMIRA　“The other dot even has your callsign typo. Change range. Does it move on the glass?”\n!OTHER AIRCRAFT　Come down to my level. I brought the child.';
scenes.tracks.line='马丁　这三句来自六周前长滩的测试带。最后那口气不是。|MARTIN　Those three calls are from our test tape six weeks ago. That last breath wasn’t on it.';
scenes.drift.opts=go('ground','请马丁拿出长滩底稿|Ask Martin for the Long Beach sheet');
n('ground','02:31','crew','第七页的下半张|The bottom of page seven',
'马丁　六周前，左座没人。测试员没带配重，我就借了你的档案。你七十三公斤，对吧？|MARTIN　Empty left seat, no ballast. So I lent them your file. Seventy-three kilos. Right?',
'马丁　「测试带里有人叫你小名。我报了异常。黑山说再报一次，全组停飞。后来我把它改成了座秤漂移。」\n林澈把纸沿订孔合上。你写的「仅限地面」在第七页上半张。你的签名在下半张，已经复印到了 G 的货运合同上。\n「机长，那天是你让我用的。你愿意在录音里再说一遍吗？」\n~承认授权，马丁会实名作证，教员签字也将被追查。|MARTIN　“On the tape somebody used your childhood name. I filed it. Black Mesa threatened to ground the team. I changed it to seat scale drift.”\nLin joins the staple holes. Your GROUND ONLY is on the top half. Your signature, below, has been copied to G’s contract.\n“You said I could use it. Say it again on the record?”\n~Claim the authorization and Martin will testify. Your instructor sign-off goes under review.',
'',[['「是我准许做地面测试的。」共同署名|“I authorized a ground test.” Both sign.','pitch',2,'joint'],['「记录只写提交人。」由马丁独自具名|“Record the submitter.” Leave Martin alone on it.','pitch',-3,'alone']]);
amendStory('pitch','给余工的抄送|Copied to Yu','余工　波音技术支持。那份「座秤漂移」私下抄送过我。我想先问一句，谁把第三通道接上了？|YU　Boeing support. I got a private copy of the scale report. Who connected the third channel?',
'AP1　CLOCK +02　／　AP2　CLOCK +00\n!AP3　ARMED　／　SOUL\n余工　「机上只有两套。第三行沿用了我们借给黑山的演示画面。那是一套货运试验的叠图。先选时钟无偏差的通道。」\n~附件　2004　长滩改装记录　M. Reyes　见证栏 04 禁填人名。|AP1　CLOCK +02　／　AP2　CLOCK +00\n!AP3　ARMED　／　SOUL\nYU　“Only two aboard. The third line matches a demo overlay we lent Black Mesa for a cargo trial. Choose the clock with zero error.”\n~Enclosure　2004　Long Beach conversion　M. Reyes　Witness field 04 must carry no human name.');
amendStory('sig','同一段敲击|Same knock','林澈　打开 SD 的 ENG 页。三台发动机每次读到 04 就各敲一个数，像有人在拼命敲门。|LIN　Open ENG on the SD. Each time 04 comes up, every engine taps out one digit.',
'SDCP　选择 ENG\n~余工　「雷耶斯离开麦道以后还给这架飞机留了个记号。她说，哪怕每块屏幕都说同一句话，机身也还有自己的声音。」\n你刚把手贴上窗框，震动就停了。手拿开，它又小心地敲起来。|SDCP　Select ENG\n~YU　“Reyes left this aircraft a signature after she left McDonnell Douglas. Even if every screen spoke in unison, the hull would have a voice.”\nThe tapping stops as you touch the window frame. Lift your hand and it gingerly starts again.');
scenes.stability.opts=go('origin','保留 REC，追查叠图来源|Keep REC and trace the overlay');
task('origin','cd2','02:55','重建 02　／　三份独立报告|Reconstruction 02　/　Independent reports',
'余工　G 拿了三份「相互印证」的报告来销案。帮我看看，到底有几双眼睛看过这件事。|YU　G brought three “independent” reports to close my inquiry. Count how many eyes actually saw it.',
'卷宗　原件、一次转发、二次转发各一份。转发保留全部旧页脚，再加自己的一个。原件只有自己的页脚。G 把各份页脚打乱了。\n按原件、一次、二次的顺序点选。另有一件物证，找出来，排在最后。\n!三处确认　／　04　已签收　／　故障排除|The file contains one original, a forward and a forward of that forward. The original has one footer. Each relay keeps all previous footers and adds its own. G shuffled their order.\nSelect the original and the two relays in sequence. Put the independent physical exhibit last.\n!Three confirmations　/　04 signed　/　Closed',
go('underlay','让林澈把原纸放平|Have Lin smooth out the original',1,'onefeed'),seed=>{
 let units=['签派队列|Dispatch spool','机载叠图|Flight display','黑山报表|Black Mesa report'],locs=['cd1','ead','radio'],codes=['F2','E6','B8'],sort=perm(seed+4),ind='检查单衬纸|Checklist backing';
 let cc=sort.map((j,i)=>parcel('src'+j,locs[j],units[j],'ACK 000　/　04　RECIEVED\n'+sort.slice(0,i+1).reverse().map(x=>codes[x]).join('   ')));
 return {...orderStrips([...sort.map(i=>units[i]),ind],seed+5),cards:[...cc.sort((a,b)=>a.id.localeCompare(b.id)),parcel('src3','check',ind,'压痕　笔尖戳穿纤维，墨迹在下层。拼写正确。未发现页脚。\n~04　RECEIVED|Pressure mark. Pen puncture. Ink underneath. Correct spelling. No footer.\n~04　RECEIVED')],
 prompt:'原件 → 两次转发 → 独立物证|Source → relays in order → physical exhibit',hint:'按页脚数量 1、2、3 排列电子件，再放纸质物证。三份都有同一个拼写错误。|Sort electronic copies by footer count 1, 2, 3. All misspell the same word. Paper comes last.',
 why:'三份报告都把 RECEIVED 拼成了 RECIEVED。一条数据兜了一圈，变成了三个证人。\n余工　「我接受过这样的销案。雷耶斯为了这事跟我断了联系。等等……纸上那个词，怎么写对了？」|All three read RECIEVED. A single report went round a loop and came back as three witnesses.\nYU　“I closed a case on that basis. Reyes stopped taking my calls. Wait. Why is it spelt right on the paper?”'}
});
n('underlay','02:56','lin','在预览之前|Before Preview',
'林澈　纸一直在我手下。机长，麻烦你把灯挪到旁边。跟我说你也看见了。|LIN　My hand was on that page. Put the lamp on its side. Please tell me you can see this.',
'00:16:30　校时针在衬纸上打孔，孔壁切断了 04 的墨线。墨迹在先。乔安按下预览还要再过二十四秒。\n林澈　「是你母亲的字吧？」\n你从没给他看过母亲的笔迹。\n~孩子，别替我开门。\n~孩子，别替我开门。\n「看第二行。它在临摹，连第一行写错又涂掉的那个字，也一笔一笔描黑了。」|00:16:30　The sync punch cuts through the ink of 04. Ink first. Jo won’t hit Preview for another twenty-four seconds.\nLIN　“Your mother’s handwriting, isn’t it?”\nYou’ve never shown him a sample.\n~Don’t open the door for me, love.\n~Don’t open the door for me, love.\n“See the second one? Someone traced the first. Even the word she struck out. Stroke by stroke.”','',go('lineup','让所有能听见的人分别出声|Separate all four voices',0,'before'));
amendStory('cross','一次交接|One handover','马丁　它会抄签字，能替你说话，还缺一样东西。得有人肯接。机长，我们把这份记录交给谁？|MARTIN　It can copy a signature and borrow a voice. It still needs somebody to take delivery. Who gets our record?',
'签派　日内瓦可以做公开交接。要有独立见证。\n米拉　冰岛愿意单独接收飞机。要有能核实的地面回读。\nG　交还原始记录。机组豁免可谈。\n余工　我找到雷耶斯的旧分机了。她要听飞机自己说。\n~还有一盏灯。有人在那头翻书。接通将认领 04 座，进入另一趟航班。|DISPATCH　Geneva can make the handover public. An independent witness is essential.\nMIRA　Iceland can isolate the aircraft with a verified ground reply.\nG　Return the records. Crew exemption negotiable.\nYU　I found Reyes’ old extension. She wants to hear the aircraft.\n~One light remains. Someone turns a page. Answer to claim seat 04 and enter another flight.');
scenes.cross.opts=[
 ['A　日内瓦　／　把证词公之于众|A　Geneva　/　Go public','a1',0,'toA'],
 ['B　凯夫拉维克　／　向米拉求援|B　Keflavík　/　Ask Mira for help','b1',0,'toB'],
 ['C　黑山　／　用证据换人|C　Black Mesa　/　Trade evidence for lives','c1',0,'toC'],
 ['D　长滩　／　听取机身证词|D　Long Beach　/　Hear the airframe','d1',0,'toD'],
 ['E　04 座　／　接听整段记忆|E　Seat 04　/　Enter the memory','e1',0,'memory toE']];


