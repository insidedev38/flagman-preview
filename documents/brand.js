;(()=>{
const art=document.querySelector('#brand46'),bar=document.createElement('div')
bar.id='switch45';bar.role='group';bar.setAttribute('aria-label','Варианты фона')
bar.innerHTML='<button>Панорама</button><button>Грани</button><button>Фокус</button><button></button>'
document.querySelector('.modes45>span').after(bar)
const buttons=[...bar.children],play=buttons.pop(),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches,visible=true
const names=['panorama','facets','focus']
const panels=(count)=>Array.from({length:count},(_,i)=>'<i style="--i:'+i+'"></i>').join('')
function choose(){
 const idx=Math.max(0,names.indexOf(location.hash.slice(1)))
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',idx===i))
 art.innerHTML=['<div class="panorama46">'+panels(5)+'</div>','<div class="facets46">'+panels(7)+'</div>','<div class="focus46"><i></i></div>'][idx]
}
function update(){
 art.classList.toggle('still',paused||!visible||document.hidden)
 play.setAttribute('aria-label',paused?'Включить анимацию':'Приостановить анимацию')
 play.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="'+(paused?'M5 3L17 10 5 17Z':'M5 4h3v12H5zM12 4h3v12h-3z')+'"/></svg>'
}
buttons.forEach((b,i)=>b.onclick=()=>{history.replaceState(null,'','#'+names[i]);choose()})
play.onclick=()=>{paused=!paused;update()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(art)
document.addEventListener('visibilitychange',update)
window.addEventListener('hashchange',choose)
reduce.addEventListener('change',()=>{paused=reduce.matches;update()})
choose();update()
})()
