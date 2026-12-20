;(()=>{
const art=document.querySelector('#art45'),bar=document.createElement('div')
bar.id='switch45';bar.role='group';bar.setAttribute('aria-label','Варианты фона')
bar.innerHTML='<button>Лидар</button><button>Гильош</button><button>Течение</button><button></button>'
const host=document.querySelector(".modes45>span");if(host)host.after(bar);else document.body.append(bar)
const buttons=[...bar.children],play=buttons.pop(),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let id=0,mode=0,paused=reduce.matches,visible=true,last=0,t=0,draw,seed=66
const {PI,sin,cos,exp,pow,abs}=Math,tau=2*PI
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function layer(){
 const c=document.createElement('canvas')
 c.width=1600;c.height=1024
 const g=c.getContext('2d')
 g.scale(1.6,1.6);return g
}
const main=layer()
art.append(main.canvas)
function mountain(){
 const base=layer(),light=layer()
 for(let j=0;j<145;j++){
  const z=j/144
  const peak=(x,w)=>exp(-x*x/w)
  const points=[]
  for(let i=0;i<320;i++){
   const x=i*3.6-50-z*80
   const h=245*peak(x-707-94*sin(z*7),26800)*peak(z-.42,.058)+148*peak(x-451+80*cos(z*8),14500)*peak(z-.64,.062)+174*peak(x-1040+75*sin(z*9),24700)*peak(z-.29,.047)
   const ridge=sin(x*.029+z*11)+.53*cos(.056*x-z*19)+.24*sin(.093*x+z*29)+.15*cos(x*.21-z*39)
   const y=232+z*355-h*(1+.093*ridge)-25*sin(x*.008+z*9)
   points.push([x,y,h])
  }
  for(const g of [base,light]){
   g.beginPath();for(const [x,y] of points)g.lineTo(x,y)
   g.lineTo(1100,700);g.lineTo(-200,700);g.closePath()
   g.fillStyle=g===base?'#052326':'#062729';g.fill()
   if(j%6===0){g.strokeStyle=g===base?'#61eabb47':'#79ffcfa8';g.lineWidth=.85;g.stroke()}
   g.fillStyle=g===base?'#79f5c2':'#afffe7'
   for(const [x,y,h] of points){
    const size=.85+rand()*.95
    g.globalAlpha=g===light?.98:.26+.37*h/240+rand()*.24
    g.fillRect(x,y,size,size)
   }
   g.globalAlpha=1
  }
 }
 return time=>{
  main.drawImage(base.canvas,0,0,1000,640)
  const x=(time*118+660)%1450-200
  main.save();main.beginPath();main.moveTo(x,0);main.lineTo(x+98,0);main.lineTo(x-72,640);main.lineTo(x-170,640);main.clip()
  main.globalCompositeOperation='screen';main.globalAlpha=.58;main.drawImage(light.canvas,0,0,1000,640);main.restore()
 }
}
function guilloche(){
 const plates=[]
 for(let k=0;k<3;k++){
  const g=layer();g.translate(500,320)
  for(let i=0;i<52;i++){
   const a=i/52*tau
   g.beginPath()
   for(let j=0;j<=1700;j++){
    const u=j/1700*tau
    const radius=[231,147,75][k]+[41,26,16][k]*cos(9*u+a)+[26,21,10][k]*sin(9*u-a)+[20,18,8][k]*cos(3*u+a)
    g.lineTo(radius*cos(u),radius*sin(u))
   }
   g.strokeStyle=['#7cedc771','#75d9e36e','#c3fdd37d'][k];g.lineWidth=.7;g.stroke()
  }
  plates.push(g.canvas)
 }
 return time=>{
  main.save();main.translate(734,292)
  plates.forEach((c,i)=>{
   main.save();main.rotate(time*[.042,-.067,.095][i]+i*.3);main.drawImage(c,-500,-320,1000,640);main.restore()
  });main.restore()
 }
}
function current(){
 const g=layer(),flows=[]
 for(let j=0;j<210;j++){
  const u=j/209
  const offset=rand()*4
  const curve=x=>220+u*155+78*sin(x*.009+u*2.7)+36*sin(x*.017+u*4)+offset+Math.tanh((u-.52)*24)*52*exp(-((x-648)**2)/12500)
  g.beginPath()
  for(let x=0;x<=1000;x+=2)g.lineTo(x,curve(x))
  g.lineWidth=.35+rand()*.75;g.strokeStyle=j%3?'#6cddf02b':'#86f8af59';g.stroke()
  flows.push({curve,v:41+50*rand(),x:rand()*1150,length:8+rand()*76})
 }
 return time=>{
  main.drawImage(g.canvas,0,0,1000,640)
  for(const line of flows){
   const x=(line.x+time*line.v)%1150
   main.beginPath()
   for(let d=line.length;d>0;d-=2)main.lineTo(x-d,line.curve(x-d))
   main.strokeStyle=line.v>65?'#81ffce91':'#87d9ef86';main.lineWidth=.95;main.stroke()
   main.fillStyle='#beffe3';main.fillRect(x,line.curve(x),1.9,1.9)
  }
 }
}
function paint(){
 main.clearRect(0,0,1000,640);draw(t)
}
function tick(now){
 if(!last||now-last>=32){
  t+=last?Math.min(now-last,80)*.001:0;last=now;paint()
 }
 id=requestAnimationFrame(tick)
}
function run(){
 cancelAnimationFrame(id);last=0
 if(!paused&&visible&&!document.hidden)id=requestAnimationFrame(tick)
 play.setAttribute('aria-label',paused?'Включить анимацию':'Приостановить анимацию')
 play.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="'+(paused?'M5 3L17 10 5 17Z':'M5 4h3v12H5zM12 4h3v12h-3z')+'"/></svg>'
}
const cache=[]
function select(){
 mode=['lidar','guilloche','river'].indexOf(location.hash.slice(1));if(mode<0)mode=0
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i))
 seed=66;draw=cache[mode]||= [mountain,guilloche,current][mode]()
 t=0;paint();run()
}
buttons.forEach((b,i)=>b.onclick=()=>{history.replaceState(null,'','#'+['lidar','guilloche','river'][i]);select()})
play.onclick=()=>{paused=!paused;run()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(art)
document.addEventListener('visibilitychange',run)
window.addEventListener('hashchange',select)
reduce.addEventListener('change',()=>{paused=reduce.matches;run()})
select()
})()
