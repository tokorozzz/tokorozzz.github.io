const library={}
function add(id,title,line1,line2){library[id]={title,line1,line2}}
add('A','草莓塔','你拔出了最下面那颗草莓。','整座塔倒了，奶油埋到了眉毛。')
add('B','洗手作羹汤','你提醒它，这水不能洗苹果。','它擦了擦手，给了你一巴掌。')
add('B2','天鹅湖畔','你抢了小浣熊的独舞镜头。','它一个大踢腿，送你回到街上。')
add('C','灭爸','穿校服的壮汉抬手打了个响指。','你化成了灰，风一吹就散了。')
add('D','双人套餐','它拉开椅子，给你倒了杯淡黄果汁。','你们碰了杯，继续吃咖喱饭。')
add('E','无处下脚','你踮起脚尖，挑了块干净的地砖。','那是一张浮在水面上的纸。')
add('F','甲虫占座','你以为它被卡住了，伸手帮忙。','它用角把你抛过了两条街。')
add('G','八脚联弹','你刚把手伸向冲水键。','八条触腕同时按住了你。')
add('H','鸭满为患','你按了一下冲水键。','又有三百只鸭子排着队游进来。')
add('I','背后有人','她低声问你有没有纸。','你回头时，她已经趴在你背上。')
add('J','停水检修','维修师傅把扳手递给你。','「扶好，我下班了。喵。」')
add('E1','满地泥印','你照着脚印迈了进去。','脚印停在了马桶边，你却没刹住。')
add('E2','纸山纸海','你掀开最上面的一张纸。','下面的纸一起跟着站了起来。')
add('E3','落叶堵塞','你拨开了地漏上的落叶。','积水打了个旋，又涨高了一寸。')
const dirty=['E','E1','E2','E3']
const special=Object.keys(library).filter(id=>!dirty.includes(id))
const grabs={RB:'grab',RB2:'grab',RF:'grabF',RG:'octopusEye',RI:'hair'}
const handAt=duration=>Math.min(duration/2,duration-.75)
const headAt=duration=>duration-.5
const quietPeek=id=>id==='RI'||id==='RG'
const ambush=id=>Object.hasOwn(grabs,id)
const choices=['ok',...dirty,...Object.keys(grabs),...special]
const endingFor=id=>ambush(id)?id.slice(1):id
const labelFor=id=>id==='ok'?'干净隔间':(ambush(id)?'高危 · ':'')+library[endingFor(id)].title
