// Black Mesa. A copy outside the cabin changes the deal.
amendStory('c1','明年谁来收货|Next year’s consignee',
'经办人 G　接一号线。机长，你们的飞机有一点难得。每次交班，它都还在。|G　Channel one, Captain. Your aircraft has a rare quality. Every time the watch changes, it is still there.',
'G　「我请黑山把两件分开发。他们照办了。单独一件送到空仓，门口的秤纹丝不动。合在一起，就有东西肯替我们签字。」\n「明年，可能会有一段时间，站里一个活人也没有。补给照样得送进去。我想知道那一笔到底能不能算数。」\n林澈把通话纸带转过来。G 说到「明年」时，日期那一格，2004 年的 4 被描成了 5。\n~「把原件交还给我。三个人都能走。」|G　“I had Black Mesa send each piece alone. The scale outside the empty depot never moved. Put both together and something will sign.”\n“Next year there may be nobody left alive at the station for a while. Supplies will still have to get through. I need to know if that signature will hold.”\nLin turns over the strip. At the word NEXT, someone has made the 4 in 2004 into a 5.\n~“Return the originals. All three of you can leave.”');
amendStory('c2','把人从包装里扣掉|Remove crew from packing',
'林澈　他把你签过字的下半张订在合同后面。上面那半张，我从乔安那儿拿到了。|LIN　He stapled the signed half to the contract. Jo gave me the other half.',
'交接条款第七页　「承运器及随附人员，计入包装。」\n~原件上半页　「仅限地面。飞行人员不参与移交。」\nG　「你可以援引原件。记住两件事。人得先豁免，货得退给发货人。回收组还要拿走全部副本，包括地面那份。」|Article seven　“Carrier and attending personnel included as packaging.”\n~Original upper half　“Ground only. Flight crew excluded from transfer.”\nG　“Invoke the original. Exempt crew first. Return the shipment to sender. Recovery also wants every copy, including any on the ground.”');
scenes.c3.line='G　我只能按你刚签的那一版收货。先把物理材料的净退回量告诉我。|G　I can only take what you just signed for. Give me the return weight for Physics.';
amendStory('c4','零号收件人|Consignee zero','林澈　你已经按公斤报过一遍了。有人还想让你再报一遍名字。|LIN　You already declared the weight. Somebody wants you to declare your name as well.',
'04　收件人未登记。按下空章可跳过。\n~妈妈　签个字。从前家长会我总是替你签。现在轮到你了。\n你小时候，她确实签过一次。之后你学会照着她的字签。她早就看出来了，却假装整整一年都没发现。|04　No consignee. Use the blank seal to skip.\n~Mum　Sign. I signed your school forms. Your turn now.\nShe did. Once. Then you learned to copy her name. For a whole year she pretended she couldn’t tell.');
amendStory('c5','退件人|Return address','G　你在找发货人。翻到第二联。别看抬头，看是谁付的回程运费。|G　Looking for the sender? Second copy. Skip the letterhead. Who paid the return freight?',
'第一联　承运人　／　飞机连同包装移交\n第二联　发货人　／　原路退回　　运费已付　G\n~你用指腹摸过那个字母。摩擦过的地方发烫。\n「为什么只签一个字母？」\n「上次留全名的时候，他们把人也退回来了。」|First copy　Carrier　/　aircraft with packing\nSecond copy　Sender　/　return to origin　Freight prepaid　G\n~The letter feels hot under your finger.\n“Why just an initial?”\n“The last time I gave a full name they sent the man back too.”',
[['按第二联退给发货人 G|Return to G, the sender','?recall',0,'ship'],['转给承运人|Transfer to the carrier','?recall',0,'carrier']]);
n('c7','05:03','radio','米拉的那一页|Mira’s page',
'米拉　有个男人要收走我的值班簿。他连上面那个小灯泡都知道。是你让他来的吗？|MIRA　A man wants my watch log. He even knows about the little light bulb. Did you send him?',
'G　「我说过，全部副本。你不能把它落在别人家里。」\n米拉　「我把这一页撕下来交给他，明天就没法证明乔安只是按了预览。想清楚。」\n~保留这份备份，回收组会把飞机一并回收。|G　“All copies. You can’t leave it in someone else’s house.”\nMIRA　“If I tear out that page, tomorrow nobody can prove Jo only hit Preview. Be sure.”\n~Keep the backup and recovery will take the aircraft too.',
'',[['「是我。交给他吧。」|“Yes. Give it to him.”','c6',-3,'recalled'],['「没见过他。保留那一页。」|“Never seen him. Keep the page.”','c6',0,'protected']]);
amendStory('c6','清空缓存|Empty the cache','林澈　我们以前一直以为他要拿走的是纸。听听马丁，还记得你叫什么吗？|LIN　I thought he meant the paperwork. Ask Martin. Does he remember your name?',
'回收协议　须同时满足机组豁免、发货人接收、交还异地副本。缺一项则连机回收。机上缓存须一同清空。\n~林澈把三个人的名字抄在自己的袖口上。「总得给明早留个开头。」|Recovery terms　Crew excluded. Sender accepts. Offsite copies surrendered. Any omission forfeits the aircraft. Clear the onboard cache as well.\n~Lin writes three names on his cuff. “Somewhere to start in the morning.”',
[['清空记录，履行已签条款|Clear records. Enforce the signed terms.','?C'],['留下机载缓存，拒绝交换|Keep the cache. Refuse the deal.','#8',0,'kept']]);
