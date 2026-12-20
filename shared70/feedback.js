;(()=>{
 const script=document.currentScript
 const mark=new URL('favicon.svg',script.src)
 const dialog=document.createElement('dialog')
 dialog.id='delivery80'
 dialog.setAttribute('aria-labelledby','failure80')
 dialog.setAttribute('aria-describedby','message80')
 dialog.setAttribute('data-lenis-prevent','')
 dialog.innerHTML=`
 <button class="dismiss" aria-label="Закрыть" type="button" autofocus><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.6"><path d="M5 5L19 19M19 5L5 19"/></svg></button>
 <div class="failureHead"><img alt="" src="${mark}"> ФЛАГМАН</div>
 <h2 id="failure80">Не удалось<br>отправить заявку</h2>
 <p id="message80">Введённые данные остались в форме. Попробуйте ещё раз или свяжитесь с нами напрямую.</p>
 <button type="button" class="retry">Повторить отправку <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg></button>
 <div class="ways"><a class="call"></a><a class="mail"></a></div>`
 document.body.append(dialog)
 const {phone,email}=window.flagman48
 for(const [cls,text,href] of [['call',phone,'tel:+'+phone.replace(/\D/g,'')],['mail',email,'mailto:'+email]]){
  const a=dialog.querySelector('.'+cls)
  a.textContent=text;a.href=href
 }
 let source
 document.addEventListener('delivery-error',e=>{
  source=e.target
  dialog.showModal()
  dialog.scrollTop=0
 })
 dialog.querySelector('.dismiss').onclick=()=>dialog.close()
 dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect()
  if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()
 }
 dialog.onkeydown=e=>e.stopPropagation()
 dialog.querySelector('.retry').onclick=()=>{
  dialog.close()
  source.requestSubmit()
 }
 const select=document.querySelector('#interest80')
 if(select){
  const link=document.querySelector('#resume80')
  const update=()=>{
   link.href='mailto:'+email+'?subject='+encodeURIComponent('Резюме — '+select.value)+'&body='+encodeURIComponent('Добрый день!\n\nМеня интересует направление «'+select.value+'».\nМой опыт работы: \nТелефон для связи: ')
  }
  select.onchange=update;update()
 }
})()
