// Geneva follows the carbon. A public spool plus two signatories can substitute for it.
amendStory('a1','抵达前四小时|Four hours before arrival',
'林澈　有人刚在日内瓦替我们报了平安。打开 INIT 页。看看他让谁下了飞机。|LIN　Somebody reported us safe in Geneva. Open INIT. Look who they let off the plane.',
'INIT　FX071　／　LSGG\n到站入境　M. COLE　／　C. LIN\n!第三人由货站通道交接。\n林澈的公文箱咔哒一声开了。里面传出有人打字的声音。每按一个键，你的登机证上就少一个字母。|INIT　FX071　／　LSGG\nArrivals　M. COLE　／　C. LIN\n!Third party via freight.\nLin’s case clicks open. A typewriter starts up inside. Each keystroke lifts a letter off your badge.',
go('a2','让林澈先看那张纸|Let Lin look first'));
amendStory('a2','两名幸存者|Two survivors',
'林澈　他们把我明早要写的报告都打好了。最后一句是「机长自愿留在机上」。|LIN　They’ve typed tomorrow’s report for me. “The captain chose to stay aboard.”',
'最上面一页有你的签名。林澈把纸翻过去。背面平整。\n「这张可以作废。底下那联不一样，连我在纽约替乔安签保密书时的压痕都有。要把它交出去，她跟我都会被查。」\n~公开交接须有原始复写联。地面备份与双签可以补证。余工手里若有完整的 714 工单，也能申请复核。|Your signature sits on top. The reverse is smooth.\nLIN　“That sheet is useless. The carbon underneath still has the mark of the pledge I signed for Jo in New York. They’ll investigate us both if it goes public.”\n~Public handover needs the carbon. A ground copy with both signatures or Yu’s complete 714 file can reopen review.',
[['只撤假报告，留下复写联|Discard the forgery. Keep the carbon.','a3',0,'witness'],['销毁两张纸，履行保密约定|Destroy both sheets to keep the pledge.','a3',0,'shredded']]);
scenes.a3.line='林澈　纽约地勤在我鞋底盖了一个章。「你们三个得从同一道门下来。」试着在放行联上找它。|LIN　JFK ground staff stamped my sole. “All three off through one door.” Find that stamp on the release.';
scenes.a4.line='林澈　警告声里有我家的门铃声。机长，再听一次。那是你家的，对不对？|LIN　That alarm ends with my doorbell. Listen again. It’s yours too, isn’t it?';
scenes.a4.text='交接演练　空白段被填入告警音\nL　FL350　R　FL350　STBY　35000\n收到片段　05:46　／　素材创建　05:51\n~接着是厨房抽屉的声音。你知道它卡住时该怎么开。你在心里想了一遍。抽屉开了。\n!请确认在山脚完成交货。|Handover rehearsal　A gap fills with alarms.\nL　FL350　R　FL350　STBY　35000\nReceived　05:46　／　Created　05:51\n~A kitchen drawer sticks. You know how to free it. Just thinking about it is enough. It slides open.\n!Confirm delivery at the foot of the mountain.';
scenes.a5.opts=go('?certA','发出三人入境申请|Request entry for three');
n('a7','07:09','crew','以第二种方式作证|An alternate witness',
'米拉　复写联没了，我的值班簿还在。那一页要想生效，长滩的两位签字人必须当众承认一件事。|MIRA　The carbon is gone. My watch log survives. To use it I need both Long Beach signatories to go on record.',
'「你们明知地面测试出现了第四个声音，还在放行单上写了座秤漂移。」\n马丁停了几秒。「那句是我写的。他不知道。你可以照这个播。」\n~你看见他把登机证翻回来，胸前第一次露出自己的名字。公布两份原始口供可补齐见证。|“You heard a fourth voice on the ground. You still signed off on scale drift.”\nAfter a long pause Martin says, “I wrote that. He didn’t know. You can play this part.”\n~For the first time he turns his badge face up. Release both statements to restore the witness.',
'',[['「播完整段，包括我的授权。」|“Play it all. My authorization too.”','a6',-2,'witness substitute'],['封存证词，放弃补证|Keep it sealed. No substitute.','a6',0,'declined']]);
amendStory('a6','第三个人从哪道门走|Which door for the third',
'日内瓦货站　我们收到两份指示。一份让你走舷梯。一份让吊车把你卸下来。|GENEVA　Two instructions. One has you walk down the stairs. The other calls for a crane.',
'07:35　GVA　／　落地前最后一次交接\n公开交接将把材料同时交给地勤、管制和调查组。无独立见证时，合同自动转为机长私人签收。\n~有人把第三杯咖啡摆在副驾驶的脚边。没有人去碰它。|07:35　GVA　／　Final handover\nPublic delivery releases the file to ground staff, control and investigators. Without a witness the contract defaults to a personal receipt in the captain’s name.\n~A third coffee sits at the first officer’s feet. Nobody touches it.',
[['申请公开交接|Request public handover','?A'],['改由机长私人签收|Accept a personal receipt','#2',0,'personal']]);
