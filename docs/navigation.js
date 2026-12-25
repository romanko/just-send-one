// HTML-only chapter picker. Its content is outside the video canvas.
const picker=document.createElement('dialog')
picker.setAttribute('aria-label','Розділи відео')
document.body.append(picker)
const stamp=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0')
picker.innerHTML='<header>JUST SEND ONE   /   Розділи <small>M · Esc</small></header><nav></nav><footer><output></output><input aria-label="Секунда відео" type="range" min="0" max="195" step=".1"><button>▶ Дивитися</button></footer>'
let prior=false
const range=picker.querySelector('input'),clock=picker.querySelector('output')
const items=chapters.map(([at,title],i)=>{
 let item=document.createElement('button')
 item.innerHTML='<span>'+stamp(at)+'</span>'+title
 item.onclick=()=>{seek(at);prior=false;picker.close();pause()}
 picker.querySelector('nav').append(item)
 return item
})
function syncPicker(){
 clock.textContent=stamp(time);range.value=time
 items.forEach((el,i)=>el.classList.toggle('now',time>=chapters[i][0]&&time<(chapters[i+1]?.[0]??196)))
}
function choose(){
 if(picker.open){picker.close();return}
 prior=play;play=false;syncPicker();picker.showModal()
}
range.oninput=()=>{seek(Number(range.value));syncPicker()}
picker.querySelector('footer button').onclick=()=>{prior=false;picker.close();pause()}
picker.onclose=()=>{if(prior)play=true}
addEventListener('keydown',e=>{
 if(e.code==='KeyM'){e.preventDefault();e.stopImmediatePropagation();choose()}
 else if(picker.open)e.stopImmediatePropagation()
},true)
C.addEventListener('contextmenu',e=>{e.preventDefault();if(!document.fullscreenElement)choose()})
