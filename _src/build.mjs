import { createHash } from 'node:crypto'
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { projects, featured } from './projects.mjs'
import { skills, experience, education, clubs, credentials, awards, volunteering } from './profile.mjs'
import { mark, toolBelt, toolIcon, toolName, toolLink } from './marks.mjs'
import { research, citationMeta } from './research.mjs'
import { scene, skyline } from './scenes.mjs'
import { cover } from './covers.mjs'

// Update asset URLs only when their contents change, including the cached favicon.
const assets = new Map()
function asset(path) {
  if (!assets.has(path)) {
    const version = createHash('sha256').update(readFileSync(path)).digest('hex').slice(0,12)
    assets.set(path,'/' + path + '?v=' + version)
  }
  return assets.get(path)
}
const paths = {
  pause:'M9 7v10m6-10v10M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  play:'M10 8l6 4-6 4zM22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  dev:'m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  brain:'M12 4C11 0 5 1 5 6 0 7 1 12 3 13c-3 3 0 7 3 7 1 4 6 3 6-1V4c1-4 7-3 7 2 5 1 4 6 2 7 3 3 0 7-3 7-1 4-6 3-6-1M5 6l2 2m12-2-2 2M3 13l3-1m15 1-3-1M6 20q0-4 3-4m9 4q0-4-3-4M9 9l3 3 3-3',
  bot:'M12 3v4M10 3h2M6 7h12q3 0 3 3v8q0 3-3 3H6q-3 0-3-3v-8q0-3 3-3ZM1 12v4m22 0v-4M8 12v2m8-2v2M10 17h4',
  copy:'M8 8h13v13H8ZM4 16H3V3h13v1',
  check:'M4 13l5 5L20 6',
  plane:'M21 3 3 10l8 3 3 8ZM11 13 21 3',
  arrow:'M5 12h14m-6-6 6 6-6 6', up:'M6 18 18 6M6 6h12v12',
  eye:'M1.5 12S5 4.8 12 4.8 22.5 12 22.5 12 19 19.2 12 19.2 1.5 12 1.5 12ZM15.25 12a3.25 3.25 0 1 1-6.5 0 3.25 3.25 0 1 1 6.5 0Z',
  plus:'M5 12h14m-7-7v14',minus:'M5 12h14',
  down:'M12 4v16m-6-6 6 6 6-6', download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  mail:'M2 5h20v14H2zM2 6l10 8L22 6', menu:'M3 8h18M3 16h18', close:'M5 5l14 14M19 5 5 19',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon:'M21 14A9.3 9.3 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z',
  pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  github:'M9 22v-3.7c-4 .9-4-2-5.5-2.5M15 22v-3.8c0-1.1-.4-1.9-1-2.3 3.5-.4 7-1.6 7-7a5.4 5.4 0 0 0-1.5-3.7 5 5 0 0 0-.1-3.7S18.2 1 15.5 3a13 13 0 0 0-7 0C5.8 1 4.6 1.5 4.6 1.5a5 5 0 0 0-.1 3.7A5.4 5.4 0 0 0 3 9c0 5.3 3.5 6.5 7 6.9-.6.4-1 1.2-1 2.4',
  linkedin:'M3 9h3v12H3zM6.3 4.5a1.8 1.8 0 1 0-3.6 0 1.8 1.8 0 1 0 3.6 0ZM10 9h3v1.7C15 7.5 21 8 21 14v7h-3v-6c0-4-5-4-5 0v6h-3Z',
  chevron:'M6 9l6 6 6-6', back:'M19 12H5m6 6-6-6 6-6',
  star:'M12 2v20M2 12h20M5 5l14 14M5 19 19 5',
  magnify:'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0ZM16 16l5 5',
  medal:'M18 8a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM8 13l-2 9 6-4 6 4-2-9',
  heart:'M12 21 3 12C-2 4 7 0 12 7c5-7 14-3 9 5Z',
  cup:'M6 3h12v6a6 6 0 1 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v6m-5 0h10'
}
function icon(name) {
  return `<svg class="icon ${name}" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`
}
const esc = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const list = (items, render) => items.map(render).join('\n')
const email = 'sabbirakonuumb@gmail.com'
const cv = JSON.parse(readFileSync('_src/preview.json','utf8'))
const revision = cv.revision.slice(0,12)
const resume = `/public/${encodeURIComponent(cv.pdf)}?v=${revision}`
const cvLinks = list(cv.links, ({label,href,area:[x,y,w,h]}) =>
  `<a href="${esc(href)}" target="_blank" rel="noopener" aria-label="${esc(label)}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></a>`)
