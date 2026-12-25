let elapsed=0
const edit=[[0,0],[8,0],[8.5,1.2],[10.5,4.35],[15,7.16],[21,7.16],[22,8],[23,9],[51,29],[55,32],[65,39],[71,43],[77,48],[85,53],[96,62],[102,68.23],[105,71],[113,76],[118.5,80],[121,82.04],[124,82.25],[125,83],[138,91],[150,91],[152,92],[164,101],[169,103.55],[180,108]]
function remap(t,inv=false){let a=+inv,b=1-a,i=1;while(i<edit.length-1&&edit[i][a]<t)i++
 const l=edit[i-1],r=edit[i];return mix(l[b],r[b],cl((t-l[a])/(r[a]-l[a]||1)))}
const chapters=[[0,'A message from Mars'],[8,'Catch and refuel'],[15,'The tanker question'],[22,'One Starship'],[34,'Starlinks and Optimus'],[51,'Mass budget'],[55,'518 days'],[65,'Approach burn'],[77,'Heat flux'],[85,'Relay deployment'],[96,'Second entry'],[102,'Korolev'],[109,'One small step'],[115,'Surface power'],[125,'30 days to learn'],[138,'Wait or send one?'],[150,'Team Optimus'],[164,'347 days later'],[169,'What is a window worth?'],[174,'Just send one']]
chapters.forEach(ch=>ch[0]=movie(ch[0]))
chapters.splice(2,0,[11,'Artemis refueling tests'])
chapters.splice(chapters.findIndex(ch=>ch[0]===140),0,[137,'Mission data'])
const cues=[[4.8,288],[7.04,495],[15.1,355],[16.16,287],[18.48,423],[19.06,474],[19.64,533],[22.3,840],[28.5,735],[68.23,130],[79.65,554],[80.15,740],[91.01,540]].map(([s,h])=>[remap(s,true),h])
cues.push([remap(81.16,true)-.61,988],[2.4,784],[140.5,440],[164.6,554])
for(let j=119;j<124;j++)for(let b of [.12,.34])cues.push([(j+b)/1.1,b===.12?71:54])
cues.forEach(q=>q[0]=movie(q[0]))
cues.push([11.6,330],[15.5,440],[21,554],[23.6,660],[137.1,440],[137.4,554],[137.7,660])
function baseCamp(){
 for(let i=0;i<36;i++){let x=365+i*36;trace(x,738+24*sin(i*.27)+7*(i%2),i%2?1:-1)}
 for(let j=0;j<3;j++)tr(1020+249*j,650,1,()=>{
 poly([[0,0],[211,0],[261,64],[-7,64]],'#152f56',blue,2)
 for(let i=1;i<9;i++)line([[i*23,0],[i*30-7,64]],'#739ac9',1)
 for(let i=1;i<4;i++)line([[-i*1.75,16*i],[211+i*12.5,16*i]],'#739ac9',1)
 })
 box(1675,585,87,59,ink,5,white,2);dot(1692,602,5,green);line([[1730,585],[1730,515]],white,5)
 tr(1730,515,1,()=>{oval(0,0,36,10,white);line([[-34,0],[0,-23],[34,0]],gray,2)},.42)
}
function opening(t){
 let r=step(t,5.48,7.42),[mx,my]=xy(0,planet(680*(1-r),true))
 if(r)calendar(convert(680*(1-r),1),true)
 c.save()
 if(r){c.beginPath();c.arc(mix(960,mx,r),mix(438,my,r),mix(1100,10,r),0,tau);c.clip()}
 c.drawImage(snow,0,-60)
 tr(192,347,.71,()=>ship(26,true))
 oval(551,813,182,15,'#344d7366')
 let watch=step(t,0,.57)*(1-step(t,1.53,2.36))
 tr(568,534,1.72,()=>bot(0,0,0,1,1,0,0,step(t,1.7,2.22),false,{watch,pitch:watch}))
 txt('KOROLEV   /   NOV 01, 2028',836,228,34,yellow,'left')
 txt('Elon, I’m on Mars.',832,338,78,white,'left',800)
 tr(0,0,1,()=>{txt('Your fleet hasn’t even',837,475,65,white,'left');txt('launched yet. :)',837,558,70,yellow,'left')},0,step(t,1.65,2.28))
 c.restore()
 if(t>6.4)tr(960,407,1,()=>{glow(0,0,280,'#02071bff');txt('HOW?',0,0,97,white)},0,step(t,6.4,6.96)*(1-step(t,7.82,8.4)))
}
function alternatives(t){
 const k=step(t,146.8,149.8)
 c.drawImage(sky,0,0)
 txt('DECEMBER 1, 2028',960,85,31,blue)
 txt('Same launch date. Different experience.',960,185,68,white)
 line([[960,282],[960,824]],'#48617d',1.5)
 for(let j of [0,1]){
 let x=183+j*925,col=j?green:gray
 txt(j?'SEND ONE':'WAIT',x,318,48,col,'left')
 const list=j?['Entry telemetry','Ice contact data','Relay test results','Optimus field logs']:['Entry model','Ice lab tests','Relay simulations','Earth trials']
 txt(j?'IF THE SCOUT SUCCEEDS':'WITHOUT THE SCOUT',x,386,22,col,'left')
 list.forEach((v,i)=>{let y=478+85*i
 tr(0,0,1,()=>{dot(x+7,y,6,col);txt(v,x+33,y,36,white,'left')},0,step(t,138.1+i*.95,138.65+i*.95))})
 tr(x+567,597-970*k,.49,()=>{if(k){glow(0,425,166,'#88caffdd');poly([[-44,411],[0,601],[44,411]],white)}ship(26,true)})
 }
 txt('317 more days for software updates in flight.',960,841,32,yellow)
}
function windowCost(t){
 c.drawImage(sky,0,0)
 txt('What’s another Mars window worth?',960,212,76,white)
 let p=step(t,169.25,171.5)
 line([[215,470],[1165,470]],aqua,4)
 line([[1165,470],[1165+510*p,470]],orange,4,[9,10])
 ;['2027','2028','2029','2031?'].forEach((v,i)=>{
 let x=[215,690,1165,1675][i]
 tr(x,470,1,()=>{dot(0,0,10,i===3?orange:aqua);txt(v,0,-78,53,i===3?orange:white)
 txt(['Scout departs','First data','Team arrives','Next chance?'][i],0,73,32,i===3?orange:gray)},0,i===3?step(t,171,171.5):1)
 })
 txt('What if the first landing teaches us to change the hardware?',960,743,41,yellow)
}
function ask(t){
 calendar(60,true);box(0,0,1920,902,'#030814c4')
 const f=step(t,176.56,177.08)
 tr(960,0,1,()=>{
 txt('Elon, what if the Moon program’s biggest',0,333,72,white)
 txt('refueling test sent the first Starship to Mars?',0,449,69,yellow)
 },0,1-f)
 tr(960,0,1,()=>{
 txt('One test. Two worlds.',0,233,56,white)
 txt('JUST SEND ONE.',0,432,129,yellow)
 txt('MAY 31, 2027    /    EARTH ORBIT',0,596,35,blue)
 heart(0,731,t)
 },0,f)
}
function draw(s){
 let t=story(s)
 elapsed=t
 let u=remap(t),ct=filmClock(u),d=convert(ct,0)
 c.drawImage(sky,0,0)
 if(t<8){opening(t);d=B*(1-step(t,5.48,7.42))}
 else if(t<22){calendar(ct);prep(u);if(t<8.4)opening(t);if(s>10.45&&s<27)tr(0,0,1,()=>testFlight(s),0,step(s,10.45,10.98));if(s>=27)tr(0,0,1,()=>tankers(t),0,1-step(t,21.15,21.9))}
 else if(t<55)packScene(u)
 else if(u<64.5){calendar(ct);ledger(t);records(t,s)}
 else if(u<82.45){
 landing(u);ledger(t)
 if(t>=120.78)tr(0,0,1,()=>{
 box(0,0,1920,898,'#030917aa')
 tr(1360,530,1.95,()=>bot(0,0,0,1,1,0,t*15,1,false,{dust:1-step(t,121.45,121.85)}))
 txt('EARTH',217,242,30,blue,'left')
 txt('How’s Mars?',212,334,78,white,'left')
 tr(0,0,1,()=>{txt('OPTIMUS',217,514,30,yellow,'left');txt('Needs more Optimus. :)',213,608,67,white,'left')},0,step(t,121.9,122.25))
 },0,step(t,120.78,121.15)*(1-step(t,124.4,124.93)))
 }else if(t<138)upgrade(u)
 else if(t<150)alternatives(t)
 else if(u<100.7){calendar(ct);groundWork(u)}
 else if(t<169)ending(u)
 else if(t<174)windowCost(t)
 else ask(t)
 if(s>=136.7&&s<140)records(t,s)
 if(s>=10.5&&s<34)d=flightDay(s)
 timeline(u,d)
 if(logo.naturalWidth)c.drawImage(logo,1757,20,139,127)
}
function slide(e){let b=C.getBoundingClientRect(),v=cl(((e.clientX-b.left)/b.width*1920-106)/1708)*Z
 if(dragZoom){let k=dragZoom*Z/(710-B);v=(v+k*B)/(1-dragZoom+k)}
 let lo=8,hi=179;for(let i=0;i<36;i++){let m=(lo+hi)/2;if(flightDay(m)<v)lo=m;else hi=m}
 let result=events.map((a,j)=>Math.abs(v-a)<(dragZoom?.2:7)?[8,34,114,165,179][j]:null).find(x=>x!==null)
 seek(result??hi)}
let dragZoom=0
C.onpointerdown=e=>{if((e.clientY-C.getBoundingClientRect().top)/C.getBoundingClientRect().height>.885){scrub=true;let u=remap(story(time));dragZoom=step(u,82.8,83.7)*(1-step(u,90.1,91));C.setPointerCapture(e.pointerId);slide(e)}else pause()}
C.onpointermove=e=>{if(scrub)slide(e)}
C.onpointerup=C.onpointercancel=()=>scrub=false
onkeydown=e=>{
 if(e.code==='Space'){if(e.target.closest('button,a'))return;e.preventDefault();pause()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')seek(time+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?.1:1))
 if(e.code==='BracketLeft'||e.key==='PageUp')seek([...chapters].reverse().find(a=>a[0]<time-.25)?.[0]??0)
 if(e.code==='BracketRight'||e.key==='PageDown')seek(chapters.find(a=>a[0]>time+.1)?.[0]??195)
 if(e.key==='Home')seek(0);if(e.key==='End')seek(195);if(e.code==='KeyF')C.requestFullscreen()
}
Promise.all([ready,logo.decode(),capture.decode(),ladderPhoto.decode()]).then(()=>{last=performance.now();draw(0);requestAnimationFrame(loop)})
