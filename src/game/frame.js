function lighting(){
 let dawn=g.pax?0:clamp((Number(node().time.slice(0,2))-3.2)*.24);
 return {clock,flash:pref.low||pref.soft?0:ambientFlash,torch:g.torch?1:0,loss:(!pref.safe&&g.san<57)||fear>0?(pref.soft||quietScene?0:1):0,dawn,phase:0,alarm:['fireSight','c2tear','highPull'].includes(g.node)?.68:g.pax?.75:fear>0?.68:g.san<50?.32:0,light:g.node==='e4'?.57:1,distort:0}
}
let prev=0,storm=9;
function frame(ms){
 requestAnimationFrame(frame);let real13=clamp((ms-prev)*.001,0,.5),dt=min(.073,real13);prev=ms;
 sampleBudget(real13,ready&&!document.hidden&&!popup&&(mode==='tour'||mode==='play'));
 if(!ready||document.hidden){walkCost19=0;return}
 if(!(mode==='play'||mode==='tour')||popup||orbit||drill15||inLav18()||crossing17())walkCost19=0;
 if(mode==='tour'){tourFrame(dt,real13);return}
 if(mode==='intro'&&filmFly){clock+=dt;flightCard();return}
 if(!['play','end'].includes(mode))return;
 if(crossing17()){runCrossing17(dt);return}
 const realDT=real13;if(mode==='play'&&step13(realDT))return;
 if(popup){if(popup==='inquest')advancePlayback(dt);return}
 clock+=dt;ambientFlash=max(0,ambientFlash-dt*2.4);fear=max(0,fear-dt);
 if(inLav18()){
  stepLav18(realDT);
  if(mode==='play'){
   ambient();if(dirty)refreshTex();
   const fx=fineLighting(lighting());
   fx.flash=fx.loss=fx.alarm=0;fx.light=clamp(fx.light,.72,1.12);
   render(cam,fx)
  }
  return
 }
 if(mode==='play'&&clock>storm){ambientFlash=.65;storm=clock+11+rand()*21;if(!pref.low&&!pref.soft)sound('thunder')}
 ambient();if(orbit){renderOrbit(dt);return}if(mode==='end'||!g.up||g.z<4.25||dirty)refreshTex();if(mode==='end'){endingFrame(dt);return}
 travel(dt);showPursuit(dt);watchProgress(dt);if(mode!=='play')return;
 if(shift){$('aim').hidden=$('pointer').hidden=true}
 let liveCam={...cam};
 if(g.ops.flying||g.ops.pio)drawFlight15();
 live13(liveCam);render(liveCam,fineLighting(lighting()));indicate();
 $('shade').style.setProperty('--fear',g.san<=48?'#a20a084d':'transparent');
 screen3.style.filter=fear>0&&!pref.low?'contrast(1.15) brightness('+(1-.17*abs(sin(clock*3)))+')':''
}
