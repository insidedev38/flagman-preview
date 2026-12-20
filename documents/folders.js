;(()=>{
const grid=document.querySelector('.shelf44'),items=[...grid.children], buttons=[...document.querySelectorAll('.modes45 > [aria-label="Вид каталога"] button')]
document.querySelector('.modes45 sup').textContent=String(items.length).padStart(2,'0')
for(const [i,card] of items.entries()){
 const paper=card.querySelector('.paper44')
 const sheet=paper.querySelector('img')
 const stack=document.createElement('span')
 stack.className='stack45'
 for(const src of card.dataset.pages.split(' ').slice(1,3).reverse()){
  const page=new Image();page.loading='lazy';page.alt='';page.src=src;stack.append(page)
 }
 stack.append(sheet)
 const front=document.createElement('span')
 front.className='front45'
 const lines=Array.from({length:34},(_,n)=>'<path d="M-5 '+(42+n*2.7)+' C114 '+(96+n*1.6)+' 144 '+(-48+3.8*n)+' 324 '+(46+n*.72)+'"/>').join('')
 front.innerHTML='<svg viewBox="0 0 320 120" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".7">'+lines+'</svg>'
 const meta=document.createElement('span')
 meta.className='meta45'
 meta.append(paper.querySelector('span'),paper.querySelector('small'))
 paper.append(stack,front,meta)
}
buttons.forEach((b,i)=>b.onclick=()=>{
 if(b.ariaPressed==='true')return
 buttons.forEach(el=>el.setAttribute('aria-pressed',el===b))
 grid.classList.toggle('list45',!!i)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 items.forEach((el,k)=>el.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:320,delay:k*32,fill:'backwards'}))
})
})()
