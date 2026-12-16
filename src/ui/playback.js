// The same 90-second interval, first on local clocks and then referenced to the airframe.
// Cut times are mirrored from the case evidence. Leave the impossible mark undated.
let syncCursor=0,syncRaw=true,syncPlaying=false,syncElapsed=0,folioPage='';
function replayReady(){return has('synced')||g.node==='zero'&&g.solved}
function intervalData(){
 let {cards:[a,b,c]}=caseFor('zero');
 const seconds=s=>{let p=s.split(':').map(Number);return (p[1]-16)*60+p[2]-30};
 const matches=x=>x.body.match(/00:\d\d:\d\d/g).map(seconds);
 let [offsetA,prev]=matches(a),[offsetB,print]=matches(b),[ref,load,lift]=matches(c);
 return [
  [e('装入档案','Load file'),load,ref,'UTC',e('调查员　「机组名单没有第四个人。可有人把一份旧档案装进了空栏。」','INVESTIGATOR　“No fourth person on the roster. Yet an old file was loaded into an empty field.”')],
  [e('预览键','Preview'),prev,offsetA,'A',e('签派台只记录了一次按键。乔安一直坚持，手指从未碰过发送。','One key on the dispatch desk. Jo insists she never touched Send.')],
  [e('回执落纸','Receipt'),print,offsetB,'B',e('打印机留下的不是草稿。纸上有到站章，还有一笔七十三公斤的移交。','The printer issued a completed arrival slip. It transferred seventy-three kilograms.')],
  [e('机轮离地','Liftoff'),lift,ref,'UTC',e('机轮离地。此时，地面已经有了一张盖章的落地回执。','Wheels up. A stamped arrival receipt already existed on the ground.')]
 ]
}
function playbackPanel(){
 if(!replayReady())return '<p>'+e('先在后中央台复原零号回执的打印队列。','Rebuild the receipt queue on the aft pedestal first.')+'</p>';
 const data=intervalData(),fmt=t=>'00:'+pad(16+Math.floor((t+30)/60))+':'+pad((t+30)%60);
 const sorted=data.map(([label,local,skew,device,line],idx)=>({label,t:local-(syncRaw?0:skew),skew,device,line,idx})).sort((a,b)=>a.t-b.t);
 const stageNow=sorted[syncCursor],played=x=>x.t<=stageNow.t;
 let result=syncRaw?e('初读　打印机比按键早。调查员据此排除了预览的可能。','FIRST READING　The printer appears to act before the key. The team rules out Preview.'):e('复核　按键在前，九秒后出纸。预览仍是可能的起因。','CORRECTION　The key came first. The receipt followed nine seconds later. Preview is possible.');
 let head=tag(e('第九天　／　纽约 · 同步复演','Day nine　/　New York · Reconstruction'))+
 '<h3>'+e('回到起飞前的九十秒','Ninety seconds to liftoff')+'</h3>'+
 row(btn('recon:raw',e('各机原钟','As recorded'),'minor '+(syncRaw?'on':''))+btn('recon:utc',e('统一到 UTC','Align to UTC'),'minor '+(!syncRaw?'on':'')));
 let chart='<div class="syncPlot"><div class="plotScale"><span>00:16:30</span><span>00:17:15</span><span>00:18:00</span></div>';
 for(let j=0;j<4;j++){
  let index=sorted.findIndex(it=>it.idx===j),s=sorted[index],error=s.skew?(s.skew>0?'+':'')+s.skew+' s':'±0 s';
  let markers='<span class="signal"><i style="left:'+s.t/90*100+'%"></i><u style="left:'+stageNow.t/90*100+'%"></u></span>';
  chart+=btn('recon:'+index,'<span>'+s.label+'<small>'+s.device+'　'+error+'</small></span>'+markers+'<b>'+fmt(s.t)+'</b>','plotRow '+(s===stageNow?'live ':played(s)?'prior ':''));
 }
 chart+='</div>';
 let controls=row(btn('recon:prev','‹ '+e('上一条','Prev'),'minor')+btn('recon:play',syncPlaying?e('暂停','Pause'):I('play')+e('复演','Play'),'minor on')+btn('recon:next',e('下一条','Next')+' ›','minor')+'<span class="dim mono">'+pad(syncCursor+1)+' / 04</span>');
 return head+chart+controls+'<div class="depo">'+tag(fmt(stageNow.t)+'　/　'+stageNow.label)+'<p>'+stageNow.line+'</p></div>'+
 '<p>'+result+'</p><p class="dim">'+e('行名下的小字是各设备相对 UTC 的钟差。切换时钟，比较预览与打印两行。','Small type shows each clock’s offset from UTC. Switch timebases and compare the two middle rows.')+'</p>'+
 (has('before')?'<div class="exception">'+tag(e('追加鉴定　／　00:16:30 之前','ADDENDUM　/　Before 00:16:30'))+'<p>'+e('纸纤维里的墨线被校时针切断。统一时钟只能解释电子回执。最早的那个「04」，在这九十秒开始前就已经写好了。','The sync punch cut through ink. Correcting the clocks explains only the electronic slip. Someone had already written 04 when this interval began.')+'</p></div>':'')
}
function playbackControl(v){
 if(popup!=='inquest'||folioPage!=='playback'||!replayReady())return;
 syncElapsed=0;
 if(v==='play'){if(!syncPlaying&&syncCursor===3)syncCursor=0;syncPlaying=!syncPlaying}
 else{
 syncPlaying=false;
 if(v==='raw'||v==='utc'){syncRaw=v==='raw';syncCursor=0}
 else if(v==='prev'||v==='next')syncCursor=(syncCursor+(v==='prev'?3:1))%4;
 else if(/^[0-3]$/.test(v))syncCursor=Number(v)
 }
 openInvestigation('playback',true)
}
function advancePlayback(dt){
 if(!syncPlaying||popup!=='inquest'||folioPage!=='playback')return;
 syncElapsed+=dt;if(syncElapsed<3.8)return;syncElapsed=0;
 if(syncCursor>=3)syncPlaying=false;else{syncCursor++;if(!pref.soft)beep(540,.086,.04,'triangle')}
 openInvestigation('playback',true)
}


