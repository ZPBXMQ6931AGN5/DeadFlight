// The current flight and its predecessor can be swapped without touching the archive.
let departure17='',previous17=read('previous',null),loading17=false;
function backupControl17(){
 if(mode!=='home')return '';
 const restore=previous17&&Object.hasOwn(scenes,previous17.node)?btn('backup17',e('恢复上一航班','Restore previous flight')+'　'+scenes[previous17.node].time+' Z','minor'):'';
 const download=slot?btn('export17',e('导出存档','Export save'),'minor'):'';
 return row(restore+download+btn('import17',e('导入存档','Import save'),'minor'))
}
function confirmFlight17(action){
 if(action==='restore'&&!previous17)return;
 departure17=action;
 if(action==='import'){
  const s=scenes[incoming17.node];
  modal('release17',e('导入这次航班？','Import this flight?'),
   tag(s.time+' Z　/　'+T(s.title)+'　 /　 SAN '+incoming17.san)+
   '<p>'+e('导入后将继续这段进度。当前航班会自动备份，机务履历与结局档案保持不变。','Resume the selected flight and back up the current one. Hangar and gallery stay unchanged.')+'</p>'+
   (!persistent?e(' 仅当前页面有效。',' This tab only.'):'')+row(btn('keep17',e('取消','Cancel'))+btn('launch17',e('导入并继续','Import and continue'),'primary')));
  return
 }
 const restoring=action==='restore',s=scenes[(restoring?previous17:slot).node];
 modal('release17',restoring?e('恢复上一航班？','Restore previous flight?'):e('开始新航班？','Start a new flight?'),
  tag(s.time+' Z　/　'+T(s.title))+'<p>'+(restoring?
   e('恢复这段进度。当前航班会替换备份，可再次交换。','Restore this flight. The current flight becomes your backup. You can swap again.'):
   e('这段进度将成为上一航班，替换更早的备份。可在设置中恢复。已解锁的结局会保留。','This replaces the previous backup with your current flight. Restore it in Settings. Endings stay unlocked.'))+
  (!persistent?e(' 仅当前页面有效。',' This tab only.'):'')+'</p>'+
  row(btn('keep17',e('取消','Cancel'))+btn('launch17',restoring?e('交换并继续','Swap and continue'):e('备份并放行','Back up and depart'),'primary')))
}
function commitFlight17(){
 if(popup!=='release17'||!departure17)return;
 const target=departure17,next=target==='import'?incoming17:previous17;
 if(target==='import'&&!next)return;
 if(!ready&&target!=='intro'){loadDeck17(commitFlight17);return}
 if(slot){
  let current=copy(slot);
  if(persistent){
   try{localStorage.setItem(prefix+'previous',JSON.stringify(current))}
   catch{notice(e('没有空间写入备份，当前航班已保留。','Backup unavailable. Current flight kept.'));return}
  }
  previous17=current
 }
 departure17='';closeBox();
 if(target==='restore'||target==='import'){slot=next;incoming17=null;start(true)}
 else if(target==='intro'){autoFilm=true;preflight()}
 else start(false)
}
// Let the browser paint each stage before work begins. A second click can never
// enqueue a second build. The projection textures are shared by all sessions.
async function loadDeck17(then){
 if(loading17)return;
 if(ready){then();return}
 loading17=true;
 const layer=$('loading17'),steps=buildSteps17(),old=g;
 layer.hidden=false;resetInput();
 if(!g||mode==='home'){g=fresh();g.roll=0}
 try{
  for(let i=0;i<steps.length;i++){
   const [label,build]=steps[i];
   layer.innerHTML='<section>'+tag('FX 071　 /　 MD-11F')+'<h2>'+T(label)+'</h2><progress max="'+steps.length+'" value="'+(i+.5)+'"></progress><small>'+pad(i+1)+'　/　'+pad(steps.length)+'</small></section>';
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   build()
  }
 }catch(err){
  console.error(err);g=old;geom={};hits=[];buf={};seed=44;ready=false;
  modal('error','WebGL','<p>'+e('无法构建机舱。请启用硬件加速，或关闭高清渲染后重试。','Enable hardware acceleration or retry with HD disabled.')+'</p>');
  return
 }finally{layer.hidden=true;layer.innerHTML='';loading17=false;g=old;prev=performance.now()}
 then()
}
function foldActions17(){
 const rack=$('actions');
 if(!Number.isInteger(rack.children?.length)||!rack.children.length||mode!=='play')return;
 const controls=Array.from(rack.children);
 const priorities=g.ops.flying||g.ops.pio?['fly15','centre15','pause']:['fly15','up','torch'];
 let shown=0;
 for(const b of controls){
  if((priorities.includes(b.dataset.act)||b.classList.contains('danger13'))&&shown<3)shown++;
  else b.classList.add('fold17')
 }
 if(shown<controls.length)rack.insertAdjacentHTML('beforeend',btn('more17',e('更多','More'),'more17'))
}
function more17(){
 const list=Array.from($('actions').querySelectorAll('button.fold17'));
 modal('more17',e('机上操作','Controls'),'<div class="moreGrid17">'+list.map(b=>b.outerHTML).join('')+'</div>')
}

