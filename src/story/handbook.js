// The recorder keeps decisions. The inserted circular quotes a prior reply in a different context.
// Private recollections are never listed as exhibits, used as puzzle answers or scored.
function tribute12(long){
 return '<p class="dim">'+e('世界观致敬 Valve 的《半衰期》（Half-Life）。','A tribute to the world of Valve’s Half-Life.')+(long?e('黑山研究设施、越界的实验与 G 的委托借鉴了原作的世界观。本作是非官方独立创作，航班与人物故事为虚构。','The research facility, the experiment and G’s commission draw on the Black Mesa setting. An independent, unofficial story with a fictional flight and crew.'):'')+'</p>'
}
const privateMoment12=id=>id==='nightlight'||id==='closing';
const past12=id=>g.log.find(x=>x.state.node===id);
function reply12(id){
 let p=past12(id);
 if(!p)return '';
 const choice=scenes[id]?.opts.find(c=>c[0]===p.label);
 // Use only known bilingual game strings, including for imported saves.
 return choice?T(choice[0]):''
}
function quote12(v){return e('「'+v+'」','“'+v+'”')}
function bulletin12(){
 let a=reply12('intro'),b=reply12('ghost');
 if(!a)return '';
 return e('机组通告　00:12　签发人　机长\n今后遇到第三行，一律','Crew circular　00:12　Signed by the captain\nOn seeing line three, always ')+quote12(a)+(b?e('。再有多余的航点，一律','. For an extra waypoint, always ')+quote12(b):'')
}
function manual12(){
 let p=T(rulePage),a=reply12('intro'),b=reply12('ghost');
 if(a&&past12('binding'))p+=e('\n§ 3 乙　首次应答范例　','\n§ 3b　First response　')+quote12(a);
 if(b)p+=e('\n§ 3 丙　处置范例　','\n§ 3c　Disposition　')+quote12(b);
 if(has('lavVoice18'))p+=e('\n§ 4 甲　从隔间回答「有人」，视为同意由 04 代班。签发人　机长','\n§ 4a　An answer of “Occupied” authorizes relief by 04. Signed, the captain.');
 if(has('lavKnock18'))p+=e('\n§ 4 甲　先敲者为本机机长。后敲者请留在原处。','\n§ 4a　The first person to knock is the captain. The second must stay put.');
 if(has('lavQuiet18'))p+=e('\n~林澈　门锁录音，九秒。你没说话。可我确实替你把左座往前挪了一格。','\n~LIN　Nine seconds on the latch tape. You never spoke. I know I moved the left seat forward a notch for you.');
 if(has('case12'))p+=e('\n~马丁　「别撕。包括那条假的。我想看看下一个拿到这本书的人，会从第几行开始信。」','\n~MARTIN　“Leave the forgery in. I want to know where the next reader starts believing.”');
 return p
}
function folio12(short=false){
 let a=reply12('intro'),b=reply12('ghost'),c=reply12('proxy'),d=reply12('linehold');
 if(!a||!past12('binding'))return '';
 let rows=[['01:11',a],['01:26',b],['01:34',c],['01:37',d]].filter(q=>q[1]);
 let detail=rows.map(([t,v])=>'<div><b>'+t+'</b>　'+quote12(v)+'</div>').join('');
 let status=c?has('recall12')?e('撤签联上只有你一个名字。原件去了哪里？','Only your name is on the withdrawal. Who has the original?'):
 has('retain12')?e('交班联已封存。保管人一栏预先填了 04。','Sealed. Custodian 04 was filled in beforehand.'):
 has('proxy12')?e('离席人签名　机长　／　','Absent party　Captain　/　')+quote12(b):e('交班联空白。机长本人在座。','Handover blank. Captain present.'):'';
 if(has('case12'))status+=e('　两件原物的领用人只有一位。','　Both exhibits were issued to one person.');
 return '<details class="echo12" '+(short||has('case12')?'':'open')+'><summary>'+e('00:12　／　以我的名义下发','00:12　/　Issued in my name')+'</summary><div class="file"><b>'+e('机长通告　／　修订生效时间早于离地','Captain’s circular　/　Effective before takeoff')+'</b><p>'+bulletin12()+'</p>'+detail+(status?'<p class="note">'+status+'</p>':'')+'</div></details>'
}
function echo12(id){
 const a=reply12('intro'),b=reply12('ghost'),c=reply12('proxy'),d=reply12('linehold');
 let note='';
 if(id==='count'&&a)note=bulletin12()+e('\n~你看了一眼表。你作出决定的时候，已经是 01:11。','\n~You chose those words at 01:11. You check your watch again.');
 if(id==='sugar'&&a)note=e('§ 3 乙　首次应答范例　','§ 3b　First response　')+quote12(a);
 if(id==='copy'&&b)note=bulletin12();
 if(id==='zero'&&a)note=e('~有人把','~Somebody copied ')+quote12(a)+e('抄进 G 的签发栏。你的名字在上面，他的在下面。',' into G’s approval box. Your name stands above his.');
 if(id==='proxy'&&b)note=e('交班签名待填　','Signature pending　')+quote12(b);
 if(id==='manifest'&&c)note=has('proxy12')?e('机长已离席。交班签名　','Captain absent. Handover signature　')+quote12(b):e('拒绝代签人　机长　／　离席人　机长','Proxy refused by　CAPTAIN　/　Missing party　CAPTAIN');
 if(id==='return'&&d)note=e('00:12　机长早已批示　','00:12　Captain’s standing order　')+quote12(d);
 if(id==='booth'&&c)note=e('01:34　你当时的决定　','01:34　You chose　')+quote12(c);
 if(id==='carbonDesk'&&c)note=has('proxy12')?e('那句','They typed ')+quote12(b)+e('压在你的名字上。马丁试着喊了一声机长。身后的座椅先转过来。',' over your name. Martin calls for the captain. The seat behind him turns first.'):e('那一格还是空的。马丁想把「机长在座」写进去。笔尖落下，先写出了一个零。','Still blank. Martin tries to write CAPTAIN PRESENT. The pen begins with a zero.');
 if(id==='cross'&&has('stay12'))note=has('dark12')?e('~闭上眼，你重新拧亮了灯。孩子没回头，往长凳里面挪了挪。','~You picture the light coming back on. The child makes room beside him without turning around.'):e('~你在心里数了数打烊后走过的客人。算上你自己，还有一个没走。','~You count the late customers in your head. Including yourself, there is one left.');
 if(id==='cross'&&has('leave12'))note=has('light12')?e('~你在心里把灯关了。那只小手很暖。你不敢想，谁牵着谁。','~In your mind you turn the light out. The small hand is warm. You dare not ask which of you is leading.'):e('~你一直想不起回去的路。可在心里牵上他的手，脚就知道该往哪儿迈了。','~You cannot recall the way back. When you imagine taking his hand, your feet know the first step.');
 if(id==='ground'&&has('retain12'))note=e('马丁　「你还留着那张交班联。出了事，要先念那张，还是先听我说？」','MARTIN　“You kept that handover. If something happens, will they read it before they hear me?”');
 if(id==='ground'&&has('recall12'))note=e('马丁　「他们拿走了原件。要告他们，恐怕只剩我的话了。」','MARTIN　“They took the original. You might only have my word against theirs.”');
 if(id==='d9'&&a)note=e('页眉上的机长训令　','Standing order above your name　')+quote12(a)+e('。落款日期是你第一次单飞那年。',' — dated the year you first flew solo.');
 if(id==='a2'&&has('proxy12'))note=has('retain12')?e('林澈　「你授权过一次。那份原件恰好能证明，拿来代签的那句话跟交班无关。」','LIN　“You gave them permission once. The original would show what you actually meant.”'):e('林澈　「撤签送走了，可他们已经把你的话抄了几份？」','LIN　“You sent a withdrawal. How many copies did they make first?”');
 if(id==='c1'&&has('case12'))note=has('retain12')?e('G　「你有我的领用条。我也有你的。我们谈的是原件。」','G　“You have my issue slip. I have yours. We’re negotiating over originals.”'):e('G　「谢谢你把两张签名一起退给了我。」','G　“Thank you for returning both signatures.”');
 return note?'\n'+note:''
}
function sceneVoice12(id){
 if(id==='closing'){
  if(has('light12'))return e('你一直在心里替她亮着灯。这会儿，收银台边只有一个小孩，脚还够不着地。','You kept the light on in your mind. Only a child sits by the till, feet dangling.');
  if(has('dark12'))return e('你记得自己熄过灯。可你还是知道，收银台旁坐着一个脚够不着地的小孩。','You remember turning the light out. You still know a child sits by the till, feet dangling.')
 }
 if(id==='booth'&&!has('proxy12')&&has('refuse12'))return e('马丁　你没签，退回来的却是已交班。把检查单下面的纸夹和电台那盒带子拿来。','MARTIN　You refused, but it came back signed. Get the clip under the checklist and the tape at the radio.');
 return ''
}
function hearing12(f){
 let q=[];
 if(f.case12)q.push(f.retain12?
  e('书记员　「许先生，您把交班联列作第三位证人了。」\n许岑　「我知道。去掉它，这一页就只剩我的名字。」','CLERK　“Mr Xu, you listed the handover as a third witness.”\nXU　“I know. Without it, mine is the only name on the page.”'):
  e('书记员　「撤签回条您收过吗？」\n许岑　「收过。原件跟它一起到了。上面是我的签名。」','CLERK　“Did the withdrawal reach you?”\nXU　“Yes. With the original. It bore my signature.”'));
 else if(f.proxy12||f.refuse12)q.push(f.proxy12?e('书记员　「可那是机长的答复，谁把它放进签名栏的？」','CLERK　“Those are the captain’s words. Who put them in the signature box?”'):e('书记员　「那一格明明是空的。您怎么知道他交了班？」','CLERK　“That box is empty. How can you tell he handed over?”'));
 if(f.lavQuiet18)q.push(e('书记员　「您为什么在这九秒上写了『无人』？」\n许岑　「那是镜子里门牌上的字。把纸翻过来。」','CLERK　“Why did you label these nine seconds VACANT?”\nXU　“I copied the sign in the mirror. Turn the page over.”'));
 else if(f.lavKnock18)q.push(e('许岑　「我把两下敲门声分给左右声道。戴上耳机之后，我才知道自己站在门的哪一边。」','XU　“I put one tap in each ear. Only then could I tell which side of the door I was on.”'));
 else if(f.lavVoice18)q.push(e('书记员　「谁准许 04 代班？」\n许岑按下播放。一个声音说「有人」。他又按了一遍。这次听清了，是他自己的声音。','CLERK　“Who authorised relief by 04?”\nXu pressed PLAY. “Occupied.” The second time, he recognised his own voice.'));
 return q.join('\n')
}
// This question has no diegetic record, answer key, score change or evidentiary cross-link.
spliceRoute('binding','nightlight');
n('nightlight','01:15','crew','打烊以后|After closing',
 '马丁　机长？我问你咖啡里搁几块糖。你已经想了半分钟了。|MARTIN　Captain? I asked how many sugars. That was half a minute ago.',
 '你忽然想起一条规矩。\n餐馆打了烊，心里也得给晚班的人留一盏灯。熄了灯，最后一个下班的人就认不出回家的路。\n你想不起是谁教的。也许是小时候看母亲收桌子，自己编的。\n她那天到底有没有回来？|You remember a rule.\nAfter closing, keep one light on in your mind for the night shift. Put it out and the last one off will lose the way home.\nWho taught you? You might have made it up as a child, watching Mum clear tables.\nDid she make it home that night?','',[
 ['信。让那盏灯亮着。|Trust it. Leave the light on.','count',0,'light12'],
 ['不信。让她关店回家。|I don’t believe it. Let her go home.','count',0,'dark12']]);
