
function resize(){
 const ratio=innerWidth/innerHeight,k=Math.min(devicePixelRatio,1.6,Math.sqrt(1900000/(innerWidth*innerHeight)))
 view.setPixelRatio(k);view.setSize(innerWidth,innerHeight,false);view.getDrawingBufferSize(size)
 eye.aspect=ratio;reflection.setSize(Math.ceil(size.x*.45),Math.ceil(size.y*.45))
}
window.addEventListener('resize',resize);resize()
function angleAt(f){return 1.17*Math.pow(Math.min(1,f),.42)}
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
function renderRoom(){
 const home=state==='home',moving=state==='move',wide=eye.aspect>1
 const ended=state==='fade'||state==='end'
 const won=ended&&result==='win'
 const flow=state==='flow'||won,closing=state==='close',lost=ended&&!won
 const shift=moving?(1-elapsed/.18)**2:0,px=-pitch*shift
 const prog=state==='peek'?elapsed/limit():0
 const reveal=state==='open'?smooth(elapsed/.32):state==='show'||lost||closing||flow?1:0
 const shut=closing?smooth(elapsed/CLOSE):flow?1:0
 const angle=home?.721+.024*Math.sin(t*.78):moving?0:(reveal||state==='open')?1.17+.63*reveal:angleAt(prog)
 const id=home?'ok':moving?oldId:list[n-1],x=moving?-pitch:0
 const low=!home&&!!squat[n-1-Number(moving)]
 const focus=ended?(won||result==='full'?(state==='fade'?smooth(elapsed/FADE):1):1):state==='show'?smooth(elapsed/.87):0
 const dirt=dirty.includes(id)
 let aiming=low?.713:.918
 if(ended&&result==='full')aiming=1.1
 const active=!home&&!ended&&!closing&&!flow
 const tension=active&&pressure>=70?(pressure>=90?2:1):0
 let shake=tension===2?.009:tension===1?.0045:0
 let rate=tension===2?6.4:3.28
 if(state==='flow'){shake=.004;rate=77}
 const dy=shake*Math.sin(t*rate),dx=shake*.54*Math.sin(t*rate*.83)
 const offset=home&&wide?Math.min(1.28,eye.aspect*.67):wide?focus*.646:0
 const revealing=state==='open'||state==='show'||ended||closing||flow
 const base=home?3.82:3.11-(revealing?.22:prog*.22)-reveal*.30
 const dist=base-.298*focus+.076*shut
 eye.fov=home?57:56-focus*5-shut*2;eye.updateProjectionMatrix()
 eye.position.set(px+(home?-1.43:-.261)+.018*Math.sin(t*1.53)+dx,home?1.47:1.495+(low?.218:0)+dy,Math.max(dist,1.59/eye.aspect))
 const look=aiming+(1.18-aiming)*shut+focus*(dirt?-.165:.055)
 eye.lookAt(px-offset+dx*1.8,home?1.278:look+dy*1.8-(wide?0:focus*.32),0)
 rooms.forEach((room,i)=>{
 const num=(home?2:n)+i-1
 if(room.num!==num){room.num=num;numberRoom(room,num)}
 const usePan=!home&&!!squat[num-1]
 room.squatting.visible=usePan
 room.sitting.forEach(m=>m.visible=!usePan)
 room.hinge.rotation.y=i===1?angle*(1-shut):i===0&&moving?angleAt(oldA*2):0
 })
 const sec=moving?oldPose*3:state==='peek'?prog*3:state==='open'?3+elapsed:5
 const surprise=ambush(id)
 const preview=sec<(quietPeek(id)?3:3.15)
 const sprite=surprise?(preview?'ok':endingFor(id)):id
 const pose=state==='peek'?prog:state==='open'?reveal:elapsed
 sprites.show(sprite,x,state,pose,low)
 props.show(id,x,low,rooms[moving?0:1].panel,sec,moving?oldDuration:limit(),preview)
 torch.position.copy(eye.position);torch.position.y-=.193
 torch.target.position.set(px+(home?-.2:-.217)+.04*Math.sin(t*1.055),low?.706:1.147+.028*Math.cos(t*1.4),-.353)
 torch.intensity=home?4.2:6.4
 redLight.intensity=home?2.55:[1.4,2.55,1.8,1.3][n%4]
 tube.intensity=4.36+.067*Math.sin(45*t)+.057*Math.sin(t*7)
 renderWet()
}
// One shadow map for the flashlight, shared between the floor and main pass.
view.shadowMap.enabled=true
view.shadowMap.type=T.PCFSoftShadowMap
view.shadowMap.autoUpdate=false
torch.castShadow=true
torch.shadow.mapSize.set(768,768)
torch.shadow.camera.near=.19
torch.shadow.normalBias=.011
torch.shadow.bias=-.00036
world.traverse(obj=>{
 if(obj.isMesh&&!obj.material.isMeshBasicMaterial)obj.receiveShadow=true
})
for(const obj of [rooms[1].hinge,sprites.body,trash]){
 obj.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true})
}
