const clock = document.querySelector('.clock')
if (clock) {
  const formatter = new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Dhaka',hour:'numeric',minute:'2-digit'})
  function showTime() {
    const now = new Date()
    clock.dateTime = now.toISOString()
    clock.textContent = formatter.format(now)
    setTimeout(showTime, 60000 - now.getTime() % 60000)
  }
  showTime()
}

const root = document.documentElement
const theme = document.querySelector('.theme')
const toggle = document.querySelector('.toggle')
const menu = document.querySelector('nav')
const more = menu.querySelector('details')
function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light'
  theme.setAttribute('aria-pressed', dark)
}
setTheme(root.dataset.theme === 'dark')
theme.onclick = () => {
  const apply = () => {
    setTheme(root.dataset.theme !== 'dark')
    try { localStorage.setItem('theme', root.dataset.theme) } catch {}
  }
  if (!document.startViewTransition || root.dataset.motion !== 'on') return apply()
  const rect = theme.getBoundingClientRect()
  root.style.setProperty('--origin',`${rect.left+rect.width/2}px ${rect.top+rect.height/2}px`)
  document.startViewTransition(apply)
}

function setMenu(open) {
  toggle.setAttribute('aria-expanded', open)
  menu.classList.toggle('open', open)
  if (!open) more.open = false
}
toggle.onclick = () => {
  setMenu(!menu.classList.contains('open'))
  if (menu.classList.contains('open')) menu.querySelector('a').focus()
}
document.addEventListener('click', e => {
  if (!more.contains(e.target)) more.open = false
  if (e.target.closest('a') || !e.target.closest('header')) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return
  if (more.open) {
    more.open = false
    more.querySelector('summary').focus()
  } else if (menu.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})
document.querySelector('header').addEventListener('focusout', e => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false)
})
const sections = [...document.querySelectorAll('section[id]')]
const navLinks = [...menu.querySelectorAll('a')]
let activeSection
function highlight() {
  const current = sections.findLast(s =>
    !(s.id === 'education' && innerWidth > 760) && s.getBoundingClientRect().top <= 145)
  const target = location.pathname.startsWith('/projects/') ? 'projects' : location.pathname.startsWith('/research/') ? 'research' : current?.id
  if (activeSection === target) return
  activeSection = target
  for (const link of navLinks) {
    if (link.hash === '#' + target) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
highlight()
if (sections.length) window.addEventListener('scroll', highlight, {passive:true})

for (const area of document.querySelectorAll('.filterable')) {
  const search = area.querySelector('input')
  const buttons = area.querySelectorAll('.filters button')
  const items = area.querySelectorAll('[data-category]')
  const empty = area.querySelector('.empty')
  const params = new URLSearchParams(location.search)
  const saved = history.state?.projectFilter
  const tool = search && params.get('tool')
  if (tool) search.value = tool
  const initial = search && (saved?.category || params.get('area'))
  let category = [...buttons].some(b => b.textContent === initial) ? initial : 'All'
  buttons.forEach(b => b.setAttribute('aria-pressed', b.textContent === category))
  if (search && saved) search.value = saved.query
  function update() {
    area.dataset.filter = category
    const query = search?.value.toLowerCase().trim()
    let count = 0
    for (const item of items) {
      const matches = category === 'All' || category === item.dataset.category
      const found = tool && query === tool.toLowerCase()
        ? item.dataset.tools.split('|').includes(tool)
        : !query || item.dataset.search.includes(query)
      item.hidden = !matches || !found
      if (!item.hidden) count++
    }
    if (empty) empty.hidden = count > 0
  }
  for (const button of buttons) button.onclick = () => {
    category = button.textContent
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button))
    update()
  }
  search?.addEventListener('input', update)
  update()
  if (search) area.addEventListener('click', e => {
    if (!e.target.closest('.project')) return
    history.replaceState({projectFilter:{category,query:search.value}}, '')
  })
  window.addEventListener('pageshow',update)
}

