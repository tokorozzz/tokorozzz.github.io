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

function frameLayer(w,h,px,py){
 const root=document.createElement('div')
 Object.assign(root.dataset,document.body.dataset)
 root.className='snapshot'
 root.style.cssText=document.body.style.cssText
 // Match the live viewport, not the higher pixel dimensions of the PNG.
 const css=Array.from($('theme').sheet.cssRules,rule=>{
 if(rule.type!==CSSRule.MEDIA_RULE)return rule.cssText
 return matchMedia(rule.conditionText).matches?Array.from(rule.cssRules,r=>r.cssText).join('\n'):''
 }).join('\n').replace(/\bbody\b/g,'.snapshot').replace(/position:\s*fixed/g,'position:absolute')
 .replace(/([\d.]+)d?v([wh])\b/g,(_,v,unit)=>(Number(v)*(unit==='w'?w:h)/100)+'px')
 const style=document.createElement('style')
 style.textContent=css+'\n.snapshot{width:100%;height:100%;position:relative;background:none}*{animation:none!important;transition:none!important}'
 root.append(style)
 for(const el of document.querySelectorAll('body > .lens,body > #stress,body > #wash,body > header,body > main,body > .hud,body > footer')){
 root.append(el.cloneNode(true))
 }
 const title=root.querySelector('h1')
 if(state==='home'&&getComputedStyle(document.querySelector('h1')).position==='fixed')root.append(title)
 const content=new XMLSerializer().serializeToString(root)
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+px+'" height="'+py+'" viewBox="0 0 '+w+' '+h+'"><foreignObject width="100%" height="100%">'+content+'</foreignObject></svg>'
 const im=new Image()
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 return im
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
 const layer=frameLayer(w,h,width,height)
 drawFooter(c,width,height,code,layout)
 await layer.decode()
 c.drawImage(layer,0,0,width,height)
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
