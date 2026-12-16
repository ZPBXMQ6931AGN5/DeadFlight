// Ordering is reversible. Drafts are saved with the run, including across a rewind.
function stripsUI(f){
 const track=g.cut||'',single=f.answer.length===1;
 return '<div class="splice">'+(single?'':row('<span class="mono">'+track.length+' / '+f.answer.length+'</span>'+btn('splice:undo','↶ '+e('撤回','Undo'),'minor')+btn('splice:reset',e('重排','Reset'),'minor')))+
 f.picks.map((label,i)=>{
  const at=track.indexOf(i+1),shown=at>=0;
  return btn('splice:'+(i+1),'<b>'+(shown?(single?'✓':pad(at+1)):'·')+'</b><span>'+T(label)+'</span>','stripKey'+(shown?' marked':''),'','aria-pressed="'+shown+'"')
 }).join('')+'</div>'
}
function spliceKey(v){
 let f=caseFor();if(!f?.picks||g.solved||popup!=='object'||selected!==node().at)return;
 let p=g.cut||'';
 if(v==='reset')p='';else if(v==='undo')p=p.slice(0,-1);
 else if(/^[1-9]$/.test(v)&&+v<=f.picks.length){
  if(p.includes(v))p=p.replace(v,'');
  else if(f.answer.length===1)p=v;else if(p.length<f.answer.length)p+=v
 }else return;
 g.cut=p;inspect(selected,true)
}
function playRebuild(f){
 let lines=T(f.why).split('\n'),rows=f.answer.split('').map((j,i)=>'<div style="--lag:'+i*.16+'s"><b>'+pad(i+1)+'</b>'+T(f.picks[j-1])+'</div>');
 if(g.node==='zero')rows=lines.splice(0,4).map((l,i)=>'<div style="--lag:'+i*.17+'s"><b>'+l.slice(0,8)+'</b>'+l.slice(8)+'</div>');
 return '<div class="rebuild">'+tag(e('纽约 · 第九天　／　许岑的复演','New York · Day nine　/　Xu’s reconstruction'))+rows.join('')+'</div><p class="clue">'+e('许岑　','XU　')+lines.join('\n')+'</p>'
}
function commButton(){return btn('briefcase',e('调查笔记','Inquiry')+kbd('I'),'outline')}


