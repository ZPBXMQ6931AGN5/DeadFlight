// Existing archive IDs 0–17 are stable across releases.
ends[0][0]='真结局 · 长滩的天鹅|True ending · The swan of Long Beach';
revision(0,'07:42，日内瓦。滑跑声里传来两下、两下、九下轻响。|07:42, Geneva. Beneath the wheels, two taps, two, then nine.',
 '三个人签了名。第四行空着。日光穿过纸背，照出一架飞机舒展开的双翼。|Three signatures. Nothing on line four. Sunlight through the paper spreads a pair of wings across the page.',
 '一年后，黑山的灯光熄灭。你又梦见母亲的手搭在餐馆的开关上。直到天亮，你也没等到那一声响。|A year later the lights at Black Mesa go out. You dream again of Mum’s hand resting on the café light switch. Morning comes. You never hear the click.');
const extras10=[
 ['第三声|The third voice','crash','右边的灯灭了。耳机里，三台发动机还在匀速转动。|The right light goes out. Three engines hum steadily in the headset.',
 '马丁一把拔掉耳机线。第三声来自座椅下面。|Martin pulls the plug. The third voice comes from beneath the seat.',
 '最后一条电文只有四个字。设备完好。|The last message reads EQUIPMENT SERVICEABLE.',
 '完工签名来自机长的复写联。零件至今还在纽约，铅封完整。|The captain’s carbon closed the job. The part is still sealed in New York.',
 '把录下来的三声当成了三台工作的发动机。|The three recorded tones were counted as three working engines.'],
 ['两道水痕|Two wet tracks','land','你把那句「你接手」说完。第一次，录音里没人抢在你前面说。|You finish saying “You have it.” For once nobody on tape beats you to it.',
 '返航落地。两台发动机把跑道上的雨吹成两道弧线。|Back on the ground, two engines sweep the rain into arcs.',
 '余工在医院递给你一张工单。完工栏空着。她用手挡住了下面那层复写纸。|At the hospital Yu brings an open ticket. She slips her hand over the carbon.',
 '右翼照片和领料簿进入同一份案卷。完成时间早于首次报障整整九秒。|The wing photo and stores log share a file. Completion precedes the first report by nine seconds.',
 '你们结束了交付。三个名字都出现在救护车的出车记录里。|Delivery aborted. Three names appear in the ambulance log.'],
 ['生死震荡|Divergence','crash','第一支笔画了一道波浪。第二支笔沿原路追上去。|The first pen draws a wave. A second pen gives chase.',
 '第三支笔划破了纸。你从裂缝看见整片海倒悬在头顶。|The third cuts the paper. Through the tear an ocean hangs overhead.',
 '打印机停了。桌上的水圈还在一圈圈往外扩。|The printer stops. A wet ring keeps spreading across the desk.',
 '试验架收到的第三路数据比原件晚九秒。每一次修正都在重演上一次偏差。|The third trace arrived nine seconds late. Each correction replayed the previous error.',
 '预览可以撤回。抄写时留下的第三条回路需要单独辨认。|Withdrawing the preview left its third circuit in the rack.'],
 ['死亡抬头|Above the page','crash','45,000 ft。数字终于不动了。|45,000 ft. The digits finally stop.',
 '有一秒钟，机头上方什么也没有。然后，整片大西洋从挡风玻璃顶端流了进来。|For a second there’s nothing above the nose. The Atlantic pours in at the top of the windshield.',
 '「上层货架已满。」04 把你们的货单塞到最底下一格。|“Top shelf full.” 04 files you in the bottom drawer.',
 '查不到任何空管席位签发过那道指令。打印编号对应一台仓库升降机。|No control desk issued the clearance. The printer belonged to a freight lift.',
 '43,200 英尺的限制印在飞行手册上。45,000 只出现在货站纸带上。|The manual stopped at 43,200 feet. Only the warehouse strip said 45,000.'],
 ['回到图内|Back on the chart','land','你看着马丁的脸，把那张纸撕成两半。|You look at Martin and tear the strip in half.',
 '落地以后，米拉打来电话。「你们消失了一会儿。我没舍得把纸扔掉。」|After landing Mira calls. “You disappeared for a while. I couldn’t throw the chart away.”',
 '地图边缘有两根铅笔线，伸出去，又颤颤巍巍地回来了。|Two wavering pencil lines run over the edge and back.',
 '左座记录止于 43,800。高度继续上涨的九秒钟只存在于货站打印件。|The left trace ends at 43,800. Nine more seconds of climb exist only on the depot printout.',
 '在抵达纸带上的终点前，马丁听见你亲口确认了交接。|Martin heard your handover before the printed climb was complete.'],
 ['一件空气|One parcel of air','cases','一卷黄签从前舱抽出去，越拉越长。|A roll of yellow tags streams out of the forward compartment.',
 '林澈用尽全力指向自己的胸牌。上面已经印好「内装物」。|Lin points at his badge with the last of his strength. CONTENTS.',
 '货站的地秤动了一下。没有人看见卸货。|The depot scale moves once. Nobody sees the unloading.',
 '两截黄签中有一张多走了一个号。出库申请把整段舱壁当成可交付包装。|One slip skipped ahead. The release treated a section of the cabin as packing.',
 '门框仍在，移交合同也仍然有效。|The frame remained. So did the transfer.'],
 ['退回整件|Return intact','land','你在每张纸上写了同一个大字。退。|One word across every sheet. RETURN.',
 '白噪声里有人重重咳了一声。是三个人，隔了半拍，又一声。|A cough cuts through the noise. Three people. Half a beat. Another cough.',
 '地面救援把你们接下来。马丁下了舷梯，转身数了两次。|The ground team brings you down. At the foot of the stairs Martin turns and counts twice.',
 '机组获救，当晚的货物全部封存。门框上的第四枚指纹在机身内侧。|Crew recovered. The shipment was impounded. The fourth print was inside the frame.',
 '整单撤销切断了这次移交。纸面上没有人能再拿走一部分飞机。|Cancellation left no valid claim to any part of the aircraft.'],
 ['04 号接收人|Receiver 04','cases','04　签收。那一栏里长出一小片蓝色纤维。|04 signs. A fleck of blue fibre appears in the box.',
 '你低头看自己的衬衣。袖口正一点点消失，顺着笔尖被绣进纸里。|You look down. Your cuff is unravelling into the page through the pen.',
 '三个人都回了家。每当有人敲门，你就得赶回那张纸，替他们开门。|All three people go home. At every knock you have to get back to the page to let them in.',
 'G 在回执旁写了「可重复使用」。测试室的桌上多出三把永远温热的椅子。|G wrote REUSABLE in the margin. Three chairs at the lab remain warm.',
 '一旦允许记录员代收，见证人的姓名就成了它有权领取的东西。|Once allowed to collect, the recorder could claim the names it witnessed.'],
 ['无岸货站|The shoreless depot','cases','你说「P-14」。货舱外有人说「收到」。第二次听见自己的声音时，你已经站在玻璃外面。|“P-14.” Someone outside says “Received.” When you hear yourself again you’re on the far side of the glass.',
 '一片浮在绿雾里的岩层。上方悬着海，海面上有一条飞机刚刚划过的白线。|A shelf of rock in green mist. Above it hangs a sea with the white track of a passing plane.',
 '空旷的站台上放着一小袋糖。取餐号 04。还是热的。|On the empty platform a little packet of sugar. Order 04. Still warm.',
 'P-14 底单在另一端被撕开了。寄回来的那一半，纸纤维之间夹着一滴朝上流的雨。|The P-14 stub was torn at the far end. Rain caught in the fibres runs uphill.',
 '新版表头指定接收人 04。你又单独签出了有地址的那一箱。|Receiver 04 was authorized, then given the one case that carried an address.']
];
for(let row of extras10){ends.push(row.slice(0,5));findings.push(row[5])}
function shore10(){
 // Original layered lithograph on the far side of the cargo receipt.
 let bits='',rock='',streak='';
 for(let i=0;i<135;i++){let x=(i*283)%1536,y=57+(i*i*61+i*73)%692;bits+='<circle cx="'+x+'" cy="'+y+'" r="'+(.44+i%4*.33)+'" opacity="'+(.083+i%7*.064)+'"/>'}
 for(let i=0;i<20;i++){
  let x=(i*449+253)%1724-86,y=107+(i*i*23+101)%574,s=.18+((i*5)%11)*.086;
  rock+='<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-102 9 -73 -10 -16 -16 38 -8 78 -19 123 6 57 31 8 106 -29 51 -59 65Z" fill="#061926"/><path d="M-102 9 -73 -10 -16 -16 38 -8 78 -19 123 6 4 7 -51 13Z" fill="#569784"/><path d="M-42 12 4 7 8 106Z" fill="#183e46"/></g>'
 }
 for(let i=0;i<54;i++){let x=(i*449)%1536,y=37+i*9;streak+='<path d="M'+x+' '+y+'l'+(20+i%8*27)+' -2" stroke="#f6edbd" opacity=".19"/>'}
 return '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:.85" viewBox="0 0 1536 875" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="jade10" cx=".74" cy=".43" r=".6"><stop stop-color="#a0eacf"/><stop offset=".22" stop-color="#358987"/><stop offset=".64" stop-color="#112e3f"/><stop offset="1" stop-color="#040b17"/></radialGradient></defs><path fill="url(#jade10)" d="M0 0H1536V875H0z"/><circle cx="1150" cy="347" r="128" fill="#edeac2" opacity=".72"/><path d="M0 0H1536V184Q1020 236 793 160T0 227Z" fill="#081828" opacity=".73"/>'+streak+rock+'<g fill="#f5f5cf">'+bits+'</g><path d="M0 875V694L971 550 1536 705V875Z" fill="#07121d"/><path d="M1040 572V430h167v187l-19 -3V453h-127v124Z" fill="#10212a"/><text x="1083" y="435" font-family="monospace" font-size="36" fill="#ebd6a7">04</text><path d="M775 875 1087 580 1089 580 803 875M1368 875 1142 592 1145 592 1394 875" fill="#529793"/></svg>'
}
