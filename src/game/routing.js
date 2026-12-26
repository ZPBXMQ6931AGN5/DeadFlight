// Reconstruct the choices from the current save. Never pull evidence from another run.
const ink714=()=>has('open714')&&!!g.job.heard&&has('bite714')&&has('honest714')&&!has('signed714');
const hasSubstitute=()=>has('aircopy')&&has('joint');
const mayAppeal=()=>has('joint')||has('groundbook')||has('page8')||has('wingproof');
const recallClear=()=>!has('aircopy')||has('recalled');
const inHistory=id=>g.log.some(it=>it.state.node===id);
const foundOrOpen=id=>g.node===id||inHistory(id);
function investigationDest(dest){
 if(dest==='ground'&&!has('stopTest')&&(has('signed714')||has('muted714')&&!has('reopened714')))return 'fireLog';
 if(dest==='?swing')return has('fill714')||has('supplanted714')?'d2echo':'d3';
 if(dest==='?seal')return has('slipMatch')?'c3':'c2tear';
 if(dest==='?outside')return has('receiver04')&&has('p14to04')?'cReceipt':'c4';
 if(dest==='?high')return 'highPull';
 if(dest==='?frost')return (has('muted714')||g.job.wear[0]>=75)?'repeat714':'speed714';
 if(dest==='?H')return has('aircopy')?'mira':'linbuf';
 if(dest==='?certA')return has('witness')?'a6':hasSubstitute()?'a7':ink714()?'a8':'a6';
 if(dest==='?certB')return !has('ice')&&mayAppeal()?'b7':'b6';
 if(dest==='?recall')return has('aircopy')?'c7':'c6';
 return dest
}
// The same terminal displays different testimony depending on custody and co-signers.
function flightNotes(id){
 switch(id){
 case 'count':return has('bell')?'!呼叫记录　已应答。请勿重复占座。|!Bell answered. Do not allocate a seat as well.':'';
 case 'manifest':return has('aircopy')?'~乔安的私人分机已经停机。|~Jo’s private extension has gone dead.':has('escrow')?'~乔安　「我还在。林澈的公文箱有夹层。」|~JO　“Still here. Lin’s case has a false bottom.”':'';
 case 'bio':return has('knock')?'!对敲回执　已确认箱外有活人。|!Return knock logged. Live person confirmed outside.':'~取景器里站着两个你。照片上只有封签。|~Two of you in the viewfinder. Only the seal on film.';
 case 'ground':return has('groundbook')?'~米拉刚把长滩值班簿上的名字念了一遍。马丁没有看你。|~Mira read the names from the old watch log. Martin won’t look at you.':'~林澈把复写纸垫在马丁面前。他看了一眼，没有抽掉。|~Lin slips a carbon beneath the sheet. Martin lets it stay.';
 case 'pitch':return has('alone')?'!马丁划掉了抄送栏里的第二个名字。「这次按你说的写。」|!Martin crosses the second name off the copy list. “Your words this time.”':has('joint')?'~马丁挪开右手，露出下面的分机号。「她姓余，是我私下找的。」|~Martin lifts his hand from the extension. “Yu. I went to her privately.”':'';
 case 'underlay':return has('bell')?'!第三行正在纸上长出来。笔画照着你按铃时指尖的纹路走。|!A third line grows, following the whorls of the finger that rang the bell.':'';
 case 'cross':return has('aircopy')?'~米拉保留原件。乔安已经离席。|~Mira holds a copy. Jo has been replaced.':has('escrow')?'~乔安还在值班。唯一的底稿在林澈手里。|~Jo remains on duty. Lin holds the only spool.':'';
 case 'a1':return has('aircopy')?'!接班签派　「乔安无权出具证明。交出她私留的复印件。」|!RELIEF DISPATCH　“Jo has no authority. Surrender her copies.”':'~乔安　「我让林澈替我带一张白纸回来。要是已经有字了，记住，留底。」|~JO　“I asked Lin for a blank sheet. If someone’s written on it, keep the carbon.”';
 case 'a2':return !hasSubstitute()&&ink714()?'~余工　「我保留了门锁原声、有齿痕的那张纸和你留下的空段。用我的工号，也能补一次。」|~YU　“I have the latch recording, the bitten ticket and the gap you left. My employee ID can open a review.”':hasSubstitute()?'~米拉有原件，长滩有双签。可以补证。|~Ground copy and both signatures intact. Fallback available.':'!本次无法补证。|!No alternate witness on this flight.';
 case 'a6':return has('yu714')?'~独立见证已核准　／　工单 714 原件与余工证词|~Witness approved　/　Original work order and Yu’s statement':has('witness')?(has('substitute')?'~独立见证已核准　／　值班簿及两份口供|~Witness approved　/　Watch log and both statements':'~独立见证已核准　／　林澈的复写联|~Witness approved　/　Lin’s carbon'):'!见证缺失　／　默认私人签收|!Witness missing　/　Personal receipt by default';
 case 'b1':return has('groundbook')?'~米拉画在页边的小灯泡，现在亮了。|~The lamp in the margin of Mira’s log just lit up.':'~乔安　「我看过那份电报。页脚跟 G 的合同用的是一个编号。」|~JO　“I saw the telegram. Same footer as G’s contract.”';
 case 'b5':return !has('ice')&&!mayAppeal()&&pageOpen()?'~最后补证机会　核验结束前，按 I 追查第八页。|~Last chance. Press I to find page eight before leaving this check.':'';
 case 'b4':return mayAppeal()?'~备用见证可用。|~A second review is available.':'!目前无备用见证。按 I 可追查第八页。|!No alternate witness yet. Look for page eight with I.';
 case 'b7':return has('wingproof')?'~复核来源　机务袋里的第四次敲门原带，附米拉的笔迹。|~Review source　Mira’s annotation on the fourth-knock recording.':has('page8')?'~复核来源　余工归还的第八页。|~Review source　Page eight returned by Yu.':has('groundbook')?'~复核来源　米拉的独立值班簿|~Review source　Mira’s log':'~复核来源　马丁以实名申请调阅原始测试带|~Review source　Martin requests the master under his own name.';
 case 'b6':return has('ice')?(has('appeal')?'~接班人已核对第八页。|~Relief controller verified page eight.':'~00:19 回答人　米拉　／　有效|~00:19　Mira confirmed as witness'):'!00:16 的发话早于问题。地面拒绝确认。|!The 00:16 call precedes the question. No authorization.';
 case 'c1':return has('aircopy')?'!他报出了米拉的值班证号。|!He reads out Mira’s duty ID.':'~林澈坐在公文箱上，朝你摇头。|~Lin sits on the case, slowly shaking his head.';
 case 'c6':return 'CREW '+(has('exclude')?'✓':'×')+'　SHIPPER '+(has('ship')?'✓':'×')+'　COPY '+(recallClear()?'✓':'×');
 case 'd4':return has('knock')?'~你听出自己在第三排敲过的节奏。机身把它原样还给了你。|~The airframe returns the rhythm you tapped in row three.':'';
 case 'd8':return has('joint')?'~马丁早就签好了。他给你留出了左边的位置。|~Martin has signed, leaving the left side for you.':has('alone')?'~马丁递来一支笔。「这回，咱俩一起。」|~Martin passes you a pen. “Together this time.”':'';
 case 'e1':return has('fold13')?'~两张座位图已经对齐。页码从 01:11 重新开始。|~The seat plans line up. Page numbers start again at 01:11.':has('memory')?'~你自己接起了 04 号的呼叫。|~You took the call from seat 04.':'~呼叫铃有人应，04 有人坐。理智动摇时，两笔登记重合了。|~Bell answered. Seat claimed. With SAN low, the two entries merged.';
 case 'e5':return has('splice')?'!尾段出现 FX071 的声音。|!FX071 audio at the end.':!has('peace')?'!耳机里一直留着你叫座号的回声。|!Your call to the seat is still on the tape.':'~磁带尽头没有人说话。|~No one speaks at the end of the reel.';
 default:return ''
 }
}
function itemText(s,active,k){
 if(!active){
   if(k==='book')return manual12();
   let v=T(specialFact(k));
   if(k==='ead'&&!g.pax&&past12('intro'))v+='\n'+bulletin12();
   return v
 }
 let notes=[nightNotes(s.id),flightNotes(s.id),notes714(s.id)].filter(Boolean).map(T).join('\n');
 return (s.id==='binding'?manual12():T(s.text))+echo12(s.id)+(notes?'\n'+notes:'')
}
