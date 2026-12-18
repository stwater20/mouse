const $ = s=>document.querySelector(s)
const stage=$('main'),mouse=$('#mouse'),plug=$('#receiver'),pad=$('#pad')
const compact=matchMedia('(max-aspect-ratio:9/10)')
const mobile=[[18,30],[35,52],[50,27],[67,52],[82,31]]
let active=null, choosing=false, drag=null
const items=toys.map(([name,x,y,a,svg],i)=>{
  const el=document.createElement('button')
  el.className='toy'
  el.setAttribute('aria-label',name)
  el.style.setProperty('--angle',a+'deg')
  el.innerHTML='<svg viewBox="0 0 150 150">'+svg+'</svg>'
  el.onclick=()=>{if(choosing) connect(el)}
  $('#world').append(el)
  return el
})
function place(el,x,y){
  el.style.left=x+'px'
  el.style.top=y+'px'
}
function center(el){
  const r=el.getBoundingClientRect()
  return [r.left+r.width/2,r.top+r.height/2-stage.offsetTop]
}
function dock(){
  const [x,y]=center(active||$('#socket'))
  place(plug,x,active?Math.max(plug.offsetHeight/2,y-active.offsetHeight*.48):y)
}
function connect(el){
  active=el
  choosing=false
  stage.classList.remove('choosing')
  stage.classList.toggle('connected',!!el)
  items.forEach(t=>{
    t.classList.toggle('active',t===el)
    t.classList.remove('over')
    t.style.zIndex=t===el?4:2
  })
  $('#hint').hidden=!!el
  $('#state').textContent=el?'已連線 · '+el.ariaLabel:'尚未連線'
  $('#guide').textContent=el?'拖動滑鼠，移動'+el.ariaLabel:'把藍牙接收器插到任一物件上'
  dock()
}
function layout(){
  drag=null
  items.forEach((el,i)=>{
    const [x,y]=i>=toys.length?[50,45]:compact.matches?mobile[i]:toys[i].slice(1,3)
    place(el,stage.clientWidth*x/100,stage.clientHeight*y/100)
  })
  connect(null)
}
function select(){
  if(choosing)return connect(active)
  choosing=true
  stage.classList.add('choosing')
  $('#hint').hidden=true
  $('#guide').textContent='選一個物件，插上接收器'
}
const bound=(v,r,max)=>Math.max(r,Math.min(max-r,v))
function move(dx,dy){
  if(!active)return
  const [x,y]=center(active),r=active.offsetWidth/2
  place(active,bound(x+dx,r,stage.clientWidth),bound(y+dy,r,stage.clientHeight))
  dock()
}
function targetAt(x,y){
  return items.filter(t=>{
    const [a,b]=center(t)
    return Math.abs(a-x)<t.offsetWidth*.6 && Math.abs(b-y)<t.offsetHeight*.65
  }).sort((a,b)=>{
    const distance=t=>Math.hypot(center(t)[0]-x,center(t)[1]-y)
    return distance(a)-distance(b)
  })[0]
}
for(const el of [plug,mouse]){
  el.onpointerdown=e=>{
    if(drag||e.button!==0)return
    el.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,origin:center(el),dx:0,dy:0}
    mouse.style.transition='none'
  }
  el.onpointermove=e=>{
    if(e.pointerId!==drag?.id)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!drag.moved && Math.hypot(dx,dy)<4)return
    drag.moved=true
    if(el===plug){
      if(!choosing)select()
      const x=drag.origin[0]+dx,y=drag.origin[1]+dy
      place(plug,x,y)
      drag.target=targetAt(e.clientX,e.clientY-stage.offsetTop)||targetAt(x,y)
      items.forEach(t=>t.classList.toggle('over',t===drag.target))
    }else{
      const w=pad.clientWidth,h=pad.clientHeight
      place(mouse,bound(w/2+dx,mouse.offsetWidth/2,w),bound(h/2+dy,mouse.offsetHeight/2,h))
      move((dx-drag.dx)*1.3,(dy-drag.dy)*1.3)
      drag.dx=dx
      drag.dy=dy
    }
  }
  el.onlostpointercapture=e=>{
    if(e.pointerId!==drag?.id)return
    if(el===plug){
      if(drag.moved)connect(drag.target||null)
      else select()
    }else{
      mouse.style.transition='left .18s,top .18s'
      mouse.style.left=mouse.style.top='50%'
      if(!active&&!choosing)select()
    }
    drag=null
  }
}
plug.ondblclick=()=>connect(null)
plug.onclick=e=>{if(!e.detail)select()}
mouse.onclick=e=>{if(!e.detail&&!active)select()}
const dialog=$('dialog')
$('#help').onclick=()=>dialog.showModal()
$('#close').onclick=()=>dialog.close()
$('#reset').onclick=reset
window.onkeydown=e=>{
  if(document.querySelector("dialog[open]")||drag)return
  if(e.key==='Escape')connect(null)
  const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(dir && active){e.preventDefault();move(dir[0]*10,dir[1]*10)}
}
window.onresize=layout
reset()

function reset(){
  for(const el of items.splice(toys.length)){
    URL.revokeObjectURL(el.firstChild.src)
    el.remove()
  }
  layout()
}
const file=$('#file')
$('#add').onclick=()=>file.click()
file.onchange=()=>{
  const source=file.files[0]
  if(!source)return
  file.value=''
  addImage(source)
}
function addImage(source){
  const img=new Image()
  img.onload=()=>{
    const el=document.createElement('button')
    el.className='toy'
    el.ariaLabel='圖片 '+(items.length-toys.length+1)
    el.append(img)
    el.onclick=()=>{if(choosing)connect(el)}
    $('#world').append(el)
    items.push(el)
    place(el,stage.clientWidth*.5,stage.clientHeight*.48)
    connect(el)
  }
  img.onerror=()=>{
    URL.revokeObjectURL(img.src)
    alert('讀不到圖片，請改用 PNG、JPEG、WebP 或 GIF。')
  }
  img.src=URL.createObjectURL(source)
}

const studio=$('#studio'),video=$('video'),snap=$('#snap')
let session=0
function stopCamera(){
  session++
  video.srcObject?.getTracks().forEach(track=>track.stop())
  video.srcObject=null
  video.hidden=true
  snap.disabled=true
}
$('#camera').onclick=async()=>{
  const id=++session
  studio.showModal()
  $('#notice').textContent='請允許相機權限，照片只在本機處理。'
  try{
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
    if(id!==session||!studio.open){
      stream.getTracks().forEach(track=>track.stop())
      return
    }
    video.srcObject=stream
    video.hidden=false
    await video.play()
    if(id!==session)return
    snap.disabled=false
    $('#notice').textContent='對準物件，拍完就能用滑鼠移動整張照片。'
  }catch{
    if(id!==session)return
    stopCamera()
    $('#notice').textContent='無法開啟相機。請檢查相機權限，或直接選圖片。'
  }
}
studio.onclose=stopCamera
$('#cancel').onclick=()=>studio.close()
$('#fallback').onclick=()=>{studio.close();file.click()}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&studio.open)studio.close()
})
window.addEventListener('pagehide',stopCamera)
snap.onclick=()=>{
  const canvas=document.createElement('canvas')
  const size=Math.min(video.videoWidth,video.videoHeight)
  if(!size)return
  canvas.width=canvas.height=Math.min(size,1024)
  canvas.getContext('2d').drawImage(video,(video.videoWidth-size)/2,(video.videoHeight-size)/2,size,size,0,0,canvas.width,canvas.height)
  studio.close()
  canvas.toBlob(blob=>{if(blob)addImage(blob)},'image/jpeg',.92)
}
