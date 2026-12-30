// Everything on the card is generated in this tab. No remote QR or screenshot service.
;(()=>{
const panel=$('shareBox'),studio=$('studio'),shot=$('poster'),save=$('savePoster'),send=$('sendPoster'),status=$('shareStatus')
let serial=0,imageURL,file,lab
function lock(){
 overlay=true;prev=0
 if(audio)audio.suspend().catch(()=>{})
}
function unlock(){
 prev=0;overlay=false
 if(audio)audio.resume().catch(()=>{})
}
const desktop=!(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))
document.addEventListener('keydown',e=>{
 if(!desktop||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||panel.open)return
 if(e.code!=='Backquote'&&e.key!=='·'&&e.key!=='`')return
 e.preventDefault()
 if(studio.open){studio.close();return}
 lock()
 lab=document.createElement('iframe')
 lab.name='wc-lab';lab.title='异常放映室';lab.src='index.html'
 studio.replaceChildren(lab);studio.showModal()
 lab.focus()
})
window.addEventListener('message',e=>{
 if(studio.open&&e.source===lab?.contentWindow&&e.data==='wc-close-lab')studio.close()
})
studio.onclose=()=>{studio.replaceChildren();lab=null;unlock()}

// Paint the live layout in CSS pixels. One canvas transform maps every
// box and glyph to the output bitmap; no SVG foreignObject or second layout.
function paintInterface(c,w,h,width,height){
 const {screen,outcome,stress}=document.body.dataset
 const portrait=w<=h,win=outcome==='win'
 const query=s=>document.querySelector(s)
 const rect=el=>el.getBoundingClientRect()
 c.save()
 c.setTransform(width/w,0,0,height/h,0,0)
 c.beginPath();c.rect(0,0,w,h);c.clip()
 function paint(g,stops){
 for(const [p,color] of stops)g.addColorStop(p,color)
 c.fillStyle=g;c.fillRect(0,0,w,h)
 }
 function shade(vertical,stops){
 paint(c.createLinearGradient(0,0,vertical?0:w,vertical?h:0),stops)
 }
 function vignette(stops){
 c.save();c.scale(w,h)
 const g=c.createRadialGradient(.51,.46,0,.51,.46,.74)
 for(const [p,color] of stops)g.addColorStop(p,color)
 c.fillStyle=g;c.fillRect(0,0,1,1);c.restore()
 }
 if(screen==='home'){
 vignette([[.2,'transparent'],[1,'#020505db']])
 shade(portrait,portrait?[[0,'#020608a1'],[.35,'transparent'],[.48,'#03070733'],[.74,'#040607ed'],[1,'#040607']]:
 [[0,'#030708fa'],[.2,'#030607e6'],[.37,'#03060787'],[.61,'transparent']])
 }else if(screen==='play'){
 vignette([[.32,'transparent'],[.74,'#00020759'],[1,'#010303ae']])
 shade(true,[[0,'#0306078c'],[.15,'transparent'],[.74,'transparent'],[1,'#010304be']])
 if(stress!=='0'){
 c.save();c.globalAlpha=Number($('stress').style.opacity)
 vignette(stress==='2'?[[.28,'transparent'],[.65,'#98000073'],[1,'#570000f2']]:
 [[.44,'transparent'],[.75,'#a4000066'],[1,'#720100d9']])
 if(stress==='2')c.drawImage(veinLayer,0,0,w,h)
 c.restore()
 }
 }
 if(outcome){
 c.save();c.globalAlpha=Number($('wash').style.opacity)
 if(portrait){
 shade(true,win?[[0,'#091e1626'],[.45,'#06281da1'],[.72,'#031a14f7'],[1,'#020e0a']]:
 [[.23,'#0905060d'],[.48,'#13080869'],[.72,'#090404f2'],[1,'#040303']])
 }else{
 vignette([[.18,'transparent'],[1,win?'#0215129c':'#130402bb']])
 shade(false,win?[[0,'#021310f7'],[.3,'#06231edb'],[.67,'#0a352728']]:
 [[0,'#080403ef'],[.32,'#170908c9'],[.62,'#23050424']])
 }
 c.restore()
 }
 // Read the real text runs, including line breaks, system font metrics,
 // viewport insets and the tilted cover title, before opening the dialog.
 if(screen==='end')query('main').getAnimations?.().forEach(a=>a.finish())
 const range=document.createRange()
 c.textBaseline='middle';c.textAlign='center'
 function text(el){
 const style=getComputedStyle(el)
 c.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily
 c.fillStyle=style.color
 let last
 for(const node of el.childNodes){
 if(node.nodeType!==Node.TEXT_NODE)continue
 let offset=0
 for(const char of node.data){
 range.setStart(node,offset);offset+=char.length;range.setEnd(node,offset)
 if(!char.trim())continue
 const r=range.getBoundingClientRect()
 if(!r.width)continue
 c.save();c.translate(r.left+r.width/2,r.top+r.height/2)
 if(el.closest('h1'))c.rotate(-4*Math.PI/180)
 c.fillText(char,0,0);c.restore()
 last=r
 }
 }
 return last
 }
 function box(r,a,b){
 const g=c.createLinearGradient(r.left,r.top,r.right,r.top)
 g.addColorStop(0,a);g.addColorStop(1,b)
 c.fillStyle=g;c.fillRect(r.left,r.top,r.width,r.height)
 }
 for(const el of document.querySelectorAll('time,h1,h1 strong,.cover p,.ending>* ,#action,nav button,#meter,#message,#percent,#counter,footer button')){
 const r=rect(el),style=getComputedStyle(el)
 if(!r.width||!r.height||style.visibility==='hidden')continue
 if(el===btn){
 box(r,win?'#256850':'#823321',win?'#134538':'#4b1c15')
 c.strokeStyle=style.borderTopColor;c.strokeRect(r.left+.5,r.top+.5,r.width-1,r.height-1)
 c.lineWidth=3;c.strokeStyle='#1f100f55';c.strokeRect(r.left+2.5,r.top+2.5,r.width-5,r.height-5);c.lineWidth=1
 }
 if(el.id==='counter'||el.id==='meter'){
 box(r,'#080909eb','#08090996')
 c.fillStyle='#ae855c6b';c.fillRect(r.left,r.top,2,r.height)
 if(el.id==='meter'){
 for(const bar of el.querySelectorAll('.track,#bar')){
 const b=rect(bar);c.fillStyle=getComputedStyle(bar).backgroundColor;c.fillRect(b.left,b.top,b.width,b.height)
 }
 }
 }
 c.save();c.shadowColor='#000c';c.shadowBlur=3*width/w
 const last=text(el)
 c.restore()
 if(el.id==='code'&&last){
 const before=getComputedStyle(el,'::before')
 const left=style.textAlign==='center'?r.left+r.right-last.right:r.left
 c.fillStyle=before.backgroundColor;c.fillRect(left,r.top+r.height/2,22,2)
 }
 if(el.id==='mode'&&last){
 c.fillStyle='#b9966d';c.font=style.fontSize+' sans-serif'
 c.fillText('⇄',last.right+12,r.top+r.height/2)
 }
 if(el.id==='share'){
 const icon=rect(el.querySelector('svg'))
 c.save();c.translate(icon.left,icon.top);c.scale(icon.width/24,icon.height/24)
 c.lineWidth=1.7;c.strokeStyle=style.color
 for(const [x,y] of [[5,12],[18,5],[18,19]]){c.beginPath();c.arc(x,y,3,0,Math.PI*2);c.stroke()}
 c.beginPath();c.moveTo(8,10.5);c.lineTo(15,6.5);c.moveTo(8,13.5);c.lineTo(15,17.5);c.stroke();c.restore()
 }
 }
 c.restore()
}
function makeCode(url){
 const code=qrcode(0,'M')
 code.addData(url,'Byte')
 code.make()
 return code
}
function footerSize(w,code){
 const count=code.getModuleCount()+8
 const block=Math.max(3,Math.round(.19*w/count))
 const side=block*count,margin=Math.round(.028*w)
 return {side,margin,block,height:side+margin*2}
}
function drawFooter(c,w,y,code,layout){
 const unit=w/1000
 const count=code.getModuleCount(),{block,side,margin}=layout
 const x=w-side-margin
 const bar=c.createLinearGradient(0,y,w,y)
 bar.addColorStop(0,'#101b19');bar.addColorStop(1,'#171816')
 c.fillStyle=bar;c.fillRect(0,y,w,side+2*margin)
 c.fillStyle='#a98558';c.fillRect(0,y,w,Math.max(1,Math.round(1.5*unit)))
 c.fillStyle='#fff';c.fillRect(x,y+margin,side,side)
 c.fillStyle='#111815'
 for(let r=0;r<count;r++)for(let i=0;i<count;i++)if(code.isDark(r,i)){
 c.fillRect(x+(4+i)*block,y+margin+(4+r)*block,block,block)
 }
 const mid=y+margin+side/2,left=unit*39
 c.textBaseline='middle'
 c.fillStyle='#f8e5b8';c.font='bold '+Math.round(43*unit)+'px KaiTi,STKaiti,serif'
 c.fillText('最后的公厕',left,mid-42*unit,x-2*left)
 c.font=Math.round(23*unit)+'px "Microsoft YaHei",sans-serif';c.fillStyle='#e0c28e'
 c.fillText(location.protocol==='file:'?'本地版  ·  本机文件地址':'扫码进入游戏  →',left,mid+10*unit,x-2*left)
 c.font=Math.round(23*unit)+'px "Microsoft YaHei",sans-serif';c.fillStyle='#c5c7bd'
 c.fillText('制作：桐学罗 素材来源于网络和AI生成，仅供学习',left,mid+55*unit,x-2*left)
}
async function capture(){
 const w=innerWidth,h=innerHeight
 const scale=Math.min(2560/Math.max(w,h),Math.max(1200/w,devicePixelRatio,1))
 const width=Math.round(w*scale),height=Math.round(h*scale)
 const code=makeCode(location.href)
 const layout=footerSize(width,code)
 const canvas=document.createElement('canvas')
 canvas.width=width;canvas.height=height+layout.height
 const c=canvas.getContext('2d')
 // Re-render synchronously instead of preserving every WebGL buffer during play.
 draw()
 const base=view.domElement
 c.save();c.filter=base.style.filter||'none';c.drawImage(base,0,0,width,height);c.restore()
 paintInterface(c,w,h,width,height)
 drawFooter(c,width,height,code,layout)
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG export failed')),'image/png'))
}
$('share').onclick=async()=>{
 if(!gameReady||overlay)return
 const ticket=++serial
 lock()
 try{
 const pending=capture()
 status.textContent='正在生成分享图…'
 panel.showModal()
 const blob=await pending
 if(ticket!==serial||!panel.open)return
 file=new File([blob],save.download,{type:blob.type})
 imageURL=URL.createObjectURL(blob)
 shot.src=save.href=imageURL
 shot.hidden=save.hidden=false
 send.hidden=!(navigator.share&&navigator.canShare?.({files:[file]}))
 status.textContent=location.protocol==='file:'?'二维码含本机文件路径，只能在本机使用。':'二维码指向当前页面，可保存图片或长按分享。'
 }catch(err){
 if(ticket===serial){status.textContent='分享图生成失败，请重试。';console.error(err)}
 }
}
send.onclick=async()=>{
 try{await navigator.share({files:[file],title:'最后的公厕'})}
 catch(e){if(e.name!=='AbortError')status.textContent='系统分享暂不可用，请先保存图片。'}
}
$('dismiss').onclick=()=>panel.close()
panel.onclose=()=>{
 serial++
 if(imageURL)URL.revokeObjectURL(imageURL)
 imageURL=file=null
 shot.hidden=save.hidden=send.hidden=true
 shot.removeAttribute('src');save.removeAttribute('href');$('share').blur()
 unlock()
}
})()
