// Memorial track. Never construct speech in the missing intervals.
scenes.e1.text='SR 111　／　JFK — GVA　／　记忆重演\n隔门那头，货舱滚轮一排排缩进地毯。你回到 1998 年的一个夜晚。\n~本机并非当年失事飞机。这里是虚构的纪念装置。它不含遇难者的声音，也不能改变历史。|SR 111　／　JFK — GVA　／　Memory\nThe cargo rollers sink under a carpet. A night in 1998.\n~This is a fictional memorial aboard a different aircraft. No voices of those lost. Nothing here can change history.';
scenes.e2.text='04 座的耳机压在一本翻开的书上。书的每一页都写着同一句话。\n~可以听，别替他们回答。\n座椅里传来一声叹息。你摘下耳机。原来是自己刚刚呼出来的那口气。|A headset at seat 04 weighs down an open book. Every page reads the same.\n~Listen. Never answer on their behalf.\nThere’s a sigh in the seat. You lift the headset. Your own breath, a moment ago.';
scenes.e3.line='林澈　屏幕上浮出蒙克顿的名字。选择记忆里通往地面的频道。|LIN　Moncton comes up on the screen. Select the ground channel in the memory.';
scenes.e3.text='纪念装置　／　资料索引\n烟雾报告　　备降目的地　哈利法克斯\nVHF 1　MONCTON　／　VHF 2　HOME\n~你把那本书翻回封面。上面写着「请勿补录」。|Exhibit　／　Index\nSmoke report　　Diversion　Halifax\nVHF 1　MONCTON　／　VHF 2　HOME\n~The cover of the book reads “Do not fill gaps.”';
scenes.e4.text='纪念装置　／　切到 ELEC\n档案说明　瑞航 111 的飞行记录器未能记录最后约五分半钟。装置在这里留下空段。\n!可按家属要求补入对话。\n~这行字在纸背没有留下任何痕迹。|Exhibit　／　Select ELEC\nArchive note　The flight recorders on Swissair 111 missed roughly the final five and a half minutes. The exhibit leaves a gap here.\n!Family members may request dialogue be added.\n~No indentation behind this sentence.';
scenes.e4.opts=go('e6','播放空段|Play the gap');
n('e6','01:22','cd3','留白|A space left open',
'林澈　空白逐渐变短了。有人在拿我们自己的声音往里面填。|LIN　The silence is getting shorter. Someone is filling it with our voices.',
'模拟声轨　／　插入来源 FX071\n你听见自己在纽约问马丁，咖啡里加不加糖。听见林澈拨动公文箱的搭扣。\n「再往里填一点，就够他们飞到天亮了。」\n你差点点头。那是你自己的声音。\n~记忆的规矩　不点名，不补录。|Simulated track　／　Insertion from FX071\nYour voice in New York asking Martin about sugar. Lin clicking the catches on his case.\n“Give them a little more time and they can fly till dawn.”\nYou almost nod. That’s your voice too.\n~No roll call. No additions.',
'',[['抽出 FX071 的插带，留下空段|Remove the FX071 insert. Leave the gap.','e5',0,'gap'],['把自己的早晨让给他们|Give them your morning','e5',0,'splice']]);
scenes.e5.text='~谨以这段静默，纪念瑞航 111 航班遇难者。\n最后一页是空白的。你把手放上去，没有写字。\n合上封底的那一刻，有人替你扶住了快要滑下去的书。|~In memory of those lost on Swissair 111.\nYou rest a hand on the blank last page without writing a word.\nAs the book starts to slip, someone gently steadies it for you.';


