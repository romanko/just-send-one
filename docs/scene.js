const ladderPhoto=new Image();ladderPhoto.src='ladder.png'
const ink='#081324',steel=['#384556','#aabccc','#f6fcff','#8094a5','#445568','#182638'],aqua='#74eff0'
function grad(x,y,u,v,...cs){let g=c.createLinearGradient(x,y,u,v);cs.forEach((z,i)=>g.addColorStop(i/(cs.length-1),z));return g}
function box(x,y,w,h,b,r=0,edge=null,l=1){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=b;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=l;c.stroke()}}
function poly(p,b,e,w){c.beginPath();p.forEach(q=>c.lineTo(...q));c.closePath();c.fillStyle=b;c.fill();if(e)line([...p,p[0]],e,w)}
function oval(x,y,w,h,b){c.fillStyle=b;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()}
function tr(x,y,s,fn,a=0,op=1){c.save();c.translate(x,y);c.scale(s,s);c.rotate(a);c.globalAlpha*=cl(op);fn();c.restore()}
function label(str,x,y,h,col=white,align='left',wt=650){c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=wt+' '+h+'px system-ui';c.fillText(str,x,y)}
function step(t,a,b){return smooth((t-a)/(b-a))}
function ship(t,ground=false){
const k=16.6,Y=z=>418-k*z,R=(13.7**2+4.5**2)/9,cut=ground?0:step(t,2.7,4.4)
for(let s of [-1,1])for(let a of [[[3.7,43.3],[7.7,42.4],[7.7,44.4],[2.2,48.6]],[[4.4,.4],[8.5,.15],[8.5,5.5],[4.4,12]]]){
let pts=a.map(([x,z])=>[s*k*x,Y(z)])
poly(pts,grad(s*51,0,s*141,0,'#111923','#60748a','#253546'),gray,3)
line(pts.slice(1,4),'#d8e4fa',2)}
let pts=[]
for(let s of [-1,1])for(let i=0;i<=120;i++){let z=52.1*(s<0?i:120-i)/120;pts.push([s*k*(4.5-R+Math.sqrt(R**2-Math.max(0,z-38.4)**2)),Y(z)])}
poly(pts,grad(-75,0,75,0,...steel),gray,1.3)
c.save();c.clip()
for(let i=1;i<29;i++)line([[-76,Y(i*1.83)],[76,Y(i*1.83)]],'#07101c55',1.2)

tr(0,0,1,()=>{
box(-69,-354,138,781,'#061220',8,gray,2)
for(let [lo,hi,col,name] of [[21.5,32.9,blue,'CH₄'],[6,21.5,aqua,'LOX']]){
let y=Y(hi),v=Y(lo)
c.beginPath();c.moveTo(-67,v);c.lineTo(-67,y);c.quadraticCurveTo(0,y-45,67,y);c.lineTo(67,v);c.quadraticCurveTo(0,v-45,-67,v)
c.fillStyle=grad(-67,0,67,0,'#13283e','#306283','#101f35');c.fill();c.strokeStyle=col;c.lineWidth=1.5;c.stroke()
label(name,0,(y+v)/2-12,24,white,'center')
tr(0,0,1,()=>{for(let side of [-1,1])for(let h=y+10;h<v-18;h+=19)line([[side*51,h],[side*63,h],[side*63,h+9],[side*51,h+9],[side*51,h+19]],aqua,2)},0,step(t,7.45,7.96))}
for(let j=0;j<13;j++)for(let s of [-1,1]){
box(s<0?-40:1,Y(36.15+j*.85),39,12,'#17273b',2,'#455471')}
for(let j=0;j<3;j++)if(t>=12.33+.75*j){let yy=Y(36.15+j*.85);box(-19.5,yy,39,12,'#256191',2,blue,.7);line([[-15,yy+6],[15,yy+6]],white,1.4);dot(0,yy+6,5,ink);dot(0,yy+6,4.3,"#ff3728");dot(0,yy+6,1.6,ink)}
if(t>20.65)box(-19.5,Y(39.55),39,12,yellow,2)
if(t>25.3)box(-19.5,Y(38.7),39,12,green,2)
for(let [u,r,h] of [[0,20,55],[-.92,10,33],[0,10,33],[.92,10,33],[-2.5,20,55],[2.5,20,55]])tr(u*k,414,1,()=>{
box(-5,-h-17,10,20,gray)
poly([[-5,-h],[5,-h],[r,0],[-r,0]],grad(-r,0,r,0,...steel),ink,2);line([[-r,-4],[r,-4]],white,1)})
if(t>7.5)box(-29,20,58,40,ink,5,aqua,2),label('❄',0,40,32,aqua,'center')
},0,cut)
c.restore()
if(!ground)tr(0,0,1,()=>{for(let [y,v,col] of [[-196,'PEZ',blue],[40,'CRYO',aqua],[414,'6 ×',yellow]]){
if(y>300&&t<9.2||y>0&&t<7.5)continue;line([[-45,y],[-184,y]],col,1.8);dot(-45,y,5,col);label(v,-198,y,24,col,'right')}},0,cut)
if(t>=8.6)for(let i=0;i<6;i++){let x=72*cos((i+.24)*pi/3);pin(x-2,405,4,18)}
}
function crate(x,y,w,h,title,col,icon){
tr(x,y,1,()=>{
// Project to a shared vanishing point in local coordinates.
let z=0.040,dx=2010*z,dy=-930*z,end=w*(1-z)+dx
poly([[0,0],[dx,dy],[end,dy],[w,0]],grad(0,dy,0,0,'#526783','#273953'),gray)
poly([[w,0],[end,dy],[end,h*(1-z)+dy],[w,h]],'#152235',gray)
for(let x of [21,w-21])line([[x,0],[x*(1-z)+dx,dy]],'#b1c7dc',5)
box(0,0,w,h,grad(0,0,w,h,'#334961','#0e1d31','#223952'),9,'#91abc6',2)
for(let j of [14,w-28]){box(j,3,14,h-6,grad(j,0,j+14,0,...steel),3);for(let k of [18,h-18])dot(j+7,k,3,ink)}
box(48,18,w-96,h-36,'#091729',6,col,1.4);box(49,20,7,h-40,col)
label(icon,105,h/2,42,col,'center');label(title,162,h/2,Math.min(42,(w-201)/(title.length*.62)),white)
})}
function pin(x,y,w,h){
let g=grad(x,0,x+w,0,...steel)
box(x,y,w,h*.84,g,1);box(x+w/6,y+h*.83,w*.667,h*.17,g,1)
box(x,y+h*.818,w,2,yellow)
}
function link(n,t){
let y=0
tr(0,y,1,()=>{
tr(0,29,1,()=>{
c.transform(1,.12,-.68,.43,0,0)
box(30,-146,483,203,'#0c1926',1,gray,3)
for(let i of [41,320])for(let j of [-136,-35]){
box(i,j,183,80,grad(i,j,i+155,j+54,'#235485','#102b50'),1,blue,2)
for(let h=1;h<8;h++)line([[i+h*23,j],[i+h*23,j+80]],'#638fbd',1)
for(let h=1;h<4;h++)line([[i,j+h*20],[i+183,j+h*20]],'#537da3',1)}
for(let i of [59,203,333,479])box(i,-145,9,193,'#adc1cf',0,ink,2)
box(2,-68,556,39,'#142e40',2,white,2);box(2,-46,556,17,'#081923')
for(let i of [69,390])for(let j of [-81,-31])box(i,j,101,14,'#98b1be',0,ink,1.8)
box(224,-122,96,153,'#e3edf4',2,ink,3)
for(let j=0;j<5;j++)line([[237+16*j,-119],[237+16*j,-86]],gray,2)
})
for(let x of [46,584]){let h=x*.12+4;box(x-12,h-10,24,29,'#ff812c',2,ink,2);oval(x,h-10,12,6,'#ffbb56');oval(x,h-10,6,3,ink);oval(x,h+18,12,5,'#db6019')}
},-.05)
let install=step(t,10.13+n*.19,10.89+n*.19)
tr(339+110*(1-install),-73+install*71,1,()=>{
box(-50,-12,100,25,grad(-50,0,50,0,'#ab5e1d','#ffe08f','#be6a24'),5,ink)
box(-43,-9,86,18,ink,3);label('DEEP SPACE',0,0,12,yellow,'center')
},.07,step(t,9.98+n*.19,10.15+n*.19))
if(t<11.7+n*.75){label('SL'+(n+1),648,-2,31,n?blue:yellow);label(n?'ORBITAL RELAY':'POWER + RELAY',648,36,18,white)}
}
function bot(w,fold=0,reach=0,suit=1,boots=1,wave=0,phase=0,smile=1,thumb=false,pose={}){
let gold=grad(-44,0,38,0,'#574432','#ece0c2','#897458','#fff5d4','#ad966b')
let cloth=grad(-48,0,48,0,'#b8c4cf','#fff','#e7edf5','#acbdcd')
function limb(a,b,r,lower=false){
tr(...a,1,()=>{
let l=hypot(b[0]-a[0],b[1]-a[1])
box(-r*.42,-2,r*.84,l+3,'#0c121b',r*.4)
let g=grad(-r*.5,0,r*.5,0,...(lower?['#262c37','#596475','#1a202a']:['#8d795b','#f9efcb','#927a56','#e6dbb9']))
box(-r/2,-r*.42,r,l-r*.04,g,r*.46)
tr(0,0,1,()=>{box(-r*.6,-r*.54,r*1.2,l+r*.9,grad(-r*.6,0,r*.6,0,'#a5b2c4','#fff','#edf2fa','#94a3b5'),r*.48)
line([[-r*.42,l*.18],[-r*.42,l*.76]],'#657e94',.8)
for(let y of [l*.78,l*.86])line([[-r*.42,y],[0,y+2],[r*.4,y]],'#b1bfd0',1)
},0,suit)
},atan2(a[0]-b[0],b[1]-a[1]))
}
box(-32,-65,64,88,'#222b38',24,'#606775',1)
for(let s of [-1,1]){
let hip=[s*18,6],k=[s*22+48*fold+w*s*17,76-78*fold],f=[s*26+17*fold+w*s*34,147-86*fold-Math.max(0,s*w)*16]
if(s===1&&pose.foot){f[0]+=pose.foot*22;f[1]-=pose.foot*35;k[0]+=pose.foot*18}
if(pose.climb){f[0]=s*29;f[1]=127+25*s*w;k[0]=s*(33+10*s*w)}
limb(hip,k,30);limb(k,f,23,true)
box(f[0]-14,f[1]-13,36,26,ink,8,gray)
tr(f[0],f[1]+9+16*(1-boots),1,()=>box(-15,0,39,6,'#ff8736',2),0,boots)}
box(-18,-147,36,42,'#303441',9,gray,1)
poly([[-44,-107],[-23,-119],[23,-119],[44,-107],[31,-52],[15,-37],[-15,-37],[-31,-52]],gold,ink,2)
tr(0,0,1,()=>{
box(-37,-115,74,129,cloth,19)
poly([[-42,-103],[-20,-124],[20,-124],[42,-103],[23,-86],[-23,-86]],cloth,'#8293a8',1)
line([[-27,-110],[-15,-91],[15,-91],[27,-110]],ink,3)
line([[-35,-16],[0,-22],[36,-35]],'#8293a8',2)
label('OPTIMUS',0,-74,10,ink,'center',850)
},0,suit)
tr(-(pose.pitch||0)*12,-157+(pose.pitch||0)*12,1,()=>{
box(-26,-35,52,69,grad(-26,0,26,0,'#bbbbbd','#252a32','#0b1019'),23)
if(pose.back)return; c.translate(0,(pose.pitch||0)*7);box(-25,-33,48,59,grad(-24,-28,14,19,'#555e6a','#020309','#090d13'),22,'#8d8d85',1)
line([[-19,-15],[-17,-22],[-10,-27],[-4,-28]],'#ddeaff88',1.8)
tr(0,0,1,()=>{
dot(-9,-6,2.3,white);dot(9,-7,2.3,white)
c.beginPath();c.moveTo(-10,5);c.quadraticCurveTo(1,17,12,3);c.strokeStyle=white;c.lineWidth=3;c.stroke()
},0,smile)
},-.155*wave-.41*(pose.pitch||0))
for(let s of [-1,1]){
let a=[s*47,-98],b=[s*57+reach*29,-33-25*fold],d=[s*(51-40*fold)+reach*50,25-92*fold+reach*9]
if(s===1){b=[mix(b[0],86,wave),mix(b[1],-75,wave)];d=[mix(d[0],84+(thumb?0:10*sin(phase)),wave),mix(d[1],thumb?-119:-145,wave)]}
if(pose.watch&&s<0){let f=pose.watch;b=[mix(b[0],-73,f),mix(b[1],-42,f)];d=[mix(d[0],-16,f),mix(d[1],-77,f)]}
if(pose.cuff||pose.dust){let f=pose.cuff||pose.dust;b=[s*68,-31];d=[mix(d[0],s*(pose.cuff?17:12+12*sin(phase)),f),mix(d[1],pose.cuff?-87:-35+s*8,f)]}
if(pose.climb){b=[s*75,-79+18*s*w];d=[s*64,-135+28*s*w]}
if(pose.tug){let q=pose.tug;b=[mix(b[0],-20+s*36,q),mix(b[1],-29,q)];d=[mix(d[0],-86+s*15,q),mix(d[1],24,q)]}
limb(a,b,23);limb(b,d,19)
tr(...a,1,()=>{if(s<0){box(-9,0,18,12,white);for(let j=0;j<6;j++)box(-9,2*j,18,1,'#cc3c44');box(-9,0,8,6,'#17467a')}else if(logo.naturalWidth)c.drawImage(logo,-10,-4,22,20)},0,suit)
if(s<0&&pose.watch)tr(d[0]-14,d[1]+10,1,()=>{dot(0,0,12,ink);dot(0,0,9,aqua);line([[0,-7],[0,0],[5,2]],ink,1.7)},0,pose.watch)
tr(...d,1,()=>{box(-10,-5,21,21,ink,6,gray)
if(thumb&&s===1){box(-9,9,8,21,ink,4,white,1);for(let i=0;i<4;i++)box(-4,-4+i*5,17,5,ink,2,gray,.7)}
else for(let j=0;j<4;j++)box(-10+j*5,14,3.8,13+j%2*3,ink,2,gray,.7)},s===1?wave*pi:0)}
}
function coil(){
for(let i=0;i<13;i++){
let r=i<5?15:33,a=i<5?i*tau/5:(i-5)*tau/8,x=r*cos(a),y=r*sin(a)
line([[x-29,y-17],[x+27,y+16]],'#906e45',15)
line([[x-29,y-18],[x+27,y+15]],'#f5dfac',12)
dot(x+27,y+16,7.2,'#c4a46b');dot(x+27,y+16,5.8,'#f4dcad')}
for(let i of [-21,18]){
let points=Array.from({length:21},(_,j)=>[i+39*cos(.25+j*.15),i*.56+39*sin(.25+j*.15)])
line(points,'#605647',8);line(points,'#fff9e7',6);line(points,'#872e30',2,[1,5])}}
function touchdown(t){
let u=t-28,f=step(u,0,4.85),h=750*(1-f),s=.63,x=920,y=745-h,burn=1-step(u,4.58,4.96)
c.drawImage(terrain,0,0)
function descent(mirror){
tr(x,mirror?1490-y:y,s,()=>{
if(mirror)c.scale(1,-1)
tr(0,-423,1,()=>ship(26,true))
if(burn>0)for(let i of [-38,0,38]){
let len=(165+22*sin(t*47+i))*burn
glow(i,35,114,'#ff9363aa')
poly([[i-14,-9],[i+14,-9],[i+28,len*.62],[i,len],[i-26,len*.69]],grad(0,0,0,len,'#fffef3','#80cdff','#ff974500'))}
},0,mirror?.46:1)}
let reveal=1-step(u,.75,2.35)
if(reveal>0){tr(0,0,1,()=>{glow(920,928,299,'#ffad6ba6');oval(920,937,123,30,'#ffd7abbb');for(let i=0;i<23;i++)oval(921+58*sin(i*28),890+i*6,49+28*sin(i+t*4),1.6,'#fff6db')},0,reveal)}
descent(true)
oval(x,749,117+50*h/750,9,'#0b294366')
descent(false)
if(u>2.3)for(let i=1;i<=180;i++){
let z=(i*.618+t*.53)%1,fade=step(u,2.3,4)*(1-step(u,5,7.4))
tr(x+(i%2?1:-1)*z*(550+i*2),742-85*z*sin(i*3)**2,1,()=>{oval(0,0,30+z*100,7+z*28,'#fff8ed');dot(2,-58*sin(i)*z,2,white)},0,fade*.18*(1-z))}
if(u<4.25)txt('KOROLEV CRATER',127,153,35,white,'left')
if(u>3.6&&u<6.5)tr(0,0,1,()=>{
box(1284,272,465,530,'#051322ed',24,'#96cce9',2)
label('ICE CONTACT  /  mm',1517,337,29,blue,'center')
let dz=step(u,4.37,5.45),a=419+dz*118
box(1311,620,410,136,grad(0,620,0,756,'#def7ff','#37739b'),7)
box(1321,a-57,257,58,grad(1321,0,1578,0,...steel))
pin(1485,a-66,60,216)
line([[1485,a],[1545,a]],ink,2)
label('Ø120',1572,a+38,26,white)
label('Ø80',1572,a+124,26,a+124<620?white:ink)
},0,step(u,3.6,3.92)*(1-step(u,6.11,6.5)))
tr(0,0,1,()=>{txt('NOVEMBER 1, 2028',1190,253,50,white,'left');txt('KOROLEV CRATER',1192,323,32,yellow,'left')},0,step(u,6.35,6.94))
}
function assembly(t){
let p=step(t,2.6,4.35),x=mix(1370,433,p),y=530,s=.99
glow(x,y,644,'#2575b83b')
tr(x,y,s,()=>ship(t),-.23*(1-p)+.009*sin(t*1.1))
if(t<4.4)tr(129,380,1,()=>{
label('MARS    /    MAY 31, 2027',0,-95,32,yellow)
label('JUST SEND',0,5,119);label('ONE.',0,142,151,yellow)
label('One Starship. The Starlink version.',4,269,41)
},0,1-step(t,2.75,3.75))
if(t<3.5)return
let j=t<9.6?0:t<14?1:t<21?2:3,col=[aqua,blue,yellow,green][j]
let a=[3.5,9.6,14,21][j],b=[9.6,14,21,25.8][j],f=step(t,a,a+.36)*(1-step(t,b-.45,b))
tr(784,203,1,()=>{
label(['SHIP SYSTEMS  /  518 DAYS TO MARS','STARLINK V3  /  DEEP-SPACE LINKS','CONTAINER 01  /  STARLINK FORMAT','CONTAINER 02  /  STARLINK FORMAT'][j],0,-61,27,col)
label([t<7.8?'Keep the fuel cold.':'Land on ice.','3 from production.','One factory Optimus.','Test the parts.'][j],-3,26,75)
},0,f)
function load(p,tx,ty,hx,hy,size,fn,zoom=1){
tr(mix(tx,hx,p),mix(ty,hy,p),mix(zoom,size,p),fn,0,1-step(p,.88,1))}
if(j===0){
let q=step(t,7.05,7.88)
tr(0,0,1,()=>load(q,790,405,403,560,.1,()=>crate(0,0,760,155,'CRYOGENIC SYSTEM',aqua,'❄')),0,step(t,a,4.25))
tr(792,652,1,()=>{
label('~380 t of propellant  /  518 days',0,-63,39,yellow)
label('Insulation  ·  Cryocoolers  ·  Radiators',0,0,35)
label('Pumps  ·  Heat exchangers  ·  Controls',0,54,35)
label('Base case   6 active  +  2 spare   ·   2.94 t',0,124,35,aqua)
label('SL1 power target   /   55 kW at 1 AU',0,186,29,white)
},0,f*(1-q))
tr(800,651,1,()=>{label('6 landing rods',0,-132,67,yellow)
if(t<8.55)for(let i=0;i<6;i++)pin(i*114,-32,51,188)
},0,f*step(t,7.55,7.92)*(1-step(t,8.55,9.33)),)
if(t>=8.55){let u=step(t,8.55,9.33);for(let i=0;i<6;i++){let xx=mix(800+i*114,433+69*cos((i+.25)*pi/3),u);pin(xx,mix(619,931,u),mix(51,4,u),mix(188,18,u))}}}
if(j===1)for(let i=0;i<3;i++){
let q=step(t,11.67+i*.75,12.34+i*.75)
tr(0,0,1,()=>load(q,774,370+189*i,413,351-14*i,.065,()=>link(i,t),1.09),0,step(t,9.6+i*.28,10+i*.28))}
if(j===2){
let q=step(t,19.65,20.72),fold=step(t,18.3,19.58)
tr(0,0,1,()=>load(q,768,380,413,294,.046,()=>{
box(0,0,867,478,'#0a1d32bb',20,'#607e96',3)
let wave=step(t,17.46,17.87)*(1-step(t,18.3,18.72)),zoom=step(t,16.3,17.02)*(1-step(t,17.97,18.45))
tr(129-5*zoom,251+38*fold+133*zoom,1.2+.64*zoom,()=>{c.beginPath();c.rect(-110,-200,240,200+(173-130*zoom));c.clip();bot(0,fold,0,step(t,15.17,15.97),step(t,15.8,16.35),wave,t*14,step(t,17,17.35))})
tr(761,122,1,()=>{box(-88,-88,176,176,white,15);c.clip();c.drawImage(ladderPhoto,-88,-88,176,176)},0,step(t,15.65,16.15))
label('Borrow a suit. :)',362,78,33)
label('Thermal soles',362,135,37)
label('Rope ladder',362,192,31)
crate(326,275,482,93,'SOLAR POWER KIT',yellow,'☀')
label('Solar film  ·  Anchors  ·  Cables',338,422,25,yellow)
tr(0,0,1,()=>crate(0,0,867,478,'OPTIMUS  +  SOLAR',yellow,'01'),0,step(t,19.1,19.68))
}),0,step(t,14,14.45))
tr(785,936,1,()=>label(t<16.25?'No return ticket.':'518 days to update software.',0,0,39,yellow),0,f)}
if(j===3){
let q=step(t,24.37,25.33)
tr(0,0,1,()=>load(q,780,409,413,309,.047,()=>crate(0,0,840,161,'AUTONOMOUS TEST LAB',green,'02')),0,step(t,21,21.5))
tr(785,657,1,()=>{
label('Drives  ·  Seals  ·  Connectors  ·  Cameras',0,0,35)
label('Suit fabrics  ·  Solar film  ·  Drill bits',0,54,35)
label('Runs even if Optimus stays inside.',0,164,40,green)
},0,f*(1-q))}
}
const terrain=layer(1920,1080)
function ice(){
box(0,0,1920,1080,grad(0,0,0,800,'#161e32','#844844','#f3ab79','#ffe7ba'))
glow(1535,402,350,'#ffdfaeaa');dot(1535,402,37,'#fffad9')
for(let k=0;k<5;k++){
let pts=[[0,815]],noise=0
for(let x=0;x<=1920;x+=4){noise=noise*.94+7*(rnd()-.5)
pts.push([x,505+39*k+(61-8*k)*sin(x/157+k*3)+24*sin(x/67+k)+10*cos(x/22)+noise])}
poly([...pts,[1920,815]],['#c88669','#ad6553','#925245','#723e39','#552e2e'][k]);line(pts.slice(1),'#fddcc799',3)}
let skycopy=layer(1920,678);skycopy.getContext('2d').drawImage(C,0,0)
box(0,678,1920,402,grad(0,678,0,1080,'#c5effa','#56869f','#153a5b'))
tr(0,678,1,()=>{c.scale(1,-.84);c.drawImage(skycopy,0,-678)},0,.42)
for(let i=0;i<4000;i++){let x=rnd()*1920,y=678+402*rnd(),w=rnd()*(y-670)*.4;line([[x,y],[x+w,y+rnd()*3]],i%2?'#28426233':'#fff3d451',rnd()*3)}
terrain.getContext('2d').drawImage(C,0,0)}
ice()
const snow=layer(1920,1080)
function makeSnow(){
c.drawImage(terrain,0,0)
box(0,673,1920,407,grad(0,674,0,1080,'#fff1dd','#ebf4fa','#b0cee6','#7e9dbd'))
for(let i=0;i<5200;i++){
let x=rnd()*1920,y=674+406*rnd(),z=(y-657)/420,r=z*(1+35*rnd())
oval(x,y,r,r*.095,'#516c9627');oval(x+1,y-r*.05,r*.92,r*.062,'#ffffffa0')
}
snow.getContext('2d').drawImage(C,0,0)}
makeSnow()
function ladder(x,top,end,progress){
let h=(end-top)*progress
box(x-19,top-10,38,16,ink,2,gray)
for(let side of [-1,1]){
let X=x+side*10
line([[X,top],[X,top+h]],'#654634',2.4)
line([[X,top],[X,top+h]],'#fff5d9',1.55)
line([[X,top],[X,top+h]],'#883b38',.8,[.75,2])}
for(let i=0;i<h;i+=10){
box(x-13,top+i,26,2.5,grad(0,top+i,0,top+i+2.5,'#fffad8','#dbc496','#835e38'),1,'#705333',.28)
for(let side of [-1,1])dot(x+10*side,top+i+2.6,1.1,'#827661')}
if(progress<1)tr(x,top+h,.17,coil,progress*18)
}
function trace(x,y,s){
tr(x,y,1,()=>{box(-4,-1,7.8,2.7,'#ffffff',1.3);box(-4,-2,7.8,2.6,'#64829c',1.3)
for(let j=-3;j<=3;j+=1.5)line([[j,-1.8],[j+.3,.3]],'#aecbe0',.38)},s*.17)}
function relay(u){
const route=[[406,835],[358,750],[358,318],[807,215],[1070,172],[1333,215],[1600,275]]
const ticks=[9.38,9.49,9.81,10.04,10.21,10.38,10.6]
tr(0,0,1,()=>{
for(let j=1;j<route.length;j++){
 const a=route[j-1],b=route[j],f=cl((u-ticks[j-1])/(ticks[j]-ticks[j-1]))
 let p=[mix(a[0],b[0],f),mix(a[1],b[1],f)]
 line([a,b],'#10264099',5)
 line([a,b],'#ffffff99',2,[6,7])
 if(f>0)line([a,p],aqua,3)
 if(f>0&&f<1){glow(...p,55,'#50ffefcc');dot(...p,10,white)}
 if(j>=3&&j<6)tr(...b,1,()=>{
 for(let side of [-1,1]){box(side*44-28,-14,56,28,'#13366b',1,white,2);for(let n=-1;n<=1;n++)box(side*44+14*n,-13,1,26,blue)}
 box(-16,-20,32,40,f===1?aqua:white,4,ink,2);dot(0,0,7,ink)
 },(j-4)*.18)
}
tr(1600,275,1,()=>{
 if(u>=10.58)glow(0,0,116,'#5fffefff')
 dot(0,0,60,'#123466');dot(-6,-5,52,'#287ec3')
 c.save();c.beginPath();c.arc(0,0,59,0,tau);c.clip()
 poly([[-58,-19],[-35,-38],[-14,-30],[-19,-10],[-36,1],[-25,23],[-40,8]],'#9cd5a7')
 poly([[4,-43],[45,-38],[59,-8],[38,-13],[25,0],[31,14],[10,44],[0,19],[-11,3],[9,-12]],'#9cd5a7')
 c.restore();c.beginPath();c.arc(0,0,60,0,tau);c.strokeStyle=white;c.lineWidth=3;c.stroke()
 txt('EARTH',0,112,31,white,'center')
})
},0,step(u,9.09,9.37)*(1-step(u,10.74,10.98)))
}
function surfaceShot(t){
let u=t-35,down=step(u,.59,2.36),first=step(u,2.35,2.96),walk=step(u,3,3.52),pitch=step(u,2.93,3.42)-step(u,3.62,4.05)+.65*sin(pi*step(u,5.86,6.31))
let pull=step(u,6.3,9.31),pan=step(u,7.87,9.16),zoom=1+(4.6+4.25*step(u,1.98,3.22)+2.75*step(u,3.8,4.54)-6*step(u,5.88,6.8))*(1-pan)
let x=358+36*first+31*walk+540*pull,y=327+461*down+8*first
let cx=mix(x+(465-557*step(u,6.05,6.85))/zoom,960,pan),cy=mix(y-7+20*step(u,6.05,6.85),540,pan**3)
c.save();c.translate(960,540);c.scale(zoom,zoom);c.translate(-cx,-cy)
c.drawImage(snow,0,0)
oval(290,809,202,9,'#52668d66');tr(358,438,.875,()=>ship(26,true))
c.save();c.shadowColor='#0b1c3b55';c.shadowOffsetX=-3*zoom;c.shadowOffsetY=2*zoom;c.shadowBlur=1.55*zoom
ladder(358,295,815,step(u,0,.65));c.restore()
if(down===1&&u<10.12)oval(x-14,y+23,21,2.7,'#34558655')
if(first>.94)trace(390,820,1)
if(walk>.5)trace(405,822,-1)
for(let j=0;j<26 && j+.5<=26*pull;j++)trace(425+(j+.5)*540/26,819+3*(j%2),j%2?1:-1)
let tug=step(u,6.04,6.6)-step(u,9.5,9.83),w=540*pull,ready=step(u,9.38,9.75)
if(u>=5.9){
function P(i,j){let z=1/(1-j*.42);return [700+(406+i-700)*z,673+161*z]}
let roll=6-3*pull
poly([P(0,0),P(w,0),P(w,1),P(0,1)],'#102e54',blue,.9)
for(let i=0;i<w;i+=18)line([P(i,0),P(i,1)],'#79b3d9',.65)
for(let j=0;j<=9;j++)line([P(0,j/9),P(w,j/9)],'#82b3d3',.55)
line([P(w,0),P(w,1)],'#142640',2*roll+1)
line([P(w,0),P(w,1)],'#9cb2c9',2*roll)
line([P(w,0),P(w,1)],white,roll*.55)
dot(...P(w,0),roll,'#25313f');dot(...P(w,0),roll*.44,yellow)
if(tug>0){line([P(w,0),[x-13,y+6]],'#203243',1.5*tug);line([[x-16,y+6],[x-9,y+6]],'#ff8836',2*tug)}
for(let i of [0,w])for(let j of [0,1])if(!i||ready>.5)dot(...P(i,j),2.4,'#ff9c45')
if(ready){glow(397,821,15,'#32db9eaa');dot(397,821,2,green)}
}
let gait=sin(26*pi*pull),turn=step(u,2.32,2.74)
if(u<10.72)tr(x,y,.15,()=>{
if(u<2.36){c.shadowColor="#0b1c3b42";c.shadowOffsetX=-5*zoom;c.shadowOffsetY=3*zoom;c.shadowBlur=2*zoom}
c.scale(1-.8*sin(pi*turn),1)
bot(u<2.36?sin(down*46*pi):gait+sin(pi*first)-sin(pi*walk),0,0,1,1,0,0,step(u,4.02,4.22),false,{back:turn<.5,pitch,tug,cuff:sin(pi*step(u,2.73,3.15)),foot:sin(pi*step(u,3.2,3.95)),climb:u<2.36})
})
c.restore()
if(u<2.4)txt('KOROLEV  /  NOV 01, 2028',1000,226,34,yellow,'left')
else if(u<4.86)tr(985,0,1,()=>{
txt('One small step',0,354,79,white,'left',800);txt('for Optimus…',0,453,79,yellow,'left',800)
},0,step(u,2.48,2.9)*(1-step(u,4.52,4.86)))
else if(u<6.35){
txt('EARTH',946,224,32,yellow,'left')
txt('Optimus, we need power.',942,301,60,white,'left')
if(u>5.7)txt('On it.',942,414,76,green,'left',800)
}else if(u<9.09)txt('Unroll. Lock. Power up.',944,150,55,white,'left')
else if(u<10.98)relay(u)
if(u>=10.72&&elapsed<121.12){
tr(0,0,1,()=>{txt('Mars is online. :)',694,213,90,white,'left',810)
txt('NOVEMBER 1, 2028',699,310,36,yellow,'left')
},0,step(u,10.97,11.09)*(1-step(elapsed,120.84,121.12)))
{let a=step(u,10.72,11.1)
tr(mix(965,1350,a),mix(796,658,a),mix(.15,1.8,a),()=>bot(0,0,0,1,1,step(u,11.04,11.39),0,1,true),0,1-step(elapsed,120.83,121.12))}
}
}
function summary(t){
tr(433,530,.99,()=>ship(26))
label('MISSION 01    /    MODEL',790,150,28,blue)
for(let [i,v] of ['3 Starlinks.','2 containers.','1 Optimus.'].entries())tr(790,300+i*112,1,()=>label(v,0,0,86,[blue,green,yellow][i]),0,step(t,27.65+i*.22,27.98+i*.22))
line([[790,638],[1680,638]],gray,1.5)
label('12.2 t equipment   /   170 t ship   /   1,600 t fuel',790,697,32)
box(790,744,895,17,blue,6);box(790,744,92,17,gray,4);box(790,744,6.13,17,yellow,2)
label('0.69%  of departure mass is equipment.',790,817,40,yellow)

label('Propellant    1,600 t in LEO  →  379.5 t in cruise',790,871,31,gray)
}
function pulse(a,b,t,color){
line([a,b],color+'88',2,[7,7])
for(let i=0;i<3;i++){let u=(t*.72+i/3)%1;let p=a.map((q,j)=>mix(q,b[j],u));glow(...p,29,color+'66');dot(...p,5,color)}}
function learn(t){
let u=t-38.5,j=Math.min(3,Math.floor(u/2)),r=step(u%2,.2,1.25)
tr(278,541,1,()=>sphere(190,30+u*.55,B))
label('MARS',278,791,27,red,'center')
let a=[395,427],b=[635,355+22*sin(u)],z=[794,489]
pulse(a,[478,365],u,yellow);sat(478,365,.15,1.95);label('SL2',453,317,21,blue);pulse([478,365],b,u,blue);pulse(b,z,u,blue);glow(...z,82,'#76ceff66');dot(...z,39,'#3286bf');dot(783,479,15,'#83cda1');label('EARTH',794,554,22,blue,'center');sat(...b,-.36,3.9);label('SL1',b[0]+113,b[1]-8,25,yellow,'center')
label('FLIGHT DATA    /    NEXT STARSHIP',120,132,32,blue)
label('30 days before launch.',115,217,66)
tr(1555,535,.87,()=>ship(26))
let list=[['Entry heating','Adjust guidance',-304],['Ice contact','Revise the rods',414],['Solar output','Size the solar film',-171],['Robot motion','Update software',-234]]
for(let [i,[v,q,h]] of list.entries()){
let y=340+i*149,col=i===j?yellow:i<j?green:gray
label(v,889,y,32,col)
label(q,889,y+52,39,i===j?white:gray)
if(i===j){
let end=[1492,535+.87*h];line([[1360,y+40],[1402,y+40],[1445,end[1]],end],col,2)
glow(...end,58,'#ffcd4c88');dot(...end,7,col)
if(j===0){for(let n=0;n<24*r;n++)dot(1520+3*n,223+28*sin(n/7),2.5,aqua)}
if(j===1)for(let off of [-60,-30,30,60])box(1555+off,883,5,19*r,yellow,2)
if(j===3){tr(1555,315,.44,()=>bot(0,0,0,1,1,r,u*6));box(1465,412,180*r,6,green)}
if(j===2){tr(412,741,1,()=>{let W=160+210*r
poly([[0,0],[W,0],[W+49,83],[-49,83]],'#154677',blue,3)
for(let n=1;n<10;n++)line([[n*W/10,0],[n*(W+98)/10-49,83]],blue,1.5)
label('SURFACE POWER',W/2,126,24,blue,'center')})}
}}
label('Keep updating software in flight.',116,948,37,white)
}