spliceRoute('zero','proxy');
scenes.zero.opts[0][0]='接过马丁递来的交班联|Take the slip Martin offers';
scenes.linehold.line='乔安　我接起来以前，你们已经在说话了。把我名字刮掉。黑山要是知道我调了原始队列，日内瓦就没人给你们开门了。|JO　You were talking before I picked up. Take my name off it. If Black Mesa learns I pulled the queue, there’ll be nobody left to let you in at Geneva.';
n('proxy','01:34','book','两个岗位|Two stations',
 '马丁　你就坐在我旁边。可我手里有两样东西，都说你走了。|MARTIN　You’re right beside me. I’m holding two things that say you left.',
 '§ 3 甲　两个不同岗位分别证实某人离席时，须将其最后一项应答转作交班签名。\n门岗留底　01:11　机长离席。铅笔戳穿了最薄的一联。\n值班调度　01:11　「左座空了。」一盘微型磁带。女声。说完有人按下了机械停带键。\n纸上这一条跟上下两行一起印的。页码、墨色、订线，连纸背的透字都一样。|§ 3a　When two stations separately confirm an absence, enter the last response of the absent party as a handover signature.\nGate post, 01:11. Captain absent. Pencil through the thinnest ply.\nDuty dispatch, 01:11. “Left seat empty.” A woman on a microcassette. A mechanical click ends the tape.\nSame print run, page numbers, ink and stitching. Even the show-through matches.','',[
 ['照 § 3 甲，把最后应答填进签名栏|Apply § 3a. Sign with my last response.','linehold',0,'proxy12'],
 ['让签名栏空着，要求当面交班|Leave it empty. Ask for a handover in person.','linehold',0,'refuse12']]);
