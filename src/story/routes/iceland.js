// Iceland tests identity with an external observer.
amendStory('b1','夜班的灯|Night shift lights',
'米拉　冰岛那边收到一份取消备降的电报，落款是我。给我看 PLAN 页，我连那份电报都没见过。|MIRA　Iceland received my cancellation. I never sent one. Let me see your PLAN page.',
'PLAN　固定北向　／　BIKF\n米拉　「我妹妹在凯夫拉维克值夜班。她小时候不敢一个人过街，我在对面用自行车车灯给她打信号。今晚让她打给你。」\n!把月亮下面那条亮路指给妹妹看。她看不见你。|PLAN　North up　／　BIKF\nMIRA　“My sister is on nights at Keflavík. She used to be afraid to cross the road. I’d signal from the other side with my bicycle lamp. Tonight she’ll signal you.”\n!Show her the bright road under the moon. She can’t see you.');
scenes.b2.line='夜班管制　姐姐说让我给你们做一次小时候的把戏。别念出灯号，还有人和你们一起在看。|NIGHT WATCH　My sister asked me for an old trick. Keep the numbers to yourself. Someone else is watching.';
amendStory('b3','手掌向外|Palm out',
'林澈　刚才那四盏灯，货舱里也有人用手电照了一遍。B-27 上有个小孩的手印。|LIN　Someone aft repeated those lights with a torch. There’s a child’s handprint on B-27.',
'封签完好　／　21 °C\n你把手贴近，手印也变大了。隔着一寸铁皮，你的手心多了条旧疤。你十岁那年在餐馆里烫过这里。\n~妈妈　只掀开一角。我透不过气。\n!仓务联　不得拆封。|Seals intact　／　21 °C\nThe print grows as your palm approaches. A scar appears on your own hand, a burn from the café when you were ten.\n~Mum　Lift just one corner. I can’t breathe.\n!Warehouse　Keep sealed.');
amendStory('b4','谁先叫了名字|Who called first',
'米拉　长滩把同一套问答用了两次。找当时真正接过你话的人，让她做地面见证。|MIRA　Long Beach used that exchange twice. Find the one who actually answered. She can witness this.',
'第十排　／　六周前的测试带　／　同一时基\n00:16　女人叫出机长小名，说跑道已清空。\n00:18　你按下通话键，临时改问「这里是哪架？」\n00:19　夜班观察员读出 N671FX。\n~见证人须回答实际提出的问题。若认错，可凭实名证词、异地备份或遗失的第八页复核。|Row 10　／　Test six weeks ago　／　One clock\n00:16　A woman uses your childhood name. Runway clear.\n00:18　You key the mic and improvise. “Which ship is this?”\n00:19　Night observer reads N671FX.\n~A witness must answer the actual question. To appeal, use signed testimony, an offsite copy or the missing eighth page.');
scenes.b5.line='林澈　切到 FUEL。米拉说，玻璃上那架飞机很容易认。它从两个钟头前就没用过一滴油。|LIN　Select FUEL. Mira says the other aircraft is easy to spot. It hasn’t used a drop in two hours.';
scenes.b5.text='机翼、中央、尾部油箱　／　趋势比对\n机上　持续下降　　镜像　读数冻结\n~夜班管制　「我这边只剩一个移动的点了。可签收许可还要地面那个人亲口回答。」|Wing, centre and tail　／　Trend comparison\nAircraft　Falling　　Mirror　Frozen\n~NIGHT WATCH　“One moving dot left. We still need the witness to speak before we can receive you.”';
scenes.b5.opts=go('?certB','把两架飞机的记录分开|Separate the two tracks');
n('b7','04:52','radio','第二次提问|Ask again',
'夜班管制　先于提问的那个人说她是你母亲。要不要把另一段也放给你听？|NIGHT WATCH　The voice before your call says she is your mother. Shall I play the rest?',
'备用记录　N671FX 之后还有半句。\n「……尾号念完了，马丁，把那小姑娘的车灯还我。」\n那是米拉。她曾是长滩地面测试的独立观察员。她在报告的第八页写了异议。提交给你的副本只到第七页。\n~复核需公开观察员身份，米拉将退出这次值班。|An alternate record continues after N671FX.\n“…There’s your tail number. Martin, give me back the little girl’s bike light.”\nMira. Independent observer at Long Beach. She filed her dissent on page eight. Your copy stopped at seven.\n~An appeal names her. She will be taken off the watch.',
'',[['公开第八页，请接班人核准|Release page eight for a fresh review','b6',0,'ice appeal'],['不牵连米拉，放弃核准|Keep Mira out. Waive clearance.','b6',0,'declined']]);
amendStory('b6','马路的另一边|The other side of the road',
'马丁　一条跑道在地上。一条亮在挡风玻璃里。两边都有人招手。|MARTIN　One runway on the ground. One on the windscreen. Someone waving at both.',
'隔离机位　／　须核实地面见证，否则继续等待。\n~夜班管制　「小时候我以为过了马路灯就会灭。其实姐姐会一直等到我进了家门。」\n玻璃里的人开始拼命拍打另一面的玻璃。|Isolation stand　／　Hold unless a ground witness is verified.\n~NIGHT WATCH　“I used to think the light would go out once I crossed. My sister always waited until I got inside.”\nThe figure in the glass pounds on the far side.',
[['请求地面隔离机位|Request the isolation stand','?B'],['留在海上等那个人|Wait over the sea for the figure','#5',0,'hold']]);


