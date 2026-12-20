;(()=>{
const main=document.querySelector('.geo63')
document.querySelector('.vg-nl[aria-controls="vg-mega"]')?.setAttribute('aria-current','page')
const layers=main.querySelectorAll('.layers63 button')
layers.forEach((b,i)=>b.onclick=()=>{
 const enabled=b.getAttribute('aria-pressed')!=='true'
 b.setAttribute('aria-pressed',enabled)
 main.querySelector(i?'.pipes63':'.relief63').style.opacity=enabled?(i?1:.8):0
})
const vista=main.querySelector('.vista63')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
if(vista){
 const links=[...main.querySelectorAll('.body63 aside a')]
 const sections=links.map(a=>main.querySelector(a.hash))
 let frame
 function update(){
  frame=0
  const y=Math.max(0,scrollY)
  const amount=reduce.matches?0:Math.min(y*.24,innerWidth<=700?65:120,vista.offsetHeight*.14)
  vista.style.transform='translate3d(0,'+amount+'px,0)'
  main.querySelector('.ruler63').style.setProperty('--tick',35+amount*.42+'%')
  const current=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.38).pop()
  links.forEach((a,i)=>{if(sections[i]===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 reduce.addEventListener('change',schedule)
 update()
}
if(!reduce.matches){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 io.unobserve(e.target)
 e.target.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'none'}],{duration:680,easing:'cubic-bezier(.15,.7,.25,1)'})
 }),{threshold:.04})
 main.querySelectorAll('.body63 section,.trail63 article').forEach(el=>io.observe(el))
}
})()