const viewer = `<dialog id="cv" aria-labelledby="cv-title">
  <div class="cv-toolbar">
    <h2 id="cv-title">CV preview</h2>
    <a class="btn primary" href="${resume}" download="Md_Sabbir_Akon_CV.pdf">Download CV ${icon('download')}</a>
    <button class="cv-close" type="button" aria-label="Close preview" autofocus>${icon('close')}</button>
  </div>
  <div class="cv-pages" tabindex="0" role="region" aria-label="CV page">
    <div class="cv-sheet">
      <img data-src="/public/cv-preview.svg?v=${revision}" width="${cv.width}" height="${cv.height}" alt="Md. Sabbir Akon’s one-page CV. Choose Open PDF for selectable text.">
      ${cvLinks}
    </div>
    <p role="status">Loading preview…</p>
  </div>
  <div class="cv-tools">
    <button type="button" aria-label="Zoom out" class="cv-minus">${icon('minus')}</button>
    <button type="button" aria-label="Fit to width" title="Fit to width" class="cv-fit">100%</button>
    <button type="button" aria-label="Zoom in" class="cv-plus">${icon('plus')}</button>
    <a href="${resume}" target="_blank" rel="noopener">Open PDF ${icon('up')}</a>
  </div>
</dialog>`
const socials = `<div class="socials"><a href="https://github.com/akonBRO" aria-label="GitHub">${icon('github')}</a>
<a href="https://www.linkedin.com/in/akon-sabbir/" aria-label="LinkedIn">${icon('linkedin')}</a>
<a href="mailto:${email}" aria-label="Email Sabbir">${icon('mail')}</a></div>`
const nav = {hero:'Home',projects:'Projects',research:'Research',about:'About',experience:'Experience'}
const more = {skills:'Skills',education:'Education',leadership:'Community & clubs',achievements:'Awards',certs:'Credentials',volunteering:'Volunteering'}
const navLinks = links => list(Object.entries(links), ([id,name])=>`<a href="/#${id}">${esc(name)}</a>`)
const signature = readFileSync('_src/signature.svg','utf8').replace('<svg ','<svg aria-hidden="true" ')
const logo = `<a class="logo" href="/#hero" aria-label="Sabbir Akon home">${signature}</a>`

function page(route, title, description, body) {
  const home = route === '/'
  const pageTitle = home ? 'Md. Sabbir Akon - ' + title : title + ' · Md. Sabbir Akon'
  const directory = '.' + route
  mkdirSync(directory,{recursive:true})
  writeFileSync(directory+'index.html',`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
<meta name="description" content="${esc(description)}">
${route==='/research/'?citationMeta:''}
<link rel="canonical" href="https://akonbro.github.io${route}">
<meta property="og:title" content="${esc(pageTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="https://akonbro.github.io/public/me.jpg">
<link rel="icon" href="${asset('public/icon.svg')}">
<link rel="preload" href="/public/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
${home?'<link rel="preload" href="/public/me.jpg" as="image">':''}
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="${asset('style.css')}">
<link rel="stylesheet" href="${asset('motion.css')}">
<script type="module" src="${asset('motion.js')}"></script>
<script src="${asset('app.js')}" defer></script>
<link rel="stylesheet" href="${asset('scenes.css')}">
${home?`<link rel="stylesheet" href="${asset('profile.css')}">`:''}
${route==='/'||route==='/research/'?`<link rel="stylesheet" href="${asset('research.css')}">`:''}
</head>
<body>
<a href="#main" class="skip">Skip to content</a>
<header><div class="wrap bar">
${logo}
<nav id="navigation" aria-label="Main">
${navLinks(nav)}
<details class="more"><summary>More ${icon('chevron')}</summary><div>${navLinks(more)}<a href="/feedback/">Feedback</a></div></details>
</nav>
<div class="actions">
<button class="motion-toggle" hidden>${icon('pause')}${icon('play')}</button>
<button class="theme" aria-label="Toggle dark mode">${icon('moon')}${icon('sun')}</button>
<a href="/#contact" class="btn primary">Let’s talk ${icon('up')}</a>
<button class="toggle" aria-label="Menu" aria-expanded="false" aria-controls="navigation">${icon('menu')}${icon('close')}</button>
</div>
</div><div class="progress" aria-hidden="true"></div></header>
<canvas id="atmosphere" aria-hidden="true"></canvas>
<main id="main">${body}</main>${home?viewer:''}
<footer class="wrap"><span>© 2026 Md. Sabbir Akon</span><a href="/feedback/">Leave feedback ${icon('up')}</a><a href="#main">Back to top ↑</a></footer>
</body></html>\n`)
}

