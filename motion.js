import { createHeart } from './research.js'
import { createSculpture } from './chapters.js'
// The hero and research illustration share a single animation clock.
;(() => {
  const html = document.documentElement
  const panel = document.getElementById('atmosphere')
  const ctx = panel.getContext('2d')
  const heart = document.querySelector('.heart-model')
  const scan = heart?.getContext('2d')
  const toggle = document.querySelector('.motion-toggle')
  const progress = document.querySelector('.progress')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const hover = matchMedia('(hover: hover) and (pointer: fine)')
  const hero = document.querySelector('#hero')
  const portrait = document.querySelector('.hero-art')
  const TAU = Math.PI * 2
  const {sin,cos,abs,exp} = Math
  const clamp = (x,a=0,b=1) => Math.min(b,Math.max(a,x))
  const frac = n => n - Math.floor(n)
  const rand = n => frac(sin(n * 53.1 + 51.7)*8951.13)
  let heroPainted=false,active,previous=0,frame=0,seconds=0,dirty=true,width,height,scale,sections,heartSize
  let dark=false,tone,ink
  let pointerX=0,pointerY=0,px=0,py=0,reach=0,tracking=false
  const offscreen = rect => rect.bottom < 0 || rect.top > height
  const views = hero ? [hero] : []
  const sculptures = [...document.querySelectorAll('.sculpture')].map(createSculpture)
  const drawHeart = scan ? createHeart(heart,scan,request) : null

  function resizeCanvas(canvas,context,w,h) {
    canvas.width = Math.round(w*scale)
    canvas.height = Math.round(h*scale)
    context.setTransform(scale,0,0,scale,0,0)
  }
  function layout() {
    const w = innerWidth, h = innerHeight
    if (w!==width || h!==height) {
      width=w; height=h
      scale=Math.min(window.devicePixelRatio || 1, width<760?1.6:1.35)
      if(hero) resizeCanvas(panel,ctx,w,h)
    }
    // Cache section bounds until content or viewport dimensions change.
    sections = [...views].map(el=>{
      const box=el.getBoundingClientRect()
      return {id:el.id,
        y:box.top+scrollY,h:box.height}
    })
    for (const art of sculptures) art.resize()
    if (scan) {
      const box=heart.getBoundingClientRect()
      heartSize={w:box.width,h:box.height,y:box.top+scrollY}
      resizeCanvas(heart,scan,box.width,box.height)
    }
  }
  function disc(x,y,r,alpha,colour=tone) {
    ctx.fillStyle=colour
    ctx.globalAlpha=alpha
    ctx.beginPath()
    ctx.arc(x,y,r,0,TAU)
    ctx.fill()
  }
  function stroke(alpha,colour=tone,weight=1) {
    ctx.strokeStyle=colour
    ctx.globalAlpha=alpha
    ctx.lineWidth=weight
    ctx.stroke()
  }
  function glow(x,y,r,a,colour=tone) {
    const gradient=ctx.createRadialGradient(x,y,0,x,y,r)
    gradient.addColorStop(0,colour)
    gradient.addColorStop(1,colour+'00')
    ctx.fillStyle=gradient
    ctx.globalAlpha=a
    ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  function lattice(h,from,to,space=35) {
    ctx.beginPath()
    for(let x=space/2;x<width;x+=space) {
      for(let y=Math.floor(from/space)*space+space/2;y<to;y+=space) {
        ctx.rect(x,y,1.55,1.55)
      }
    }
    ctx.globalAlpha=dark?.17:.14
    ctx.fillStyle=ink
    ctx.fill()
  }

  // A sampled wire surface that bends under the pointer.
  function surface(h,t,my,heroScene) {
    const small=width<=760
    const limit=heroScene&&small ? Math.min(h*.51,390):h
    const lines=small?21:32
    const spread=limit*(heroScene?.37:.25)
    const peak=limit*(heroScene?.32:.14)
    const step=small?8:13
    const curve=ctx.createLinearGradient(0,0,width,0)
    const shade = heroScene && !small ? ['98','4a','18','0a','90'] : ['72','3c','1a','30','70']
    shade.forEach((hex,i)=>curve.addColorStop([0,.25,.53,.82,1][i],tone+hex))
    for(let j=0;j<lines;j++){
      const v=j/(lines-1)
      const base=limit*(heroScene?.45:.57)+spread*v
      const phase=t*.46+v*2.7
      ctx.beginPath()
      for(let x=0;x<=width+step;x+=step) {
        const u=x/width
        const wave=sin(7.8*u-phase)*.58+cos(12*u+phase*.74)*.34+sin(u*3.5+t*.38+v)*.24
        let y=base+wave*peak
        const d2=(px-x)**2+(my-y)**2
        if(d2<130000) y-=reach*52*exp(-d2/21000)
        ctx.lineTo(x,y)
      }
      stroke(heroScene?.71:.38,curve,j%7===0?1.3:.85)
    }
    for(let i=0;i<32;i++) {
      const x=width*frac(rand(i)+t*(.008+.009*rand(i+60)))
      const y=limit*(.12+.76*rand(i+100)) + 16*sin(i+t*.76)
      const side=abs(x/width-.55)
      disc(x,y,i%3===0?2.7:1.5,(.25+.17*cos(i+t))*clamp(side*2.1))
    }
  }
  function network(h,t,my,stars=false) {
    const count=Math.min(105,Math.round(width*Math.min(h,950)/10500)+16)
    const radius=stars?125:155
    const nodes=[]
    for(let i=0;i<count;i++){
      let x=rand(i)*width+cos(i+t*.41)*31
      let y=rand(i+121)*h+sin(i*2+t*.37)*34
      const proximity=reach*clamp(1-Math.hypot(px-x,my-y)/190)
      x+=proximity*(px-x)*.26
      y+=proximity*(my-y)*.26
      for (const p of nodes) {
        const d2=(p.x-x)**2+(p.y-y)**2
        if (d2>=radius**2) continue
        ctx.beginPath()
        ctx.moveTo(x,y);ctx.lineTo(p.x,p.y)
        stroke((1-d2/radius**2)*(.17+.45*proximity))
      }
      nodes.push({x,y})
      const r=1.3+rand(i+3)*1.9+3*proximity
      disc(x,y,r,.18+.13*cos(t+i)+proximity*.4)
      if (stars && i%5===0) {
        ctx.beginPath()
        ctx.moveTo(x-r*3,y);ctx.lineTo(x+r*3,y)
        ctx.moveTo(x,y-r*3);ctx.lineTo(x,y+r*3)
        stroke(.24+.18*sin(i+t),tone,1.4)
      }
    }
  }
  function wires(h,t,my,chip=false) {
    const n=chip?14:9
    for(const side of [0,1]) {
      ctx.save()
      if(side){ctx.translate(width,0);ctx.scale(-1,1)}
      for(let i=0;i<n;i++){
        const x=width*(.028+.2*rand(i+22*side))
        const y=h*(.09+(i+.4)/n*.78)
        const dy=(i%2?1:-1)*(28+rand(i)*38)
        const end=x+abs(dy)
        ctx.beginPath()
        ctx.moveTo(0,y);ctx.lineTo(x,y);ctx.lineTo(end,y+dy)
        const proximity=reach*clamp(1-Math.abs(my-y)/125)
        stroke((chip?.16:.09)+proximity*.09)
        disc(end,y+dy,3,chip?.31:.2)
        const s=frac(t*(.13+rand(i)*.09)+rand(i+18))*end
        disc(s,y+Math.sign(dy)*Math.max(0,s-x),2.5,chip?.78:.47)
      }
      ctx.restore()
    }
  }
  function scene(id,h,top,t) {
    const my=py-top
    const mode=html.dataset.focus
    tone=({ml:'#8b5cec',robotics:'#009e83'})[mode] || (dark?'#ff803e':'#f76223')
    ink=dark?'#efceb8':'#674732'
    ctx.save()
    ctx.translate(0,top)
    ctx.beginPath();ctx.rect(0,0,width,h);ctx.clip()
    lattice(h,Math.max(0,-top),Math.min(h,height-top),30)
    glow(width*.18,Math.min(h*.52,340),Math.min(width*.45,550),dark?.17:.13)
    glow(width,h*.82,Math.min(width*.34,500),.1)
    if(reach>0 && my>=0 && my<=h)glow(px,my,180,reach*.09)
    if(mode==='ml') network(h,t,my)
    else if(mode==='robotics') wires(h,t,my,true)
    else surface(h,t,my,true)
    ctx.restore()
  }

  // The ribbon is a real scroll container. Pause drifting for touch, hover or keyboard.
  const belt=document.querySelector('.belt-window')
  let offset=0,restUntil=0,held=false
  if(belt){
    const strip=belt.firstElementChild
    const copy=strip.cloneNode(true)
    copy.setAttribute('aria-hidden','true')
    copy.querySelectorAll('a').forEach(a=>a.tabIndex=-1)
    belt.append(copy)
    belt.addEventListener('pointerdown',()=>{held=true})
    const release=()=>{if(held){held=false;restUntil=performance.now()+2800}}
    window.addEventListener('pointerup',release)
    window.addEventListener('pointercancel',release)
    belt.addEventListener('wheel',()=>{restUntil=performance.now()+2800},{passive:true})
    belt.addEventListener('focusin',event=>{
      if(event.target.matches(':focus-visible'))event.target.scrollIntoView({block:'nearest',inline:'center'})
    })
  }
  function moveBelt(now,delta) {
    if(held || restUntil>now || belt.matches(':focus-within') || (hover.matches && belt.matches(':hover')))return
    if(abs(offset-belt.scrollLeft)>1.1)offset=belt.scrollLeft
    offset=(offset+delta*38)%belt.firstElementChild.offsetWidth
    belt.scrollLeft=offset
  }

  function request() {
    if (!frame && !document.hidden)frame=requestAnimationFrame(paint)
  }
  function refresh() {dirty=true;request()}
  function paint(now) {
    frame=0
    if(active && !dirty && now-previous<30){request();return}
    const delta=Math.min(.06,(now-previous)*.001)
    previous=now
    if(active)seconds+=delta
    if(dirty){layout();dirty=false}
    dark=html.dataset.theme==='dark'
    px+=(pointerX-px)*.23
    py+=(pointerY-py)*.23
    reach=active?reach+((tracking?1:0)-reach)*.19:0
    const scroll=scrollY
    if(heroPainted)ctx.clearRect(0,0,width,height)
    heroPainted=false
    for (const {id,y,h} of sections) {
      const top=y-scroll
      if(top<height && top+h>0){
        scene(id,h,top,seconds)
        heroPainted=true
      }
    }
    const heartVisible = scan && heartSize.y<height+scroll && heartSize.y+heartSize.h>scroll
    const nearTop = hero && scroll < sections[0].y+sections[0].h+110
    if (heartVisible) drawHeart(seconds,heartSize)
    if (active && nearTop && !offscreen(belt.getBoundingClientRect()))moveBelt(now,delta)
    let artVisible=false
    for(const art of sculptures){
      if(offscreen(art.canvas.getBoundingClientRect()))continue
      art.draw(seconds,dark,active)
      artVisible=true
    }
    if (active && (nearTop || heartVisible || artVisible))request()
  }

  function saveMotion(value) {
    active=value
    html.dataset.motion=active?'on':'off'
    const label=active?'Pause motion':'Play motion'
    toggle.setAttribute('aria-label',label)
    toggle.title=label
    toggle.hidden=false
    if(!active){
      portrait?.removeAttribute('style')
      for (const effect of document.getAnimations()) {
        if (effect.constructor === Animation) effect.cancel()
      }
    }
    request()
  }
  let preference
  try {preference=localStorage.getItem('motion')} catch {}
  saveMotion(!reduced.matches && preference!=='off')
  toggle.onclick=()=>{
    saveMotion(!active)
    preference=html.dataset.motion
    try {localStorage.setItem('motion',preference)} catch {}
  }
  reduced.addEventListener('change',()=>saveMotion(!reduced.matches && preference!=='off'))
  const watch=new ResizeObserver(refresh)
  watch.observe(document.body)
  views.forEach(el=>watch.observe(el))
  sculptures.forEach(art=>watch.observe(art.canvas))
  new MutationObserver(request).observe(html,{attributes:true,attributeFilter:['data-theme','data-focus']})
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(frame);frame=0}
    else refresh()
  })
  window.addEventListener('resize',refresh)
  function scrollProgress() {
    const max=document.documentElement.scrollHeight-innerHeight
    progress.style.transform='scaleX('+(max>0?clamp(scrollY/max):0)+')'
    request()
  }
  scrollProgress()
  window.addEventListener('scroll',scrollProgress,{passive:true})

  document.addEventListener('pointermove',e=>{
    if(!active || !hover.matches)return
    tracking=true;pointerX=e.clientX;pointerY=e.clientY
    const banner=e.target.closest('.project')?.querySelector('.banner') || e.target.closest('.detail .banner')
    if(banner){
      const box=banner.getBoundingClientRect()
      const x=pointerX-box.left, y=pointerY-box.top
      banner.style.setProperty('--mx',x+'px')
      banner.style.setProperty('--my',y+'px')
      banner.style.setProperty('--shift',((x/box.width-.5)*-3)+'%')
      banner.style.setProperty('--lift',clamp((y/box.height-.5)*-3,-2,2)+'%')
    }
    if (e.target.closest('#hero')) {
      portrait.style.setProperty('--px',((pointerX/width-.5)*23)+'px')
      portrait.style.setProperty('--py',((pointerY/height-.5)*18)+'px')
    }
  },{passive:true})
  document.addEventListener('pointerleave',()=>tracking=false)
  hero?.addEventListener('pointerleave',()=>portrait.removeAttribute('style'))

  // Animate each illustration on entry, including on devices without hover.
  const visibility = new IntersectionObserver(records=>{
    for(const record of records)record.target.classList.toggle('away',!record.isIntersecting)
  })
  document.querySelectorAll('#hero,main .block,.paper,.sub').forEach(el=>visibility.observe(el))
  const covers = new IntersectionObserver(records=>{
    for(const record of records) record.target.classList.toggle('in-view',record.isIntersecting)
  },{threshold:.35})
  document.querySelectorAll('.illustrated').forEach(el=>covers.observe(el))

  // Progressive enhancement: content is always visible before JS loads.
  const reveal=new IntersectionObserver(records=>{
    for(const {target,isIntersecting} of records){
      if (!isIntersecting) continue
      reveal.unobserve(target)
      if(!active)continue
      const box=target.getBoundingClientRect()
      const delay=box.top>height*.55?140*box.left/width:0
      target.animate([{opacity:.15,transform:'translateY(22px)'},{opacity:1,transform:'none'}],
        {duration:550,delay,easing:'cubic-bezier(.2,.72,.21,1)',fill:'backwards'})
    }
  },{rootMargin:'0px 0px 16px'})
  document.querySelectorAll('main h2,.project,.row,.entry,.milestone,.skill,.plate,.detail .split,form').forEach(el=>reveal.observe(el))
  html.classList.add('js')
})()
