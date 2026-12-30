const demo=typeof location==='undefined'?null:new URLSearchParams(location.search)
const CLOSE=.54, FLOW=3, FADE=.62
const pickOne=items=>items[Math.floor(Math.random()*items.length)]
// Absolute keys keep both neighbours stable during a slide, without a growing route.
let nextClean,oldDuration=3
const gap=()=>4+Math.floor(Math.random()*3)
function addRoom(num){
 let id
 if(num===nextClean){
 id='ok';nextClean+=gap()
 }else if(Math.random()<.6)id=pickOne(dirty)
 else{
 id=pickOne(special)
 if(ambush('R'+id)&&Math.random()<.5)id='R'+id
 }
 list[num-1]=id
 squat[num-1]=id!=='E'&&Math.random()<.45
}
function phase(s){
 state=s;elapsed=0
 btn.disabled=!['home','end','peek'].includes(s)
 mode.disabled=album.disabled=!['home','end'].includes(s)
}
function start(){
 list=Object.create(null);squat=Object.create(null);hits=spent=0;pressure=63;n=extra?15:1;oldId='ok';oldA=0;result=null;paused=false
 nextClean=n+gap()-2
 addRoom(n);addRoom(n+1)
 const testId=demo?.get('demo')
 if(!extra&&choices.includes(testId)){
 list[0]=testId;squat[0]=testId!=='E'&&demo.get('pan')==='1'
 }
 btn.textContent='跳 过';phase('move');fx(180,.24,540)
}
function move(a){
 oldA=a;oldId=list[n-1];oldDuration=limit();oldPose=elapsed/oldDuration
 n++;delete list[n-3];delete squat[n-3];addRoom(n+1)
 phase('move');contact(155,.32,1.16)
}
function finish(id){
 result=endingFor(id)
 if(result==='full')pressure=100
 phase('fade')
 if(result==='win')fx(470,.48,1030,'triangle')
 else fx(160,.7,38,'triangle')
}
function settle(){
 phase('end');btn.textContent='再来一局'
 if(library[result]&&!seen.includes(result)){
 seen.push(result);count()
 try{localStorage.lastWCNight=JSON.stringify(seen)}catch{}
 }
}
function update(dt){
 if(paused)return
 t+=dt;elapsed+=dt
 if(['home','end'].includes(state))return
 if(state==='fade'){if(elapsed>=FADE)settle();return}
 if(!['close','flow'].includes(state))spent+=dt
 const id=list[n-1]
 if(state==='move'){
 pressure=Math.min(100,pressure+dt*(extra?13:10))
 if(pressure>=100)return finish('full')
 if(elapsed>=.18){phase('peek');contact(1230,.13,.43);fx(91,.32,149,'triangle')}
 }else if(state==='peek'){
 pressure=Math.min(100,pressure+dt*(extra?.65:.32))
 if(pressure>=100)return finish('full')
 if(ambush(id)&&!quietPeek(id)&&elapsed-dt<limit()/2&&elapsed>=limit()/2)contact(790,.19,.65)
 if(elapsed>=limit()){phase('open');contact(350,.28,.46);fx(210,.3,60,'triangle')}
 }else if(state==='open'&&elapsed>=.32){
 if(id==='ok'){phase('close');contact(320,.33,.24)}
 else {phase('show');fx(123,.54,32,'sawtooth')}
 }else if(state==='close'&&elapsed>=CLOSE){
 phase('flow');slam();runWater();beforeFlow=pressure
 }else if(state==='flow'){
 const goal=hits%3===2?0:Math.max(0,beforeFlow-50)
 pressure=beforeFlow+(goal-beforeFlow)*Math.min(1,elapsed/FLOW)
 if(elapsed+1e-8>=FLOW){
 hits++;pressure=goal;stopWater()
 if(pressure===0)return finish('win')
 fx(470,.4,1030)
 move(0)
 }
 }else if(state==='show'&&elapsed>=1.02)finish(id)
}
