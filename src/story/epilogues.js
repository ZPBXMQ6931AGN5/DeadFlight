// Cinematic actions and personal follow-up. The archive remembers only the most recent flight for each ending.
function revision(i,...list){ends[i].splice(2,3,...list)}
revision(0,'07:42，日内瓦。滑跑声里传来两下、两下、九下轻响。|07:42, Geneva. Beneath the rumble of the wheels, two taps, two, then nine.',
'签收簿上有三个人的笔迹。第四行空着，纸背却有整架飞机的轮廓。|Three signatures. The fourth line stays empty. On the reverse, the outline of an entire aircraft.',
'一年后，黑山的灯光熄灭。你又梦见一只手搭在餐馆的开关上。|One year later the lights at Black Mesa go out. You dream again of a hand poised on the café light switch.');
revision(1,'晨雾里，日内瓦地勤推来两架舷梯。林澈请他们撤走了一架。|In the mist at Geneva two sets of stairs roll up. Lin waves one away.',
'「说好了一道门。」三个人一前一后，踩过同一枚湿漉漉的地勤印章。|“One door, remember?” Three pairs of shoes step on the same wet ground stamp.',
'07:42。真正的到站回执吐了出来。这一次，纸跟在飞机后面。|07:42. The real receipt slides out. This time the paper comes after the plane.');
revision(2,'飞机停稳。舷梯对接。两套脚步声渐渐远去。|Chocks in. Stairs in place. Two sets of footsteps fade.',
'仓库里，你透过一道金属缝看见自己的登机证。吊车把你提了起来。|Through a slit in the metal you see your badge on the depot floor. A crane lifts you.',
'零号回执的下半行慢慢变黑。机长本人签收，七十三公斤。|The lower half of Receipt Zero darkens. Received in person. Seventy-three kilograms.');
revision(3,'你答应那个声音的一瞬间，两个航迹在地面屏幕上重合了。|As you answer the voice, the two ground tracks merge.',
'飞机向左倾斜。眼前的跑道散成几千朵白浪。|The aircraft rolls left. The runway breaks into thousands of whitecaps.',
'搜寻持续七天。只找到一本干燥的飞行手册，翻开在第一页。|Seven days of searching. A dry flight manual, open to page one.');
revision(4,'凯夫拉维克。机轮越过最后一盏灯，货箱上的霜像一只松开的手。|Keflavík. As the wheels pass the last light, the frost loosens its grip on the crate.',
'林澈推开隔门。米拉的妹妹还站在玻璃后面，举着一盏旧车灯。|Lin opens the door. Behind the glass Mira’s sister still holds up an old bicycle lamp.',
'三个人全进了屋，她才把灯关掉。|Only when all three of you are inside does she switch it off.');
revision(6,'B-27 的封签落地。冷雾里，那只小手伸进你的手套。|The seal falls from B-27. In the cold fog a small hand slips inside your glove.',
'你回到十岁那年的厨房。母亲一遍又一遍地告诫你，离炉子远些。|You are ten, back in the kitchen. Mum keeps telling you to step away from the stove.',
'地面签收了五百七十公斤的昨天。|The depot signs for five hundred and seventy kilos of yesterday.');
revision(7,'三个人走出机库，站在停车场里，不知道该坐谁的车。|Three people leave the hangar. In the car park no one knows whose car to take.',
'林澈挽起袖子。三个名字，被汗水洇成一小片海。|Lin rolls up a sleeve. Three names have bled into a small sea.',
'乔安问柜台要一张收条。职员抬起手，食指上有一圈新鲜的蓝墨。|Jo asks for a receipt. The clerk raises a hand. A ring of fresh blue ink circles his finger.');
revision(8,'一道绿光从机尾走向机头。门外，有人用粉笔沿整架飞机画了一个框。|A green light travels forward. Outside, someone chalks a box around the whole aircraft.',
'退件清单只写着「一架，含包装」。|The return slip reads “One unit, including packing.”',
'三分钟后，签派收到了下一单。备注栏写着「请分开运输」。|Three minutes later the next order arrives at dispatch. “Ship separately.”');
revision(9,'录音停了。机身的敲击也停了。|The recording stops. So does the knocking.',
'飞机落地后，长滩所有的磁带都只剩下一声拨号音。|After landing, every tape in Long Beach carries the same dial tone.',
'雷耶斯对着空杯子说，「余，刚才是谁给我们打的电话？」|Reyes looks at an empty glass. “Yu, who was it that just called us?”');
revision(10,'有人从你身后经过，坐进 04。|Someone passes behind you and settles into seat 04.',
'蒙皮一点点变冷。那串轻响沿机身往后退，最后停在一把椅子里。|The skin goes cold. Taps recede down the hull until all the sound fits inside one seat.',
'飞机失去了自己的名字。上面那个人有了你的。|The aircraft has lost her name. Her passenger now has yours.');
revision(12,'记忆里多出的一句话，足够让钟拨回去。|A single added voice is enough to turn the clock back.',
'「第一次飞大西洋？」马丁把两块糖递给林澈。|“First Atlantic crossing?” Martin hands Lin both cubes.',
'你在公文箱里拼命敲门。搭扣咔哒一声。|You beat on the inside of the case. The catches click shut.');
const findings=[
 '把 04 还给见证者，登记簿才容得下三个活人和一架会记事的飞机。G 的接口错认了栏号。更早的笔迹，接口无法解释。|Restoring field 04 made room for three people and a machine with a memory. G’s field error explains the receipt. The earlier handwriting remains unexplained.',
 '三个人从同一道门下来。入境处补录了机长，货站撤回了对七十三公斤的签收请求。|All three walked through one door. Immigration reinstated the captain. Freight withdrew its claim to 73 kilograms.',
 '落地的飞机上只有两人办理了入境。第三人的编号与零号回执上的收件人一致。|Two entries at immigration. The third crew ID matched the consignee on Receipt Zero.',
 '最后一帧地面图上看似有两架飞机。放大噪点，连雪花的位置都一样。搜寻人员从头到尾只在找一架。|Two aircraft appeared on the final ground image. Even the noise was identical. The search had only one target.',
 '值班簿里，第二架飞机停在玻璃前。隔离机位的地面秤只记录到一架，三人离机后载荷正常。|In the log a second aircraft stopped at the glass. The isolation stand weighed one aircraft. Its load was normal once three people stepped off.',
 '每两分钟，凯夫拉维克收到同一份等待报告。第五百份多了三个字。也可能只是有人碰到了话筒。|Every two minutes Keflavík receives the same holding report. Three words on the five hundredth. Or a hand brushing a microphone.',
 '断口上的指纹只来自封签外侧。有人先从外面替它打开了门。箱内始终空无一人。|The broken seal bears only an outside print. Someone opened it from the outside. There was never anyone inside.',
 '发货人那栏只有一个 G。运费凭证上盖着「预付」，付款时间却在明年。三个人回了家。乔安那一班的原始打印队列被清空了。|A single G in the sender field. Freight prepaid, with a date next year. Three people went home. Jo’s print queue was erased.',
 '机库次日恢复为空库。回收组只付了一件货物的运费。|The hangar stood empty in the morning. Recovery paid the freight rate for one item.',
 '最后能读到的记录是接通长滩旧分机的时间。记录员离席后，整条通路再也没有独立见证。|The last readable entry is the connection to Long Beach. After the recorder was lost, the entire chain had no independent witness.',
 '04 栏用掉了给飞机留的最后一处空白。见证变成了乘客，机身不再回话。|Field 04 consumed the last space left for the aircraft. The witness became a passenger. The hull fell silent.',
 '纪念装置到此结束。这里保留一段空白。|The memorial ends here. This space is left open.',
 '这段循环只有 FX071 自己的声音。它没有从过去带回任何人。|Only FX071’s own voices are on the loop. Nobody came back from the past.',
 '飞行记录里最后丢失的是主语。片刻后，三张登机证随之变白。|The final entry lost its subject. Moments later all three crew badges faded to white.',
 '签名落在收件人栏。它在另一张纸上被当作替换左座的许可。|A signature in the consignee field became permission to replace the left seat on another page.',
 '第二次登记错误后，舱门只开过一次。两套相同的脚印从门口各走向一端。|After the second missed check the door opened once. Two identical sets of footprints led away in opposite directions.'
];
function saveFinding(id){
 commit714();const item={f:{...g.flags},tm:node().time,last:g.node,count:g.log.length};
 write('flightReport.'+id,item);return item
}
let reportFlight;
function reasonsFor(id,f,src){
 if(id>=27)return after13[id-27][6];
 switch(id){
 case 18:case 19:case 20:case 21:case 22:case 23:case 24:case 25:case 26:return extras10[id-18][6];
 case 0:return f.page8?'余工交出了第八页，雷耶斯交出了改装底图。调查组把两份材料订回同一本册子。|Yu handed over page eight. Reyes added the conversion drawing. The two documents were finally bound together.':'三份刻痕首尾相接，机身签名得以独立核实。第七页的订孔里仍夹着碎纸。|The three impressions closed the loop. The hull signature checked out. One scrap still clings to the staples on page seven.';
 case 1:return f.yu714?'余工公开了借出演示架的手续。封存的九秒原声和齿痕让调查组核实了三名当班人。|Yu disclosed the equipment loan. Nine seconds of local sound and one torn ticket confirmed three people on duty.':f.substitute?'纸联已毁。米拉的异地备份和两位飞行员的实名口供替代了它。|The carbon was destroyed. Mira’s offsite backup and both pilots’ signed accounts replaced it.':'林澈保住复写联。伪造的末页没能替换底下有压痕的原始记录。|Lin saved the carbon. The forged last page could not replace the underlying impression.';
 case 2:return f.personal?'独立见证程序被主动跳过。最后签收权落在机长本人手里。|The captain chose a private receipt, bypassing the public handover.':f.declined?'替代见证没有获准公开，交接退回合同的默认条款。|The substitute testimony stayed sealed. The contract default took effect.':'复写联已毁。缺少异地备份或双签，无法补证。|Without a carbon, both an external copy and joint testimony were needed. One was missing.';
 case 3:return src==='traffic'?'量程加倍，距离也加倍。固定在玻璃上的影子被当成了可以会合的目标。|The reported distance doubled with map range. A mark fixed to the glass was treated as a rendezvous.':'素材比收到它晚五分钟。提前签收让尚未到达的机场变成了眼前的海。|The clip was created five minutes after it arrived. The early receipt turned the airport ahead into the sea below.';
 case 4:return f.appeal?'值班人根据第八页发起复核，撤销那句早于提问的回答。|Page eight reopened the review. The reply that came before the call was struck out.':'00:19 的夜班员答的是临时改过的问题。旧录音无法预先准备这句回答。|At 00:19 the observer answered an improvised question. No archived answer could anticipate it.';
 case 5:return f.hold?'机长亲自要求继续等待。地面没有第二个活人可以交接。|The captain elected to hold. There was no second person for the ground to receive.':'00:16 的声音比问题早两秒，不能作为独立见证。|The 00:16 voice preceded the question by two seconds. No valid ground witness.';
 case 6:return '霜里的手印随观察者的手一起长大。货舱温度始终是 21°C。|The print grew with the observer’s hand. The hold remained at 21°C.';
 case 7:return f.recalled?'为了换回机组，米拉交出了唯一异地副本。乔安无法证明她只做过预览。|Mira gave up the only external copy for the crew. Jo can no longer prove she only pressed Preview.':'机组豁免，发货人接收。缓存随证据一道清空，没人能把口供写完。|Crew exempt. Sender accepted. The cache went with the evidence. No statement was completed.';
 case 8:return f.kept?'保留机载缓存使交换终止。|Keeping the onboard cache ended the exchange.':!f.exclude?'第七页保留了随附人员条款。|Article seven still included the crew.':!f.ship?'退件交给了承运人。发货人从未签收。|The carrier took the return. The sender never signed.':'异地副本仍在值班簿上，全部回收条款生效。|The log retained an external copy. Full recovery took effect.';
 case 9:return src==='d8'?'机长删除空行时一同删掉了记录员。|Erasing the empty line also erased the recorder.':'机身仍在传递信号时，录音就被关掉了。|Recording stopped while the aircraft was still transmitting.';
 case 10:return src==='d5'?'三份证词没有集齐，空位的用途无法证实。|Missing impressions left the purpose of the empty field unresolved.':'身份已可核实，登记时却选择了登机。|Identity established. The boarding entry overrode it.';
 case 12:return f.splice?'填进空段的是纽约起飞前的一分钟。|A minute from before departure filled the gap.':!f.peace?'你叫了座号。那段声音留在装置里，成了下一次呼叫。|You called the seat number. Your voice became the next call.':'最后一页上，有人许诺再来一次。|Someone promised a second try on the last page.';
 case 13:return '低于理智极限后，记录中再也没有可核实的操作者。|Beyond the SAN limit no operator could be verified.';
 case 14:return '空白印章原本可以跳过姓名。|The blank seal could have left the name unfilled.';
 case 16:return '门锁录音里有三个人围着一盏灯说话。监控席的麦克风从未打开。|The latch recording caught three people discussing one light. The watch microphone never opened.';
 case 17:return f.lockedOut?'原声还在。你同意让先开口的人继续值班，真正的机长被留在了门外。|The tape survived. The first voice kept the watch. The captain stayed outside.':'K4 把同一份空速又抄了一遍，借你签名把数据提供者登记成了机长。|K4 copied a speed packet and used your signature to name its supplier captain.';
 case 15:return '回读若先于发话，就要背对声源。奇数排把一声、两声互换。|Turn away when a reply precedes the call. Exchange one knock and two on odd rows.';
 default:return ''
 }
}
function postscript(id,flight){
 if(id===11)return '';
 let text=tag(e('第九天　／　纽约 · 许岑口述','Day nine　/　New York · Xu Cen, on tape'))+'<p>'+e('「这是我交的那一稿。第二页上有人替我删了两个字，『我猜』。我照原稿念。」','“This is the draft I submitted. Someone struck two words on page two. ‘I think.’ I’ll read my copy.”')+'</p><p>'+T(findings[id])+'</p>';
 if(flight){
 let {f,tm,last}=flight;
 text+='<section><b>'+tm+' Z</b><p>'+e('许岑　「','XU　“')+T(reasonsFor(id,f,last))+e('」','”')+'</p></section>';
 let coda=legacy13(f);
 if((f.joint||f.alone)&&[0,1,4].includes(id))coda.push(f.joint?'听证席上摆了两支笔。马丁把其中一支推给你。|At the hearing, Martin slides one of the two pens over to you.':'马丁独自出席听证。他把第二把椅子拉到桌前，留到散会。|Martin testifies alone. He pulls out a second chair and leaves it there until the hearing ends.');
 if(f.aircopy&&!f.recalled&&id!==7)coda.push('米拉翻开值班簿。乔安按下的最后一个键仍清晰可见。|Mira opens the watch log. The last key Jo pressed is still legible.');
 else if(f.escrow&&[0,1,4].includes(id))coda.push('乔安值完了班。她把林澈那只空公文箱还给他，里面放了件干净衬衫。|Jo finished the watch. She returns Lin’s empty case with a clean shirt inside.');
 if(f.yu714)coda.push('工号被念出来时，余工终于把那杯凉掉的咖啡喝完了。|When her ID was read, Yu finally finished her cold coffee.');
 if(f.unwatched)coda.push('调查员拆下的灯泡完好。|The recovered bulb was intact.');
 if(f.recovery)coda.push('马丁没有删去那六百英尺。他在记录旁写了三个名字。|Martin kept the six hundred feet in the record and wrote three names beside it.');
 if(f.reopened714)coda.push('同号故障在冰晶区复发。原件让余工找到了那张从未完成的换件单。|714 recurred in ice crystals. The trace led Yu to a replacement slip that was never completed.');
 if(f.signed714)coda.push('地勤寄来你的工时费。信封里夹着一颗从未换下来的灯泡。|Your mechanic’s pay arrived with a bulb that had never been removed.');
 if(f.dark714&&id===0)coda.push('照片洗出来了。全黑的那一格背后，有一道冲着舷窗外侧按下去的指纹。|The negative was developed. A fingerprint pressed outward behind the dark frame.');
 if(f.protect714&&id===7)coda.push('回收组离开后，林澈从衣袋里取出了那张领餐条。纸还在。|After Recovery left, Lin took the meal ticket out of his pocket. The paper survived.');
 if(f.wingproof)coda.push('配餐台机务袋里那段录音也进了卷宗。调查员把第四次敲门标成了重放。|The crew pouch tape entered evidence. Investigators marked the fourth knock as a replay.');
 if(f.page8&&id!==0&&id!==4)coda.push('那份少了一页的旧报告，终于找到了原来的订孔。|The missing page fits the original staple holes.');
 if(f.gapL1||f.gapR1)coda.push((f.gapL1?'L1':'R1')+(f.slipMatch?'　／　错号黄签作废。两处门框都还在。|　Mismatch voided. Both frames were accounted for.':'　／　错号黄签上多了半个 G。|　The wrong slip bore half a G.').split('|').join('|'+(f.gapL1?'L1':'R1')));
 if(f.intrusion)coda.push('门锁只剩九秒空白。高度窗上多了一枚衬衫纽扣的印子。|Nine blank seconds in the latch. A shirt button left a mark on the selector.');
 if(f.seen3&&(f.stopTest||id===19))coda.push('林澈拍的短舱照片留下了正确的时间。右侧工单改回了未完成。|Lin’s nacelle photograph kept the correct time. The right-side ticket was reopened.');
 if(f.before||f.receiver04)coda.push('G 的委托书上没有手写日期。调查员拿掉压在上面的薄纸，才看见那个 G 的开头落在另一页的明年。|G left the date blank. When the onion skin came off, the first stroke of his initial lay on next year’s page.');
 const testimony=hearing12(f);
 if(testimony)text+='<p class="postnote">'+testimony+'</p>';
 if(coda.length)text+='<p class="postnote">'+coda.map(T).join('\n')+'</p>';
 }
 if(id===0)text+='<section class="postnote"><b>'+e('多年后　／　长滩','Years later　/　Long Beach')+'</b><p>'+e('退役那天，雷耶斯搬来两把椅子。余工提着迟了许多年的两杯咖啡。机身拆到第十排，工人从两层蒙皮中间取下一张餐馆的存根。\n\n你在背面认出了母亲的笔迹。\n「两块方糖。本人来取，已付。」\n\n起重机吊起最后一片机翼，影子扫过椅背。余工抬头，让它从头顶安安静静地飞了过去。','On retirement day Reyes brought two chairs. Yu arrived with two coffees, years overdue. At row ten a worker teased a café stub out from between two skins.\n\nYou knew the handwriting.\n“Two sugar cubes. Collected in person. Paid.”\n\nThe crane lifted the last wing. Its shadow crossed the chairs. Yu looked up and let it fly quietly overhead.')+'</p></section>';
 return '<div class="postscript">'+text+'</div>'
}


