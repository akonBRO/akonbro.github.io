// Run from the repository root after rebuilding.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { projects, featured } from './projects.mjs'
import { toolName } from './marks.mjs'

const slugs = new Set(projects.map(p => p.slug))
const stack = new Set(projects.flatMap(p=>p.stack.map(toolName)))
assert.equal(slugs.size, projects.length, 'Duplicate project slug')
for (const slug of featured) assert(slugs.has(slug), 'Unknown featured project ' + slug)
const pages = ['/', '/research/', '/projects/', '/feedback/', ...projects.map(p => '/projects/'+p.slug+'/')]
const site = new URL('https://akonbro.github.io/')
const html = new Map(pages.map(path => [path, readFileSync(join('.',path,'index.html'),'utf8')]))
for (const [path, source] of html) {
  assert.equal(source.match(/<h1>/g)?.length,1,path)
  assert(!/sabbir@portfolio|open to work|projects completed|certifications earned/i.test(source),path)
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])
  assert.equal(ids.length,new Set(ids).size,'Duplicate IDs in '+path)
  for (const [,href] of source.matchAll(/(?:href|src|data-poster|data-src)="([^"]+)"/g)) {
    const url = new URL(href,new URL(path,site))
    if (url.origin !== site.origin) continue
    const dest = decodeURIComponent(url.pathname)
    const tool = url.searchParams.get('tool')
    if (tool) assert(stack.has(tool),path+' links to an empty tool filter '+tool)
    if (dest.endsWith('/')) {
      assert(html.has(dest),path+' links to unknown page '+dest)
      if (url.hash) assert(html.get(dest).includes('id="'+url.hash.slice(1)+'"'),path+' links to missing '+href)
    } else {
      assert(statSync(join('.',dest)).isFile(),dest)
    }
  }
}
const cv = JSON.parse(readFileSync('_src/preview.json','utf8'))
const document = readFileSync(join('public',cv.pdf))
assert.equal(createHash('sha256').update(document).digest('hex'),cv.revision,'Run python _src/preview.py after replacing the public PDF')
const home = html.get('/')
assert(home.includes('<title>Md. Sabbir Akon - Portfolio</title>'))
assert(home.includes('<meta property="og:title" content="Md. Sabbir Akon - Portfolio">'))
const dialog = home.match(/<dialog id="cv"[\s\S]+?<\/dialog>/)?.[0]
assert(dialog && dialog.includes('download=') && dialog.includes('Download CV'))
assert(home.includes('View CV') && !home.replace(dialog,'').includes('Download CV'))
assert.equal((home.match(/\sdownload=/g)||[]).length,1)
for (const id of ['experience','education']) {
  assert(home.includes('id="'+id+'" class="block chapter"'))
}
assert(home.includes('class="script" pathLength="1"'))
assert.equal((home.match(/class="sculpture"/g)||[]).length,2)
assert(home.includes('Winner · Nextern'))
assert(html.get('/projects/nextern/').includes('won the System Analysis and Design Project Showcase'))
assert(html.get('/').includes('id="research"'))
assert(html.get('/research/').includes('https://hdl.handle.net/10361/27958'))
for(const [path,source] of html) {
  assert(!source.includes('/projects/coronary/'),path)
  if(path.startsWith('/projects/'))assert(!source.includes('Coronary-3D-UNet'),path)
}
assert.equal((html.get('/').match(/class="banner illustrated"/g)||[]).length,featured.length)
assert.equal((html.get('/').match(/data-mode="/g)||[]).length,3)
for (const p of projects) {
  const path = '/projects/'+p.slug+'/'
  assert(html.get('/projects/').includes('href="'+path+'"'),p.slug)
  assert(html.get(path).includes('/public/covers/'+p.slug+'.svg'),p.slug)
  assert(Object.values(p.links).every(link => html.get(path).includes(link)),p.slug)
}
console.log('Checked',pages.length,'pages including',projects.length,'projects. All internal links and assets resolve.')