const modes = document.querySelector('.modes')
if (modes) {
  const focus = document.getElementById('focus')
  const role = focus.querySelector('.role')
  const description = focus.querySelector('p')
  const action = document.querySelector('.buttons a')
  const profiles = {
    web:[role.textContent,description.innerHTML,'#projects','View projects'],
    ml:['Machine Learning','I work with <strong>3D neural networks</strong> for medical imaging and experiment with clustering algorithms. My undergraduate thesis focused on coronary artery blockage.','/projects/?area=ML%20%2F%20AI','ML projects'],
    robotics:['Robotics Builder','I build machines that sense their surroundings, from a <strong>river cleaning robot</strong> that collects floating debris to a line follower that navigates sharp turns.','/projects/?area=Robotics','Robotics work']
  }
  modes.addEventListener('click',event=>{
    const button = event.target.closest('button')
    if (!button || button.getAttribute('aria-pressed') === 'true') return
    const id = button.dataset.mode
    const [title,copy,url,label] = profiles[id]
    for (const control of modes.children) control.setAttribute('aria-pressed',control===button)
    role.textContent = title
    description.innerHTML = copy
    action.href = url
    action.firstChild.textContent = label + ' '
    root.dataset.focus = id
    if (root.dataset.motion === 'on') {
      focus.animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'})
    }
  })
}
// The original link still opens the PDF if dialog support or JavaScript is unavailable.
const viewer = document.getElementById('cv')
if (viewer?.showModal) {
  const openCV = document.querySelector('.view-cv')
  const pages = viewer.querySelector('.cv-pages')
  const sheet = pages.querySelector('.cv-sheet')
  const page = sheet.querySelector('img')
  const status = pages.querySelector('[role=status]')
  const minus = viewer.querySelector('.cv-minus')
  const plus = viewer.querySelector('.cv-plus')
  const fit = viewer.querySelector('.cv-fit')
  let scale = 1
  function zoom(next) {
    const x = pages.scrollLeft + pages.clientWidth / 2
    const y = pages.scrollTop + pages.clientHeight / 2
    const ratio = next / scale
    sheet.style.width = (next * 100) + '%'
    // Start zoomed pages at the left margin. Preserve reading position once panned.
    pages.scrollLeft = pages.scrollLeft === 0 ? 0 : x * ratio - pages.clientWidth / 2
    pages.scrollTop = pages.scrollTop === 0 ? 0 : y * ratio - pages.clientHeight / 2
    scale = next
    fit.textContent = Math.round(scale * 100) + '%'
    fit.setAttribute('aria-label',fit.textContent + ', fit to width')
    minus.disabled = scale <= 1
    plus.disabled = scale >= 3
  }
  minus.onclick = () => zoom(scale - .25)
  plus.onclick = () => zoom(scale + .25)
  fit.onclick = () => zoom(1)
  page.onload = () => { status.hidden = true }
  page.onerror = () => {
    sheet.hidden = true
    status.textContent = 'Preview unavailable. Use Open PDF to view the document.'
    page.removeAttribute('src')
  }
  openCV.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    viewer.showModal()
    if (!page.hasAttribute('src')) {
      sheet.hidden = false
      status.hidden = false
      status.textContent = 'Loading preview…'
      page.src = page.dataset.src
    }
    zoom(1)
    pages.scrollTo(0,0)
  }
  viewer.querySelector('.cv-close').onclick = () => viewer.close()
  viewer.addEventListener('click',event => {
    if (event.target === viewer) viewer.close()
  })
}

const copyEmail = document.querySelector('.copy-email')
if (copyEmail && navigator.clipboard) {
  copyEmail.hidden = false
  let reset
  copyEmail.onclick = async () => {
    const status = copyEmail.nextElementSibling
    try {
      await navigator.clipboard.writeText(copyEmail.previousElementSibling.textContent)
      status.textContent = 'Email address copied'
      copyEmail.classList.add('done')
    } catch {
      status.textContent = 'Select the email address to copy it.'
      status.classList.remove('sr')
    }
    clearTimeout(reset)
    reset = setTimeout(()=>{
      status.textContent = ''
      status.classList.add('sr')
      copyEmail.classList.remove('done')
    },2500)
  }
}

document.querySelector('form')?.addEventListener('submit',async e => {
  e.preventDefault()
  const form = e.currentTarget
  const status = form.querySelector('[role=status]')
  const button = form.querySelector('button')
  if (!form.message.value.trim()) {
    status.textContent = 'Please write a message.'
    form.message.focus()
    return
  }
  button.disabled = true
  status.textContent = 'Sending…'
  const controller = new AbortController()
  const timer = setTimeout(()=>controller.abort(),15000)
  try {
    const response = await fetch(form.action, {
      method:'POST', body:new FormData(form), headers:{Accept:'application/json'}, signal:controller.signal
    })
    if (!response.ok) throw Error('Submission failed')
    status.textContent = 'Thanks! Your message has been sent.'
    form.reset()
  } catch {
    status.textContent = 'Couldn’t confirm delivery. Try again or email sabbirakonuumb@gmail.com.'
  } finally {
    clearTimeout(timer)
    button.disabled = false
  }
})
