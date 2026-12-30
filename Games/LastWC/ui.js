const screenText=(key,value)=>{let el=$(key);if(el.textContent!==value)el.textContent=value}
function draw(){
 renderRoom();atmosphere()
 let screen=state==='home'||state==='end'?state:'play'
 if(document.body.dataset.screen!==screen)document.body.dataset.screen=screen
 $('loading').hidden=true
 if(screen==='home')screenText('target',choices.includes(demo?.get('demo'))&&!extra?'试玩首间 · '+labelFor(demo.get('demo')):extra?'第 15 间起步，压力降至 0% 即可通关。':'使用干净的厕所，压力降至 0% 即可通关。')
 else if(screen==='end'){
 const data=library[result],won=result==='win'
 screenText('code',data?(dirty.includes(result)?'脏马桶  /  ':'异常档案  /  ')+result:won?'压力归零  /  0%':'压力爆表')
 screenText('title',data?data.title:won?'成功通关':'最后一道防线')
 screenText('line1',data?data.line1:won?'你长舒了一口气。':'再也憋不住了，裤子也到了极限。')
 screenText('line2',data?data.line2:won?'洗完手，正好赶上最后一班车。':'下次，记得给干净的厕所留点时间。')
 screenText('stats','第 '+n+' 间   /   干净 '+hits+' 次   /   '+spent.toFixed(1)+' 秒')
 }else{
 screenText('percent',(pressure>0?Math.max(1,Math.floor(pressure)):0)+'%')
 $('bar').style.width=pressure+'%';$('bar').style.background=pressure>85?'#ff6d49':'#e7ba78'
 screenText('counter','第 '+pad(n)+' 间　已使用 '+hits+' 次')

 screenText('message',paused?'已暂停':state==='flow'?'释放压力中':state==='close'?'正在关门':'压力')
 }
}
function atmosphere(){
 const screen=document.body.dataset
 const fade=state==='fade'?smooth(elapsed/FADE):state==='end'?1:0
 const active=!['home','end','fade','flow','close'].includes(state)
 const risk=active&&pressure>=70?(pressure>=90?2:1):0
 screen.stress=String(risk)
 screen.outcome=fade>0?(result==='win'?'win':'fail'):''
 screen.stage=state
 $('wash').style.opacity=fade
 $('stress').style.opacity=risk===2?.88+.1*Math.sin(t*6.4):risk===1?.51+.07*Math.sin(t*3.28):0
 view.domElement.style.filter=fade&&result!=='win'?'saturate('+(1-fade*.72)+') brightness('+(1-fade*.22)+') contrast('+(1-fade*.29)+')':'none'
}
// Delicate broken branches, restricted to the outer edge of the view.
function veins(){
 const q=surface(1050,680)
 function branch(x,y,a,len,depth){
 q.beginPath();q.moveTo(x,y)
 for(let j=0;j<6;j++){
 a+=(random()-.5)*.63
 x+=Math.cos(a)*len/6;y+=Math.sin(a)*len/6
 q.lineTo(x,y)
 }
 q.lineWidth=.43*depth;q.strokeStyle='rgba(112,8,4,'+(.16+.11*depth)+')';q.stroke()
 if(depth>1){branch(x,y,a-.45,len*.58,depth-1);branch(x,y,a+.61,len*.44,depth-1)}
 }
 for(let i=0;i<22;i++){
 const y=random()*680
 branch(i%2?1050:0,y,(i%2?Math.PI:0)+(random()-.5),32+random()*68,4)
 }
 document.body.style.setProperty('--veins','url('+q.canvas.toDataURL()+')')
 return q.canvas
}
const veinLayer=veins()
