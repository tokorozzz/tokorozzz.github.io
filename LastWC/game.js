const $=s=>document.getElementById(s),btn=$('action'),album=$('album'),mode=$('mode'),sound=$('sound'),book=$('book')
const ids=Object.keys(library),pad=n=>String(n).padStart(2,'0')
let squat=[],beforeFlow=0,oldPose=0
let seen=[],audio,on=true,extra=false,state='home',elapsed=0,t=0,n=1,hits=0,pressure=63,list=[],prev=0,spent=0,result,oldA=0,oldId='ok',paused=false
try{seen=JSON.parse(localStorage.lastWCNight||'[]').filter(i=>ids.includes(i))}catch{}
function count(){album.textContent='图鉴 '+seen.length+'/'+ids.length}
count()
function fx(f,d=.12,end=f,type='sine'){
if(!audio||!on)return
let a=audio.createOscillator(),g=audio.createGain(),u=audio.currentTime
a.type=type;a.frequency.setValueAtTime(f,u);a.frequency.exponentialRampToValueAtTime(end,u+d);g.gain.setValueAtTime(.09,u);g.gain.exponentialRampToValueAtTime(.001,u+d);a.connect(g);g.connect(audio.destination);a.start();a.stop(u+d)}
function wake(){try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();ambience()}catch{}}
sound.onclick=()=>{wake();on=!on;ambience();sound.textContent='音效 '+(on?'开':'关');fx(640)}
mode.onclick=()=>{extra=!extra;result=null;mode.textContent=extra?'极速模式':'普通模式';state='home';btn.textContent='开始游戏'}
album.onclick=()=>{
book.innerHTML='<button>收起图鉴 ×</button>'+[...dirty,...special].map(i=>{let a=library[i];return (i===dirty[0]?'<h3>脏马桶合集</h3>':i===special[0]?'<h3>特殊异常</h3>':'')+'<div>'+(seen.includes(i)?a.title+'<small>'+a.line1+'<br>'+a.line2+'</small>':'？？？')+'</div>'}).join('')
book.style.display='block';book.scrollTop=0;book.firstChild.onclick=()=>book.style.display='none'}
const limit=()=>n>=25?1:n>=15?2:3
function press(){
if(overlay||book.style.display==='block'||!gameReady)return
wake()
if(paused){paused=false;if(state==='flow')runWater(FLOW-elapsed);btn.textContent='跳 过';btn.disabled=state!=='peek';return}
if(state==='home'||state==='end')start()
else if(state==='peek')move(.5*elapsed/limit())}
let consumed=false,overlay=false
btn.onclick=e=>{if(!consumed||!e.detail)press();consumed=false}
btn.onpointerdown=e=>{consumed=false;if(state==='peek'&&!paused){consumed=true;e.preventDefault();press()}}
document.onkeydown=e=>{if(!overlay&&e.code==='Space'&&!e.repeat&&!(e.target?.tagName==='BUTTON'&&e.target!==btn&&e.target.matches(':focus-visible'))){e.preventDefault();press()}}
document.addEventListener('visibilitychange',()=>{prev=0;ambience();if(!overlay&&document.hidden&&!['home','end'].includes(state)){paused=true;stopWater();btn.disabled=false;btn.textContent='继续游戏'}})
let slowFrames=0
function frame(ms){
 if(overlay){prev=0;requestAnimationFrame(frame);return}
 if(prev&&!paused&&ms-prev>32)slowFrames++
 else slowFrames=Math.max(0,slowFrames-1)
 if(slowFrames>35&&view.getPixelRatio()>.8){
 const pixelRatio=Math.max(.8,view.getPixelRatio()*.8)
 view.setPixelRatio(pixelRatio);view.getDrawingBufferSize(size)
 reflection.setSize(Math.ceil(size.x*.4),Math.ceil(size.y*.4));slowFrames=0
 }
 let dt=prev?Math.min(.1,(ms-prev)/1000):0;prev=ms;update(dt);draw();requestAnimationFrame(frame)}
let gameReady=typeof sprites==='undefined';if(!gameReady)Promise.all([sprites.ready,props.ready]).then(()=>{gameReady=true;requestAnimationFrame(frame)}).catch(e=>{document.getElementById("loading").textContent='素材加载失败 '+e.message})
