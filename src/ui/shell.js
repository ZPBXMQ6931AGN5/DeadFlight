const $=id=>document.getElementById(id),screen3=$('world'),stage=$('stage'),hud=$('hud'),overlay=$('overlay'),pad=n=>String(n).padStart(2,'0');
const prefix='deadfreight.local13.';
// v1.0.0 on Pages used a separate namespace. Never write over it.
// A newer value, including an intentionally empty slot, always wins.
const oldPrefix='deadfreight.spatial.1.';
function read(key,d){
 try{
  const raw=localStorage.getItem(prefix+key);
  if(raw!==null)return JSON.parse(raw)??d;
  if(['pref','archive','airframe.05'].includes(key)||/^flightReport\.\d+$/.test(key))
   return JSON.parse(localStorage.getItem(oldPrefix+key))??d
 }catch{}
 return d
}
let persistent=true;
function write(key,v){try{localStorage.setItem(prefix+key,JSON.stringify(v))}catch{persistent=false}}
let pref={en:false,volume:40,voice:true,subs:true,music:true,safe:false,soft:false,low:false,hd:true,level:1,sens:100,...read('pref',{})},slot=read('save',null),archive=read('archive',[]);
const e=(cn,en)=>pref.en?en:cn,T=s=>(String(s).split('|')[pref.en?1:0]||String(s).split('|')[0]),nameOf=k=>T(names[k]||k),node=()=>scenes[g.node];
let mode='home',popup='',g,selected='',digits='',unlocked=false,tip=false,wait=0,callback=null,filmIndex=0,autoFilm=true,endingID=0,endingTime=0,review=false,timer=0,toastID=0,quietScene=false;
let downKeys={},pointer=null,steps=0,foot=0,movePath=null,look=null,shift=null,goal='intro',joy=[0,0],isWalking=false,hover=null,locked=false,hiddenUI=false;
const baseCam=()=>({p:[-.47,1.383,.46],y:.22,a:-.242,f:1.062});
let cam=baseCam(),zoom=1.24;
const icons={logo:'M1 4h7l4 4 4-4h7l-3 3h-4l-4 5-4-5H4z M5 9h3l4 5 4-5h3l-7 9z',play:'M6 3v18l14-9z',resume:'M3 12a9 9 0 1 1 3 7M3 5v7h7M12 7v6l4 2',archive:'M2 7h20v14H2z M2 7V3h7l3 4',sound:'M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 4q7 8 0 16',mute:'M3 9h4l6-5v16l-6-5H3zM17 9l6 6m0-6-6 6',lang:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',full:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',gear:'M4 6h16M4 12h16M4 18h16M9 3v6M15 9v6M8 15v6',arrow:'M3 12h18m-7-7 7 7-7 7',close:'M5 5l14 14M19 5 5 19',phones:'M2 15v-3a10 10 0 1 1 20 0v3M2 12h5v8H2zM17 12h5v8h-5z',jet:'M11 3q1-3 2 0l1 6 9 5v2l-9-2-1 5 3 2v1l-4-1-4 1v-1l3-2-1-5-9 2v-2l9-5z',pause:'M8 4v16m8-16v16',aim:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v6m0 10v6M1 12h6m10 0h6',log:'M5 3h15v18H5zM2 7h5m-5 5h5m-5 5h5M10 8h7m-7 5h7',lamp:'M4 8l4-4 6 5-1 4-4 1zM13 13l8 8m-9-6 6 6 3-3-6-6M2 2l2 2M10 1v2M1 10h2',walk:'M11 5a2 2 0 1 0 0-4 2 2 0 1 0 0 4M5 12l3-4 5-1 3 5 4 1M13 7l-2 7 5 3 1 5M10 13l-2 5-5 3',help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M8 8q4-6 8 0 1 3-3 5l-1 2m0 2v1'};
function I(k){return '<svg aria-hidden="true" class="ic '+k+'" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-width="'+(k==='pause'?3:1.55)+'" fill="'+(['logo','play','jet'].includes(k)?'currentColor':'none')+'"><path d="'+icons[k]+'"/></svg>'}
const btn=(k,l,c='outline',d='',extra='')=>'<button data-act="'+k+'" class="'+c+'" '+(d?' title="'+d+'" aria-label="'+d+'"':'')+' '+extra+'>'+l+'</button>',icon=(k,i,n)=>btn(k,I(i),'ico',T(n)),tag=t=>'<div class="tag">'+t+'</div>',row=t=>'<div class="row">'+t+'</div>',kbd=k=>'<kbd>'+k+'</kbd>';
function notice(msg){$('toast').textContent=msg;$('toast').className='up';clearTimeout(toastID);toastID=setTimeout(()=>$('toast').className='',2900)}
function resetInput(){downKeys={};taps15={};if(g?.ops)g.ops.stick=0;joy=[0,0];$('joy').firstElementChild.style.transform='';pointer=null;movePath=look=null;hover=null}
function modal(k,t,s,wide=false,keep=false){
 let prev=keep?overlay.firstElementChild?.scrollTop:0;
 if(['pause','drill','bench','prefs','how'].includes(k))stopAP17();
 resetInput();if(document.pointerLockElement)document.exitPointerLock();popup=k;
 overlay.innerHTML='<section role="dialog" aria-label="'+t+'" class="panel '+(wide?'wide':'')+'"><div class="head bar"><h2>'+t+'</h2>'+icon('close','close','关闭|Close')+'</div><div class="body">'+s+'</div></section>';overlay.firstElementChild.scrollTop=prev||0
}
function closeBox(){let prev13=popup;if(popup==='bench')stopVoice();overlay.innerHTML='';popup='';resetInput();if(mode==='play')updateHUD();if(prev13==='ops')opsPage13=''}
function setup(){document.documentElement.lang=pref.en?'en':'zh-Hans';document.body.className=(pref.low?'quiet ':'')+(pref.soft?'soft ':'')+(trial?'underwatch':'');write('pref',pref);if(ready)fit();gain()}
