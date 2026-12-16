function lighting(){
 let dawn=g.pax?0:clamp((Number(node().time.slice(0,2))-3.2)*.24);
 return {clock,flash:pref.low||pref.soft?0:ambientFlash,torch:g.torch?1:0,loss:(!pref.safe&&g.san<57)||fear>0?(pref.soft||quietScene?0:1):0,dawn,phase:0,alarm:['fireSight','c2tear','highPull'].includes(g.node)?.68:g.pax?.75:fear>0?.68:g.san<50?.32:0,light:g.node==='e4'?.57:1,distort:0}
}
let prev=0,storm=9;
function frame(ms){
 requestAnimationFrame(frame);let dt=clamp((ms-prev)*.001,0,.073);prev=ms;
 if(!ready||document.hidden)return;
 if(mode==='tour'){tourFrame(dt);return}
 if(mode==='intro'&&filmFly){clock+=dt;flightCard();return}
 if(!['play','end'].includes(mode))return;
 if(popup){if(popup==='inquest')advancePlayback(dt);return}
 clock+=dt;ambientFlash=max(0,ambientFlash-dt*2.4);fear=max(0,fear-dt);
 if(clock>storm){ambientFlash=.65;storm=clock+11+rand()*21;if(!pref.low&&!pref.soft)sound('thunder')}
 ambient();if(orbit){renderOrbit(dt);return}if(mode==='end'||!g.up||g.z<4.25||dirty)refreshTex();if(mode==='end'){endingFrame(dt);return}
 travel(dt);showPursuit(dt);watchProgress(dt);if(mode!=='play')return;
 if(shift){$('aim').hidden=$('pointer').hidden=true}
 let wave10=!pref.low&&!pref.soft&&['d2echo','d2check'].includes(g.node)?.032*sin(clock*2.49):0;
 let liveCam={...cam,a:cam.a+wave10,bank:wave10*.34+(pref.low?0:.0025*sin(clock*1.8))};
 render(liveCam,fineLighting(lighting()));indicate();
 $('shade').style.setProperty('--fear',g.san<=48?'#a20a084d':'transparent');
 screen3.style.filter=fear>0&&!pref.low?'contrast(1.15) brightness('+(1-.17*abs(sin(clock*3)))+')':''
}
