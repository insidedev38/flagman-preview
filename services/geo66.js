;(()=>{
 const el=document.querySelector('.survey66')
 const motion=matchMedia('(prefers-reduced-motion:reduce)')
 let visible=false
 function sync(){el.classList.toggle('moving66',visible&&!document.hidden&&!motion.matches)}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(el)
 document.addEventListener('visibilitychange',sync)
 motion.addEventListener('change',sync)
})()
