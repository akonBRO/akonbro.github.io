// The two illustrations use the same visible-only clock as the hero and thesis.
const {sin,cos,PI}=Math
const tau=2*PI
const samples=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))

export function createSculpture(canvas) {
  const ctx=canvas.getContext('2d')
  const section=canvas.closest('section')
  const work=section.id==='experience'
  let target=0, tilt=0
  section.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch')return
    const rect=section.getBoundingClientRect()
    target=(event.clientX-rect.left)/rect.width-.5
  },{passive:true})
  section.addEventListener('pointerleave',()=>target=0)

  function resize() {
    const dpr=Math.min(devicePixelRatio || 1, 2)
    const w=Math.round(canvas.clientWidth*dpr)
    if(!w || w===canvas.width)return
    canvas.width=w
    canvas.height=Math.round(w*430/500)
  }
  function path(points,stroke,width=1,fill=null) {
    ctx.beginPath()
    ctx.moveTo(...points[0])
    for(let i=1;i<points.length;i++)ctx.lineTo(...points[i])
    if(fill) {
      ctx.closePath()
      ctx.fillStyle=fill
      ctx.fill()
    }
    if(stroke){
      ctx.strokeStyle=stroke
      ctx.lineWidth=width
      ctx.stroke()
    }
  }
  function light(x,y,r,colour) {
    const glow=ctx.createRadialGradient(x,y,0,x,y,r)
    glow.addColorStop(0,colour)
    glow.addColorStop(1,colour.slice(0,7)+'00')
    ctx.fillStyle=glow
    ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  function dot([x,y],r,colour){
    ctx.fillStyle=colour
    ctx.beginPath()
    ctx.arc(x,y,r,0,tau)
    ctx.fill()
  }
  function ellipse(x,y,w,h,tone,width=1){
    ctx.strokeStyle=tone
    ctx.lineWidth=width
    ctx.beginPath()
    ctx.ellipse(x,y,w,h,0,0,tau)
    ctx.stroke()
  }

  // Project a rising spiral into the page. Draw from the lowest tread up
  // so each turn occludes the one below it. The light follows the outer rim.
  function staircase(t) {
    const angle=2.84+.16*sin(t*.46)+tilt*.5
    const point=(u,r,dy=0)=>[250+r*cos(angle-u*8.76),354-301*u+.29*r*sin(angle-u*8.76)+dy]
    light(248,221,206,'#f95a1329')
    ctx.setLineDash([2,6])
    path([[250,9],[250,412]],'#ffc09970')
    ellipse(250,355,216,62,'#ffb47e54')
    ellipse(250,54,142,41,'#ffb47e33')
    for(const r of [100,182])path(samples(125,u=>point(u,r,-25)),'#ff905667')
    ctx.setLineDash([])
    ellipse(250,355,173,50,'#ffbe8754')
    dot([250,354],3,'#ff9866')
    const count=46
    const step=1/count
    for(let i=0;i<count;i++){
      const a=i*step,b=a+step
      const heat=.5+.5*cos(t*1.45-13*a)
      const front=sin(angle-a*8.76)
      const shade=.48+front*.26+heat*.18
      const arc=(r,y=0)=>samples(4,v=>point(a+(b-a)*v,r,y+301*(b-a)*v))
      const inner=arc(57),outer=arc(174)
      const base=ctx.createLinearGradient(...inner[0],...outer[0])
      base.addColorStop(0,'#a63d1d')
      base.addColorStop(.54,'#fb6523')
      base.addColorStop(1,'#ffba74')
      ctx.globalAlpha=Math.min(1,shade+.06)
      path([...outer,...arc(174,6).reverse()],'#ffa969',.8,'#a33509')
      path([inner[0],outer[0],arc(174,6)[0],arc(57,6)[0]],'#ff9e5e',.75,'#4c1d10')
      path([...inner,...outer.slice().reverse()],'#ffaf73',.8,'#411d16')
      ctx.globalAlpha=.16+.46*heat
      path([...inner,...outer.slice().reverse()],null,0,base)
      ctx.globalAlpha=.5+shade*.45
      path([inner[0],outer[0]],'#ffb579',1.3)
      path(outer,'#ffe0a0',1.45)
      path(inner,'#ff823f',1.2)
      ctx.globalAlpha=1
    }
    // Fine continuous rails keep the silhouette readable at small sizes.
    for(const [radius,dy,colour] of [[181,-7,'#ff8b49e0'],[187,-7,'#ff8b4959'],[51,-5,'#ff905688']]){
      path(samples(150,u=>point(u,radius,dy)),colour,1.1)
    }
    for(let j=0;j<3;j++){
      const u=(t*.089+j/3+.067)%1
      const particle=point(u,181,-7)
      ctx.globalAlpha=Math.min(1,u*14,(1-u)*14)
      light(...particle,33,'#ff6518d4')
      light(...particle,10,'#ffb84fe9')
      dot(particle,3.2,'#fffbe4')
      ctx.globalAlpha=1
    }
    for(const u of [0,1]){
      const end=point(u,181,-7)
      dot(end,5,'#ffae67')
      dot(end,2.7,'#281913')
    }
  }

  // Each sheet shares a spine. Curve it across the width of the book, then
  // rotate it through the vertical plane, preserving the perspective of the edges.
  function book(t,dark) {
    const ink=dark?'#96baff':'#304ba9'
    const paper=dark?'#182747':'#f3f6ff'
    const pale=dark?'#314d85':'#dbe5ff'
    const accent=dark?'#c0d5ff':'#273a96'
    const turnTilt=.23+tilt*.17+.042*sin(t*.63)
    const bob=5*sin(t*.71)
    const project=(x,y,z)=>[
      250+x*cos(turnTilt)-z*sin(turnTilt),
      268+bob-y*.89+.59*(x*sin(turnTilt)+z*cos(turnTilt))
    ]
    ctx.setLineDash([3,7])
    ellipse(250,218,191,183,ink+'59')
    ellipse(250,218,204,195,ink+'44')
    path([[250,5],[250,401]],ink+'73')
    ctx.setLineDash([])
    for(let i=0;i<4;i++){
      const a=i*PI*.5+t*.13-.4
      const p=[250+191*cos(a),218+183*sin(a)]
      dot(p,4.1,ink)
      dot(p,2,paper)
    }
    ctx.save()
    ctx.translate(250,346)
    ctx.scale(1,.25)
    light(0,0,196,'#2a45984f')
    ctx.restore()

    function page(angle,level,cover=false,ruled=false){
      const extent=cover?197:187
      const depth=cover?119:113
      const at=(u,v)=>{
        const curl=angle+.2*cos(PI*u)
        return project(extent*u*cos(curl),
          extent*u*sin(curl)+level+13*sin(PI*u),depth*v)
      }
      const edge=v=>samples(22,u=>at(u,v))
      const face=[...edge(-1),...edge(1).reverse()]
      path(face,ink,cover?2.5:1.22,cover?ink:ruled?paper:pale)
      if(!ruled)return
      for(let i=0;i<14;i++){
        const v=-.81+i*.12
        const end=i%5===4?.62:.9
        path(samples(15,u=>at(.13+(end-.13)*u,v)),ink+(i%5===0?'a9':'5a'),i%5===0?1.6:.95)
      }
      path(edge(1),accent,1.5)
    }
    const lift=.32+.045*cos(t*.55)
    for(const side of [0,1]){
      const angle=a=>side?PI-a:a
      page(angle(.14),-13,true)
      for(let i=0;i<8;i++)page(angle(.15+i*.017),-10+i*2.3)
      page(angle(lift),9,false,true)
    }
    const phase=(t*.16+.2)%1
    const gap=.088+.01*sin(t*.97)
    const top=lift+4*gap
    for(const side of [0,1]){
      for(let j=1;j<=4;j++){
        const a=lift+j*gap
        page(side?PI-a:a,9+j*1.5,false,j===4)
      }
    }
    // Both ends of the turn coincide with the top sheets, hiding the loop.
    const a=top+(PI-2*top)*(.5-.5*cos(phase*PI))
    page(a,15,false,true)
  }

  function draw(t,dark,active){
    tilt=active?tilt+(target-tilt)*.095:0
    ctx.setTransform(canvas.width/500,0,0,canvas.height/430,0,0)
    ctx.clearRect(0,0,500,430)
    ctx.lineJoin=ctx.lineCap='round'
    if(work)staircase(t)
    else book(t,dark)
  }
  return {canvas,resize,draw}
}
