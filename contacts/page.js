;(()=>{
const c=window.flagman48,q=s=>document.querySelector('.contacts48 '+s)
const address=[c.region,'г. '+c.city,c.street,c.room].join(', ')
const point=c.coordinates?.join(',')||[c.region,c.city,c.street].join(', ')
const map='https://yandex.ru/maps/',route=map+'?rtext=~'+encodeURIComponent(point)+'&rtt=auto'
const live=q('.live48')
document.querySelectorAll('.addr48').forEach(el=>el.textContent=address)
document.querySelectorAll('a.route48').forEach(a=>a.href=route)
q('.hours48').textContent=c.hours
const clock=()=>{q('.clock48 time').textContent=new Date().toLocaleTimeString('ru-RU',{timeZone:'Asia/Irkutsk',hour:'2-digit',minute:'2-digit',second:'2-digit'})}
clock();setInterval(clock,1000)
q('.clock48').firstChild.textContent=c.city+' '
q('.hint48').hidden=!!c.coordinates
const contour=document.querySelector('footer .art22').cloneNode(true)
q('.mast41').prepend(contour)
new IntersectionObserver(([e])=>contour.classList.toggle('view22',e.isIntersecting)).observe(contour)
const data=window.angarsk50
const anchor=c.coordinates?[...c.coordinates].reverse():data.find(([k,n])=>k==='place'&&n==='252-й квартал')[2]
const canvas=q('.labels50'),ctx=canvas.getContext('2d'),host=q('#atlas50'),pin=q('.pin50'),popup=q('.popup50')
const [plus,minus,reset]=live.querySelectorAll('.tools50 button')
const homeZoom=()=>host.clientWidth<470?14.4:14.5
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const groups=[
 ['block','#143e40'],['park','#17554c'],['water','#59b8ac'],['building','#397372'],
 ['trail','#315a5c',1],['rail','#688686',1.3],['lane','#507979',1.8],['street','#679493',3.4],['artery','#97bdb0',5.5]
]
const grouped=groups.map(([k])=>data.filter(([type])=>type===k))
const labels=data.filter(([k,n])=>n&&n!=='252-й квартал'&&['place','stop','street','artery','building'].includes(k))
function render(project,z,plain=false){
 const w=host.clientWidth,h=host.clientHeight,r=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r)){canvas.width=Math.round(w*r);canvas.height=Math.round(h*r)}
 ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h)
 if(plain)groups.forEach(([kind,color,width],i)=>{
  ctx.lineWidth=width?width*2**((z-16)*.6):.7;ctx.strokeStyle=width?color:'#528888';ctx.fillStyle=color
  ctx.beginPath()
  for(const [,,path] of grouped[i])path.forEach((v,j)=>{const a=project(v);if(j)ctx.lineTo(a.x,a.y);else ctx.moveTo(a.x,a.y)})
  if(!width)ctx.fill()
  if(width||kind==='building')ctx.stroke()
 })
 const p=project(anchor)
 pin.style.left=p.x+'px';pin.style.top=p.y+'px'
 const seen=new Set()
 const occupied=[[p.x-60,p.y-63,p.x+60,p.y+40],[w-62,0,w,162]]
 function label(text,x,y,size,color,angle=0){
  if(seen.has(text)||x<8||x>w-8||y<12||y>h-22)return
  ctx.font='550 '+size+'px Manrope, sans-serif'
  const half=ctx.measureText(text).width/2+6
  const dx=half*Math.abs(Math.cos(angle)),dy=half*Math.abs(Math.sin(angle))+10
  if(x<dx||x+dx>w||occupied.some(([l,t,r,b])=>x+dx>l&&x-dx<r&&y+dy>t&&y-dy<b))return
  seen.add(text);occupied.push([x-dx,y-dy,x+dx,y+dy])
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.strokeStyle='#0c3033';ctx.lineWidth=3.6;ctx.lineJoin='round';ctx.strokeText(text,0,0)
  ctx.fillStyle=color;ctx.fillText(text,0,0);ctx.restore()
 }
 for(const [k,n,path] of labels){
  if(k==='place'||k==='stop'){
   const a=project(path)
   if(k==='place')label(n.toUpperCase(),a.x,a.y,13,'#c7e9d8')
   else if(z>14.1)label(n,a.x,a.y,11,'#9bccc4')
  }else if(k==='building'){
   if(z<14.9)continue
   const pts=path.slice(1).map(project),x=pts.reduce((s,p)=>s+p.x,0)/pts.length,y=pts.reduce((s,p)=>s+p.y,0)/pts.length
   label(n,x,y,11,'#cbebe0')
  }else{
   const pts=path.map(project)
   for(let j=1;j<pts.length;j++){
    const a=pts[j-1],b=pts[j],angle=Math.atan((b.y-a.y)/(b.x-a.x))
    if(Math.hypot(a.x-b.x,a.y-b.y)>90)label(n.replace('улица ','ул. '),(a.x+b.x)/2,(a.y+b.y)/2,12,'#dcf7e9',angle)
   }
  }
 }
}
function toggle(on){
 popup.hidden=!on;pin.setAttribute('aria-expanded',on)
 if(on)popup.querySelector('button').focus({preventScroll:true})
}
if(c.coordinates)popup.querySelector('small').hidden=true
pin.onclick=()=>toggle(popup.hidden)
popup.querySelector('button').onclick=()=>{toggle(false);pin.focus({preventScroll:true})}
document.addEventListener('pointerdown',e=>{if(!popup.contains(e.target)&&!pin.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!popup.hidden){toggle(false);pin.focus({preventScroll:true})}})
const minZoom=13.7,maxZoom=18
const touchMap=matchMedia('(pointer:coarse)').matches
function start(){
 const features=groups.flatMap(([k,,width],i)=>grouped[i].map(([,,path])=>({type:'Feature',properties:{kind:k},geometry:{type:width?'LineString':'Polygon',coordinates:width?path:[path]}})))
 const layers=groups.map(([k,color,width])=>({id:k,type:width?'line':'fill',source:'local',filter:['==','kind',k],paint:width?{'line-color':color,'line-width':['interpolate',['exponential',1.55],['zoom'],14,width*.45,18,width*2.35]}:{'fill-color':color,'fill-outline-color':k==='building'?'#598986':color}}))
 const gl=new maplibregl.Map({container:host,cooperativeGestures:touchMap,
 locale:{'CooperativeGesturesHandler.MobileHelpText':'Перемещайте карту двумя пальцами'},
 center:anchor,zoom:homeZoom(),minZoom,maxZoom,maxBounds:[[103.821,52.47],[103.876,52.503]],dragRotate:false,pitchWithRotate:false,touchPitch:false,scrollZoom:false,attributionControl:false,renderWorldCopies:false,style:{version:8,sources:{local:{type:'geojson',data:{type:'FeatureCollection',features}}},layers:[{id:'base',type:'background',paint:{'background-color':'#0e3639'}},...layers]}})
 gl.touchZoomRotate.disableRotation()
 const draw=()=>render(p=>gl.project(p),gl.getZoom())
 gl.on('move',draw);gl.on('resize',draw);gl.on('load',draw);draw()
 host.addEventListener('click',()=>{gl.scrollZoom.enable();host.setAttribute('data-lenis-prevent-wheel','')})
 host.addEventListener('mouseleave',()=>{gl.scrollZoom.disable();host.removeAttribute('data-lenis-prevent-wheel')})
 plus.onclick=()=>gl.zoomIn();minus.onclick=()=>gl.zoomOut()
 reset.onclick=()=>gl.easeTo({center:anchor,zoom:homeZoom(),duration:motion.matches?0:680})
}
function fallback(){
 const flat=document.createElement('canvas')
 host.replaceChildren(flat)
 flat.style.cssText='width:100%;height:100%;touch-action:pan-y'
 let zoom=homeZoom(),center=anchor.slice(),drag,enabled=false
 const scale=()=>512*2**zoom/360
 const cos=Math.cos(anchor[1]*Math.PI/180)
 const draw=()=>{
  const s=scale()
  center[0]=Math.max(103.82+host.clientWidth/2/s,Math.min(103.877-host.clientWidth/2/s,center[0]))
  center[1]=Math.max(52.469+host.clientHeight/2/s*cos,Math.min(52.504-host.clientHeight/2/s*cos,center[1]))
  render(([x,y])=>({x:(x-center[0])*s+host.clientWidth/2,y:(center[1]-y)*s/cos+host.clientHeight/2}),zoom,true)
 }
 const change=d=>{zoom=Math.min(maxZoom,Math.max(minZoom,zoom+d));draw()}
 plus.onclick=()=>change(1);minus.onclick=()=>change(-1)
 reset.onclick=()=>{center=anchor.slice();zoom=homeZoom();draw()}
 flat.onclick=()=>{if(touchMap)return;enabled=true;flat.setAttribute('data-lenis-prevent-wheel','');flat.style.touchAction='none'}
 flat.onmouseleave=()=>{enabled=false;flat.removeAttribute('data-lenis-prevent-wheel')}
 flat.onwheel=e=>{if(enabled){e.preventDefault();change(-Math.sign(e.deltaY)*.25)}}
 flat.onpointerdown=e=>{if(e.pointerType==="touch")return;flat.setPointerCapture(e.pointerId);drag=e}
 flat.onpointermove=e=>{if(drag){center[0]-=(e.clientX-drag.clientX)/scale();center[1]+=(e.clientY-drag.clientY)/scale()*cos;drag=e;draw()}}
 flat.onlostpointercapture=()=>drag=null
 let pair=null
 const midpoint=e=>e.touches.length===2?[(e.touches[0].clientX+e.touches[1].clientX)/2,(e.touches[0].clientY+e.touches[1].clientY)/2]:null
 flat.addEventListener('touchstart',e=>{pair=midpoint(e)},{passive:true})
 flat.addEventListener('touchmove',e=>{
  const next=midpoint(e)
  if(!next||!pair)return
  if(e.cancelable)e.preventDefault()
  center[0]-=(next[0]-pair[0])/scale()
  center[1]+=(next[1]-pair[1])/scale()*cos
  pair=next
  draw()
 },{passive:false})
 for(const event of ['touchend','touchcancel'])flat.addEventListener(event,()=>{pair=null},{passive:true})
 new ResizeObserver(draw).observe(host);draw()
}
const credit=q('.credit50'),infoButton=credit.querySelector('button')
function creditVisible(on){
 credit.classList.toggle('compact50',!on)
 infoButton.setAttribute('aria-expanded',on)
}
infoButton.onclick=()=>creditVisible(credit.classList.contains('compact50'))
let waitCredit
const watchCredit=new IntersectionObserver(([e])=>{
 clearTimeout(waitCredit)
 if(e.intersectionRatio>.95)waitCredit=setTimeout(()=>{
  if(!credit.matches(':hover,:focus-within'))creditVisible(false)
  watchCredit.disconnect()
 },5200)
},{threshold:[0,.96,1]})
watchCredit.observe(credit)
try{start()}catch(e){fallback()}
})()
