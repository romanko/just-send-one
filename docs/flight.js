const C=document.querySelector('canvas'),c=C.getContext('2d',{willReadFrequently:true}),pi=Math.PI,tau=2*pi,rad=pi/180,{cos,sin,atan2,hypot}=Math,cl=x=>Math.min(1,Math.max(0,x)),smooth=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,x)=>a+(b-a)*x
const blue='#76ceff',red='#ff946e',yellow='#ffda51',green='#53edaa',white='#e7f2ff',gray='#8fabc5',dark='#040b17',ships=[yellow,green],F=data.f,A=F[0].end,B=A+48.4677975/24+(374.76742+692.034)/86400,Z=F[1].end
const base=Date.UTC(2026,11,22),day=86400000,months='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' '),pad=n=>String(n).padStart(2,'0')
const point=(arr,k)=>{k=Math.max(0,Math.min(arr.length-1,k));let i=Math.floor(k);return arr[i].map((x,j)=>mix(x,(arr[i+1]||arr[i])[j],k-i))}
const planet=(d,m)=>point(m?data.m:data.e,d+750),lon=p=>(atan2(-p[1],p[0])/rad+360)%360
const dateStr=(d,m=false)=>{let t=new Date(base+Math.floor(d+1e-8)*day)
 if(!m)return months[t.getUTCMonth()]+' '+pad(t.getUTCDate())+', '+t.getUTCFullYear()
 let ls=(lon(planet(d,true))-lon(planet(604,true))+360)%360
 let ref=new Date(Date.UTC(2027,2,20)+Math.floor(ls*365/360)*day)
 return months[ref.getUTCMonth()]+' '+pad(ref.getUTCDate())+', '+(d<604?39:40)}
