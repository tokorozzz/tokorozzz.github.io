world.add(new T.HemisphereLight(0xb4cbd9,0x665042,.48))
function light(x,y,z,color,power,range=5){
 const l=new T.PointLight(color,power,range);l.position.set(x,y,z);world.add(l);return l
}
const tube=light(-.17,2.66,.7,0xc8f8ff,4)
const inside=light(-.34,1.8,-.75,0xffd494,2.7)
const redLight=light(1.21,1.71,.73,0xff3927,2.55,3.6)
light(-2.5,2,1,0x86b8d2,2.5)
const torch=new T.SpotLight(0xffdeb2,6.2,7,.405,.58)
world.add(torch,torch.target)
const pitch=2.24
const whiteLight=new T.MeshBasicMaterial({color:0xe0ffff})
function toilet(g){
 const porcelain=new T.MeshStandardMaterial({color:0xe6e4d8,roughness:.23})
 const b=(...args)=>part(g,porcelain,...args)
 rod(g,iron,[-.31,0,-1.56],[-.31,.84,-1.56],.034)
 rod(g,brass,[-.36,.64,-1.56],[-.2,.64,-1.56],.06)
 b(0,.75,-1.45,.53,.53,.29);b(0,1.029,-1.45,.56,.044,.32)
 part(g,brass,0,1.06,-1.45,.094,.02,.08,cylinder)
 b(0,.18,-1.16,.38,.36,.53,new T.CylinderGeometry(.42,.5,1,12))
 b(0,.37,-1.07,.62,.34,.86,ball)
 part(g,0x342f26,0,.502,-1.04,.5,.07,.67,ball)
 const seat=b(0,.525,-1.04,1,1.34,1,new T.TorusGeometry(.276,.043,8,24));seat.rotation.x=-Math.PI/2
 const cover=b(0,.841,-1.236,.62,.69,.059,ball);cover.rotation.x=-.1
 shadow(g,0,-1.13,1.19,1.38)
}
function booth(i){
 const g=group(world,i*pitch),b=(...args)=>part(g,...args)
 b(bath,0,1.42,-1.78,2.24,2.84,.08)
 b(white,0,2.89,0,2.24,1.03,.23)
 b(iron,0,2.365,.13,1.472,.098,.12)
 for(let s of [-1,1]){
 b(tile,s*.75,1.24,-.82,.1,2.48,1.85)
 b(tile,s*.921,.718,.027,.399,1.436,.21)
 b(white,s*.921,1.935,.027,.399,1,.21)
 b(green,s*.921,1.43,.145,.4,.035,.047)
 b(wood,s*.693,1.178,.153,.108,2.356,.14)
 b(blackMetal,s*.634,1.158,.139,.023,2.316,.08)
 b(iron,s*.92,.083,.153,.4,.166,.09)
 }
 b(iron,0,.018,.082,1.35,.036,.2)
 b(dark,0,1.78,-1.707,.65,.41,.03)
 for(let k=0;k<8;k++)b(iron,0,1.615+k*.048,-1.68,.625,.033,.05).rotation.x=.42
 const seatStart=g.children.length
 toilet(g)
 const sitting=g.children.slice(seatStart),squatting=makeSquat(g)
 const interiors=g.children.filter(m=>m.material===bath||(m.material===tile&&m.position.z<0)||m.material?.color.getHex()===0xe6e4d8)
 rod(g,iron,[-.904,.03,.203],[-.904,2.67,.203],.068)
 rod(g,iron,[-.904,2.67,.203],[-.904,2.67,.02],.068)
 for(let y of [.26,1.26,2.42])b(wood,-.904,y,.201,.109,.049,.103)
 const hinge=group(g,.642,0,.218),door=group(hinge,-.642)
 const p=(...args)=>part(door,...args)
 const panel=p(i===0?paint:enamel,0,1.179,0,1.28,2.245,.062)
 for(let s of [-1,1]){
 p(green,s*.587,1.18,.044,.106,2.25,.044)
 p(wood,s*.518,1.18,.041,.021,2.09,.018)
 }
 for(let y of [.12,.69,1.18,2.23])p(green,0,y,.052,1.075,.095,.04)
 p(blackMetal,0,.405,.035,.94,.375,.02)
 for(let j=0;j<9;j++)p(paint,0,.25+j*.039,.062,.934,.028,.05).rotation.x=.54
 p(iron,-.55,1.056,.08,.126,.282,.03)
 rod(door,brass,[-.55,1.1,.09],[-.55,1.1,.167],.062)
 rod(door,brass,[-.55,1.1,.167],[-.33,1.1,.167],.038)
 p(dark,-.55,1,.101,.018,.04,.015)
 for(let y of [.32,1.97])rod(door,brass,[.635,y,.093],[.635,y+.177,.093],.034)
 p(wood,0,1.789,.055,.728,.242,.034)
 const badge=label(door,'随 手 关 门',0,1.789,.076,.683,.2,'#342a20','#e9ce91')
 for(let s of [-1,1])p(brass,.328*s,1.79,.086,.016,.016,.015,ball)
 if(i===0){
 b(blackMetal,0,2.783,.289,1.454,.116,.22)
 for(let z of [.35,.422])rod(g,whiteLight,[-.601,2.753,z],[.601,2.753,z],.047)
 halo(g,0,2.76,.5,2.54,.48,0xbdffff,.47)
 halo(g,0,2.71,.48,2.9,1.94,0x97ceff,.14)
 b(wood,.954,1.832,.213,.316,1.34,.137)
 label(g,'公共厕所',.954,1.832,.29,.27,1.29,'#48120e','#ff754e',true,true)
 halo(g,.954,1.83,.35,.82,2.15,0xff1f09,.35)
 }else{
 label(g,'节 约 用 水',.932,1.78,.154,.325,.132,'#b8ad83','#7e2317')
 }
 return {sitting,squatting,interiors,g,hinge,door,badge,panel}
}
const blackMetal=0x191919
const rooms=[-1,0,1].map(booth)

