;(()=>{
const main=document.querySelector('.services51'),q=s=>main.querySelector(s),all=s=>[...main.querySelectorAll(s)]
const items=all('.item51'),photos=all('.screen51 img'),tabs=all('.choose51 button'),looks=['models','mosaic','index']
const modal=q('dialog'),links=q('.links51'),motion=matchMedia('(prefers-reduced-motion: reduce)')
const names=['Изыскания','Экология','Водопользование','Кадастр']
const descriptions=[
 ['Измерим рельеф, положение зданий и сетей. Подготовим топографический план для проектирования.','Изучим состав грунтов и уровень подземных вод на площадке. Передадим проектировщику данные для выбора фундамента.','Исследуем водный режим территории и климатические условия. Оценим, где возможны подтопления.','Обследуем участок и организуем отбор проб. В отчёте опишем состояние территории до начала строительства.','Подберём точки наблюдения и график измерений, чтобы отслеживать изменения состояния воздуха, воды и почвы.'],
 ['Соберём сведения о выпуске сточных вод, составе стоков и водном объекте. Подготовим расчёты и проект нормативов.','Определим места и периодичность наблюдений. Составим перечень показателей для контроля воды и состояния берегов.','Изучим источники воздействия предприятия на окружающую среду. Составим программу контроля и график измерений.'],
 ['Уточним, как вы планируете использовать акваторию. Подготовим схему участка и документы для заключения договора.','Разберём задачу, определим границы участка и подготовим материалы для обращения в уполномоченный орган.'],
 ['Сопоставим сведения о границах с результатами измерений. Подготовим межевой план участка.','Выполним обмеры здания или сооружения и подготовим технический план для кадастрового учёта.']
]
let group=0,choice=''
function preview(i){
 if(!tabs.length)return
 photos.forEach((p,k)=>p.classList.toggle('on51',k===i))
 items.forEach((b,k)=>b.classList.toggle('on51',k===i))
 q('.screen51 span').textContent='0'+(i+1)+'   /   04'
}
function select(){
 const i=tabs.length?Math.max(0,looks.indexOf(location.hash.slice(1))):1
 main.dataset.look=looks[i];tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 preview(0)
 if(!motion.matches)items.forEach((b,k)=>b.animate([{transform:'translateY(16px)',opacity:.15},{transform:'none',opacity:1}],{duration:480,delay:k*52,easing:'ease-out',fill:'backwards'}))
}
tabs.forEach((b,k)=>b.onclick=()=>{history.replaceState(null,'','#'+looks[k]);select()})
window.addEventListener('hashchange',select)
function open(i){
 group=i;choice=''
 q('.tag51').textContent='0'+(i+1)+' / '+names[i]
 q('#heading51').textContent=DIRS[i].t
 links.replaceChildren()
 DIRS[i].s.forEach((title,j)=>{
  const geo=!i&&!j,el=document.createElement(geo?'a':'details')
  if(geo){
   el.href='service-geodesy.html'
   el.textContent=title
  }else{
   const summary=document.createElement('summary'),p=document.createElement('p')
   summary.textContent=title;p.textContent=descriptions[i][j];el.append(summary,p)
   el.ontoggle=()=>{
    if(el.open)for(const d of links.querySelectorAll('details'))if(d!==el)d.open=false
    choice=links.querySelector('details[open] summary')?.textContent||''
   }
  }
  links.append(el)
 })
 modal.showModal();modal.scrollTop=0
}
items.forEach((b,i)=>{
 b.onpointerenter=()=>preview(i);b.onfocus=()=>preview(i);if(!b.matches('a'))b.onclick=()=>open(i)
})
q('.close51').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
q('.submit51').onclick=()=>{
 modal.close()
 const form=document.querySelector('#consult form'),btn=form.querySelectorAll('.menu16 button')[group]
 if(btn.getAttribute('aria-pressed')!=='true')btn.click()
 const message=form.elements.question
 if(!message.value||message.value===message.dataset.suggestion){
  message.value=message.dataset.suggestion='Меня интересует услуга «'+(choice||DIRS[group].t)+'». '
 }
 window.showContacts15()
}
document.querySelector('.vg-nl[aria-controls="vg-mega"]')?.setAttribute('aria-current','page')
select()
})()
