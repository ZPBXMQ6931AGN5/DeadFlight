// Optional investigation. Four documented handovers, one sequence compatible with every trace.
const custody=[
 ['M','马丁 · 机组|Martin · Crew','签字台录音|Signing desk audio','「我跟 G 一见面就吵，乔安让我们错开。我们中间至少隔了一个人。」\n保安记录印证两人没有相邻交接。|“G and I always fight. Jo kept us apart. At least one between us.”\nThe guard confirms Martin and G never signed consecutively.'],
 ['Y','余工 · 技术支持|Yu · Support','封套背印|Pressure mark','「我把笔夹在本子里了。最后签字的人会把笔还给门卫。」\n门卫回执上的笔迹与余工不符。她不是最后一个。|“I clipped my pen inside. The last one had to return it to the guard.”\nThe guard’s receipt is in another hand. Yu was not last.'],
 ['J','乔安 · 签派|Jo · Dispatch','纸屑下的蓝墨水|Ink under a paper fleck','「我第一天用蓝墨水。有人把纸订歪了，又拆了重订。」\n乔安的墨迹覆盖了前一个人的压痕。她不是第一位。余工的订孔又切掉了那条蓝线，乔安在余工之前。|“My first day using blue ink. Someone redid the staples.”\nJo’s ink covers an earlier impression. She wasn’t first. Yu’s staple cuts the blue line. Jo preceded Yu.'],
 ['G','G · 委托经办人|G · Agent','移交表残卷|Transfer slip','「我离开时，还有人在等。」\nG的撕条有下联接收人的半枚骑缝章。G 不是最后一位。|“There was someone waiting when I left.”\nHalf a receiving stamp straddles G’s tear-off strip. He was not last.']
];
const pageOpen=()=>has('before')&&!g.pax;
function pageIndex(){
 const draft=g.handovers||'',files=g.interviews||'',done=has('page8');
 if(!pageOpen())return '<p>'+e('线索未齐。等到有人把衬纸放在斜光下，再查长滩的档案。','Follow the paper under the raking light before reopening Long Beach.')+'</p>';
 let header=tag(e('支线　／　长滩　·　六周前','Side inquiry　/　Long Beach six weeks earlier'))+'<h3>'+e('谁拿走了第八页？','Who took page eight?')+'</h3>';
 if(done)return header+'<div class="rebuild">'+['G　8 → 8|G　8 → 8','乔安　8 → 8|Jo　8 → 8','余工　8 → 7|Yu　8 → 7','马丁　7 → 7|Martin　7 → 7'].map((s,i)=>'<div><b>'+pad(i+1)+'</b>'+T(s)+'</div>').join('')+'</div><p>'+e('余工　「是我取的。第八页是观察员米拉写的异议。G 说把人叫回来再录一次，声音就能对上。我答应过米拉，再也不让他录她的声音。」\n\n「我抽走了她的名字，也抽走了整份报告里唯一一句『不同意放行』。后来黑山拿着剩下七页，告诉所有人，没人反对。」','YU　“I took it. The observer, Mira, filed a dissent. G wanted to record her again to match the voice. I’d promised her he never would.”\n\n“I removed her name. I also removed the only objection to release. Black Mesa showed everyone the other seven pages. Unanimous.”')+'</p><p class="clue">'+e('余工交出第八页。冰岛线在燃油复核结束前取得它，可申请第二次见证。','Yu hands over page eight. Recover it before finishing the fuel check in Iceland to secure a second review.')+'</p>';
 let interview=(g.lastInterview||'').slice(0,1),current=custody.find(x=>x[0]===interview);
 let tabs=custody.map(([code,name])=>btn('ask:'+code,(files.includes(code)?'✓ ':'')+T(name),'minor '+(interview===code?'on':''))).join('');
 return header+'<p>'+e('四人各接手一次。留底秤按顺序记下每次交出时的页数，依次是 8、8、7、7。查看四段询问和物证，把四人按交接顺序排列。只采信有物证印证的关系。','Four handlers, one turn each. The scale counted 8, 8, 7, 7 pages in order as they handed the file on. Read every interview and arrange the handlers. Use only physically confirmed relationships.')+'</p>'+
 row(tabs)+'<div class="depo">'+(current?tag(T(current[2]))+'<p>'+T(current[3])+'</p>':e('选择一人，调阅询问及鉴定记录。','Select a witness for their statement and the physical findings.'))+'</div>'+
 '<div class="rack">'+custody.map(([code,name])=>btn('rank:'+code,'<b>'+(draft.includes(code)?pad(draft.indexOf(code)+1):'·')+'</b>'+T(name).split(' ·')[0],'stripKey '+(draft.includes(code)?'marked':''))).join('')+'</div>'+
 (g.checkFailed?'<p class="warnText">'+e('至少一处与物证冲突。再次点击可移除一人。','A physical trace disagrees. Tap a handler again to remove them.')+'</p>':'')+
 (g.level===0||g.level===1&&g.checkFailed?'<p class="dim">'+e('先排除不能排在末位的人。马丁和 G 不能相邻。乔安在余工之前，也不能在首位。','Start by eliminating impossible last signers. Martin and G were never adjacent. Jo preceded Yu and was not first.')+'</p>':'')+
 row(btn('rank:clear',e('重排','Reset'))+btn('rank:check',e('复原交接','Reconstruct')+'　'+draft.length+'/4','primary'))+'<p class="dim">'+e('此项可重复核对，不消耗理智。冰岛线在燃油核验完成前查明可用于复核。','Optional. No SAN cost. Solve before leaving the Iceland fuel check to use this for an appeal.')+'</p>'
}
function pageInput(k,v){
 if(!pageOpen()||has('page8')||popup!=='inquest')return;
 let list=g.handovers||'',files=g.interviews||'';
 if(k==='ask'){g.lastInterview=v;if(!files.includes(v))g.interviews=files+v}
 else if(v==='check'){
  if(files.length!==4||list.length!==4){notice(e('先查完四份鉴定，再排列四个人。','Read all four findings and rank all four.'));return}
  if(list==='GJYM'){g.flags.page8=true;g.checkFailed=false;sound('good');updateHUD()}else{sound('error');g.checkFailed=true}
 }else{g.checkFailed=false;g.handovers=v==='clear'?'':list.includes(v)?list.replace(v,''):list+v}
 save();openInvestigation('page',!has('page8'))
}
function parties(){
 let rows=[];
 function add(a,b,text,alert=false){rows.push('<article class="linkCase '+(alert?'amber':'')+'"><div><strong>'+T(a)+'</strong><i></i>'+T(b)+'</div><p>'+T(text)+'</p></article>')}
 if(has('tags714'))add('乔安 · 签派|Jo · Dispatch','马丁 · 机组|Martin · Crew','两人分藏了 714 原件。试验架把货门的重复报告计作独立目击。|They hid pieces of 714 separately. K4 counted repeat door reports as witnesses.',true);
 if(has('bite714')||has('protect714'))add('林澈|Lin','余工|Yu',has('bite714')?'齿痕证明工单未结。余工可以认领这份证物。|The bite proves 714 was open. Yu can authenticate the slip.':'林澈把有缺口的领餐条收了起来。余工无法证明原件被改过。|Lin has the torn ticket. Yu cannot substantiate the edit.');
 if(has('before'))add('机身记录员|Airframe','顶班人|Double',has('restored')?'04 的原义是见证。机身用振动作证。顶班人需要你给它一个能签收的名字。|04 originally meant witness. The hull testifies by vibration. The double wants a name that can sign.':'一方留下可触摸的刻痕，另一方善于临摹。听见亲人的声音，仍要找第二个来源。|One leaves physical marks. The other copies. Even a familiar voice needs checking.',true);
 if(has('page8'))add('余工|Yu','米拉|Mira','为保护观察员抽走异议。黑山将剩下七页当作全票赞成。|She removed the dissent to protect the observer. Black Mesa claimed unanimity.',true);
 if(foundOrOpen('d1'))add('雷耶斯|Reyes','余工|Yu','老同事合制纪念装置。余工外借表格，雷耶斯与她断了联系。|The two built the memorial. When Yu loaned the form, Reyes cut ties.');
 if(has('sig'))add('M. Reyes','N671FX','2004 年改装铭牌、04 栏和 2·2·9 的振动都指向同一位前麦道工程师。|The 2004 plate, field 04 and 2·2·9 all lead to the former McDonnell Douglas engineer.');
 if(foundOrOpen('pitch'))add('余工 · 波音|Yu · Boeing','G · 黑山|G · Black Mesa',has('onefeed')?'余工收到过马丁的私报，又把演示叠图借给 G。她也参与过销案。|Yu received Martin’s private report and lent G the overlay. She also closed a case.':'余工既收到过马丁的私报，也曾把演示叠图借给 G。|Yu received Martin’s private report and lent G the overlay.');
 if(foundOrOpen('c1'))add('经办人 G|Agent G','黑山 · 回收组|Black Mesa · Recovery','两件货分开送，无人签收。G 合并两件，要给明年无人在岗的货站留下一份有效的签名。回收组要拿走所有原件。|Sent separately, the crates went unclaimed. G paired them to secure a signature for an empty depot next year. Recovery wants every original.',true);
 if(foundOrOpen('linehold'))add('乔安 · 联邦快递|Jo · FedEx','G · 黑山|G · Black Mesa','G 否决了自己提出的分运要求。乔安用预览追查签收人。|G reversed his own split order. Jo used Preview to trace the recipient.');
 if(has('aircopy')||has('escrow'))add('米拉 · 甘德|Mira · Gander','乔安 · 签派|Jo · Dispatch',has('recalled')?'应机长要求交出了唯一异地副本。|Surrendered the only offsite copy at your request.':has('aircopy')?'保全了原始队列，也暴露了乔安的身份。|Secured the spool. The transmission identified Jo.':'机长拒绝传递姓名。米拉没有备份，乔安守在席位上。|You withheld the names. Mira has no backup. Jo kept her desk.',true);
 if(foundOrOpen('b1'))add('米拉|Mira','冰岛夜班|Night shift','姐妹俩借用小时候的灯号，绕过了重复的航班号。|The sisters used childhood light signals to get past the duplicated callsign.');
 add('林澈|Lin','乔安|Jo',has('lining')?'他是唯一没参加测试的人。乔安需要一份别人没录过的证词。|Absent from the tests, he offered a voice nobody had recorded.':has('witness')&&!has('substitute')?'违背保密承诺，交出复写联。|He broke his promise to surrender the carbon.':'签派托他用空公文箱带回一张纸。|Dispatch asked him to bring back a sheet in an empty case.');
 add('机长|Captain','马丁|Martin',has('joint')?'两人在录音里共同承认长滩授权。|Both acknowledged the Long Beach authorization.':has('alone')?'你让他一人承担提交档案的责任。|You let him take sole responsibility.':'六周前，你签过地面测试。他似乎知道那次试验还有下文。|You signed off on a ground test six weeks ago. Martin knows more.');
 return '<div class="linksGrid">'+rows.join('')+'</div>'
}
function chronology(){
 const log=[];
 const mark=(tm,title,desc)=>log.unshift('<section><b>'+tm+'</b><div><strong>'+T(title)+'</strong><p>'+T(desc)+'</p></div></section>');
 mark('23:08','约翰·肯尼迪机场|JFK','两块方糖。包装来自机长十岁那年就已关门的餐馆。|Two sugar cubes from a café closed when the captain was ten.');
 mark('23:46','托运|Tender','B-27　570 kg　／　P-14　410 kg　／　JFK → GVA');
 mark('00:17','零号回执|Receipt Zero','纸面交付早于 00:18 离地。计划抵达 07:42。|Delivery on paper before departure at 00:18. Scheduled arrival 07:42.');
 for(let {state,label} of g.log){
  let s=scenes[state.node],key=s.id;
  if(!key.endsWith('714')&&!['threshold','highStrip','highPull','fireLog','fireSight','c2audit','c2tear','c3dispatch','d2echo','d2check','d9last','intro','ghost','zero','linehold','seal','bio','mira','linbuf','ground','origin','underlay','lineup','cross','a2','a7','a8','b4','b7','c2','c5','c7','d2','d6','d9','e2','e6'].includes(key))continue;
  let x=({'zero':'00:16:46 LOAD　→　00:16:54 PREVIEW　→　00:17:03 ACK','bio':'左座被计入货物，多出 73 kg。|The left seat registers as 73 kg of freight.','origin':'三次 RECIEVED 共用一处来源。纸上拼写正确。|Three copies of RECIEVED, one origin. Correct spelling on paper.','underlay':'04 墨迹先于 00:16:30 打孔。预览解释不了这一笔。|Ink of 04 predates the sync punch. Preview cannot explain it.','d2':'04 WITNESS → 04 RECEIVER'})[key];
  mark(s.time,s.title,x||label)
 }
 return '<div class="chronology">'+log.join('')+'</div>'
}
let inquiryFrom='';
function openInvestigation(section='timeline',keep=false){
 if(mode!=='play'||trial||popup==='warning')return;
 if(popup!=='inquest'){inquiryFrom=popup;syncCursor=0;syncRaw=true;syncPlaying=false;syncElapsed=0}
 if(section!=='playback')syncPlaying=false;folioPage=section;
 let tabs=[['timeline','事件轴|Timeline'],['wo','714 · 机务|714 · Log'],['links','人物关系|Connections'],['playback','起飞复演|Replay'],['page',(has('page8')?'✓ ':pageOpen()?'◆ ':'')+'第八页|'+(has('page8')?'✓ ':pageOpen()?'◆ ':'')+'Page eight']];
 let b=row(tabs.map(([v,l])=>btn('briefcase:'+v,T(l),'minor '+(section===v?'on':''))).join('')+btn('returnCase',e('返回现场','Return'),'outline'));
 let title=e('调查笔记','Inquiry notebook');
 let panel=section==='wo'?supplemental714():section==='links'?parties():section==='page'?pageIndex():section==='playback'?playbackPanel():chronology();
 modal('inquest',title,b+'<div class="inquiryPage">'+panel+'</div>'+row(btn('files',e('规则与证据','Rules & evidence'))+btn('returnCase',e('返回现场','Return'),'primary')),true,keep)
}
function backFromInquiry(){
 if(inquiryFrom==='object'){inspect(selected,true);if($('lcd'))keyIn('')}
 else if(inquiryFrom==='dossier')openDossier();
 else if(inquiryFrom==='log')logbook();
 else if(inquiryFrom==='pause')pause();
 else closeBox()
}


