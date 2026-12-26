function pause(){modal('pause',e('飞行暂停','Flight paused'),tag(call13()+'　／　'+node().time+' UTC')+'<p>'+e('进度自动保存。可在记录中回到之前的决定。','Progress saves automatically. Rewind decisions from the log.')+'</p>'+row(btn('close',e('继续','Resume'),'primary')+(!orbit&&!g.pax&&!trial&&!g.ops.flying&&!g.ops.pio?btn('stations',e('舱段图','Deck plan')+kbd('M')):'')+(critical13()&&!orbit?'':btn('orbit',orbit?e('返回机内','Return inside'):e('机外视角','Exterior')))+btn('how',e('操作指南','Controls'))+btn('log',e('记录','Log'))+tabProof()+btn('prefs',e('设置','Settings'))+btn('home',e('主菜单','Main menu'))))}
function logbook(){
 let items=[['tape','旧磁带|Tape'],['blank','货位压痕|Impression'],['plate','铭牌拓印|Plate'],['sig','机身签名|Signature']];
 modal('log',e('飞行记录与回溯','Recorder and rewind'),tag('CVR　／　'+node().time+' UTC')+(mode==='play'?row(tabProof()):'')+folio12(true)+row(items.map(([f,s])=>'<span class="minor '+(has(f)?'on':'')+'">'+(has(f)?'✓ ':'○ ')+T(s)+(f==='sig'&&has(f)?' 229':'')+'</span>').join(''))+'<p class="dim">'+e('手电照射第十排磁带、第十二排空位及中央屏下铭牌可取证。选择一条记录回到该决定之前，已解锁的结局保留。','Shine a light on the tape in row 10, row 12 and the plate under the center displays. Choose a record to rewind. Endings stay unlocked.')+'</p><div class="choices">'+g.log.map(({state:s,label:l},i)=>btn('back:'+i,'<span class="num">'+scenes[s.node].time+'</span><span class="logLabel"><b>'+T(scenes[s.node].title)+'</b>'+T(l)+'</span><small>SAN '+s.san+'</small>','choice')).reverse().join('')+'</div>')
}
function controls(k){
 let b=(a,s,on)=>btn('sys:'+a,s,on?'on':'');
 let j=k.endsWith('R')?1:0,keys='';
 if(k==='fcp'&&g.node==='speed714')return tag('AP OFF　/　IAS DISAGREE');
 if(k==='fcp')keys=b('ap','AUTO FLIGHT　AP'+g.ap,true)+b('nav',g.nav?'NAV':'TRK 068',g.nav);
 if(['nd','ndR','eis','eisR'].includes(k))keys=['MAP','PLAN','TCAS'].map((s,i)=>b('m'+j+i,s,g.map[j]===i)).join('')+b('lo'+j,'DECR')+b('hi'+j,'INCR')+b('wx','WX',g.wx);
 if(k==='sd'||k==='sdcp')keys=systems.map((s,i)=>b('s'+i,s,g.sd===i)).join('');
 if(k==='oh')keys=['LSAS','CAB','REC'].map((s,i)=>b('i'+i,s+' '+(g.iso[i]?'ON':'OFF'),g.iso[i])).join('')+btn('lampLevel',e('照明 K','LIGHT K'),'');
 if(k==='cd1'||k==='cd2')keys=['F-PLN','INIT','PROG'].map((s,i)=>b('f'+i,s,g.fms===i)).join('');
 if(k==='radio'&&['vhf1','vhf2'].includes(node().gate))keys=b('v1','VHF 1',g.vhf===1)+b('v2','VHF 2',g.vhf===2);
 if(['p14','b27','tape','blank','plate','aft','manifest'].includes(k))keys=b('torch',e('手电','TORCH')+' '+(g.torch?'ON':'OFF'),g.torch);
 keys+=inspectLink13(k);return keys?'<div class="keys">'+keys+'</div>':''
}
function operate(a,live=false){
 buttonClick(a);let j=+a.at(-1);
 if(a==='ap'&&g.node==='speed714'){notice('AP OFF　/　IAS DISAGREE');return}if(a==='ap')g.ap=3-g.ap;else if(a==='nav')g.nav=!g.nav;else if(a==='wx')g.wx=!g.wx;else if(a==='torch')g.torch=!g.torch;
 else if(a[0]==='s')g.sd=j;else if(a[0]==='v')g.vhf=j;else if(a[0]==='f')g.fms=j;else if(a[0]==='m')g.map[+a[1]]=j;
 else if(a[0]==='i')g.iso[j]=!g.iso[j];
 else if(a.startsWith('lo')||a.startsWith('hi')){g.map[j]=0;g.range[j]=clamp(g.range[j]*(a[0]==='l'?.5:2),10,640)}
 dirty=true;save();if(!live)inspect(selected,true)
}
function facts(k){
 const ead=g.pax?'SR111　/　SMOKE':g.san<55?'!CREW 04　/　PAX 215　/　OPEN DOOR':'CRZ　N1 91.5　/　CREW 03';
 const nd='GS 480 KT　／　TRK '+(k==='ndR'&&(g.san<55||g.node==='drift')?'111':'068')+'°',pfd='AP'+g.ap+'　／　'+(g.nav?'NAV':'TRK HOLD')+'　／　FL'+(g.node==='highPull'?438:g.pax?330:g.san<55&&k==='pfd'?331:350);
 return {
 book:scenes.binding.text,check:'CREW 03　／　PAX 00\nKJFK → LSGG　07:42Z\nFL350　　068°　／　MAX 43,200 ft\n~M.R.　10 + 12 + PLATE',
 manifest:scenes.manifest.text,ead,pfd,pfdR:pfd,nd,ndR:nd,eis:nd,eisR:nd,sd:'DU 4　／　'+systems[g.sd]+'\n'+(g.sd===0?'VIB　2　2　9':'LSAS　INHIBIT　／　AP'+g.ap),sdcp:'SD　／　DU 4',cd1:'ACT F-PLN 1　／　KJFK — LSGG',cd2:'ACT F-PLN 2　／　07:42 Z',cd3:'CFDS　／　FCC 1 + 2\nN671FX　／　MD-11F',radio:'VHF 1　'+g.ops.vhf[0]+'　／　VHF 2　'+g.ops.vhf[1],fcp:(apOff17()?'AP OFF':'FMS SPD　／　AP'+g.ap)+'　／　'+(g.nav?'NAV':'TRK HOLD'),oh:scenes.stability.text,lever:'GE CF6　/　1　2　3\n~三个手柄，四枚指纹。|GE CF6　/　1　2　3\n~Three levers. Four fingerprints.',lin:'林澈　那张没填名字的货签在第十二排。别忘了手电。|LIN　The unnamed pallet is in row twelve. Take your torch.',crew:'马丁　看装订线，核对时间，只向认识的人点头。|MARTIN　Check the binding. Check the time. Nod only to people you know.',
 plate:'N671FX　/　2004　/　M. REYES',b27:'B-27　/　570 kg　/　23:06　Z',p14:'P-14　/　410 kg　/　23:11　Z',tape:'旧磁带　／　10 排\n~倒放时，听见第三个人说「我在记录」。|Old tape　／　Row 10\n~In reverse, a third voice says “I am recording.”',blank:'空白运单　／　12 排\n~压痕组成了不存在的客舱座号 04。|Blank waybill　／　Row 12\n~A pressure mark reads SEAT 04.',aft:'CVR　／　FX071\n~10　12　M.R.'}[k]||'FX 071'
}
function gateOK(q){if(q.startsWith('op_'))return gate13(q);if(/^\d+$/.test(q))return digits===q;
 return {status714:g.sd===6,lamp:g.torch,vhf1:g.vhf===1,vhf2:g.vhf===2,ap1:g.ap===1,ap2:g.ap===2,map80:g.map[0]===0&&g.range[0]===80,plan:g.map[0]===1,init:g.fms===1,iso:g.iso.join('')==='truefalsetrue',eng:g.sd===0,elec:g.sd===2,fuel:g.sd===4}[q]}
