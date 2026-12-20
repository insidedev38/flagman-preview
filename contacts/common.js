;(()=>{
const c=window.flagman48={
 phone:'+7 (914) 938-15-99', email:'nikola-flagman@yandex.ru',
 city:'Ангарск',region:'Иркутская область',street:'252-й квартал, стр. 24/2',room:'помещение 1',zip:'665801',
 hours:'Пн–Пт, 10:00–18:00',telegram:'',max:'',coordinates:null
}
const prefix=document.currentScript.getAttribute('src').split('contacts/common.js')[0]
const active=document.querySelector('.contacts48')
const tel='tel:+'+c.phone.replace(/\D/g,'')
document.querySelectorAll('.vg-nl,.vg-mm-l,footer nav a').forEach(a=>{
 if(a.textContent.replace(/^\s*0\d/,'').trim()!=='Контакты')return
 a.onclick=null;a.href=prefix+'Контакты.html'
 if(active)a.setAttribute('aria-current','page')
})
document.querySelectorAll('a[href^="tel:"],.phone48').forEach(a=>{
 a.href=tel
 if(a.classList.contains('vg-ib')){a.setAttribute('aria-label','Позвонить: '+c.phone);return}
 const text=a.querySelector('[data-t]')||a.querySelector('.stroke11')||a
 if(!a.textContent.trim()||a.textContent.trim().startsWith('+7')){
 if(a.textContent.trim()!==c.phone)text.textContent=c.phone
 if(text.dataset.t)text.dataset.t=c.phone
 }
})
document.querySelectorAll('a[href^="mailto:"],.email48').forEach(a=>{
 a.href='mailto:'+c.email
 const text=a.querySelector('[data-t]')||a.querySelector('.stroke11')||a
 text.textContent=c.email
 if(text.dataset.t)text.dataset.t=c.email
})
const office=document.querySelector('footer .office'),social=office?.querySelector('.social')
if(social){
 office.replaceChildren('г. '+c.city,document.createElement('br'),c.street+', '+c.room,document.createElement('br'),c.hours,social)
 const box=document.querySelector('.mess48')
 if(box)for(const link of social.querySelectorAll('a')){
 const a=link.cloneNode(true);a.onclick=link.onclick;box.append(a)
 }
}
document.querySelectorAll('.vg-tl,footer .social a,.mess48 a,.vg-mm a').forEach(a=>{
 const name=a.textContent.trim().toLowerCase()
 if(!['telegram','max'].includes(name)||!c[name])return
 a.href=c[name];a.onclick=null;a.target='_blank';a.rel='noopener'
})
})()
;(()=>{
const local=document.querySelector('footer .local')
if(local)for(const n of local.childNodes)if(n.nodeType===3&&n.data.includes('Иркутск'))n.data=window.flagman48.city+' '
})()
;(()=>{
 const prefix=document.currentScript.getAttribute('src').split('contacts/common.js')[0]
 const url=prefix+'Услуги компании.html'
 const target=document.querySelector('.vg-nl[aria-controls="vg-mega"]')
 const catalog=document.querySelector('.services51')
 for(const a of document.querySelectorAll('footer nav a,.sCrumb a')){
  if(a.textContent.trim()!=='Услуги компании')continue
  a.onclick=null;a.href=url
 }
 const routes=["Инженерные изыскания и мониторинг.html", "Комплексное экологическое проектирование.html", "Оформление прав пользования водными объектами, прав на объекты недвижимого имущества.html", "Кадастровые работы.html"].map(file=>prefix+file)
 const keys=[['geodesy','geology','hydro','ecology','monitoring'],['discharge','banks','control'],['contract','permit'],['parcel','building']]
 function pointTo(a,url){
  if(!a||!url)return
  a.onclick=null
  a.href=url
 }
 pointTo(document.querySelector('.sCrumb a[href="#direction"]'),routes[0])
 for(const selector of ['.vg-mh','.vg-mm-all','.vg-slide .vg-btn']){
  document.querySelectorAll(selector).forEach((a,i)=>pointTo(a,routes[i]))
 }
 for(const [group,selector] of [['.vg-mcol','li a'],['.vg-mm-sv','a:not(.vg-mm-all)']]){
  document.querySelectorAll(group).forEach((col,i)=>col.querySelectorAll(selector).forEach((a,j)=>{
   const key=keys[i]?.[j]
   if(key)pointTo(a,prefix+'service-'+key+'.html')
  }))
 }
 function allServices(mobile){
  const a=document.createElement('a')
  a.href=url;a.textContent='Все услуги компании'
  a.className='linkInk11'
  a.style.cssText='display:block;width:fit-content;color:#79efb6;text-decoration:none;font-weight:600;'+(mobile?'padding:15px 0;font-size:17px':'padding:8px 0')
  a.onmouseenter=()=>a.style.color='#fff'
  a.onmouseleave=()=>a.style.color='#79efb6'
  if(catalog)a.setAttribute('aria-current','page')
  return a
 }
 const foot=document.querySelector('.vg-mega-foot > span')
 if(foot)foot.replaceWith(allServices(false))
 document.querySelector('.vg-mm-i > .vg-acc > div')?.prepend(allServices(true))
 // Mouse hover still opens the dropdown. Touch and keyboard retain the original toggle.
 target?.addEventListener('click',e=>{
  if(!e.detail||e.target.closest('svg')||e.pointerType==='touch'||!matchMedia('(hover:hover) and (pointer:fine)').matches)return
  e.stopImmediatePropagation()
  location.href=url
 },true)
})()

