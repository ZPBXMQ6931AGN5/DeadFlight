let trial=null,shockDir=1,wrongTime=0,trialBeat=0;
const rowsHome=[11,8,4],trialLive=()=>g?.node==='return'&&has('night')&&(g.badges.stops||0)<3;
function boothData(r){
 let n=((g.roll*17+37)*(r+3)+23*r*r)%997;
 let row=rowsHome[r],knocks=1+(Math.floor(n/7)%2),forward=!!(Math.floor(n/13)%2),tx=15+n%27,rx=tx+(Math.floor(n/31)%2?1:-1)*(n%4+1);
 return {row,knocks,forward,tx,rx,head:rx>tx?forward:!forward,lit:row%2?knocks===1:knocks===2}
}
function resetTrial(){trial=null;wrongTime=trialBeat=0;$('challenge').hidden=true;document.body.classList?.remove('underwatch')}
function runTrial(){
 let r=g.badges.stops||0;trial=boothData(r);trial.limit=[0,16,10][g.level];trial.t=0;trialBeat=0;
 resetInput();hiddenUI=false;if(document.pointerLockElement)document.exitPointerLock();zoom=viewHeight();
 document.body.classList?.add('underwatch');$('challenge').hidden=false;
 tapSequence(trial.knocks===1?[0]:[0,.46],trial.forward?-.89:.89);
 updateHUD();save();displayTrial()
}
function displayTrial(){
 if(!trial)return;
 let q=trial,watcher=g.badges.missed||0,face=cos(cam.y),d=face>.68?e('机头','FWD'):face<-.68?e('机尾','AFT'):e('侧面','SIDE');
 let msg=e('第 '+q.row+' 排','ROW '+q.row)+'　'+(q.forward?e('前舱','FWD'):e('后舱','AFT'))+'　'+(q.knocks===1?'▮':'▮ ▮');
 let answer=q.head?e('机头','Forward'):e('机尾','Aft');
 let label=msg+d+g.torch+pref.en+q.limit;
 if(label!==q.label){q.label=label;
 $('challenge').innerHTML='<div class="bar"><strong>'+msg+'</strong><span>'+e('失误 ','Errors ')+watcher+' / 2</span></div><p>TX　02:02:'+q.tx+'　　 RX　02:02:'+q.rx+'</p>'+
 '<div class="meter"><i id="remaining"></i></div><div class="row">'+btn('turn',I('arrow')+d+kbd('Q'),'minor')+btn('torch',I('lamp')+(g.torch?'ON':'OFF')+kbd('L'),g.torch?'minor on':'minor')+btn('commit',e('登记','Log')+kbd('E'),'primary')+btn('stub',I('log')+e('回程卡','Card'),'minor')+'</div>'+
 '<small>'+e('Q 转身　L 手电　▮ 代表一声敲击','Q turn　L light　▮ = one knock')+(q.limit?'　'+q.limit+'s':'　'+answer+' / '+(q.lit?'ON':'OFF'))+'</small>'
 }
 $('remaining').style.width=(q.limit?max(0,1-q.t/q.limit)*100:100)+'%'
}
function cardView(){modal('stub',e('回程卡','Return card'),'<p>'+T(returnBrief)+'</p>'+btn('close',e('继续','Continue'),'primary'))}
function commitTrial(timeout=false){
 if(!trial)return;
 let q=trial,ok=!timeout&&(q.head?cos(cam.y)>.68:cos(cam.y)<-.68)&&g.torch===q.lit;
 if(!timeout&&abs(cos(cam.y))<=.68){notice(e('还侧着身，按 Q 转向过道','Still sideways. Q turns into the aisle.'));return}
 resetTrial();resetInput();g.badges.stops=(g.badges.stops||0)+1;
 if(!ok){
 g.badges.missed=(g.badges.missed||0)+1;changeSan(-12);
 if(!quietScene&&!pref.soft){fear=2.3;wrongTime=1.45;shockDir=cos(cam.y)>.0?-1:1;tapSequence([0,.15,.27]);playList(['home'],false,false,-.6)}
 else sound('tap');
 let expected=(q.head?e('机头','FWD'):e('机尾','AFT'))+' · '+(q.lit?'ON':'OFF');
 notice((timeout?e('超时','Timed out'):e('它代你应门了','It answered for you'))+'　'+expected+'　SAN '+g.san);
 if(g.san<=12||g.badges.missed>=2){let id=g.san<=12?13:15;finish(id,false);return}
 }else{
 sound('good');changeSan(1);notice(g.badges.stops===3?e('门里只有两个呼吸声。继续往前。','Two breaths behind the door. Go on.'):e('回读已登记。继续往前。','Readback logged. Continue forward.'))}
 save();updateHUD()
}
function watchProgress(dt){
 if(mode!=='play'||orbit||popup)return;
 if(wrongTime>0){
 wrongTime-=dt;if(!quietScene&&!pref.soft)shadeAt=[g.x-.026,0,g.z+shockDir*(pref.low?1.19:.612+.82*abs(wrongTime-.65))];return
 }
 if(!trialLive()||!g.up)return;
 let r=g.badges.stops||0;
 if(!trial&&g.z<=loadZ[rowsHome[r]-1]+.12)runTrial();
 if(!trial)return;
 trial.t+=dt;
 if(trial.limit&&trial.t>trial.limit){commitTrial(true);return}
 let v=trial.limit?trial.t/trial.limit:.43+.06*sin(trial.t);
 if(!quietScene&&!pref.soft){
  shadeAt=[-.03,0,g.z+min(48.04-g.z,1.02+(1-v)*5.1)];
  if(trial.t>=trialBeat){
   trialBeat+=.97-v*.51;beep(62,.31,.142,'sine',0,33);beep(50,.29,.096,'sine',.152,29);acoustic(373,.51,.277,v>.6?.8:-.7)
  }
 }
 displayTrial()
}
function trialAction(k){
 if(k==='turn'){cam.y=cos(cam.y)>.04?PI:0;cam.a=-.077;hover=null;displayTrial()}
 if(k==='torch'){toggleTorch();displayTrial()}
 if(k==='commit')commitTrial();
 if(k==='stub'||k==='files'||k==='guide'||k==='log'||k==='how')cardView();
 if(k==='pause')pause()
}


