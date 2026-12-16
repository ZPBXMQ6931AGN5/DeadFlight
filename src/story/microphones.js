const logicSets=[[[0,1,2,3],[[4,3,1],[4,3,2],[1,1,2],[3,2,2]]],[[0,1,3,2],[[1,2,3],[3,1,3],[4,0,1],[1,3,2]]],[[0,2,1,3],[[0,0,3],[0,2,3],[6,2,1],[3,2,1]]],[[0,2,3,1],[[3,2,2],[6,1,0],[4,2,0],[0,3,1]]],[[0,3,1,2],[[3,2,2],[2,0,3],[1,0,1],[1,1,3]]],[[0,3,2,1],[[3,0,3],[0,1,0],[6,3,2],[3,1,0]]],[[1,0,2,3],[[3,0,3],[4,2,0],[1,2,0],[7,1,0]]],[[1,0,3,2],[[4,3,0],[2,3,1],[3,2,3],[3,2,1]]],[[1,2,0,3],[[3,1,1],[2,0,3],[0,2,0],[4,2,3]]],[[1,2,3,0],[[0,0,3],[7,0,2],[3,1,3],[3,2,1]]],[[1,3,0,2],[[1,0,3],[0,2,3],[7,0,3],[7,1,2]]],[[1,3,2,0],[[1,3,1],[0,3,0],[7,2,3],[3,1,2]]],[[2,0,1,3],[[0,2,3],[4,0,2],[3,3,0],[3,1,0]]],[[2,0,3,1],[[7,2,1],[6,1,3],[0,3,2],[3,2,2]]],[[2,1,0,3],[[4,3,0],[7,3,2],[0,2,0],[3,1,1]]],[[2,1,3,0],[[3,1,1],[4,1,3],[1,1,0],[0,3,0]]],[[2,3,0,1],[[3,3,3],[6,2,0],[3,0,0],[0,2,1]]],[[2,3,1,0],[[4,0,1],[3,2,2],[7,0,3],[0,3,1]]],[[3,0,1,2],[[1,2,3],[7,1,3],[3,0,3],[1,3,2]]],[[3,0,2,1],[[3,0,2],[6,2,1],[0,3,2],[4,0,3]]],[[3,1,0,2],[[4,3,2],[0,2,0],[3,0,3],[7,3,2]]],[[3,1,2,0],[[0,2,3],[0,1,2],[1,2,1],[3,1,2]]],[[3,2,0,1],[[3,1,3],[1,2,0],[3,2,1],[7,1,2]]],[[3,2,1,0],[[3,1,2],[6,3,0],[4,0,2],[0,3,1]]]];
const voicesOnRoll=['马丁|Martin','林澈|Lin','记录员|Recorder','顶班人|Double'];
const rollWords=([k,i,j])=>{
 const a=T(voicesOnRoll[i]),b=T(voicesOnRoll[j]);
 return e([a+'的编号比'+b+'小。',a+'与'+b+'的编号相邻。',a+'与'+b+'之间恰好隔着一个编号。',a+'不在 '+(j+1)+' 号。',a+'的编号比'+b+'大。','',a+'与'+b+'的编号相加是 5。',a+'与'+b+'不相邻。'][k],
 [a+' has a lower number than '+b+'.',a+' and '+b+' are next to each other.',a+' and '+b+' have exactly one number between them.',a+' is not on '+(j+1)+'.',a+' has a higher number than '+b+'.','',a+' and '+b+' add to five.',a+' is not next to '+b+'.'][k])
};
scenes.stability.opts=go('lineup','接通四路话筒|Connect four microphones');
task('lineup','cd3','02:58','谁在替你值班|Who has the watch','机长　我暂时不说话。请马丁、林澈、记录员依次出声。\n第四个声音几乎是同时响的。|CAPTAIN　I will stay silent. Martin, Lin, recorder. Speak one at a time.\nA fourth voice cuts across all three.',
'§ 7　这四路声源恰为马丁、林澈、记录员和顶班人，各占一个编号，编号 1～4 不循环。\n两位副驾驶和记录员说真话。只有顶班人说假话。先假定一条录音是假，检查它能否恰好分给顶班人。\n~它不需要学会你的声音。只要你给它一个座位。|§ 7　Martin, Lin, the recorder and the double each occupy one channel, numbered 1–4 without wraparound.\nBoth officers and the recorder tell the truth. Only the double lies. A false statement must belong to the channel occupied by the double.\n~It does not need your voice. Only a seat.',
go('cross','把第四个声音单独封存|Isolate the extra voice',2,'rollproof'),seed=>{
 let [sol,v]=logicSets[seed%logicSets.length];
 return {cards:v.map((line,i)=>parcel('bank'+i,['cd1','cd2','radio','cd3'][i],'MIC　0'+(i+1),rollWords(line))),
 grid:true,answer:sol.map(n=>n+1).join(''),prompt:'逐行指定话筒，每列只能用一次|One microphone per row and column',
 hint:e('先试着划掉一种假设。顶班人不可能在 '+((sol[3]+2)%4+1)+' 号。把另外三行的话保持为真，再检验被怀疑的那一行是否必然为假。','Eliminate one possibility. The double cannot be on '+((sol[3]+2)%4+1)+'. Assume each remaining channel lies. Does the rest force that claim to be false?'),
 why:e('你关掉 '+(sol[3]+1)+' 号。耳机里传来你刚才保持沉默时的呼吸声。','You close channel '+(sol[3]+1)+'. Your headset plays the breath you took while you kept silent.')}
});
function boardUI(){
 let grid=g.pencil||'0000';
 return '<div class="mapping"><span>MIC</span>'+[1,2,3,4].map(x=>'<b>0'+x+'</b>').join('')+voicesOnRoll.map((label,i)=>'<b>'+T(label)+'</b>'+[1,2,3,4].map(j=>btn('assign:'+i+j,grid[i]===String(j)?'●':grid.includes(String(j))||grid[i]!=='0'?'×':'·',grid[i]===String(j)?'on':'')).join('')).join('')+'</div>'+btn('assign:reset',e('清除铅笔痕迹','Erase pencil'),'minor')
}
function pencil(v){
 let m=(g.pencil||'0000').split('');
 if(v==='reset')m=['0','0','0','0'];
 else{let [i,j]=v.split(''),k=m.indexOf(j);if(k>=0)m[k]='0';m[i]=k===+i?'0':j}
 g.pencil=m.join('');inspect(selected,true)
}


