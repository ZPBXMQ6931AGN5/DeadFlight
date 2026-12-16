const optics714=[
 {id:'motor714',p:[8.632,-1.178,-5.463],label:'吊架|Pylon'},
 {id:'tip714',p:[25.288,1.527,10.264],label:'翼尖|Wingtip'}
].map(o=>{let [y,a]=direction(windowEye,o.p);return {...o,y,a}});
function sight714(){
 if(!orbit?.window||g.node!=='port714')return -1;
 return optics714.findIndex(z=>hypot(z.y-orbit.y,z.a-orbit.a)<.112)
}
function opticalHud714(){
 if(g.node!=='port714')return '';
 return '<div id="glass714"><span id="reflection714"></span><div id="spot714"></div><div id="lamp714"></div></div>'
}
function reflect714(){
 let el=$('lamp714'),orb=$('reflection714');if(!el||!orb||g.node!=='port714')return;
 let i=sight714(),n=optics714[i],phase=Math.floor(clock*1.16)%4;
 let m=(i===0?lights714(g.roll).motor:lights714(g.roll).tip);
 let ok=i>=0&&collected({id:n.id}),v=i<0?'—':T(n.label),calm=pref.low||pref.soft;
 orb.hidden=i<0;
 if(n){
  let p=project(n.p);
  orb.style.left=p[0]*100+'%';orb.style.top=p[1]*100+'%';
  orb.className=(calm?'steady':m[phase]?'lit':'');
 }
 let indicator=hypot(orbit.y-engineSight[0],orbit.a-engineSight[1])<.114?e('03　整流罩留有熏痕　／　714-R 未领料','03　SOOT STREAK　/　714-R NO PARTS ISSUED'):n?(ok?'✓　':'')+v+'　'+m.map((d,j)=>'<b class="'+(!calm&&phase===j?'mark':'')+'">'+(d?'●':'○')+'</b>').join(''):e('对准吊架或翼尖','Aim at pylon or wingtip');
 if(orbit.label!==indicator){el.innerHTML=indicator;orbit.label=indicator}
}
function take714(){
 let i=sight714();if(i<0){notice(e('先对准吊架或翼尖。','Aim at a test light first.'));return}
 let mark=optics714[i],q=caseFor();g.files[mark.id]=true;g.job.lamps|=(1<<i);sound('good');save();updateHUD();
 notice(q.cards.every(collected)?e('已采集两条纸带。按 C 离开舷窗核验。','Both captured. C steps back for review.'):e('已记录，切换至另一处。','Captured. Check the other light.'))
}
function stationRedo714(){
 let back=!!orbit?.window&&g.node==='port714';toggleOrbit();
 if(back&&!orbit)stationPanel('port')
}

