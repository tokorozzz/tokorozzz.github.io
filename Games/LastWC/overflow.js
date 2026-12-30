// E uses the actual porcelain and tiles. Cache clean/dirty material pairs
// so an outgoing stall and the next stall can never share a dirty texture.
const flood=(()=>{
 const cache=new Map()
 function stained(clean){
 if(cache.has(clean))return cache.get(clean)
 const m=clean.clone(),q=surface(),tile=!!clean.map
 if(tile)q.drawImage(clean.map.image,0,0,512,512)
 else {q.fillStyle='#d6cc9e';q.fillRect(0,0,512,512)}
 const start=tile?196:60
 const g=q.createLinearGradient(0,start,0,512)
 g.addColorStop(0,'#55412b00');g.addColorStop(.76,'#47320dbb');g.addColorStop(1,'#302008e6')
 q.fillStyle=g;q.fillRect(0,start,512,512-start)
 function blob(x,y,r,col){
 q.fillStyle=col;q.beginPath()
 for(let j=0;j<25;j++){
 const a=j/25*6.283,rad=(.5+.65*random())*r
 q.lineTo(x+rad*Math.cos(a),y+rad*Math.sin(a))}
 q.closePath();q.fill()
 }
 for(let k=0;k<29;k++){
 const u=random()*512,v=start+random()*(500-start)
 blob(u,v,9+random()*32,'#4f350990')
 for(let i=0;i<30;i++){
 let x=u+(random()-.5)*94,y=v+(random()-.5)*88
 blob(x,y,random()*7,'#372107a1')
 if(i<3){q.fillStyle='#4634158f';q.fillRect(x,y,1+random()*6,random()*147)}
 }}
 m.map=texture(q);m.roughness=.3;m.needsUpdate=true;cache.set(clean,m);return m
 }
 const changes=rooms.slice(0,2).map(room=>room.interiors.map(mesh=>[mesh,mesh.material,stained(mesh.material)]))
 const root=group(world);root.visible=false
 const stain=surface(256,256)
stain.fillStyle='#897149';stain.fillRect(0,0,256,256)
for(let j=0;j<540;j++){
 const x=random()*256,y=random()*256,r=random()*34+1
 const grad=stain.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,j%3?'#24150762':'#cfad7959');grad.addColorStop(1,'#54432400')
 stain.fillStyle=grad;stain.fillRect(x-r,y-r,r*2,r*2)
}
const grime=texture(stain)
const water=new T.MeshStandardMaterial({map:grime,roughness:.19,bumpMap:grime,bumpScale:.012})
const puddle=water.clone();puddle.transparent=true;puddle.opacity=.57;puddle.depthWrite=false
const amber=new T.MeshStandardMaterial({color:0x99804c,roughness:.1,transparent:true,opacity:.72})
 const pool=part(root,puddle,0,.031,-.804,1.4,.042,1.788)
 const bowl=part(root,water,0,.57,-1.04,.578,.087,.773,ball)
 const falls=[],bubbles=[],rings=[]
 for(let k=0;k<6;k++){
 const a=[-1.12,-.51,-.38,-.09,.374,1.22][k],x=.31*Math.sin(a),z=-1.04+.433*Math.cos(a)
  const path=new T.CatmullRomCurve3([new T.Vector3(x*.72,.584,z-.043),new T.Vector3(x,.551,z),new T.Vector3(x*1.05,.386,z+.029),new T.Vector3(x*1.081,.056,z+.069)])
 const spill=part(root,k%3?amber:water,0,0,0,1,1,1,new T.TubeGeometry(path,12,k===1?.023:.008+random()*.009,7))
 for(let d=0;d<8;d++)part(root,k%3?amber:water,x*1.081+random()*.08-.04,.072,z+.069+random()*.07-.035,.019,.012,.016,ball)
 falls.push(spill)
 }
 const foam=0xc4ac68
 for(let k=0;k<41;k++){
 let r=.014+random()*.05
 const a=k*2.4,d=.224*random()
 bubbles.push(part(root,k%3?foam:water,Math.cos(a)*d,.604,-1.03+Math.sin(a)*d,r,r*.72,r,ball))
 }
 for(let k=0;k<11;k++){
 const ring=part(root,0x806844,random()*.95-.475,.065,random()*.552-.522,1,1,1,new T.TorusGeometry(1,.042,4,24))
 ring.rotation.x=-Math.PI/2;rings.push(ring)
 }
 const paper=[]
 for(let j=0;j<17;j++){
 let x=random()*1.17-.58,z=random()*.602-.564
 const sheet=part(root,0xb6a886,x,.08,z,.098+random()*.095,.007,.126)
 sheet.rotation.y=random()*6.28;paper.push(sheet)
 }
 for(let j=0;j<7;j++){
 let mesh=part(root,0xe6d7b6,(random()-.5)*.255,.603+random()*.048,-1.03+(random()-.5)*.275,.142,.112,.139,new T.DodecahedronGeometry(.5))
 mesh.rotation.set(j,j*2,j*.631)
 }
 let current=-1
 function show(id,x){
 const idx=id==='E'?(x===0?1:0):-1
 if(current!==idx){
 changes.forEach((edits,i)=>edits.forEach(([mesh,a,b])=>mesh.material=i===idx?b:a))
 current=idx
 }
 root.visible=idx>=0
 if(!root.visible)return
 root.position.x=x
 let s=Math.floor(t*10)/10
 bowl.position.y=.568+.015*Math.sin(s*7)
 pool.position.y=.037+.004*Math.sin(s*4)
 falls.forEach((mesh,i)=>{mesh.scale.x=1+.018*Math.sin(i*3+s*8);mesh.scale.y=1+.024*Math.sin(s*6+i)})
 bubbles.forEach((b,i)=>b.position.y=.601+.028*Math.sin(i+s*6))
 rings.forEach((b,i)=>{let r=.015+.101*((s*1.31+i*.15)%1);b.scale.set(r,r,r)})
 paper.forEach((b,i)=>{b.rotation.x=.131*Math.sin(s*3+i);b.position.y=.073+.007*Math.cos(i+s*4)})
 }
 return {show}
})()

