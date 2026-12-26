let tracking='';
const aimId=()=>tracking||objective714();
function initLedger(){
 const previousRev=g.spatialRev||0;
 g.files=g.files||{};g.roll??=Math.floor(Math.random()*997);g.badges??={};g.lightMode??=1;
 if((g.spatialRev||0)<10){
  for(let key of ['handovers','interviews','lastInterview'])if(g[key])g[key]=g[key].replace(/S/g,'G');
  if(g.up&&g.z>4.7){
    if(g.pax){if(g.z>30.75){g.z+=15.596;g.x=0}else if(inSeatArea(g.z))g.x=(g.x<0?-1:1)*aisleX}
    else if(g.z>7.495&&!(abs(g.z-17.588)<.785&&g.x>0)){
     let s=(g.z-4.22)/2.228,i=clamp(Math.floor(s),1,12);
     g.z=clamp(mix(loadZ[i],loadZ[i+1],s-i),7.52,48.04);g.x=clamp(g.x,-.192,.192)
    }
  }
  g.spatialRev=10
 }
 if(g.spatialRev===10){
   if(g.up&&!g.pax&&g.x>.192&&abs(g.z-17.588)<.91){g.z=windowZ;g.x=clamp(g.x,.193,1.812)}
   g.spatialRev=11
 }
 if(g.spatialRev===11){
  if(g.up&&g.pax&&inSeatArea(g.z))g.x=(g.x<0?-1:1)*aisleX;
  if(g.up&&!g.pax&&g.z>4.22&&g.z<7.5)g.x=min(g.x,g.z>7.1?.29:.45);
  g.spatialRev=12
 }
 if(g.spatialRev<14){
   if(previousRev>=12&&g.up&&g.z>4.54){
    if(g.pax){
     for(const [i,z] of [3.697,17.035,32.42,45.66].entries())if(abs(g.z-z)<.55){g.z=exits13[i]+g.z-z;break}
     if(inSeatArea(g.z))g.x=(g.x<0?-1:1)*aisleX
    }else if(g.z>7.495){
     const old=[4.22,6.448,9.264,12.883,16.98,20.18,23.38,26.58,29.78,32.98,36.18,39.38,42.41,45.02];
     let k=old.findIndex(z=>z>g.z);
     if(g.x>.192&&abs(g.z-old[5])<.795)g.z=windowZ;
     else if(g.x<-.192&&abs(g.z-old[2])<1.438)g.z+=doorZ-old[2];
     else if(k===2)g.z=mix(7.495,doorZ,(g.z-7.495)/(old[k]-7.495));
     else if(k>2)g.z=mix(loadZ[k-1],loadZ[k],(g.z-old[k-1])/(old[k]-old[k-1]));
     else if(k===-1&&g.z<47.266)g.z=mix(loadZ.at(-1),47.266,(g.z-old.at(-1))/(47.266-old.at(-1)))
    }
   }
   g.spatialRev=14
 }
 if(g.ops&&!Object.hasOwn(g.ops,'flying')){
  if(g.ops.stick){g.ops.pitch=0;g.ops.alt=g.pax?33000:35000;g.ops.ias=280}
  Object.assign(g.ops,axesState15())
 }
 g.ops={...fresh13(),...g.ops};tracking='';stationInit();bind714();clearHaunt()
}
const collected=c=>!!g.files?.[c.id]||g.node==='d6'&&has(c.at);
function needText(c){return T(({on:'开启手电|Torch on',off:'熄灭手电|Torch off',plan:'切到 PLAN|Select PLAN'})[c.need]||'')}
function record(k){
 let f=caseFor();if(!f||g.solved)return;
 for(let c of f.cards)if(c.at===k&&!collected(c)){
 if(c.need==='on'&&!g.torch||c.need==='off'&&g.torch||c.need==='plan'&&g.map[0]!==1)continue;
 g.files[c.id]=true;sound('tap');
 if(c.clip)playList(c.clip,true)
 }
}
function reveal(c){return '<div class="noteBody">'+T(c.body).split('\n').map(l=>'<div class="'+(l[0]==='!'?'bad':l[0]==='~'?'note':'')+'">'+l.replace(/^[~!]/,'')+'</div>').join('')+'</div>'+
 (c.clip?'<div class="cvrLine">'+c.clip.map(id=>'<span>'+subtitle(id)+'</span>').join('<i> › </i>')+'</div>'+btn('listen:'+c.id,I('phones')+e('回放','Play'),'minor'):'')}