const tags = stack => `<ul class="tags">${list(stack,t=>`<li>${toolIcon(t)}${esc(t)}</li>`)}</ul>`
const links = project => list(Object.entries(project.links),([name,url])=>`<a href="${url}" target="_blank" rel="noopener">${name} ${icon('up')}</a>`)
function banner(p, lazy=true) {
  const src = '/public/covers/'+p.slug+'.svg'
  if(!featured.includes(p.slug)) return `<div class="banner"><img src="${src}" alt="" width="800" height="460" ${lazy?'loading="lazy"':''}></div>`
  // Keep the layers animatable and gradient IDs unique across a grid of covers.
  const art = cover(p).replaceAll('id="','id="'+p.slug+'-').replaceAll('url(#','url(#'+p.slug+'-')
  return `<div class="banner illustrated" aria-hidden="true" data-poster="${src}">${art}</div>`
}
function card(p) {
  return `<article class="project" data-category="${p.category}" data-tools="${esc(p.stack.map(toolName).join('|'))}" data-search="${esc([p.title,p.summary,p.detail,...p.stack].join(' ').toLowerCase())}">
  ${banner(p)}
  <div class="card-body">
  <h3><a href="/projects/${p.slug}/">${esc(p.title)} ${icon('up')}</a></h3>
  <p>${p.summary}</p>${tags(p.stack)}
  <div class="links">${links(p)}</div>
  </div></article>`
}
const filters = categories => `<div class="filters" role="group" aria-label="Categories">${list(['All',...categories],c=>`<button aria-pressed="${c==='All'}">${c}</button>`)}</div>`
const heading = title => `<h2>${esc(title)}</h2>`
const clubEntries = list(clubs,([title,org,date,note])=>{
  const badge = mark(title) || `<span class="mark monogram" aria-hidden="true">${title==='Udayan Science Club'?'USC':'BULDF'}</span>`
  return `<article class="entry">${badge}<div><small>${date}</small><h3>${esc(title)}</h3><strong>${esc(org)}</strong><p>${esc(note)}</p></div></article>`
})