// Text wave for controls outside the original header/footer animation.
// Keep the original text nodes and line breaks intact, including in grid buttons.
;(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const selector='a[href],button,summary,[role="button"],[role="tab"]'
 const style=document.createElement('style')
 style.textContent='::highlight(flagman-wave){color:transparent;text-shadow:none} .wave64{position:fixed;inset:0;pointer-events:none!important;z-index:2147483645;overflow:hidden} .wave64>span{position:absolute!important;pointer-events:none!important;white-space:pre;transform-origin:50% 53%}'
 style.textContent+=`
 body .vg :is(.vg-top,.vg-mm-foot) a[href^="tel:"]{transition:color .22s,opacity .22s,background-color .22s,border-color .22s}
 body .vg :is(.vg-top,.vg-mm-foot) a[href^="tel:"]:is(:focus-visible,:active){color:#72efac;opacity:1}
 @media (hover:hover) and (pointer:fine){
  body .vg :is(.vg-top,.vg-mm-foot) a[href^="tel:"]:hover{color:#72efac;opacity:1}
 }
 `
 document.head.append(style)
 let active,scrollTime=-Infinity
 function finish(){
  if(!active)return
  active.layer?.remove()
  if(active.layer)CSS.highlights.delete('flagman-wave')
  active.animation?.cancel()
  active=null
 }
 function play(el){
  if(reduce.matches||!el||el.matches(':disabled,[aria-disabled=true]')||el.closest('[inert],.wave64')||el.querySelector('wave-label')||active?.el===el)return
  finish()
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  const nodes=[]
  while(walker.nextNode()){
   const n=walker.currentNode
   if(!/[а-яёa-z0-9]/i.test(n.data)||n.parentElement.closest('svg,[aria-hidden=true],small,script,style'))continue
   const r=new Range()
   r.selectNodeContents(n)
   const host=n.parentElement
   if(r.getBoundingClientRect().width>2&&host.offsetWidth!==1&&getComputedStyle(host).visibility==='visible')nodes.push(n)
  }
  if(!nodes.length)return
  const named=nodes.filter(n=>n.parentElement.closest('h2,h3,h4,.name51,.stroke11'))
  const node=(named.length?named:nodes).sort((a,b)=>b.data.trim().length-a.data.trim().length)[0]
  if(node.length>140)return
  if(!CSS.highlights||!window.Highlight){
   const animation=el.animate([{scale:1},{scale:1.025,offset:.35},{scale:1}],{duration:380})
   active={el,animation};animation.onfinish=finish
   return
  }
  const layer=document.createElement('div')
  layer.className='wave64'
  layer.setAttribute('aria-hidden','true')
  const cs=getComputedStyle(node.parentElement)
  const highlight=new Highlight()
  const letters=[]
  const bounds=el.getBoundingClientRect()
  for(const match of node.data.matchAll(/\S/gu)){
   const r=new Range()
   r.setStart(node,match.index);r.setEnd(node,match.index+match[0].length)
   const rect=r.getBoundingClientRect()
   if(!rect.width||rect.right>bounds.right+3||rect.left<bounds.left-3||rect.top<bounds.top-4||rect.bottom>bounds.bottom+4)return
   const letter=document.createElement('span')
   letter.textContent=match[0]
   Object.assign(letter.style,{fontFamily:cs.fontFamily,fontWeight:cs.fontWeight,fontStyle:cs.fontStyle,fontSize:cs.fontSize,letterSpacing:cs.letterSpacing,textTransform:cs.textTransform,lineHeight:rect.height+'px',color:'inherit',left:rect.left+'px',top:rect.top+'px'})
   highlight.add(r);layer.append(letter);letters.push(letter)
  }
  if(!letters.length)return
  const dialog=el.closest('dialog[open]')
  ;(dialog||document.body).append(layer)
  layer.style.color=cs.color
  CSS.highlights.set('flagman-wave',highlight)
  active={el,layer}
  const step=Math.min(40,460/letters.length)
  const animations=letters.map((letter,i)=>letter.animate([
   {transform:'scale(1)',easing:'cubic-bezier(.5,0,.85,.55)'},
   {transform:'scale(1.2)',offset:.25},{transform:'scale(1)'}
  ],{duration:400,delay:i*step}))
  const track=()=>{
   if(active?.layer!==layer)return
   const b=el.getBoundingClientRect()
   if(!el.isConnected||!b.width||Math.abs(b.width-bounds.width)>2){finish();return}
   const x=b.left-bounds.left,y=b.top-bounds.top
   if(x||y||layer.style.transform)layer.style.transform='translate3d('+x+'px,'+y+'px,0)'
   layer.style.color=cs.color
   requestAnimationFrame(track)
  }
  requestAnimationFrame(track)
  animations.at(-1).onfinish=()=>{if(active?.layer===layer)finish()}
 }
 document.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse'||performance.now()-scrollTime<90)return
  const el=e.target.closest(selector)
  if(el&&!el.contains(e.relatedTarget))play(el)
 },{passive:true})
 document.addEventListener('pointerout',e=>{if(active&&!active.el.contains(e.relatedTarget))finish()},{passive:true})
 document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))play(e.target.closest(selector))})
 document.addEventListener('focusout',finish)
 document.addEventListener('click',finish,true)
 document.addEventListener('scroll',()=>{scrollTime=performance.now();finish()},{capture:true,passive:true})
 window.addEventListener('resize',finish)
 reduce.addEventListener('change',finish)
})()
