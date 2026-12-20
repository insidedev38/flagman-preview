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