function chapter(id,title,entries) {
  const work = id === 'experience'
  const records = list(entries,([role,org,date,note],index)=>{
    const badge = mark(org.split(/,| · /)[0]) || `<span class="mark monogram" aria-hidden="true">Z</span>`
    const description = work ? `<p>${esc(note)}</p>`
      : `<div class="results"><span>${esc(note)}</span>${index===0?`<a href="/research/">Read thesis ${icon('arrow')}</a>`:''}</div>`
    return `<article class="milestone">
      ${badge}
      <div><small>${esc(date)}</small><h3>${esc(role)}</h3>
        <strong>${esc(org)}</strong>${description}
      </div>
    </article>`
  })
  return `<section id="${id}" class="block chapter" aria-labelledby="${id}-title">
    <div class="chapter-intro">
      <h2 id="${id}-title">${title}</h2>
      <canvas class="sculpture" width="500" height="430" aria-hidden="true"></canvas>
    </div>
    <div class="milestones">${records}</div>
  </section>`
}
function rows(entries, symbol) {
  return list(entries,([title,org,date,extra])=>`<article class="row" ${symbol==='cup'?'data-category="'+extra+'"':''}>
    ${symbol==='medal' ? mark(org) || icon(symbol) : symbol==='heart' ? mark(title.startsWith('NASA')?'NASA':org.split(' · ')[1]) || icon(symbol) : icon(symbol)}<div><h3>${extra?.startsWith('https')?`<a href="${extra}" target="_blank" rel="noopener">${title} ${icon('up')}</a>`:title}</h3>
    <p>${esc(org)}${date?' · '+date:''}</p></div></article>`)
}
function form(feedback=false) {
  const opt = feedback?' (optional)':''
  const required = feedback?'':'required'
  return `<form action="https://formspree.io/f/${feedback?'mkovvpgw':'xpqjyqkd'}" method="post">
    <input type="hidden" name="_subject" value="Portfolio ${feedback?'feedback':'message'}">
    <input class="trap" name="_gotcha" tabindex="-1" autocomplete="off" aria-label="Leave empty">
    <div class="pair">
    <label>Name${opt}<input name="name" autocomplete="name" ${required}></label>
    <label>Email${opt}<input name="email" autocomplete="email" type="email" ${required}></label></div>
    ${feedback?`<div class="pair"><label>Category<select name="category">${list(['Personal','Suggestion','Compliment','Question','Bug/Issue'],v=>`<option>${v}</option>`)}</select></label>
    <label>Rating<select name="rating">${list([1,2,3,4,5],n=>`<option value="${n}" ${n===3?'selected':''}>${n} / 5</option>`)}</select></label></div>`:'<label>Subject (optional)<input name="subject"></label>'}
    <label>${feedback?'Your feedback':'Message'}<textarea name="message" rows="4" required></textarea></label>
    <button class="btn primary">Send ${feedback?'feedback':'message'} ${icon('up')}</button><p role="status"></p>
  </form>`
}

page('/','Portfolio','Full-stack development, machine learning research and robotics by Md. Sabbir Akon, a BRAC University CSE graduate in Dhaka, Bangladesh.',`
<div class="wrap">
<section id="hero">
<div class="hero-art">
${readFileSync('_src/portrait.html','utf8')}
<div class="modes" role="group" aria-label="Explore my interests">
${list([['web','dev','Web'],['ml','brain','ML / AI'],['robotics','bot','Robotics']], ([id,glyph,title])=>`<button data-mode="${id}" aria-pressed="${id==='web'}" aria-controls="focus">${icon(glyph)}${title}</button>`)}
</div></div>
<div class="intro">
<div class="kicker">Hello, I’m</div>
<h1>Md. Sabbir <br>Akon<span>.</span></h1>
<div id="focus" aria-live="polite" aria-atomic="true">
<div class="role">Full-Stack Developer</div>
<p>I build web applications at <strong>AlgoVerse</strong> and explore machine learning and robotics. I’m a CSE graduate from <strong>BRAC&nbsp;University</strong>.</p></div>
<div class="buttons"><a href="#projects" class="btn primary">View projects ${icon('down')}</a><a href="${resume}" class="btn view-cv" aria-haspopup="dialog" aria-controls="cv">View CV ${icon('eye')}</a></div>
<div class="social-line">${socials}<span>${icon('pin')} Dhaka, Bangladesh</span></div>
</div>
</section>
${toolBelt}
<section id="projects" class="block">${scene("projects")}
<div class="section-head">${heading('Featured work')}<a class="all" href="/projects/">View all projects ${icon('arrow')}</a></div>
<div class="cards">${list(featured,slug=>card(projects.find(p=>p.slug===slug)))}</div>
</section>
${research(icon)}
<section id="about" class="block split">
<div>${heading('About me')}<p class="lead">I’m Sabbir Akon, a full-stack developer based in Dhaka, Bangladesh.</p>
<p>I got my start maintaining WordPress sites and later moved into backend development. Today I build web applications at AlgoVerse, where I get to shape both how a feature works and how it feels to use.</p>
<p>I earned my degree in Computer Science and Engineering at BRAC University. Along the way, I competed in robotics and researched how deep learning can help interpret medical images.</p>
<p>I joined the university’s Computer Club as a general member and went on to lead event planning as Assistant Director. I also played goalkeeper for Dhanshiri House. Both roles taught me to stay calm and communicate clearly under pressure.</p></div>
${skyline}
</section>
<section id="skills" class="block">${scene("skills")}${heading('Skills & tools')}<div class="skill-grid">${list(skills,([title,description,examples])=>`<details class="skill">
<summary><span>${esc(title)}${icon('chevron')}</span><span class="skill-copy">${esc(description)}</span></summary>
<div class="skill-examples">${list(examples,slug=>{
  const project=projects.find(p=>p.slug===slug)
  return `<a href="/projects/${slug}/">${esc(project.title)} ${icon('up')}</a>`
})}</div></details>`)}</div>
<p><strong>Languages</strong> · Bangla (native), English (professional), Hindi and Spanish (limited working proficiency)</p></section>
${chapter('experience','Experience',experience)}
${chapter('education','Education',education)}
<section id="leadership" class="block">${scene("leadership")}${heading('Community & clubs')}<div class="club-grid">${clubEntries}</div></section>
<section id="achievements" class="block filterable">${scene("achievements")}
<div class="section-head">${heading('Awards & recognition')}${filters(['Technology','Football'])}</div>
<div class="rows">${rows(awards,'cup')}</div></section>
<section id="certs" class="block">${scene("certs")}${heading('Credentials')}<div class="rows">${rows(credentials.slice(0,6),'medal')}</div>
<details class="expand"><summary>More credentials ${icon('chevron')}</summary><div class="rows">${rows(credentials.slice(6),'medal')}</div></details></section>
<section id="volunteering" class="block">${scene("volunteering")}${heading('Volunteering')}<div class="rows">${rows(volunteering,'heart')}</div></section>
<section id="contact" class="block split">
<div>${heading('Let’s talk')}<p>Have a project in mind or a question about my work?</p>
<div class="mail-row"><a class="address" href="mailto:${email}">${email}</a>
<button class="copy-email" title="Copy email" aria-label="Copy email address" hidden>${icon('copy')}${icon('check')}</button><span role="status" class="sr"></span></div>
<a class="address" href="tel:+8801648397428">+880 1648 397 428</a>${socials}${scene("contact")}</div>
${form()}</section>
</div>`)