function numberRoom(room,num){
 if(room.sign){
 room.g.remove(room.sign)
 room.sign.material.map.dispose();room.sign.material.dispose()
 room.sign=null
 }
 room.panel.material=[green,paint,enamel,paint][num%4]
 if(!num)return
 room.sign=label(room.g,'第 '+String(num).padStart(2,'0')+' 间',0,2.524,.138,.51,.174,'#152724','#e4dabc')
}
part(world,iron,0,3.41,0,15,.16,8)
for(let s of [-1,1]){
 part(world,white,s*4.5,1.62,0,2.3,3.36,.23)
 part(world,tile,s*4.5,.72,.134,2.3,1.44,.12)
 for(let y of [2.95,3.12])rod(world,iron,[0,y,.23],[s*6,y,.23],.079)
}
for(let j=0;j<3;j++){
 const pts=[]
 for(let k=0;k<=24;k++)pts.push(new T.Vector3((k-12)*.38,3.23-(.13+j*.067)*Math.abs(Math.sin(k*Math.PI/12)),.53+j*.08))
 part(world,blackMetal,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.012,5,false))
}
// Scattered lost tickets, a drain and a green metal bin.
const trash=group(world,1.368,0,.58)
part(trash,green,0,.285,0,.39,.57,.39,cylinder)
part(trash,dark,0,.571,0,.356,.019,.356,cylinder)
part(trash,iron,0,.58,0,1,1,1,new T.TorusGeometry(.193,.018,8,24)).rotation.x=Math.PI/2
shadow(trash,0,0,.98,.85)
for(let j=0;j<8;j++)part(trash,0xb3a888,random()*.23-.11,.58,random()*.2-.1,.16,.101,.124,new T.DodecahedronGeometry(.5)).rotation.x=j
const drain=group(world,-.69,.009,1.04)
part(drain,dark,0,0,0,.45,.01,.247)
for(let j=-6;j<=6;j++)part(drain,iron,j*.033,.009,0,.015,.012,.24)
for(let j=0;j<13;j++){
 const paper=label(world,j%2?'客运站  车票':'行李寄存',random()*4-2,.008+j*.00032,.41+random()*1.86,.168,.087,j%2?'#b89874':'#c5c0a4','#35231c')
 paper.rotation.order='YXZ';paper.rotation.x=-Math.PI/2;paper.rotation.y=random()*6
}
// Distorted planar reflection in the wet grout and tile.
const wet=worn([92,93,86],'tile',26,15,.29)
const floorMesh=part(world,wet,0,-.054,1.3,12,.108,6.6)
const reflection=new T.WebGLRenderTarget(512,320),mirror=new T.PerspectiveCamera()
const size=new T.Vector2()
wet.onBeforeCompile=s=>{
 s.uniforms.reflected={value:reflection.texture};s.uniforms.size={value:size}
 s.fragmentShader='uniform sampler2D reflected; uniform vec2 size;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 uv=gl_FragCoord.xy/size;
 float ripple=texture2D(map,vMapUv).g;
 vec2 wind=vec2(sin(uv.y*800.)*.001,(ripple-.11)*.11);
 vec3 ref=texture2D(reflected,vec2(uv.x,1.-uv.y)+wind).rgb;
 float wetness=.19+.38*smoothstep(.03,.15,ripple);
 outgoingLight=mix(outgoingLight,ref,wetness);
 #include <opaque_fragment>`)
}
function renderWet(){
 mirror.copy(eye);mirror.position.y*=-1;mirror.rotation.x*=-1;mirror.rotation.z*=-1
 floorMesh.visible=false;view.shadowMap.needsUpdate=true;view.setRenderTarget(reflection);view.render(world,mirror)
 floorMesh.visible=true;view.setRenderTarget(null);view.render(world,eye)
}