const stops=[[0,0],[3,160],[6,163],[10,620],[14,676],[16,677],[19,A],[24,A+374.76742/86400],[27,A+.5],[29,A+1.014],[32,A+1.65],[34,A+(374.76742+48.4677975*3600)/86400],[36.4,A+(374.76742+48.4677975*3600+668.4)/86400],[37,B],[40,B+1],[44,F[1].start],[45,F[1].start],[58,Z],[60,Z]]
function convert(v,k){let i=1;while(i<stops.length-1&&v>stops[i][k])i++;let a=stops[i-1],b=stops[i];return mix(a[1-k],b[1-k],cl((v-a[k])/(b[k]-a[k]||1)))}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');dot(x,y,r,g)}
function line(points,col,w=1,dash=[]){c.beginPath();for(let p of points)c.lineTo(...p);c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([])}
function txt(s,x,y,h,col=white,align='center',weight=600){c.font=weight+' '+h+'px system-ui';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.lineJoin='round';c.strokeStyle='#040a14db';c.lineWidth=h*.23;c.strokeText(s,x,y);c.fillText(s,x,y)}
function dates(d,x,y,size=19,align='center'){let w=size*.85; if(align==='right')x-=w*12;x=Math.max(32,Math.min(1655,x));txt(dateStr(d),x,y,w,blue,'left');txt(dateStr(d,true),x+w*6.95,y,w,red,'left')}
const labels=[];let seed=81;const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
function layer(w,h){let l=document.createElement('canvas');l.width=w;l.height=h;return l}
c.fillStyle='#030812';c.fillRect(0,0,1920,1080)
for(let i=0;i<110;i++)glow(rnd()*1920,rnd()*1000,70+rnd()*360,'#12356513')
for(let i=0;i<4200;i++){let x=rnd()*1920,y=rnd()*1080,r=rnd()**5;dot(x,y,.34+r*1.1,'#cde5ff'+(36+Math.floor(155*rnd())).toString(16));if(r>.96)glow(x,y,6,'#acd9ff47')}
const sky=layer(1920,1080);sky.getContext('2d',{willReadFrequently:true}).drawImage(C,0,0);c.clearRect(0,0,1920,1080)
let logo=new Image();logo.src='galaxy.png'
const xy=(j,p)=>[465+j*990+p[0]*209,474+p[1]*209]
for(let j of [0,1]){
 let [x,y]=xy(j,[0,0]);glow(x,y,285,'#174b7842')
 for(let m of [false,true]){
 let col=m?red:blue,orb=m?data.m:data.e
 line(orb.slice(750,750+(m?688:367)).map(p=>xy(j,p)),col+'ac',1.9)
 for(let i=0;i<12;i++){
 let d=(Date.UTC(2027,i,1)-base)/day
 let angle=m?(85+(d-88)*360/365+360)%360:lon(planet(d,false))
 let b=m?angle+15:angle+(lon(planet(d+31,false))-angle+360)%360/2
 function at(a,r){let t=m?data.m.slice(750,1438).reduce((p,q)=>Math.abs((lon(p)-a+540)%360-180)<Math.abs((lon(q)-a+540)%360-180)?p:q):planet(d,false)
 let R=hypot(...t)*209+r
 return [x+R*cos(a*rad),y-R*sin(a*rad)]}
 line([at(angle,-6),at(angle,7)],col,1.8)
 labels.push(at(b,m?26:-27));txt(months[i],...at(b,m?26:-27),18,col,"center",350)
 }
 }
 glow(x,y,115,'#ff9d2544');glow(x,y,44,'#ffb235ab');dot(x,y,14,'#fff4b8')
 let f=F[j];line(f.path.map(p=>xy(j,p)),ships[j]+'99',2.4,[6,6])
}
const bg=layer(1920,1080);bg.getContext('2d',{willReadFrequently:true}).drawImage(C,0,0)
C.oncontextrestored=()=>draw(time)
function craft(x,y,angle,col,scale=1){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale)
 glow(0,0,33,col+'91')
 let g=c.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#8196af');g.addColorStop(.25,'#fffffa');g.addColorStop(1,'#516375')
 c.strokeStyle='#041123';c.lineWidth=2
 for(let z of [1,-1]){c.fillStyle=col;c.beginPath();c.moveTo(-19,0);c.lineTo(-20,11*z);c.lineTo(-15,11*z);c.lineTo(-6,4*z);c.lineTo(7,4*z);c.lineTo(10,8*z);c.lineTo(14,8*z);c.lineTo(17,0);c.stroke();c.fill()}
 c.fillStyle=g;c.beginPath();c.moveTo(-19,-4.5);c.lineTo(8,-4.5);c.quadraticCurveTo(16,-4.5,23,0);c.quadraticCurveTo(16,4.5,8,4.5);c.lineTo(-19,4.5);c.closePath();c.stroke();c.fill();c.fillStyle=col;c.fillRect(-18,-4,4,8);c.restore()
}
function sat(x,y,ang=0,s=1){c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);c.fillStyle=white;c.fillRect(-4,-4,8,8);for(let j of [-1,1]){c.fillStyle='#8db9f7';c.fillRect(j*10-5,-3,10,6)}c.restore()}
function panel(j,d,t){
 let f=F[j],col=ships[j],k=d-f.start,n=f.end-f.start,u=cl(k/n),P=q=>xy(j,q),at=a=>P(point(f.path,a)),[x,y]=at(k),[x0,y0]=at(k-.5),[x1,y1]=at(k+.5)
 if(k>=0)line([...f.path.slice(0,Math.floor(n*u)+1).map(P),[x,y]],col,3.7)
 let earth=P(planet(d,false)),mars=P(planet(d,true))
 for(let [p,h] of [[earth,blue],[mars,red]]){glow(...p,30,h+'88');dot(...p,10,h);dot(p[0]-3,p[1]-3,4,'#ffffff77')}
 let ends=[at(0),at(n)]
 for(let [i,[a,b]] of ends.entries()){
 dot(a,b,6,col)
 let X=a+(j?99:-64),Y=b+(i?(j?52:-45):(j?-9:-45))
 line([[a,b],[X,Y]],col+'aa',1.5)
 dates(i?(j?Z:B):f.start,X+(j?6:-6),Y-14,22,j?'left':'right')
 }
 if(!j&&d>A){let pts=[ends[1],...data.relay.slice(0,Math.floor(d-A))].map((q,i)=>i?P(q):q)
 let a=P(point([planet(A,true),...data.relay],d-A))
 if(d>B+16){let w=smooth((d-B-16)/30)
 c.save();c.globalAlpha=w
 for(let p of [earth,mars]){line([p,a],'#bde6ff90',1.5,[5,7]);let k=(t*.75)%1;dot(mix(p[0],a[0],k),mix(p[1],a[1],k),3,white)}
 c.restore()} 
 line([...pts,a],white+'88',1.6,[4,5]);sat(...a,.3,.75);if(d>A+40)txt('SL1',a[0]+22,a[1],15,white,'left')}
 if(k>=0&&k<n){
 craft(x,y,atan2(y1-y0,x1-x0),col)
 if(!j&&t<10){line([[x,y],[x-26,y+20]],white,1);sat(x-26,y+20,.3,.65)}
 }else if(k>=n){dot(...mars,6,col);glow(...mars,20,col+'66')}
 if(!j&&d>B+5&&d<B+30){
 line([earth,mars],white+'77',1.6,[4,7]);let p=(d-B-5)/25
 dot(mix(mars[0],earth[0],p),mix(mars[1],earth[1],p),4,white)
 }
 let center=xy(j,[0,0])[0]
 txt(j?'02   /   '+n+' D':'01   /   518 D + 48 H',center,832,23,col)
}
// Equirectangular Mars texture, Solar System Scope / CC BY 4.0.
const globe=layer(320,320),gc=globe.getContext('2d',{willReadFrequently:true}),pix=gc.createImageData(320,320)
let surface=null
const tex=new Image();tex.src=marsTexture
const ready=tex.decode().then(()=>{const m=layer(2048,1024),h=m.getContext('2d',{willReadFrequently:true});h.drawImage(tex,0,0);surface=h.getImageData(0,0,2048,1024).data})
function rotation(T,d){
 // Follow the rotating planet during the high time-compression sections.
 const epoch=Math.min(B,Math.max(A,d))
 return 165*rad-(epoch-B)*tau/1.02595675+Math.max(0,19-T)*.23-Math.max(0,T-37)*.11
}
function sphere(r,T,d){
 let tilt=(36+27*smooth((T-32)/5))*rad,ct=cos(tilt),st=sin(tilt)
 let rot=rotation(T,d),ls=(lon(planet(d,1))-85)*rad,dec=Math.asin(sin(25.19*rad)*sin(ls))
 let jd=base/day+2440587.5+d,mtc=((jd-2451549.5)/1.0274912517+44796-.0009626)*tau
 let eot=(2.861*sin(2*ls)-.071*sin(4*ls)+.002*sin(6*ls)+270.3871+.524038496*(jd-2451545))*rad-ls
 let sun=pi-mtc-eot-rot,sx=sin(sun)*cos(dec),sy=st*cos(sun)*cos(dec)-ct*sin(dec),sz=ct*cos(sun)*cos(dec)+st*sin(dec)
 let real=smooth((T-19)/2)*(1-smooth((T-37)/2))
 let w=pix.data
 for(let i=0;i<102400;i++){
 let x=(i%320-159.5)/160,y=(Math.floor(i/320)-159.5)/160,q=1-x*x-y*y
 if(q<=0)continue
 let z=Math.sqrt(q),lat=z*st-y*ct,b=atan2(x,z*ct+y*st)+rot
 let idx=(Math.floor((b/tau+10.5)*2048)%2048+2048*Math.min(1023,Math.floor((.5-Math.asin(lat)/pi)*1024)))*4
 let daylight=Math.max(0,x*sx+y*sy+z*sz)
 let m=lat*sin(dec),n=Math.sqrt(1-lat*lat)*cos(dec),H=Math.acos(Math.max(-1,Math.min(1,-m/(n||1e-9))))
 let avg=(m*H+n*sin(H))*.85
 let l=.24+.88*Math.sqrt(Math.max(0,mix(avg,daylight,real)))*(.46+.54*Math.sqrt(z)),rim=42*(1-z)**5
 w[4*i]=(surface?surface[idx]:185)*l+rim;w[4*i+1]=(surface?surface[idx+1]:90)*l+rim;w[4*i+2]=(surface?surface[idx+2]:55)*l+rim;
 w[4*i+3]=255
 }
 gc.putImageData(pix,0,0)
 glow(0,0,r*1.42,'#ed704d69');c.drawImage(globe,-r,-r,2*r,2*r)
 if(T>=34){
 let b=165*rad-rot,x=r*cos(73*rad)*sin(b),y=r*(st*cos(73*rad)*cos(b)-ct*sin(73*rad))
 c.strokeStyle=yellow;c.lineWidth=2;c.beginPath();c.arc(x,y,8,0,tau);c.stroke()
 line([[x,y],[66,-118],[128,-118]],yellow,1.3);txt('KOROLEV',97,-135,16,yellow)
 if(T>=37){dot(x,y,4,yellow);for(let i=0;i<3;i++){let p=(T*.75+i/3)%1;c.globalAlpha=1-p;c.beginPath();c.arc(x,y,5+30*p,0,tau);c.stroke()}c.globalAlpha=1}
 }
}
function engine(x,y,ang,p,col,S=1){
 c.save();c.translate(x,y);c.rotate(ang);c.scale(S,S)
 if(p>0){
 let len=p*(51+3*sin(134*time)),g=c.createLinearGradient(-18,0,-18-len,0)
 g.addColorStop(0,'#ffffff');g.addColorStop(.32,'#9ddfff');g.addColorStop(1,'#507fff00')
 glow(-20,0,24*p,'#55ccffbc')
 for(let i of [-3,0,3]){
 c.fillStyle=g;c.beginPath();c.moveTo(-18,i-2);c.lineTo(-18-len,i*3-3);c.lineTo(-18-len,i*3+3);c.lineTo(-18,i+2);c.fill()
 }}
 craft(0,0,0,col);c.restore()
}
function heatChart(t){
 const x=s=>-177+s*354/400,y=q=>258-q*42
 const now=durations[0]*cl((t-19)/5)
 const coral='#ff625c',ash='#d9e3ee'
 txt('MODEL   /   PEAK HEAT FLUX   ·   kW/m²',0,130,14,white)
 line([[x(0),y(0)],[x(400),y(0)]],gray,1)
 for(let sec=0;sec<=400;sec+=100){
  line([[x(sec),164],[x(sec),258]],'#92afce42',.8)
  txt(sec+(sec===400?' s':''),x(sec),271,12,gray)
 }
 line([[x(0),y(.56693)],[x(400),y(.56693)]],blue,1.5,[4,3])
 for(const [i,curve] of [profile,unbraked].entries()){
  let end=durations[i],pts=curve.map((a,k)=>[x(k*end/500),y(a[2])]),col=i?ash:coral
  let k=now/end*500,m=point(pts,k)
  line(pts,col+'94',1.6)
  line([...pts.slice(0,Math.floor(k)+1),m],col,2.3)
  dot(...m,3,col)
  dot(...pts.reduce((a,b)=>a[1]<b[1]?a:b),3,col)
 }
 txt('NO BURN   2,024.9',-78,154,15,ash)
 txt('−72.8%',111,169,29,yellow)
 txt('PEAK FLUX',111,194,12,yellow)
 txt('RETROBURN   550.0',-88,294,16,coral);txt('EARTH   566.9',97,294,16,blue)
 
}
function center(t,d){
 if(t<10)return
 if(t<14){
 let u=(t-10)/4,h=smooth(u),spin=pi*smooth(u/.27)-pi*smooth((u-.75)/.25),fire=smooth((u-.24)/.1)*(1-smooth((u-.66)/.09))
 c.save();c.globalAlpha=smooth(u/.09)*smooth((1-u)/.1);c.translate(960,285)
 txt('STARSHIP   /   RETROBURN',0,-128,21,white)
 line([[-119,-61],[112,-61]],yellow,2);line([[102,-69],[114,-61],[102,-53]],yellow,2)
 engine(-74+116*h,15,spin,fire,yellow,2.18)
 txt('Δv  3.00 km/s',0,118,32,yellow)
 txt('V∞   8.77 → 5.78 km/s',0,169,23,white)
 c.restore();return
 }
 let focus=zoom(t),p=smooth((t-14)/2),q=xy(0,planet(d,true)),origin=[465-147*focus+(q[0]-465)*(1-.34*focus),474+(q[1]-474)*(1-.34*focus)]
 let size=mix(.093,1.12+.6*focus,p)
 c.save();c.translate(mix(origin[0],960,p),mix(origin[1],217+138*focus,p)-110*sin(pi*p));c.scale(size,size)
 let out=smooth((t-24)/2)*(1-smooth((t-33)/1)),r=108-74*out
 let x0=-120*out
 c.save();c.translate(x0,0);sphere(r,t,d);c.restore()
 function ring(rx,ry,ang,col){c.beginPath();c.ellipse(0,0,rx,ry,ang,0,tau);c.strokeStyle=col;c.lineWidth=1.6;c.stroke()}
 if(t<16){c.restore();return}
 if(t>=37){
 {
 for(let j of [0,1]){
 let a=(j?1:-1)*.46,b=t*.66+j*2.85
 ring(168,118,a,'#afdaff77');sat(168*cos(b)*cos(a)-118*sin(b)*sin(a),168*cos(b)*sin(a)+118*sin(b)*cos(a),a,.85)}
 txt('SOL  '+String(1+Math.floor((d-B)/1.02749125)).padStart(3,'0'),0,173,28,yellow)
 txt(t<44?'28.3 t  /  MODEL':'SL2  ·  SL3',0,206,17,white)
 if(t>39&&t<56){
 let p=(t-39)%1,q=t*.66
 let a=[168*cos(q)*cos(-.46)-118*sin(q)*sin(-.46),168*cos(q)*sin(-.46)+118*sin(q)*cos(-.46)]
 let b=165*rad-rotation(t,d),target=[r*cos(73*rad)*sin(b),r*(sin(63*rad)*cos(73*rad)*cos(b)-cos(63*rad)*sin(73*rad))]
 if(hypot(a[0]-target[0],a[1]-target[1])<143){line([target,a],white+'55',1.5,[3,5]);dot(mix(...[target[0],a[0]],p),mix(target[1],a[1],p),3,white)}
 }
 if(t>=37){
 let elapsed=Math.max(0,Math.floor(d)-Math.floor(B))
 txt('+'+elapsed+' EARTH DAYS',0,246,19,yellow)
 if(t<44)txt((710-Math.floor(d))+(710-Math.floor(d)===1?' DAY':' DAYS')+' TO LAUNCH 02',0,279,16,green)
 if(t>=44&&t<47)txt('LAUNCH 02   /   DEC 01',0,279,16,green)
 }
 if(t>56){let x=mix(196,111,smooth((t-56)/2));craft(x,65,pi+.35,green);txt(t<58?'5.90 km/s':'ARRIVAL 02',0,279,19,green)}
 }
 }else{
 let fly=cl((t-16)/6),curve=p=>[-187+370*p,-120-47*p+150*(p-.46)**2]
 if(t<23){line(Array.from({length:61},(_,i)=>curve(i/60)),white+'99',1.6,[5,5]);sat(...curve(fly),-.2);txt('SL1   /   500 km',0,-178,17)}
 let a=cl((t-16)/7),rx=115+46*out,ry=118-23*out
 function anomaly(u){let M=tau*cl(u),e=.8936,E=pi
 for(let i=0;i<10;i++)E-=(E-e*sin(E)-M)/(1-e*cos(E))
 return pi+E}
 let b=anomaly((d-A-.00435)/(48.4677975/24))
 const arc=v=>[x0+rx-r-7+rx*cos(v),ry*sin(v)]
 if(t<19){
 let h=smooth((t-16)/3),x=mix(-178,115*cos(pi-.92),h),y=mix(150,115*sin(pi-.92),h)
 craft(x,y,-.50-2*h,yellow,.9)
 }else if(t<24){
 let u=cl((t-19)/5),[alt,v,flux]=point(profile,u*(profile.length-1))
 let h=pi+.92*(u-1),r0=108+7*alt/125,x=r0*cos(h),y=r0*sin(h)
 let heat=cl(flux/.55)
 c.beginPath();c.arc(0,0,115,pi-.92,pi+.12);c.strokeStyle='#ff9d7166';c.lineWidth=3;c.stroke()
 glow(x,y,40*heat+.01,'#ff4913e0')
 craft(x,y,h+pi/2-.35,yellow,.84)
 txt(v.toFixed(2)+' km/s',0,89,17,white)
 }
 else if(t<34){
 let path=Array.from({length:151},(_,i)=>arc(pi+i*pi/75))
 line(path,yellow+'88',2,[5,4]);line([...path.slice(0,Math.floor((b-pi)*75/pi)+1),arc(b)],yellow,3)
 craft(...arc(b),atan2(ry*cos(b),-rx*sin(b)),yellow,.8)
 for(let j of [0,1])if(t>=26+j*.8){
 let phase=(t-26-j*.8),a0=anomaly((convert(26+j*.8,0)-A-.00435)/(48.4677975/24)),p0=arc(a0),s=cl((b-a0)/(3*pi-a0))
 let path=Array.from({length:61},(_,i)=>{let v=i/60,q=arc(a0+v*(3*pi-a0));return [q[0]-(12+j*12)*v+(j?20:-20)*sin(pi*v),q[1]+(j?30:-12)*v+(j?32:-32)*sin(pi*v)]})
 line(path,white+'9a',1.5,[4,4]);sat(...point(path,s*60),-.2,.63)
 }
 }else{let s=smooth((t-34)/3),a=165*rad-rotation(t,d),tilt=(36+27*smooth((t-32)/5))*rad
 engine(mix(-115,r*cos(73*rad)*sin(a),s),mix(0,r*(sin(tilt)*cos(73*rad)*cos(a)-cos(tilt)*sin(73*rad))-13-24*(1-smooth((t-36.4)/.6)),s),-.45-1.12*smooth((t-36)/.4),t>=36.4?.6*(1-smooth((t-36.8)/.2)):0,yellow,.8)}
 if(t<19){
 txt('ENTRY   /   125 km',0,161,18,white)
 txt('NO BURN',-9,190,15,gray,'right');txt('RETROBURN',9,190,15,yellow,'left')
 txt('10.07 km/s',-9,218,20,white,'right');txt('7.60 km/s',9,218,20,yellow,'left')
 txt('SAME EXIT SPEED   /   4.80 km/s',0,253,15,blue)
 }else if(t<24){
 heatChart(t)
 }else if(t>=34){
 txt('PEAK HEAT FLUX   /   kW/m²',0,193,15,white)
 txt('MARS  157.5',-8,222,21,'#ff625c','right',760)
 txt('EARTH  566.9',8,222,20,blue,'left')
 const v=point(descent,cl((t-34)/2.4)*500)
 txt(t<36.4?v[1].toFixed(2)+' km/s    /    '+v[0].toFixed(1)+' km':'IGNITION   /   1.99 km',0,159,18,yellow)
 }else{
 let [title,v]=t<27?['↗   57,478 km','48 h 28 min']:t<32?['SL2   +   SL3','TARGET  250 km']:['02   /   125 km','4.80 km/s']
 txt(title,0,170,21,white);txt(v,0,207,26,yellow)}
 }
 c.restore()
}
function zoom(t){return smooth((t-14)/2)*(1-smooth((t-39)/4))}
function calendar(t,quiet=false){
 let d=convert(t,0),f=zoom(t),s=1-.34*f
 c.fillStyle=dark;c.fillRect(0,0,1920,1080);c.drawImage(sky,0,0)
 for(let j=0;j<2;j++){
 let x=465+990*j
 c.save();c.translate(x+(j?147:-147)*f,474);c.scale(s,s);c.translate(-x,-474)
 c.drawImage(bg,j*960,0,960,1080,j*960,0,960,1080);panel(j,d,t);c.restore()
 }
 
 if(!quiet)center(t,d)
 if(t>3&&t<9){
 c.save();c.globalAlpha=smooth(t-3)*(1-smooth(t-8));c.translate(960,260)
 let p=smooth((t-3)/2);line([[-36,0],[25+64*p,0]],white,2);craft(-67,0,pi,yellow,1.65);sat(32+64*p,0,0,.7+1.2*p);txt('SL1   /   POWER LINK',0,64,18,white);c.restore()}
}