page('/research/','Coronary-3D-UNet · Research','Undergraduate thesis at BRAC University on coronary artery segmentation and stenosis assessment in 3D CT angiography.',research(icon,true))

page('/projects/','All projects','Browse projects by area, technology or title.',`
<section class="wrap sub filterable">${scene("projects")}<a href="/#projects" class="all">${icon('back')} Featured work</a>
<div class="section-head"><h1>All projects<span>.</span></h1><label class="search">${icon('magnify')}<input type="search" aria-label="Search projects" placeholder="Search projects or tools"></label></div>
${filters(new Set(projects.map(p=>p.category)))}
<p role="status" class="empty" hidden>No projects match. Try another search or category.</p>
<h2 class="sr">Project list</h2><div class="cards">${list(projects,card)}</div></section>`)

for (const [index,p] of projects.entries()) {
  const next = projects[(index+1)%projects.length]
  writeFileSync('public/covers/'+p.slug+'.svg',cover(p))
  page('/projects/'+p.slug+'/',p.title,p.summary,`
  <section class="wrap sub detail">
  <a href="/projects/" class="all">${icon('back')} All projects</a>
  <div class="split"><div><div class="kicker">${p.category} · ${p.date}</div>
  <h1>${esc(p.title)}<span>.</span></h1><p class="lead">${p.summary}</p>
  <div class="links">${links(p)}</div></div>${banner(p,false)}</div>
  <div class="block split"><div><h2>Project overview</h2><p>${p.detail}</p></div>
  <div><h2>Tools & methods</h2><ul class="tags">${list(p.stack,t=>`<li><a href="${toolLink(t)}">${toolIcon(t)}${esc(t)} ${icon('up')}</a></li>`)}</ul></div></div>
  <a class="all" href="/projects/${next.slug}/">Next project · ${next.title} ${icon('arrow')}</a></section>`)
}
page('/feedback/','Feedback','Send feedback to Sabbir about this website.',`
<section class="wrap sub"><a href="/" class="all">${icon('back')} Home</a>
<div class="split"><div><h1>Feedback<span>.</span></h1><p>Tell me what worked, share an idea or report a bug. You can leave your name and email blank.</p></div>${form(true)}</div></section>`)