function findSource(k){
 tracking=k===objective714()?'':k;
 closeBox();updateHUD();guide()
}
function fileSheet(onTarget=true,fromLog=false){
 let f=caseFor();if(!f)return '';
 let missing=f.cards.find(c=>!collected(c)),n=f.cards.filter(collected).length;
 let items=f.cards.filter(c=>onTarget||fromLog||c.at===selected);
 if(!items.length&&onTarget)return '';
 let body=items.map((c,i)=>{
  let got=collected(c),here=selected===c.at&&!fromLog;
  return '<section class="file '+(got?'found ':'')+'"><div class="fileTop">'+(got?'◉ ':'○ ')+T(c.where)+(got||here?'':btn('track:'+c.at,I('aim')+e('定位','Find'),'minor'))+'</div>'+
  (got?reveal(c):'<div class="dim">'+nameOf(c.at)+(c.need?' · '+needText(c):'')+'</div>')+'</section>'
 }).join('');
 let next=missing&&missing.at!==selected?missing.at:node().at;
 let nav=(!onTarget||fromLog)&&(!missing||fromLog||missing.at!==selected)?btn('track:'+next,I('aim')+(missing?e('继续取证','Next source'):e('返回核验','Return'))+' · '+nameOf(next),'outline nextClue'):'';
 return '<div class="fileBox">'+tag(e('交叉核对','Compare')+'　'+n+' / '+f.cards.length)+body+nav+'</div>'
}
function gateValue(){
 let f=caseFor();return f?(f.system||f.answer):node().gate
}
function openDossier(){
 let lists=[];
 for(let id of Object.keys(caseBook)){
 let f=caseFor(id),cards=f.cards.filter(c=>g.files[c.id]||(id==='d6'&&has(c.at)&&g.node==='d6'));
 if(id!==g.node&&cards.length)lists.push('<details><summary>'+T(scenes[id].title)+'　'+cards.length+' / '+f.cards.length+'</summary>'+cards.map(c=>'<div class="file"><b>'+T(c.where)+'</b>'+reveal(c)+'</div>').join('')+'</details>')
 }
 modal('dossier',e('机长的折页','Captain’s folio'),(trialLive()?'<details open><summary>'+e('回程卡','Return card')+'</summary><p>'+T(returnBrief)+'</p></details>':'')+(caseFor()?fileSheet(true,true):'') +folio12()+log13()+'<details open><summary>'+e('手册 · 装订线内','Manual · bound clauses')+'</summary><p>'+manual12().replace(/[~!]/g,'')+'</p></details>'+
 (g.files.back?'<details open><summary>'+e('货单 · 机长留底','Captain’s stub')+'</summary><p>'+T(holdBack)+'</p></details>':'')+lists.reverse().join('')+row(commButton()+btn('log',e('航班记录','Flight log'))+btn('close',e('收起','Close'),'primary')),true)
}
function specialFact(k){let spec=special13(k);if(spec)return spec;
 if(g.node==='speed714'){
  let r=series714(g.roll);
  if(k==='pfd'||k==='pfdR')return 'AP OFF　/　FL350　/　'+(k==='pfd'?r.left+'　'+r.a:r.right+'　'+r.b)+' KT';
  if(k==='fcp'||k==='ead')return 'AP OFF　／　IAS DISAGREE'
 }
 if(g.node==='sink714'&&['pfdR','ead'].includes(k))return '34,400 FT　／　−600';
 if(k==='ead'&&g.node==='watch714')return 'MAIN CARGO DOOR　／　K4　714';
 if(k==='book')return rulePage;
 if(k==='lin'&&has('page8'))return '林澈　等落地了，我去把那张纸还给米拉。亲手还。|LIN　When we land I’ll give that page back to Mira. By hand.';
 if(k==='crew'&&has('joint'))return '马丁　我怕了一路，怕你也记不起我了。|MARTIN　I spent the whole flight afraid you’d forget me too.';
 if(k==='crew'&&has('alone'))return '马丁　不用安慰我。处理单上写了一个名字，这就够他们用的了。|MARTIN　Don’t. They’ve got one name. That’ll do for them.';
 if(k==='lin'&&has('wrapped'))return '林澈　你还记得我把糖给了谁吗？我一个人也没给。|LIN　Remember who I gave the sugar to? Nobody.';
 if(k==='manifest'&&g.files.back)return holdBack;
 if(k==='check'&&g.badges.looked)return 'CREW　03　　PAX　00\n~你往回看的那一眼，已经签收了。|CREW　03　　PAX　00\n~Your backward glance signed the receipt.';
 if(k==='crew'&&has('bell'))return '马丁　你按铃以后，我听见一个女人在我耳机里数你的牙齿。|MARTIN　Since you rang, a woman in my headset has been counting your teeth.';
 if(k==='plate'&&has('plate'))return 'N671FX　/　2004\n~M.R.　我修过它的声音。没修过它的记忆。|N671FX　/　2004\n~M.R.　I worked on her voice. Never her memory.';
 return facts(k)
}
function getStory(s){let voice=voice13(s);if(voice)return voice;
 if(s.id==='watch714')return e('马丁　货门灯亮了。切到 SD 的 STATUS 页。我们三个，谁看着飞机？','MARTIN　Cargo light. Select STATUS on the SD. Which one of us has the watch?');
 if(s.id==='port714'&&g.files.motor714&&g.files.tip714)return e('两条灯序已记录。在右观察窗核验两张底片。','Both strips saved. Compare the negatives at the right window.');
 if(s.id==='rack714'&&g.files.left714&&g.files.right714)return e('两段黄签已经拼好。去左侧主货舱门读取机械纸轮。','Both yellow slips joined. Read the mechanical counter at the main cargo door.');
 if(s.id==='bunk714'&&g.files.watchLog714&&g.files.glass714)return e('林澈　去配餐台。看清那三张领餐条的时刻，别被名字骗了。','LIN　At the galley compare the three ticket times. The names will fool you.');
 if(s.id==='aftlog'&&g.badges.looked)return e('马丁　监视器里你转过身了。留在原地的那个你，为什么还在朝前走？','MARTIN　The monitor shows you turning. Why is the other you still walking forward?');
 if(s.id==='aftlog'&&g.badges.passed)return e('林澈　第九排亮了。第十排有一卷磁带，第十二排那张运单是空白的。','LIN　Row nine is lit. Tape at ten. A blank slip at twelve.');
 if(s.id==='return'&&trialLive())return e('沿过道走回驾驶舱。听到敲击就停下。按 N 重读回程卡。','Walk back to the flight deck. Stop at the knocks. N opens your return card.');
 if(s.id==='return'&&g.badges.looked)return e('林澈　你刚才已经回来了。你让我在你第二次回来的时候锁上门。','LIN　You already came back. You told me to lock the door the second time.');
 if(s.id==='return'&&has('knock'))return e('耳机里传回你敲过的节奏。这一次，声音从驾驶舱里面传来。','Your own knock comes back through the headset. This time it is inside the flight deck.');
 if(s.id==='d8'&&g.badges.looked)return e('你先前回头看过的那张脸，在第四栏里冲你微笑。','The face you turned to see is smiling from the fourth line.');
 return sceneVoice12(s.id)||T(s.line)
}
function tabProof(){
 return commButton()+btn('files',I('log')+e('规则与证据','Rules & evidence')+kbd('N'),'outline')+btn('sample',I('phones')+e('试听告警','Test callouts'),'outline')
}


