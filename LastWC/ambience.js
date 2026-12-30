// Filtered noise for rain outside the station and short mechanical sounds.
let weather
function ambience(){
 if(!audio)return
 if(!weather){
 const noise=audio.createBuffer(1,5*audio.sampleRate,audio.sampleRate)
 const data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const bus=audio.createGain()
 bus.connect(audio.destination)
 function hiss(hz,q,gain){
 const f=audio.createBiquadFilter(),source=audio.createBufferSource(),level=audio.createGain()
 source.buffer=noise;source.loop=true;f.type='bandpass';f.frequency.value=hz;f.Q.value=q
 level.gain.value=gain;source.connect(f);f.connect(level);level.connect(bus);source.start()
 }
 hiss(280,.55,.115);hiss(2100,.76,.024)
 weather={bus,noise}
 }
 weather.bus.gain.setTargetAtTime(on&&!document.hidden?1:0,audio.currentTime,.06)
}
function contact(hz,d,volume){
 if(!weather||!on)return
 const src=audio.createBufferSource(),f=audio.createBiquadFilter(),a=audio.createGain(),now=audio.currentTime
 src.buffer=weather.noise;f.type='bandpass';f.frequency.value=hz;f.Q.value=2.5
 a.gain.setValueAtTime(volume,now);a.gain.exponentialRampToValueAtTime(.0001,now+d)
 src.connect(f);f.connect(a);a.connect(weather.bus);src.start(now,Math.random());src.stop(now+d)
}
let stream=[]
function stopWater(){
 for(const source of stream)try{source.stop()}catch{}
 stream=[]
}
function slam(){
 contact(154,.32,1.58);contact(1980,.156,.44);fx(112,.207,39,'triangle')
}
function runWater(seconds=3){
 stopWater()
 if(!weather||!audio||seconds<=0)return
 const now=audio.currentTime,d=seconds
 const envelope=audio.createGain()
 envelope.connect(weather.bus)
 envelope.gain.setValueAtTime(0,now)
 envelope.gain.linearRampToValueAtTime(.8,now+Math.min(.11,d*.3))
 envelope.gain.setValueAtTime(.8,now+d*.83)
 envelope.gain.linearRampToValueAtTime(0,now+d)
 function noise(hz,q,volume){
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),level=audio.createGain()
 src.buffer=weather.noise;filter.type='bandpass';filter.Q.value=q;level.gain.value=volume
 for(let k=0;k<d*40;k++)filter.frequency.linearRampToValueAtTime(hz*(.76+.43*Math.random()),now+k/40)
 src.connect(filter);filter.connect(level);level.connect(envelope);src.start(now);src.stop(now+d)
 stream.push(src)
 }
 noise(800,.78,.29);noise(3650,.73,.17);noise(385,1.9,.252)
 // Bubbles: short rising resonances, scattered over the falling stream.
 for(let i=.03;i<d;i+=.026+Math.random()*.068){
 const osc=audio.createOscillator(),g=audio.createGain(),at=now+i,f=300+Math.random()*890
 osc.frequency.setValueAtTime(f,at);osc.frequency.exponentialRampToValueAtTime(f*1.58,at+.043)
 g.gain.setValueAtTime(.016+Math.random()*.041,at);g.gain.exponentialRampToValueAtTime(.0001,at+.064)
 osc.connect(g);g.connect(envelope);osc.start(at);osc.stop(at+.07);stream.push(osc)
 }
}
