;(()=>{
const works=document.querySelector('#works57')
const rows=[...works.querySelectorAll('article')]
const photos=[...works.querySelectorAll('figure img')]
document.querySelector('.vg-nl[aria-controls="vg-mega"]')?.setAttribute('aria-current','page')
document.querySelector('.all57').onclick=()=>window.glide36(works.getBoundingClientRect().top+scrollY-80)
function select(index,scroll){
 rows.forEach((row,i)=>{
  const on=index===i
  row.querySelector('.toggle57').setAttribute('aria-expanded',on)
  row.querySelector('.panel57').inert=!on
  if(index>=0)photos[i].setAttribute('aria-hidden',!on)
 })
 if(scroll){
  const mobile=matchMedia('(max-width:820px)').matches
  if(mobile){
   const above=rows.slice(0,index).reduce((h,r)=>h+r.querySelector('h3').offsetHeight+1,0)
   window.glide36(works.querySelector('.list57').getBoundingClientRect().top+scrollY+above-86)
  }else window.glide36(works.getBoundingClientRect().top+scrollY-78)
 }
}
rows.forEach((row,i)=>{
 const toggle=row.querySelector('.toggle57')
 toggle.onclick=()=>{
  const index=toggle.getAttribute('aria-expanded')==='true'?-1:i
  history.replaceState(null,'',index<0?'#works57':'#'+row.dataset.key)
  select(index,index>=0&&innerWidth<=820)
 }
})
function fromHash(){
 const index=rows.findIndex(row=>'#'+row.dataset.key===location.hash)
 if(index<0)return
 document.querySelector('.vg-mm.is-open [aria-label="Закрыть меню"]')?.click()
 document.querySelector('.vg-dim')?.click()
 select(index,true)
}
addEventListener('hashchange',fromHash)
addEventListener('load',fromHash)
})()
;(()=>{
 const hero=document.querySelector('.direction57 .mast41')
 const cover=hero.querySelector('.cover59')
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 const narrow=matchMedia('(max-width: 700px)')
 let frame=0,visible=false,last=0
 function paint(){
  frame=0
  const {top,height}=hero.getBoundingClientRect()
  const distance=Math.max(0,Math.min(scrollY,-top))
  const offset=still.matches?0:Math.round(Math.min(distance*.24,height*.14,narrow.matches?65:120))
  if(offset===last)return
  last=offset
  cover.style.setProperty('--shift59',offset+'px')
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
 function sync(){
  if(visible&&!still.matches)addEventListener('scroll',schedule,{passive:true})
  else removeEventListener('scroll',schedule)
  schedule()
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{rootMargin:'120px'}).observe(hero)
 still.addEventListener('change',sync)
 addEventListener('pageshow',schedule)
 addEventListener('resize',schedule)
})()
