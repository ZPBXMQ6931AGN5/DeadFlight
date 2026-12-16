// Long Beach. Separate a machine's testimony from the echo that signs for a human.
amendStory('d1','同一个工号|A shared extension',
'雷耶斯　我以前在麦道工作。余工真的还留着这个号码？拿手电照两块中央屏幕下面的铭牌。|REYES　I was at McDonnell Douglas. Yu still has this number? Shine your torch under the two centre displays.',
'N671FX　改装 2004　／　M. Reyes\n~雷耶斯　「客舱拆空那天，我跟余工做了个纪念用的演示装置。只记声音，没有台词。第四栏写的是见证，没地方填名字。」\n余工　「后来我把那套表借给了 G。他要测试无人签收。我没给他飞机。」\n「你把这架飞机的名字给了他。」|N671FX　Converted 2004　／　M. Reyes\n~REYES　“When we stripped the cabin, Yu and I built a memorial exhibit. Sounds only. No dialogue. Field four was a witness, no space for a name.”\nYU　“I lent G the form to test unattended delivery. I didn’t give him the aircraft.”\n“You gave him her name.”');
amendStory('d2','第一盘记录|The first reel',
'雷耶斯　调到一号通道，听原来的交机演示。别怕，那是改装那天的声音。|REYES　Channel one. Listen to the original delivery demo. It’s a sound from the day of the conversion.',
'交机重演　AP1　原始　／　AP2　改写\n长滩档案　04 WITNESS → 黑山表格　04 RECEIVER\n雷耶斯　「两张表只对了栏号。合并两箱时，系统把 04 当成了收件人。空着就取教员档案。」\n「这能解释你的体重。解释不了谁把它念给你听。」|Delivery replay　AP1 Original　／　AP2 Revision\nLong Beach　04 WITNESS → Black Mesa　04 RECEIVER\nREYES　“They matched the fields by number. When the crates were merged, 04 became a consignee. Blank fields defaulted to the instructor.”\n“That accounts for the weight. It can’t account for the voice.”');

amendStory('d3','被撕掉的图例|The missing key',
'林澈　手册里有一页被人撕了。我拿铅笔涂了下一页。你看，雷耶斯留了三个位置。|LIN　Someone tore out the key. I shaded the page beneath. Reyes left three locations.',
'~M.R.　按旧机身的三道刻痕复原签名。机长座前的改装铭牌、第十排磁带、第十二排空货位。用手电取证。\n那行蓝字没有凹痕。你把纸翻过来，真正的三道刻痕正从反面顶出来。\n~马丁　「纸怎么在动？」|~M.R.　Rebuild the signature from three marks. Use a torch on the conversion plate, the tape in row ten and the blank pallet in twelve.\nNo pen grooves. You turn the page over. Three real grooves are pressing up from below.\n~MARTIN　“Why is the paper moving?”');
amendStory('d4','听见那架飞机|Hearing the aircraft',
'机魂　我只有一种声音。三台发动机，一台一个数字。|AIRFRAME　I have one voice. Three engines. One digit each.',
'输入 SD 发动机页底部的振动序列。\n~雷耶斯　「我选了那个数，纪念另一架飞机上的人。她从没载过他们。我也从没教她用那串数敲门。」\n你把耳朵贴在蒙皮上。敲击是从很远的地方一路传到你耳边的。|Enter the vibration signature at the foot of the SD engine page.\n~REYES　“I chose that number for the people aboard another aircraft. She never carried them. I never taught her to knock with it either.”\nYou press an ear to the skin. The knock travels the length of the hull to meet you.');
scenes.d5.text='三份证词必须齐全。漏了哪一份，可以先返回找齐。\n雷耶斯　「我跟余工赌过，谁先听见她开口就请对方喝一杯。」\n!关掉录音，我现在就说给你听。\n~她的手指在电话那头敲了两下。「我们俩等了一辈子，差点就信了。」|Find all three impressions before rubbing. You can go back for any missing piece.\nREYES　“Yu and I had a bet. Whoever heard her speak first owed the other a drink.”\n!Turn off the recorder. I’ll speak.\n~She taps twice on the phone. “We waited our whole lives. I almost believed it.”';
scenes.d6.line='雷耶斯　看见我的签字了吗？纸上那三段话都别信。只读凹痕，让飞机把话说完。|REYES　See my signature? Ignore all three lines in my hand. Read the grooves. Let the aircraft finish.';
scenes.d6.opts[0]=['恢复 04 原义，登记为记录员|Restore 04 as the witness','d9',0,'restored'];

