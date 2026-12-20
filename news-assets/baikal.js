;(()=>{
 const coast=document.querySelector('.coast41')
 if(!coast)return
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=false
 const update=()=>coast.classList.toggle('flowing51',visible&&!document.hidden&&!reduce.matches)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(coast)
 document.addEventListener('visibilitychange',update)
 reduce.addEventListener('change',update)
})()