function hint(q){if(q.startsWith('op_'))return opHint13(q);if(caseFor())return T(caseFor().hint);return T(({'03':'按 01 + 02 输入 03。|01 + 02 gives 03.','0742':'取计划时刻 07:42。|Use 07:42.','43':'111 − 68 = 43。','0611':'06 在 11 之前。|Enter 06 before 11.','229':'2 · 2 · 9','350110':'350 + 110 → 350110','980':'410 + 570 = 980','410':'P-14 → 410',status714:'在 SD 选择 STATUS，查看三个来源。|Select STATUS on the SD to compare sources.',lamp:'打开手电。|Switch on the torch.',vhf1:'VHF 1',vhf2:'VHF 2',ap1:'AP1',ap2:'AP2',map80:'MAP → 80 NM · INCR',plan:'PLAN',init:'INIT',iso:'LSAS ON　CAB OFF　REC ON',eng:'ENG',elec:'ELEC',fuel:'FUEL'})[q]||'')}
function inspect(k,same=false){
 if(g.ops.flying||g.ops.pio){if(k==='yoke'&&!popup)toggleYoke15();return}
 if(k==='yoke'){if(popup)closeBox();toggleYoke15();return}
 if(k==='lever'||k==='xpdr'){openOps13(k);return}
 if(k==='door'&&g.node==='threshold'){threshold10();setupNode13(true)}
 if(!same&&inspect13(k))return;
 selected=k;tracking='';record(k);
 if(!same){digits='';tip=false;sound('press');if(!g.seen.includes(k))g.seen.push(k)}
 let s=node(),active=s.at===k,q=gateValue(),f=caseFor(),pass=active&&(!q||g.solved),doc=['check','manifest','book'].includes(k);
 let clue=['plate','blank','tape'].includes(k)&&!g.pax,info=itemText(s,active,k)+inspectNote13(k,active),extra='';
 if(clue&&!g.torch&&!has(k))info=e('表面很暗。试着用手电照清下面的刻痕。','Too dark to read. Shine the torch across the grooves.');
 if(clue){if(g.torch&&!has(k)){g.flags[k]=true;sound('good')}
 extra=has(k)?'<p class="note">✓ '+e('证词已收录','Testimony logged')+'　/　'+({plate:'01',tape:'02',blank:'03'})[k]+'</p>':'<p>'+e('用手电照亮，记录证词。','Use torch to record testimony.')+'</p>'}
 if(k==='b27'&&s.id==='bio'&&g.torch)extra+='<p class="bad">'+e('反光层　06','Reflection　06')+'</p>';
 if(k==='p14'&&s.id==='bio'&&g.torch)extra+='<p class="bad">'+e('反光层　03','Reflection　03')+'</p>';
 if(active&&s.id==='d5')extra='<p>'+['plate','tape','blank'].map(k=>(has(k)?'✓ ':'○ ')+nameOf(k)).join('　')+'</p>';
 let display=({sdcp:'sd',eis:'nd',eisR:'ndR',oh:'roof'})[k]||k;
 refreshTex();let tile=tiles[display],hasMonitor=tile&&!['check','book','b27','p14','tape','uld'].includes(display);
 if(active&&s.id==='d2tape'&&g.ops.returnTrace)extra+='<div class="recorder15"><canvas id="paper15" class="tape15" width="650" height="148"></canvas><small>θ　／　'+e('左座','CAPT')+'　／　04　 +0.46 s</small></div>';
 let left='<div class="crt '+(doc?'paper':'')+'">'+tag(call13()+'　/　'+s.time+' Z')+(hasMonitor?'<canvas id="monitor" class="display '+(tile[2]>tile[3]*1.4?'long':'')+'"></canvas>':'')+(critical13()?'<b id="liveProbe13" class="warn13">'+live13Text()+'</b>':'')+controls(k)+info.split('\n').map(l=>'<p class="'+(l[0]==='!'?'bad':l[0]==='~'?'note':'')+'">'+l.replace(/^[!~]/,'')+'</p>').join('')+extra+(f&&!active?fileSheet(false):'')+replayConsole(k)+'</div>';
 let work='';
 if(active){
 work='<div class="work">'+tag(T(places[chapter()]))+'<h3>'+T(s.title)+'</h3><p>'+getStory(s)+'</p>'+(f&&!pass?fileSheet():'');
 if(pass){if(q)work+=tag(e('已核验','Verified'));if(f)work+=f.picks?playRebuild(f):'<p class="clue">'+e('第九天 · 许岑的批注　','Day nine · Xu’s notes　')+T(f.why)+'</p>';
 if(['zero','underlay'].includes(s.id)&&replayReady())work+='<div class="lead8">'+btn('briefcase:playback',I('play')+e('复演起飞前 90 秒','Reconstruct the last 90 seconds'),'outline')+'</div>';
 if(s.id==='cross'&&pageOpen()&&!has('page8'))work+='<div class="lead8">'+btn('briefcase:page',e('支线　／　谁拿走了第八页？','Side inquiry　/　Who took page eight?')+I('arrow'),'outline')+'</div>';
 work+='<div class="choices">'+s.opts.map(([label],i)=>visibleChoice17(s,i)?btn('pick:'+i,'<span class="num">'+pad(i+1)+'</span>'+T(label)+I('arrow'),'choice'):'').join('')+'</div>'}
 else{
 if(q.startsWith('op_'))work+=verifyPanel13(q);if(f)work+='<p class="formula">'+T(f.prompt)+'</p>';
 if(f?.picks)work+=stripsUI(f);else if(f?.grid)work+=boardUI();else if(/^\d+$/.test(q))work+='<div class="lcd" id="lcd">'+digits.padEnd(q.length,'_').split('').join(' ')+'</div><div class="keys digits">'+[1,2,3,4,5,6,7,8,9,'CLR',0,'⌫'].map(c=>btn('key:'+c,c,'')).join('')+'</div>';
 work+=btn('verify',e('核验','Verify'),'primary')+'<p class="dim">SAN '+g.san+'　/　'+e('核验错误会损耗理智','Errors cost SAN')+'</p>'+(g.level===0||tip?'<p class="clue">'+hint(q)+'</p>':g.level===1?btn('tip',I('help')+e('提示','Hint'),'minor'):'')}
 work+='</div>'}
 modal('object',nameOf(k),'<div class="'+(active?'inspect':'')+'">'+left+work+'</div><div class="footer">'+commButton()+btn('close',e('返回舱内','Back inside'))+'</div>',active,same);
 if(active&&s.id==='d2tape'&&g.ops.returnTrace)trace15($('paper15'),g.ops.returnTrace);
 if(hasMonitor){let c=$('monitor');c.width=tile[2];c.height=display==='fcp'?300:tile[3];monitor19(c,display)}
 save()
}
function keyIn(k){
 let q=gateValue();if(!$('lcd'))return;digits=k==='CLR'?'':k==='⌫'?digits.slice(0,-1):digits.length<q.length?digits+k:digits;$('lcd').textContent=digits.padEnd(q.length,'_').split('').join(' ')
}
function verify(){
 let q=gateValue(),f=caseFor();if(f&&!f.cards.every(collected)){notice(e('缺少原始证据，按定位前往核对。','Find the missing originals first.'));return}
 if(f?.picks){digits=g.cut||'';if(digits.length!==q.length){notice(e('请先完成记录选择','Complete the selection first'));return}}
 if(f?.grid){if(!g.pencil||g.pencil.includes('0')){notice(e('请给四个声源各分配一条话筒。','Assign one microphone per source.'));return}digits=g.pencil}
 if(/^\d+$/.test(q)&&digits.length<q.length){notice(e('请填满所有位数','Complete the entry'));return}
 if(q.startsWith('op_')&&!gateOK(q)){notice(opHint13(q));sound('error');return}
 if(gateOK(q)){g.solved=true;dirty=true;sound('good');inspect(selected,true);return}
 let old=g.san;g.san-=([2,4,6][g.level]);g.tries++;digits='';sound('error');penaltyCue();
 if(g.san<=12){g.san=old;g.log.push(snapshot('理智崩溃|Lost'));closeBox();warn(()=>finish(13,false));return}
 notice(e('未通过，请重新核对','Mismatch. Recheck.')+'　 SAN −'+(old-g.san));inspect(selected,true)
}

