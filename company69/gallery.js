;(()=>{
 const rail=document.getElementById('company69')
 const cards=[...rail.children],count=cards.length
 const counter=document.querySelector('.controls69 output')
 const pad=n=>String(n).padStart(2,'0')
 const wrap=i=>(i%count+count)%count
 // Keep a full cycle on either side for native touch scrolling.
 function copy(card){
  const clone=card.cloneNode(true)
  clone.querySelector('button').onclick=()=>card.querySelector('button').click()
  return clone
 }
 rail.prepend(...cards.map(copy))
 rail.append(...cards.map(copy))
 const slides=[...rail.children],links=slides.map(el=>el.querySelector('button'))
 let step,index=count,target=null,timer,dragging=false,visible
 function update(){
  index=Math.round(rail.scrollLeft/step)
  const text=pad(wrap(index)+1)+' / '+pad(count)
  if(counter.value!==text)counter.value=text
  links.forEach((link,i)=>link.tabIndex=i>=index&&i<index+visible?0:-1)
 }
 function place(i){
  rail.scrollTo({left:step*i,behavior:'instant'})
  update()
 }
 function settle(){
  if(dragging)return
  target=null
  update()
  const middle=count+wrap(index)
  if(middle===index)return
  const focused=links.indexOf(document.activeElement)
  const shift=middle-index
  place(middle)
  if(focused>=0)links[focused+shift]?.focus({preventScroll:true})
 }
 function measure(){
  const current=count+wrap(index)
  step=slides[1].getBoundingClientRect().left-slides[0].getBoundingClientRect().left
  visible=Math.floor(rail.clientWidth/step)
  target=null
  place(current)
 }
 function move(dir){
  if(target===null)settle()
  target=(target??index)+dir
  if(target<1||target>slides.length-visible-2){
   const shift=target<1?count:-count
   place(index+shift)
   target+=shift
  }
  rail.scrollTo({left:step*target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 document.querySelectorAll('.controls69 button').forEach((b,i)=>b.onclick=()=>move(i?1:-1))
 function schedule(){clearTimeout(timer);timer=setTimeout(settle,150)}
 rail.addEventListener('scroll',()=>{update();schedule()},{passive:true})
 rail.addEventListener('touchstart',()=>{target=null;dragging=true},{passive:true})
 for(const name of ['touchend','touchcancel'])rail.addEventListener(name,()=>{dragging=false;schedule()},{passive:true})
 rail.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  const i=links.indexOf(e.target.closest('button'))
  if(i<0)return
  const j=i+(e.key==='ArrowRight'?1:-1)
  if(j<index||j>=index+visible)place(j<index?j:j-visible+1)
  links[j]?.focus({preventScroll:true})
 })
 measure()
 new ResizeObserver(measure).observe(rail)
})()
