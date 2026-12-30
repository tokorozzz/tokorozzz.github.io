// A raised ceramic squat pan, with a flush pipe, tread plates and a splash guard.
function makeSquat(g){
 const pan=group(g),china=new T.MeshStandardMaterial({color:0xe8e5d5,roughness:.21})
 const b=(...a)=>part(pan,...a)
 b(tile,0,.074,-.918,1.39,.149,1.554)
 b(iron,0,.14,-.134,1.39,.023,.025)
 b(china,0,.167,-.903,.798,.059,1.037)
 b(0x5f665b,0,.198,-.907,.454,.013,.858,ball)
 b(0x242620,0,.205,-.904,.341,.008,.731,ball)
 b(0x121716,0,.212,-.683,.238,.01,.226,ball)
 b(china,0,.229,-1.301,.527,.223,.306,ball)
 for(const s of [-1,1]){
 b(china,s*.346,.196,-.872,.259,.075,.954)
 for(let k=0;k<14;k++)b(0xb4b3a3,s*.346,.24,-1.266+k*.061,.178,.012,.026)
 rod(pan,iron,[s*.652,.75,-1.46],[s*.652,.75,-.44],.043)
 for(let z of [-1.46,-.44])rod(pan,iron,[s*.652,.75,z],[s*.711,.75,z],.05)
 }
 rod(pan,iron,[0,.237,-1.43],[0,.237,-1.615],.067)
 rod(pan,iron,[0,.237,-1.615],[0,1.19,-1.615],.064)
 b(china,0,1.294,-1.582,.475,.354,.256)
 b(china,0,1.48,-1.582,.51,.048,.27)
 b(brass,-.156,1.346,-1.438,.138,.047,.051)
 rod(pan,iron,[-.18,1.21,-1.574],[-.18,1.21,-1.724],.041)
 return pan
}
const props=(()=>{
 const stains=group(world),jumper=group(world)
 stains.visible=jumper.visible=false
 const variants=[],heads={}
 let hand
 // Door poses use the rightmost contact point, in fractions of each cell.
 // [source cell, contact, world width, height offset, use padded close-up]
 const poses={
 grab:[.9,.85,.85,.9,.85,.85].map((right,i)=>[i,right,.59]),
 grabF:[[0,.95],[1,.92],[2,.90],[0,.80,.87,.05,true],[3,.95,.64],[4,.92,.70]]
 }
 const plane=new T.PlaneGeometry()
 function decal(im,index,sz,trim=0){
 const q=surface(sz,sz)
 q.imageSmoothingQuality='high'
 const columns=im.width===im.height*2?2:3,cell=im.width/columns
 const fraction=1-trim/256
 q.drawImage(im,index%columns*cell,Math.floor(index/columns)*cell,cell,cell*fraction,0,0,sz,sz*fraction)
 const map=texture(q)
 map.magFilter=map.minFilter=T.NearestFilter;map.anisotropy=1;map.generateMipmaps=false
 return new T.MeshStandardMaterial({map,alphaTest:.45,roughness:.7,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.31})
 }
 async function load(id){const im=new Image();im.src=sheets[id];await im.decode();return im}
 // The moving inside corner is the limit of the visible silhouette, even
 // in a reflection or a side view during a skip. Keep opaque hair strands.
 const cut=new T.Plane(new T.Vector3(-1,0,0),0)
 view.localClippingEnabled=true
 const keys=Object.keys(poses)
 const ready=Promise.all(['litter','peek','quiet','grabI',...keys].map(load)).then(([trash,closeups,portraits,fingers,...animals])=>{
 for(let i=0;i<3;i++){
 const top=decal(trash,i,68),floor=decal(trash,i+3,86)
 for(const low of [false,true]){
 const g=group(stains)
 const put=(m,x,y,z,w,h,a,r=0)=>{
 const p=part(g,m,x,y,z,w,h,1,plane);p.rotation.order='YXZ';p.rotation.x=a;p.rotation.y=r;return p}
 if(low){
 put(top,-.055,.315,-.847,.69,.675,-1.31)
 put(floor,.272,.257,-.953,.684,.823,-Math.PI/2,.12)
 put(floor,-.251,.26,-.579,.67,.688,-Math.PI/2,-.23)
 put(i===1?floor:top,-.276,.388,-.569,.378,.3,-.68)
 }else{
 put(top,-.041,.607,-.984,.677,i===1?.486:.334,-.42)
 if(i!==1)put(top,-.112,.857,-1.18,.374,.431,-.06).rotation.z=.6
 put(floor,-.262,.018,-.361,.735,.71,-Math.PI/2,-.14)
 put(floor,.422,.014,-.856,.448,.681,-Math.PI/2,.26)
 put(top,.271,.085,-.352,.33,.179,-.67)
 }
 variants.push(g)
 }}
 keys.forEach((key,j)=>{
 heads[key]=poses[key].map(([cell,right,w=.62,y=0,padded=false],i)=>{
 const m=decal(padded?closeups:animals[j],cell,Math.round(w*190),i<3?5:0)
 const p=part(jumper,m,0,y,0,w,w,1,plane)
 p.name=key;p.userData.pose=i;p.visible=false
 p.position.x=-w*(right-.5)+.015
 return p
 })
 })
 // The first frame is just fingers around the edge. Keep them visible
 // as the head appears higher up, without using the lunging poses.
 const grip=decal(fingers,0,180)
 grip.clippingPlanes=[cut]
 hand=part(jumper,grip,-.353,-.28,.007,.94,.94,1,plane)
 hand.name='grip';hand.visible=false
 function still(id,cell,width,hidden,shown){
 const m=decal(portraits,cell,Math.round(width*220))
 m.clippingPlanes=[cut];m.emissiveIntensity=.19
 const p=part(jumper,m,0,0,0,width,width,1,plane)
 p.name=grabs[id];p.visible=false
 p.userData={start:(.5-hidden)*width,stop:(.5-shown)*width,pose:cell}
 heads[p.name]=[p]
 }
 still('RI',0,.79,.54,.835)
 heads[grabs.RI][0].position.y=.071
 still('RG',1,.405,.44,.73)
 })
 const edge=new T.Vector3()
 function show(id,x,low,panel,sec,duration,preview){
 stains.visible=['E1','E2','E3'].includes(id)
 if(stains.visible){
 stains.position.x=x
 const index=(dirty.indexOf(id)-1)*2+Number(low)
 variants.forEach((g,i)=>g.visible=i===index)
 }
 const quiet=quietPeek(id)
 const woman=id==='RI',time=sec*duration/3
 jumper.visible=ambush(id)&&preview&&(woman?time>=handAt(duration):sec>=1.5)
 if(jumper.visible){
 // Project the inner latch-side corner onto a plane behind the door. The
 // door depth clips the sprite, including the claws, as the view changes.
 const frame=sec<1.71?0:sec<1.87?1:sec<2?2:sec<2.22?3:sec<2.43?4:sec<2.68?5:sec<2.84?4:5
 panel.localToWorld(edge.set(-.5,0,-.5))
 const depth=.095
 const k=depth/Math.max(.25,eye.position.z-edge.z)
 const height=quiet?(woman?1.385:1.18):1.351+.017*Math.sin(sec*25)
 jumper.position.set(edge.x+(edge.x-eye.position.x)*k,height,edge.z-depth)
 const current=heads[grabs[id]][quiet?0:frame]
 if(quiet){
 const {start,stop}=current.userData
 if(woman){
 // The moving door uncovers a head leaning into the opening. Once it
 // clears the edge, hold it in the room instead of carrying it with the door.
 const lean=smooth((time-headAt(duration))/.14)
 const rest=Math.min(-.172,x-.17-jumper.position.x)
 current.position.x=start+(Math.max(stop,rest)-start)*lean
 }else current.position.x=start+(stop-start)*smooth((sec-1.5)/.58)
 cut.constant=jumper.position.x+.003
 }
 jumper.children.forEach(p=>p.visible=p===hand?woman:p===current&&(!woman||time>=headAt(duration)))
 }
 }
 return {ready,show,stains,jumper}
})()
