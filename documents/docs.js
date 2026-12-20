;(()=>{
const m=document.querySelector('#viewer44'),q=s=>m.querySelector(s)
const box=q('.canvas44'),img=q('img'),turn=q('.turn44')
const [close,prev,next,minus,plus]=m.querySelectorAll('button')
let pages=[],index=0,zoom=1,start,focus
function scale(z){
 zoom=Math.min(3,Math.max(1,z))
 const fit=Math.min(box.clientHeight,box.clientWidth*img.naturalHeight/(img.naturalWidth||1))||box.clientHeight
 box.style.setProperty('--height',fit*zoom+'px')
 box.classList.toggle('enlarged',zoom>1)
 minus.disabled=zoom===1;plus.disabled=zoom===3
}
function show(i){
 if(i<0||i>=pages.length)return
 index=i
 prev.disabled=i===0;next.disabled=i===pages.length-1
 turn.hidden=pages.length===1
 q('.turn44 span').textContent=(i+1)+' / '+pages.length
 img.alt=q('h2').textContent+', страница '+(i+1)
 img.onload=()=>{scale(1);box.scrollTo(0,0)}
 img.src=pages[i]
}
document.querySelectorAll('.doc44').forEach(card=>{
 const link=card.querySelector('a')
 const file=link.getAttribute('href')
 link.download=file.split('/').pop()
 if(location.protocol==='file:'&&window.files44?.[file]){
  const [type,data]=window.files44[file]
  const bytes=Uint8Array.from(atob(data),ch=>ch.charCodeAt(0))
  link.href=URL.createObjectURL(new Blob([bytes],{type}))
 }
 card.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
  focus=card.querySelector('.view44')
  pages=card.dataset.pages.split(' ')
  q('h2').textContent=card.querySelector('h2').textContent
  q('a').href=link.href;q('a').download=link.download
  m.showModal();show(0)
 })
})
prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1)
minus.onclick=()=>scale(zoom-.5);plus.onclick=()=>scale(zoom+.5)
close.onclick=()=>m.close()
m.onclose=()=>focus?.focus({preventScroll:true})
m.onclick=e=>{if(e.target===m)m.close()}
m.onkeydown=e=>{
 e.stopPropagation()
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
}
box.addEventListener('touchstart',e=>{start=e.touches.length===1&&zoom===1?e.touches[0]:null},{passive:true})
box.addEventListener('touchend',e=>{
 if(!start||e.touches.length)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)show(index+(dx<0?1:-1))
 start=null
},{passive:true})
window.addEventListener('resize',()=>{if(m.open)scale(zoom)})
})()

;(()=>{
 const art=document.querySelector('#brand46 > .facets46')
 if(!art)return
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=true
 function sync(){art.parentElement.classList.toggle('still',reduce.matches||!visible||document.hidden)}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(art)
 document.addEventListener('visibilitychange',sync)
 reduce.addEventListener('change',sync)
 sync()
})()
