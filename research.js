// An original schematic drawing. The geometry is procedural and contains no scan data.
export function createHeart(canvas,ctx,refresh) {
  const tau = 2*Math.PI
  const {sin,cos,pow} = Math
  const shell=[], trees=[]
  let spin=0, start, arteriesOnly=false
  // The tapered ventricular shell leans towards the apex.
  function surface(t,a,r=1) {
    const radius=pow(Math.max(0,sin(Math.PI*pow(t,.72))),.57)*(1.13-.35*t)*r
    return [82*radius*sin(a)+71*t*t-29,
      207*t-85+14*sin(a)*radius-7*cos(2*a)*radius,
      68*radius*cos(a)]
  }
  for(let row=1;row<84;row++)for(let i=0;i<112;i++) {
    shell.push(surface(row/84,(i+row*.25)*tau/112))
  }
  // Sample the great vessels as curved tubes with rings perpendicular to each path.
  function tube(radius,...controls) {
    const curve=t=>controls[0].map((p,i)=>
      p*(1-t)**3+3*controls[1][i]*t*(1-t)**2+3*controls[2][i]*t*t*(1-t)+controls[3][i]*t**3)
    for(let j=0;j<40;j++){
      const a=curve(j/40), b=curve((j+1)/40)
      const dir=Math.atan2(b[1]-a[1],b[0]-a[0])
      for(let k=0;k<32;k++){
        const u=k*tau/32
        shell.push([a[0]+radius*cos(u)*sin(dir),a[1]-radius*cos(u)*cos(dir),a[2]+radius*sin(u)])
      }
    }
  }
  tube(18,[-19,-52,-8],[-32,-168,-12],[55,-153,-38],[41,-46,-54])
  tube(15,[-3,-44,31],[-5,-89,37],[28,-92,28],[71,-83,12])
  tube(12,[-67,-40,0],[-66,-69,7],[-75,-81,5],[-70,-120,3])
  for(let i=0;i<3;i++)tube(6,[-9+16*i,-123,-16],[-7+16*i,-132,-17],[-9+16*i,-140,-19],[-13+22*i,-153+i*5,-18])
  function branch(t0,a0,t1,a1,bend,radius) {
    const points=[]
    for(let i=0;i<=46;i++){
      const u=i/46
      const t=t0+(t1-t0)*u
      const a=a0+(a1-a0)*u+bend*sin(u*Math.PI)+.035*sin(u*13)*sin(u*Math.PI)
      points.push(surface(t,a,1.04))
    }
    trees.push({points,radius})
    return points
  }
  function trunk(t0,a0,t1,a1,bend,radius,count) {
    const points=branch(t0,a0,t1,a1,bend,radius)
    for(let n=0;n<count;n++){
      const i=6+Math.floor(34*n/count)
      const t=t0+(t1-t0)*i/46
      const a=Math.atan2((points[i][0]+29-71*t*t)/82,points[i][2]/68)
      const sign=n%2?1:-1
      const end=Math.min(.98,t+.17+.04*sin(n*19))
      branch(t,a,end,a+sign*(.52+.24*cos(n)),sign*.12,radius*.52)
      branch(t+(end-t)*.48,a+sign*(.38+.12*cos(n)),end,a+sign*.34,.04,radius*.25)
    }
  }
  trunk(.1,.39,.98,-.23,-.16,2.5,9)
  trunk(.1,.39,.55,2.78,.52,2,6)
  trunk(.09,-.48,.65,-2.8,-.75,2.1,6)
  trunk(.22,-1,.91,-.86,.19,1.85,6)
  trunk(.17,2.3,.96,3.1,.4,1.7,6)

  const control=canvas.parentElement.querySelector('button')
  control.onclick=()=>{
    arteriesOnly=!arteriesOnly
    control.setAttribute('aria-pressed',arteriesOnly)
    refresh()
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId)
    start=e.clientX
  }
  canvas.onpointermove=e=>{
    if(start===undefined)return
    spin+=(e.clientX-start)*.016
    start=e.clientX
    refresh()
  }
  canvas.onlostpointercapture=()=>{start=undefined}
  canvas.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    spin+=e.key==='ArrowLeft'?-.27:.27
    refresh()
  }
  return function draw(t,{w,h}){
    ctx.clearRect(0,0,w,h)
    const angle=spin+.26*sin(t*.6), c=cos(angle),s=sin(angle)
    const beat=pow(Math.max(0,cos(t*4.6)),15)
    const scale=Math.min(w/240,h/315)*(1+.035*beat)
    const sweep=h*(.5+.45*sin(t*.89))
    function project([x,y,z]){
      const depth=z*c-x*s
      const k=scale/(1-depth*.0013)
      return [w*.51+(x*c+z*s)*k,h*.54+y*k,depth]
    }
    if(!arteriesOnly){
      ctx.fillStyle='#ff9177'
      for(const p of shell) {
        const [x,y,z]=project(p)
        const highlight=Math.abs(y-sweep)<3
        const r=(highlight?2.25:1.32)*scale
        ctx.globalAlpha=highlight?.99:Math.max(.07,.31+z*.006)
        ctx.fillRect(x,y,r,r)
      }
    }
    ctx.lineJoin=ctx.lineCap='round'
    for(const {points,radius} of trees){
      const projected=points.map(project)
      for(let j=0;j<points.length-1;j+=5){
        const z=projected[j][2]
        ctx.beginPath()
        ctx.moveTo(projected[j][0],projected[j][1])
        for(let k=j+1;k<=Math.min(points.length-1,j+5);k++)ctx.lineTo(projected[k][0],projected[k][1])
        ctx.strokeStyle=radius>1.5?'#fff0d0':'#ffa482'
        ctx.globalAlpha=Math.min(1,Math.max(arteriesOnly?.34:.09,.55+z*.009))
        ctx.lineWidth=radius*scale*(1.4-j/47)
        ctx.stroke()
      }
      const [x,y,z]=projected[Math.floor((t*21)%46)]
      ctx.globalAlpha=z>0?.96:.24
      ctx.fillStyle='#fff'
      ctx.beginPath();ctx.arc(x,y,scale*radius,0,tau);ctx.fill()
    }
    ctx.globalAlpha=1
    const beam=ctx.createLinearGradient(0,0,w,0)
    beam.addColorStop(0,'#ff997700');beam.addColorStop(.5,'#ffccae');beam.addColorStop(1,'#ff997700')
    ctx.fillStyle=beam
    ctx.fillRect(0,sweep,w,1.3)
  }
}
const chart=document.querySelector('.benchmark')
if(chart) {
  const controls=chart.querySelectorAll('.chart-controls button')
  controls.forEach((button,index)=>button.onclick=()=>{
    controls.forEach(b=>b.setAttribute('aria-pressed',button===b))
    for (const row of chart.querySelectorAll('.plot-row')) {
      const value=Number(row.dataset.values.split(',')[index])
      row.querySelector('b').style.width=(index===2?value/22.6*100:value)+'%'
      row.querySelector('strong').textContent=value?value.toFixed(1)+(index===2?'M':'%'):'—'
    }
  })
  const copy=document.querySelector('.cite')
  if(navigator.clipboard)copy.hidden=false
  copy.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(document.querySelector('blockquote').textContent)
      copy.nextElementSibling.textContent='Citation copied'
    }catch{
      copy.nextElementSibling.textContent='Select the citation above to copy it.'
    }
  }
}
