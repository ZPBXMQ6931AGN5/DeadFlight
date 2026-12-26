// Photo credits and external originals. The unmodified JPEGs in CSS cover the first paint and offline play.
const flightPhotos={
 DXB:{
   url:'https://upload.wikimedia.org/wikipedia/commons/d/db/N621FE_McDonnell_Douglas_MD-11F_FedEx_%287419595902%29.jpg',
   file:'N621FE_McDonnell_Douglas_MD-11F_FedEx_(7419595902).jpg',
   by:'Aeroprints.com',year:'2012',place:'迪拜国际机场|Dubai International',license:'CC BY-SA 3.0',terms:'by-sa/3.0',
   alt:'联邦快递 MD-11F N621FE 在迪拜放下起落架的实拍|FedEx MD-11F N621FE at Dubai with the landing gear down'
 },
 KIX:{
   url:'https://upload.wikimedia.org/wikipedia/commons/3/35/FedEx_Express%2C_MD-11F%2C_N621FE_%2824332496500%29.jpg',
   file:'FedEx_Express,_MD-11F,_N621FE_(24332496500).jpg',
   by:'lasta29',year:'2016',place:'大阪关西国际机场|Osaka Kansai International',license:'CC BY 2.0',terms:'by/2.0',
   alt:'联邦快递 MD-11F N621FE 从大阪关西机场起飞的实拍|FedEx MD-11F N621FE departing from Osaka Kansai'
 }
};
function plateLink(href,name){return '<a href="'+href+'" target="_blank" rel="noopener noreferrer">'+name+'</a>'}
function plateSource(p){return 'https://commons.wikimedia.org/wiki/File:'+p.file}
function photoCredit(){
 return '<div class="credit08"><h3>'+e('实机照片','Aircraft photography')+'　·　N621FE</h3><div class="dim">'+e('照片仅展示同型货机。航班 FX 071、机号 N671FX 和故事均为虚构。点击地点可查阅原图和拍摄信息。','These photos show the aircraft type. Flight FX 071, registration N671FX and the story are fictional. Select a location for the photo record.')+'</div>'+
 Object.entries(flightPhotos).map(([code,p])=>'<p>'+plateLink(plateSource(p),T(p.place)+' · '+code+' '+p.year)+'<br>© '+p.by+'　'+plateLink('https://creativecommons.org/licenses/'+p.terms+'/',p.license)+'</p>').join('')+
 '<div class="dim">'+e('以上两张资料照片来自 Wikimedia Commons。照片及其在游戏中的调色、取景沿用所列许可。','Both archive photos are from Wikimedia Commons. The photos and their in-game framing and colour grading retain the licences shown above.')+'</div></div>'
}
function showPlate(host,code){
 if(!host)return;
 const p=flightPhotos[code],frame=document.createElement('div');
 frame.className='photoframe photo'+code;
 frame.setAttribute('role','img');frame.setAttribute('aria-label',T(p.alt));
 host.append(frame);
 if(!p.image){
  const im=p.image=new Image();
  im.alt='';im.decoding='async';im.referrerPolicy='no-referrer';
  im.onload=()=>{im.className='loaded';im.onload=im.onerror=null};
  im.onerror=()=>{im.onload=im.onerror=null;p.failed=true;im.remove()};
  /* offline */ im.src=p.url
  /* web */ im.src=webImages[code];
 }
 if(!p.failed)frame.append(p.image);
 if(host.classList.contains('filmArt')){
  const header=host.nextElementSibling?.querySelector('.bar:first-child');
  if(!header)return;
  const credit=document.createElement('span');credit.className='byline08';
  credit.innerHTML=plateLink(plateSource(p),'<span>'+e('资料照片','FILE PHOTO')+'　·　N621FE　 /　</span>'+code+' '+p.year+'　© '+p.by+' ↗');
  header.insertBefore(credit,header.lastElementChild)
 }
}