// Portable saves contain one flight, including decision snapshots, never the
// local hangar, preferences or gallery. A file cannot supply markup or commands.
let incoming17=null;
function exportFlight17(){
 if(mode!=='home'||!slot)return;
 const contents=JSON.stringify({format:'DeadFlight/17',flight:slot});
 const blob=new Blob([contents],{type:'application/json'});
 try{
  if(blob.size>4000000)throw Error();
  parseFlight17(contents)
 }catch{
  notice(e('这份进度无法导出，已保留本地存档。','Cannot export this progress. The local save is intact.'));return
 }
 const a=document.createElement('a'),url=URL.createObjectURL(blob);
 a.href=url;a.download='DeadFlight-'+slot.node+'-'+slot.roll+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),20000)
}
function parseFlight17(text){
 const check=v=>{if(!v)throw Error('Invalid flight')};
 const plain=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const array=(v,n,fn)=>Array.isArray(v)&&v.length===n&&v.every(fn);
 const num=Number.isFinite,str=x=>typeof x==='string',bool=x=>typeof x==='boolean';
 const pairs=v=>Array.isArray(v)&&v.every(x=>array(x,2,str));
 function scan(v,depth=0){
  check(depth<14);
  if(Array.isArray(v)){check(v.length<4096);for(const x of v)scan(x,depth+1);return}
  if(plain(v)){
   for(const [k,x] of Object.entries(v)){
    check(!Object.hasOwn(Object.prototype,k)&&k!=='prototype'&&/^[a-zA-Z0-9_. -]{1,71}$/.test(k));
    scan(x,depth+1)
   }
   return
  }
  if(str(v))check(v.length<2048&&!/[<>"\x00]/.test(v));
  else check(v===null||bool(v)||num(v)&&Math.abs(v)<1e15)
 }
 function shape(v,template){
  check(plain(v));
  for(const [k,x] of Object.entries(template)){
   if(x===null)continue;
   if(Array.isArray(x))check(Array.isArray(v[k]));
   else check(typeof v[k]===typeof x&&(!plain(x)||plain(v[k])))
  }
 }
 function state(v){
  const {log,...defaults}=fresh();shape(v,defaults);
  check(v.spatialRev===14&&Object.hasOwn(scenes,v.node)&&[0,1,2].includes(v.level)&&[1,2].includes(v.vhf));
  check(Number.isInteger(v.roll)&&v.roll>=0&&v.roll<997&&v.san>=0&&v.san<=100&&abs(v.x)<3&&v.z>=0&&v.z<50);
  check(v.lightMode===undefined||[0,1,2].includes(v.lightMode));
  check(array(v.map,2,num)&&array(v.range,2,num)&&v.range.every(n=>n>0&&n<=640)&&array(v.iso,3,bool));
  check(plain(v.files)&&plain(v.badges)&&plain(v.aux)&&plain(v.aux.notes)&&str(v.aux.code)&&v.seen.every(str));
  for(const k of ['cut','pencil','handovers','interviews','lastInterview'])if(k in v)check(str(v[k]));
  const j=v.job,a=v.ops;
  check(plain(j)&&str(j.uid)&&num(j.cycle)&&num(j.rev)&&array(j.wear,3,num)&&plain(j.tick)&&pairs(j.notes));
  shape(a,fresh13());
  if(v.aux.lock18!=null){
   const l=v.aux.lock18;
   check(plain(l)&&v.up&&!v.pax&&Number.isInteger(l.phase)&&l.phase>=0&&l.phase<=5&&num(l.t)&&l.t>=0&&l.t<1e9);
   check(num(l.x)&&abs(l.x)<2&&num(l.z)&&abs(l.z-5.356)<1.86&&bool(l.mirror)&&['','quiet','knock','voice'].includes(l.reply));
   check(l.eye==null||num(l.eye)&&l.eye>=.7&&l.eye<=1.61);
   check(bool(l.closed)&&(l.opening==null||num(l.opening)&&l.opening>=0&&l.opening<=1));
   check((l.phase!==3||l.t<9)&&(l.phase<4?!l.reply:l.phase===5||!!l.reply));
   check(!a.limit&&!a.pio&&!a.flying&&!a.fire&&!a.apAlert17&&!a.hold&&!a.settle&&!a.recover);
   check(!l.reply||v.flags.lavDone18);
   check(l.phase!==5||abs(l.z-5.38)<.36)
  }
  check(array(a.engine,3,num)&&array(a.vhf,2,str)&&array(a.isolated,3,bool)&&pairs(a.memo)&&pairs(a.atc));
  check(a.seat===''||Object.hasOwn(slot13,a.seat));
  check(['','jump','capt','fo','lin'].includes(a.awayWho));
  check(a.vhf.every(n=>/^[0-9]{3}\.[0-9]{3}$/.test(n))&&/^[0-7]{4}$/.test(a.code));
  if(a.penReport!=null)check(str(a.penReport));
  if(a.apAlert17)check(num(a.apAlert17.age)&&bool(a.apAlert17.ack));
  const trace=(data,n)=>Array.isArray(data)&&data.every(p=>array(p,n,num));
  if(a.returnTrace)check(trace(a.returnTrace,3));
  if(a.pio){
   const m=a.pio;
   check(plain(m)&&v.node==='d2pulse'&&trace(m.record,3)&&trace(m.trace,3)&&trace(m.delay,2));
   for(const k of ['wait','seconds','phase','reversals','lastSign','lastTime','echo','gain','bias','steady','peak','trough','low','tick'])check(num(m[k]))
  }
 }
 check(str(text)&&text.length<=4000000);
 const file=JSON.parse(text);check(file.format==='DeadFlight/17');
 const v=file.flight;scan(v);state(v);check(Array.isArray(v.log)&&v.log.length<512);
 for(let entry of v.log){check(plain(entry)&&str(entry.label)&&plain(entry.state)&&!('log' in entry.state));state(entry.state)}
 return v
}
// A v1.0.0 resume may have many decision snapshots. Move each
// independently so rewinding and exporting do not restore old stations.
function recoverFirstEdition(){
 if(slot)return;
 const prior=g;
 try{
  if(localStorage.getItem(prefix+'save')!==null)return;
  const old=JSON.parse(localStorage.getItem(oldPrefix+'save'));
  if(!old||old.spatialRev!==12||!Array.isArray(old.log)||old.log.length>=512)return;
  for(const v of [old,...old.log.map(item=>item.state)]){
   if(!v||v.spatialRev!==12||!Object.hasOwn(scenes,v.node))return;
   g=v;initLedger()
  }
  slot=parseFlight17(JSON.stringify({format:'DeadFlight/17',flight:old}))
 }catch{
  // Leave incompatible or damaged data alone. The old build still owns it.
 }finally{g=prior;lavSlide=0}
}
function chooseFile17(){
 if(mode!=='home')return;
 let input=document.createElement('input');input.type='file';input.accept='.json,application/json';
 input.onchange=async()=>{
  const file=input.files?.[0];if(!file)return;
  try{
   if(file.size>4000000)throw Error();
   const next=parseFlight17(await file.text());
   if(mode!=='home'||loading17)return;
   incoming17=next;confirmFlight17('import')
  }catch{
   incoming17=null;
   notice(e('无法读取这份航班文件，已有进度未更改。','Unreadable flight file. Progress unchanged.'))
  }
 };
 input.click()
}
