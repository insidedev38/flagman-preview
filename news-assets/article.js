;(()=>{
 const rail=document.querySelector('.rail41'), prose=document.querySelector('.prose41')
 const percent=rail.querySelector('output'),track=document.querySelector('.related41 .grid41')
 const [prev,next]=document.querySelectorAll('.controls42 button')
 const count=document.querySelector('.controls42 span')
 const cards=[...track.children], reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0,last=-1
 function read(){
   frame=0
   const box=prose.getBoundingClientRect()
   const value=Math.round(100*Math.max(0,Math.min(1,(innerHeight*.45-box.top)/Math.max(1,box.height-innerHeight*.37))))
   if(value===last)return
   last=value
   percent.textContent=value+'%'
   rail.style.setProperty('--read',value+'%')
 }
 function tick(){if(!frame)frame=requestAnimationFrame(read)}
 addEventListener('scroll',tick,{passive:true})
 const step=()=>cards[1].offsetLeft-cards[0].offsetLeft
 function update(){
   const width=step()
   if(!width)return
   const first=Math.round(track.scrollLeft/width), end=Math.min(cards.length,first+Math.round(track.clientWidth/width))
   prev.disabled=first===0
   next.disabled=end===cards.length
   count.textContent=(first+1)+(end>first+1?'–'+end:'')+' / '+cards.length
 }
 function move(dir){
   track.scrollBy({left:dir*step(),behavior:reduce.matches?'instant':'smooth'})
 }
 prev.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 track.addEventListener('scroll',update,{passive:true})
 track.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   const dir=e.key==='ArrowRight'?1:-1
   const card=e.target.closest('.card41')
   if(card)cards[cards.indexOf(card)+dir]?.focus()
   else move(dir)
 })
 addEventListener('resize',()=>{update();tick()})
 addEventListener('pageshow',()=>{update();tick()})
 update();read()
})()