task('d9','book','05:06','第三块糖|The third cube',
'马丁　你母亲的餐馆叫什么？我那两块糖是从长滩带回来的。试验箱里，连发票都在。|MARTIN　What was your mother’s café called? Those cubes came from the Long Beach test kit. Even had an invoice.',
'§ 8　它能抄你的「应答」，抄不到你忍住的那一声。\n三列依次为铃、留座、回应敲击。应答记 1，沉默记 0。下方四条记忆中，只有一条保留了你全部的回答。另三条各篡改了一位。请依次勾选这三条假记忆。\n~先翻到纸背，看看最后一句有没有凹痕。|§ 8　It can copy an answer. It cannot copy what you held back.\nColumns are bell, seat, knock. Yes is 1. Silence is 0. One strip keeps every choice. Three alter one response each. Select all three false strips in turn.\n~Check the back for the impression of that last sentence.',
go('d7','只保留自己做过的决定|Keep only your own choices',2,'unmasked'),seed=>{
 let values=['bell','seat','knock'].map(k=>Number(has(k)));
 let slips=[0,1,2,3].map(j=>values.map((v,i)=>i===j?1-v:v).join('')).sort();
 const valid=values.join('');
 return {picks:slips.map(s=>s.split('').join('　·　')),answer:String(slips.indexOf(valid)+1),cards:[
 parcel('past1','ead','01:11　铃声|01:11　Bell',has('bell')?'客舱铃　接通|Cabin bell　Rang':'只与两位副驾驶通话|Crew only'),
 parcel('past2','cd1','01:26　航路|01:26　Flight plan',has('seat')?'PAX111　认领 04|PAX111　Claimed 04':'多余航点已删除|Extra waypoint deleted'),
 parcel('past3','lin','01:46　林澈的相片|01:46　Lin’s image',has('knock')?'指节贴在铁皮上，正敲第二下。|Knuckles against the metal. Second tap.':'你双手举着相机，拍下封签。|Both hands on the camera, photographing the seal.'),
 parcel('past4','check','背面　／　有压痕的原文|Reverse　/　Indented original','~保留唯一真实的一条，别去逐一勾选假记忆。它会把你每按的一下都当成「是」。|~Select only the true record. Every false strip you touch counts as a yes.')],
 prompt:'按衬纸上有凹痕的指令作答|Follow the indented instruction',
 hint:e('留一条。铃、座、敲击依次为 ','Keep one. Bell, seat, knock read ')+valid.split('').join(' · '),
 why:'发票上写着两块糖。你把口袋里那第三张糖纸摊开。里面压着一行字，短得连它都没来得及抄。\n「长大了。」\n你第一次听见母亲说这三个字的时候，她已经离开你很多年了。|The invoice lists two cubes. Inside the third wrapper is an impression too short for it to copy.\n“All grown up.”\nThe first time you hear your mother say it, she has been gone for years.'}
});
scenes.d7.text='把记录员留在回路里。载人的线路在改装时已拆除，剩下两路必须同相且有电。\n~余工　「我把自己当年签的那张销案单发出去了。」\n雷耶斯隔了很久才回答。「你欠我一杯。别再挂了，听她敲完。」|Keep the recorder. The cabin circuit was removed. The two remaining circuits must match and be live.\n~YU　“I just sent out the closure form I signed.”\nReyes takes a long time to answer. “You owe me a drink. Stay on. Let her finish.”';
amendStory('d8','留给她的空行|A line for her','马丁　那天在长滩，我把空白当成了缺了一个人。这一次你来写。|MARTIN　In Long Beach I took a blank line for a missing person. You write it this time.',
'01　货机。\n02　机组三人。\n~03　有人记得我们。\n04　见证　________________\n删掉空行就删掉了记录员。填上名字就多了一个收件人。\n你在糖纸的另一面写了一行很小的字。\n~妈妈，这一回是我自己签的。|01　Freighter.\n02　Three crew.\n~03　Someone remembers us.\n04　Witness　________________\nRemove the line and the witness goes with it. Put a name there and you create a consignee.\nOn the wrapper you write in tiny letters.\n~Mum, this time I signed for myself.');
