document.addEventListener('keydown',e=>{
 if(!e.repeat&&(e.key==='Escape'||e.code==='Backquote'||e.key==='·'||e.key==='\x60')){
 e.preventDefault();parent.postMessage('wc-close-lab','*')
 }
})
const $=id=>document.getElementById(id),limit=()=>Number($('speed').value)
let squat=[false],pressure=63,oldPose=0;const list=['RB'],n=1,oldA=0,oldId='ok',result=null
const pick=$('pick')
for(const id of choices)pick.add(new Option((dirty.includes(id)?'脏马桶 · ':'')+labelFor(id),id))
let t=0,elapsed=0,state='peek',playing=true,last=0
const length=()=>limit()+(list[0]==='ok'?4.04:1.82)
function draw(){
 const delta=t-limit()
 state=delta<0?'peek':delta<.32?'open':'show'
 elapsed=delta<0?t:delta<.32?delta:delta-.32
 if(list[0]==='ok'&&state==='show'){if(elapsed<CLOSE)state='close';else{state='flow';elapsed-=CLOSE}}
 renderRoom()
 $('time').max=Math.round(length()*1000);$('time').value=Math.round(t*1000)
 const spec=blocking[endingFor(list[0])]
 if(list[0]==='RI'&&t<limit()){
 $('frame').textContent=t<handAt(limit())?'潜伏':t<headAt(limit())?'抓门':'探头'
 return
 }
 if(list[0]==='RG'&&t<limit()){
 $('frame').textContent=t<limit()*.5?'潜伏':t<limit()*2.08/3?'探头':'静止'
 return
 }
 if(ambush(list[0])&&!quietPeek(list[0])&&t<limit()+.15){$('frame').textContent=t<limit()*.5?'潜伏':t<limit()*1.87/3?'伸出':'探头';return}
 $('frame').textContent=spec?String(sprites.frame+1).padStart(2,'0')+' / 0'+spec[0]*2:dirty.includes(list[0])?'脏马桶':'干净'
}
function tick(ms){
 if(playing&&!document.hidden){
 if(last)t=(t+Math.min(.1,(ms-last)/1000))%length()
 draw()
 }
 last=ms;requestAnimationFrame(tick)
}
function play(b){playing=b;$('pause').textContent=b?'暂停':'继续';last=0}
function choose(id){
 pick.value=list[0]=id
 syncPreview()
 if(t>=length())t=0
 $('title').textContent=labelFor(id)
 $('resolution').disabled=!blocking[endingFor(id)]
 draw()
}
function syncPreview(){
 const id=list[0]
 if(id==='E')squat[0]=false
 $('style').disabled=id==='E'
 $('style').textContent='场景 · '+(squat[0]?'蹲厕':'坐厕')+' ⇄'
 $('trial').href='game.html?demo='+id+'&pan='+Number(squat[0])+'&pixels='+$('resolution').value
}
$('style').onclick=()=>{squat[0]=!squat[0];syncPreview();draw()}
function stepBy(dir){choose(choices[(pick.selectedIndex+dir+choices.length)%choices.length])}
Promise.all([sprites.ready,props.ready]).then(()=>{
 $('prev').onclick=()=>stepBy(-1);$('next').onclick=()=>stepBy(1)
 pick.onchange=()=>choose(pick.value)
 $('pause').onclick=()=>play(!playing)
 $('replay').onclick=()=>{t=0;play(true);draw()}
 $('resolution').onchange=e=>{
 sprites.resolution(Number(e.target.value));syncPreview()
 document.querySelector('header a').href='game.html?pixels='+e.target.value;draw()}
 $('speed').onchange=()=>{t=0;play(true);draw()}
 $('time').oninput=e=>{play(false);t=Number(e.target.value)/1000;draw()}
 window.addEventListener('resize',draw)
 document.addEventListener('keydown',e=>{
 if(e.repeat||e.target.tagName==='SELECT')return
 if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();stepBy(e.code==='ArrowLeft'?-1:1)}
 if(e.code==='Space'){e.preventDefault();play(!playing)}
 })
 $('loading').hidden=true
 const requested=location.hash.slice(1)
 choose(choices.includes(requested)?requested:'C')
 requestAnimationFrame(tick)
})
