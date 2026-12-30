const T=THREE,world=new T.Scene(),eye=new T.PerspectiveCamera(60,1,.04,30)
const view=new T.WebGLRenderer({antialias:true,canvas:document.querySelector('canvas')})
world.background=new T.Color(0x080e11)
world.fog=new T.FogExp2(0x101719,.084)
let seed=508
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function surface(w=512,h=512){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')
}
function texture(q){
 const m=new T.CanvasTexture(q.canvas);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m
}
const cache=new Map()
function mat(m){
 if(m.isMaterial)return m
 if(!cache.has(m))cache.set(m,new T.MeshStandardMaterial({color:m,roughness:.58}))
 return cache.get(m)
}
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,14,10),cylinder=new T.CylinderGeometry(.5,.5,1,16)
function part(g,m,x,y,z,w,h,d,geo=cube){
 const mesh=new T.Mesh(geo,mat(m));mesh.scale.set(w,h,d);mesh.position.set(x,y,z);g.add(mesh);return mesh
}
function group(g,x=0,y=0,z=0){const a=new T.Group();a.position.set(x,y,z);g.add(a);return a}
function rod(g,m,p,q,r){
 const a=new T.Vector3(...p),b=new T.Vector3(...q),dir=b.clone().sub(a)
 const v=part(g,m,...a.lerp(b,.5).toArray(),r,dir.length(),r,cylinder)
 v.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return v
}
function field(size){
 const a=surface(size,size),data=a.createImageData(size,size)
 for(let j=0;j<data.data.length;j+=4){
 const v=random()*255;data.data.set([v,v,v,255],j)}
 a.putImageData(data,0,0)
 const q=surface();q.drawImage(a.canvas,0,0,512,512)
 return q.getImageData(0,0,512,512).data
}
const layers=[5,12,31,83,198,512].map(field)
function worn(rgb,kind,cols=0,rows=0,roughness=.7){
 const q=surface(),pixels=q.createImageData(512,512),[a,b,c,d,e,f]=layers
 const offset=Math.floor(random()*512)
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
 const k=4*(512*y+x),i=4*(512*y+(x+offset)%512)
 const fine=(e[i]-128)*.17+(f[i]-128)*.23
 const fractal=(a[i]-128)*.24+(b[i]-128)*.26+(c[i]-128)*.23+(d[i]-128)*.24+fine*.69
 const edge=Math.min(x,511-x,y,511-y)
 const abrasion=Math.max(0,1-edge/17)*52+(kind==='door'?Math.max(0,1-Math.hypot(x-48,y-277)/61)*51:0)
 const peeling=fractal+abrasion+Math.max(0,y-430)*.3
 const tile=cols?Math.min((x*cols)%512/cols,(y*rows)%512/rows):100
 let color=rgb
 if(kind==='door'||kind==='steel')color=peeling>45?[77,42,25]:peeling>37?[158,95,54]:peeling>33?[193,166,115]:rgb
 if(kind==='wall')color=peeling>31?[94,85,71]:peeling>27?[138,124,99]:rgb
 const chroma=fractal*.72+fine*.55+(tile<2?-54:tile<3?23:0)
 const ao=(.63+.37*Math.min(1,edge/26))*(1-.36*Math.pow(y/512,5))
 for(let u=0;u<3;u++)pixels.data[k+u]=(color[u]+chroma)*ao
 pixels.data[k+3]=255
 }
 q.putImageData(pixels,0,0)
 for(let i=0;i<640;i++){
 q.fillStyle=random()>.3?'#23170b0d':'#ffe6b309';q.fillRect(random()*512,random()*512,random()*4,random()*94)}
 if(cols)for(let j=0;j<cols;j++)for(let l=0;l<rows;l++){
 q.fillStyle='rgba(12,14,9,'+random()*.16+')';q.fillRect(j*512/cols,l*512/rows,512/cols,512/rows)}
 const map=texture(q)
 return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:kind==='door'?.012:.007,roughness})
}
const white=worn([184,181,157],'wall'),tile=worn([112,137,123],'tile',7,9,.37)
const bath=worn([182,178,150],'tile',8,11,.43),iron=worn([90,78,65],'steel'),wood=worn([93,59,38],'steel')
const paint=worn([91,126,116],'door'),green=worn([52,81,73],'steel'),enamel=worn([142,147,124],'door')
const brass=new T.MeshStandardMaterial({color:0xd39e55,metalness:.32,roughness:.35}),dark=0x211c18
function label(g,str,x,y,z,w,h,bg,fg,lit=false,vertical=false){
 const q=surface(vertical?144:512,vertical?768:Math.ceil(512*h/w))
 const W=q.canvas.width,H=q.canvas.height
 q.fillStyle=bg;q.fillRect(0,0,W,H)
 q.lineWidth=3;q.strokeStyle=fg;q.strokeRect(8,8,W-16,H-16)
 q.fillStyle=fg;q.textAlign='center';q.textBaseline='middle'
 q.font='bold '+Math.floor(vertical?W*.71:Math.min(H*.65,W/str.length*.82))+'px SimSun,serif'
 if(vertical)[...str].forEach((s,i)=>q.fillText(s,W*.5,(i+.5)*(H-56)/str.length+28))
 else q.fillText(str,W*.5,H*.528,W*.89)
 for(let k=0;k<3000;k++){q.fillStyle=random()>.5?'#10060033':'#fff2c617';q.fillRect(random()*W,random()*H,random()*4,random()*3)}
 const map=texture(q)
 return part(g,lit?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map,roughness:.5}),x,y,z,w,h,.009)
}
function fadeMap(){
 const q=surface(128,128),g=q.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'white');g.addColorStop(.25,'#ffffff80');g.addColorStop(1,'#ffffff00')
 q.fillStyle=g;q.fillRect(0,0,128,128);return texture(q)
}
const soft=fadeMap()
function halo(g,x,y,z,w,h,color,opacity){
 const s=new T.Sprite(new T.SpriteMaterial({map:soft,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 s.position.set(x,y,z);s.scale.set(w,h,1);g.add(s);return s
}
const shade=new T.MeshBasicMaterial({map:soft,color:0x080400,transparent:true,opacity:.92,depthWrite:false})
function shadow(g,x,z,w,d,y=.006){
 const s=part(g,shade,x,y,z,w,d,1,new T.PlaneGeometry());s.rotation.x=-Math.PI/2;return s
}
