// Column count, physical frame width/height, ground contact height,
// horizontal position, baseline as fraction of a cell, and opening choreography.
const blocking={
 A:[3,1.57,1.69,0,-.058,.976,[0,0,0,1,1,2]],
 B:[3,1.49,1.51,0,-.084,.978,[0,1,0,1,2,3]],
 B2:[3,1.44,1.63,0,-.042,.968,[0,1,2,1,2,3]],
 C:[4,.948,1.79,0,-.112,.96,[0,0,1,1,2,2]],
 D:[3,1.57,1.59,0,-.055,.988,[0,1,0,1,2,3]],
 F:[3,1.33,1.35,.49,-.032,.855,[0,1,0,1,2,2]],
 G:[3,1.34,1.34,.43,-.021,.852,[0,1,0,1,2,3]],
 H:[3,1.4,1.63,0,-.019,.925,[0,1,2,1,2,3]],
 I:[4,.9,1.8,0,-.105,.97,[0,0,1,2,3,4]],
 J:[3,1.56,1.59,0,-.101,.972,[0,1,0,1,2,3]]
}
const sprites=(()=>{
 const images={},cache=new Map()
 const root=group(world);root.visible=false
 const material=new T.MeshStandardMaterial({roughness:1,alphaTest:.48,color:0xf2f5ff,emissive:0xffffff,emissiveIntensity:.34})
 const body=part(root,material,0,0,0,1,1,1,new T.PlaneGeometry())
 body.receiveShadow=body.castShadow=true
 const base=shadow(root,0,.012,1.21,.455,.012)
 const foot=shadow(root,0,.015,.63,.198,.015)
 let pixels=Number(new URLSearchParams(location.search).get('pixels')),frame=0
 if(![80,128,208].includes(pixels))pixels=128
 function atlas(id,h){
 const key=id+h
 if(cache.has(key))return cache.get(key)
 const [cols]=blocking[id],im=images[id],w=cols===4?h/2:h
 const q=surface(cols*w,2*h)
 q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high'
 for(let j=0;j<cols*2;j++){
 const x=j%cols,y=Math.floor(j/cols)
 q.drawImage(im,x*im.width/cols,y*im.height/2,im.width/cols,im.height/2,x*w,y*h,w,h)
 }
 const px=q.getImageData(0,0,q.canvas.width,q.canvas.height),v=px.data
 for(let i=0;i<v.length;i+=4){
 const grey=v[i]*.25+v[i+1]*.62+v[i+2]*.13
 for(let k=0;k<3;k++){
 const c=v[i+k]*.78+grey*.22
 v[i+k]=Math.round((c*(id==='I'?1.24:1.13)+5)/6)*6
 }}
 q.putImageData(px,0,0)
 const m=texture(q)
 m.magFilter=m.minFilter=T.NearestFilter;m.generateMipmaps=false;m.anisotropy=1
 m.repeat.set(1/cols,.5);cache.set(key,m);return m
 }
 const ready=Promise.all(Object.keys(blocking).map(async id=>{
 const im=images[id]=new Image()
 im.src=sheets[id];await im.decode();atlas(id,pixels)
 }))
 function pose(id,s,f){
 const [cols,,,,,,steps]=blocking[id]
 if(s==='peek')return steps[Math.min(5,Math.floor(f*6))]
 if(s==='move')return frame
 const seconds=s==='open'?f*.32:s==='show'?f+.32:2
 if(id==='C')return seconds<.11?2:seconds<.24?3:seconds<.4?4:seconds<.55?5:seconds<.72?6:7
 if(id==='I')return seconds<.21?4:seconds<.42?5:seconds<.57?6:7
 if(id==='A')return seconds<.16?2:seconds<.35?3:seconds<.54?4:5
 if(id==='B2')return seconds<.25?3:seconds<.81?4:5
 if(id==='F'&&seconds<.64)return seconds<.23?3:3+Math.floor(seconds*13)%2
 return seconds<.19?3:seconds<.48?4:cols*2-1
 }
 function show(id,x,s,f,low=false){
 flood.show(id,x)
 root.visible=!!blocking[id]
 if(!root.visible)return
 const [cols,w,h,ground,cx,bottom]=blocking[id]
 frame=pose(id,s,f)
 const map=atlas(id,pixels)
 if(material.map!==map){material.map=material.emissiveMap=map;material.needsUpdate=true}
 map.offset.set((frame%cols)/cols,frame<cols?.5:0)
 const lift=id==='F'&&frame===4?.11:0
 root.position.set(x+cx,low?(ground?-.245:.15):0,ground?-.547:-.455)
 body.scale.set(w,h,1)
 body.position.y=ground+h*(bottom-.5)+lift
 body.rotation.y=-.045
 base.scale.x=w*.86;foot.scale.x=w*.57
 }
 return {ready,show,body,get frame(){return frame},resolution(h){pixels=h}}
})()