function about(){modal('about',e('作品与资料','About'),tribute12(true)+credits13()+'<p>'+e('独立重制版。故事、飞机履历、人物及企业行为均属虚构。本机与瑞航 111 失事飞机无关。部分驾驶舱音效来自 PMDG MD-11 模拟器。纪念段落为虚构回声，未用遇难人员录音。工单 714、K4、试验灯与信号比对都是虚构谜题。飞控与货舱布局为玩法做了简化，切勿用于真实飞行。','Standalone remake. Fictional history, crew and corporate actions. This aircraft is unrelated to the one lost on Swissair 111. Includes cockpit sounds from the PMDG MD-11 simulator. Memorial sequences are fictional, with no victim recordings. Work order 714, K4 and its test lights are fictional puzzles. Simplified controls and cargo layout. Never use for flight.')+'</p>'+photoCredit()+'<p>'+[['Boeing · MD-11BCF crew area','https://www.boeing.com/content/dam/boeing/boeingdotcom/company/about_bca/startup/pdf/freighters/MD11BCF.pdf'],['TSB · MD-11 cockpit (Fig. 11)','https://www.tsb.gc.ca/sites/default/files/rapports-reports/aviation/A98H0003/eng/a98h0003.pdf#page=44'],['TFDi · MD-11 Extended Simulation','https://docs.tfdidesign.com/md11/extended-sim'],['FAA · Eastern 401','https://www.faa.gov/lessons_learned/transport_airplane/accidents/N310EA'],['FAA · United 811','https://www.faa.gov/lessons_learned/transport_airplane/accidents/N4713U'],['NTSB · United 232','https://www.ntsb.gov/investigations/pages/dca89ma063.aspx'],['BEA · AF447','https://bea.aero/en/investigation-reports/notified-events/detail/accident-to-the-airbus-a330-registered-f-gzcp-and-operated-by-air-france-occured-on-06-01-2009-in-the-atlantic-ocean/'],['simFlight · PMDG MD-11 review','https://www.simflight.com/2010/12/05/review-pmdg-md-11/'],['Boeing · MD-11 Flight Deck','https://secure.boeingimages.com/archive/MD-11-Flight-Deck-2F3XC5YP7LZ.html'],['Boeing · MD-11F','https://www.boeing.com/content/dam/boeing/boeingdotcom/company/about_bca/startup/pdf/freighters/MD11f.pdf'],['TFDi · Forward panel','https://docs.tfdidesign.com/md11/systems-guide/forward-panel'],['Rotate · MD-11','https://rotatesim.com/rotate-md-11-v1-20-has-been-released/'],['Boeing · MD-11 GPWS','https://data.ntsb.gov/Docket/Document/docBLOB?FileExtension=.PDF&FileName=Other+Pertinent+Forms+and+Reports+-+Boeing+GPWS+Warning+Procedure-Master.PDF&ID=40211840'],['TSB · A98H0003 · Flight recorders','https://www.tsb.gc.ca/eng/rapports-reports/aviation/1998/a98h0003/dit-sti/dit-sti-36.html'],['TSB · A98H0003','https://www.tsb.gc.ca/eng/recommandations-recommendations/aviation/1999/rec-a9902.html']].map(([l,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+l+'</a>').join('<br>')+'</p>'+btn('prefs',e('返回设置','Settings')))}
function endings(){modal('archive',e('结局档案','Endings'),tag('CVR　/　'+pad(archive.length)+'　—　'+ends.length)+'<div class="grid">'+ends.map(([s],i)=>btn('replay:'+i,'<small>'+pad(i+1)+'</small>'+(archive.includes(i)?T(s):'· · · · ·'),'outline','',archive.includes(i)?'':'disabled')).join('')+'</div>',true)}
function preflight(i=0){
 if(i===films.length-1&&!ready){clearTimeout(timer);loadDeck17(()=>preflight(i));return}
 clearTimeout(timer);mode='intro';closeBox();gain();filmIndex=i;let [key,time,title,body]=films[i];stage.style.overflow='hidden auto';
 stage.innerHTML='<div class="filmArt '+key+'"></div><section class="cine"><div class="bar">'+tag('FX 071　／　'+time+' Z')+btn('fly',e('跳过序章','Skip'))+'</div><div class="fade">'+tag('PROLOGUE　/　'+pad(i+1))+'<h1>'+T(title)+'</h1><p>'+T(body)+'</p></div><div class="bar">'+(i?btn('prev',e('上一幕','Back')):'')+'<div class="timeline">'+films.map((a,j)=>'<i class="'+(j<=i?'done':'')+'"></i>').join('')+'</div>'+btn('auto',autoFilm?e('自动','Auto'):e('手动','Manual'),'outline '+(autoFilm?'on':''))+btn('next',e('继续','Next')+I('arrow'),'primary')+'</div></section>';sound('press');if(autoFilm)timer=setTimeout(nextFilm,Math.max(8500,T(body).length*(pref.en?58:136)));
 filmFly=false;screen3.hidden=true;
 if(i===films.length-1){
  g=fresh();try{prep();filmFly=true;flyStart=clock;screen3.hidden=false;screen3.style.filter='';stage.firstElementChild.hidden=true;flightCard()}catch{filmFly=false;screen3.hidden=true;stage.firstElementChild.hidden=false}
 }
 if(key==='jet'&&!filmFly)showPlate(stage.firstElementChild,time==='23:26'?'DXB':'KIX');
}
function nextFilm(){if(filmIndex+1===films.length)start(false);else preflight(filmIndex+1)}