spliceRoute('mira','booth');spliceRoute('linbuf','booth');
n('booth','02:17','cd3','领用人|Issued to',
 '马丁　交班联回来了。去检查单底下拿纸夹，再到电台取那盘带子。两样东西都借自长滩。|MARTIN　The slip is back. Get the clip under the checklist and the tape at the radio. Both came from Long Beach.',
 '黑山驻长滩试验间　每套道具只发给一人，不得转借。夹子盖住了领用人工号的末位，磁带盒的标签少了首位。\n门岗和调度是两个岗位。假如有人演了两次，领用人会是哪一个？|Black Mesa test booth at Long Beach. One borrower per kit. No transfers. The clip hides the last digit of a badge number. The cassette label has lost the first.\nTwo stations. If one person played both parts, who took the kit?','file',go('carbonDesk','调出这个人的整段试音|Play the uncut audition',0,'booth12'));
caseBook.booth=()=>({
 cards:[parcel('clip12','check','门岗纸夹　／　铅笔联|Gate clip　/　Pencil copy','长滩道具室　领用人 63□\n领用人栏和岗位栏是分开的。|Long Beach props　Badge 63□\nRole and borrower are separate fields.'),
 parcel('reel12','radio','调度磁带　／　原盒|Dispatch tape　/　Original case','长滩道具室　领用人 □38\n女声念完「左座空了」，机械键响了一下。带芯没有停。|Long Beach props　Badge □38\nAfter “Left seat empty,” a key clicks. The spool keeps turning.')],
 picks:['628　／　灯光|628　/　Lighting','638　／　台词示范|638　/　Dialogue','631　／　场记|631　/　Continuity','738　／　录音|738　/　Sound'],answer:'2',
 prompt:'找出能同时领用这两件道具的工号。|Which badge fits both labels?',
 hint:'按位重叠两组数字。方框只挡住一位。|Overlay the two labels. A square hides one digit.',
 why:'638 是黑山在长滩雇的试音员。卷宗里有两份工钱，一份算书写，一份算配音。我原来把它们列在了两个人名下。|Black Mesa hired reader 638 at Long Beach. There are two fees, one for writing and one for voice. I filed them under different names.'
});
n('carbonDesk','02:19','book','同一口气|In one breath',
 '林澈　把扬声器开着。你再翻一遍那本书，翻到第三条。|LIN　Keep the speaker on. Open the book again. Clause three.',
 '原带　「我是六三八。门岗那联是我左手写的。铅笔太尖，底下那张破了。现在录调度。左座空了。」\n咔哒。\n「这个停带声可以吗？……G 先生，机长一整晚没离开过。这样也给钱吗？」\n「照付。第三条后面加一条甲。整帖重印，按旧版装订。他们会自己填的。」\n你把纸举到灯下。连背面的透字都跟上一页对得上。马丁把书合了起来。\n「告诉我要信这本书的，也是这本书。」|Uncut tape. “Six three eight. I did the gate slip left-handed. Pencil went through. Dispatch now. Left seat empty.”\nClick.\n“Was that stop sound all right? Mr G, the captain never left. Will I still get paid?”\n“In full. Add an A after clause three. Reprint the whole gathering. Bind it like the old one. They’ll fill it in.”\nHeld to the lamp, the type showing through matches the page before it. Martin closes the book.\n“The one who told me to trust this book was the book.”','',[
 ['把交班联夹回书里，留作证物|Keep the handover in the manual as evidence','traffic',0,'retain12 case12'],
 ['寄回撤签联，索回原件|Send a withdrawal and demand the original','traffic',0,'recall12 case12']]);
spliceRoute('lineup','closing');
n('closing','03:01','crew','收银台旁|By the till',
 '马丁　机长，咖啡凉了。|MARTIN　Captain, your coffee’s cold.',
 '「关了灯，等人的那个，是不是也能下班了？」\n你低头去看他的脸。忽然想起，那时候你还没有收银台高。|“When the light goes out, does the one who waits get to go home too?”\nYou bend to see his face. You remember being too short to see over that very counter.','',[
 ['再等一会儿，留着那盏灯|Wait a little longer with the light on','cross',0,'stay12'],
 ['关灯，牵他一起走|Put it out. Take his hand and leave','cross',0,'leave12']]);
