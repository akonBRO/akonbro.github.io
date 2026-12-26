// Local assets and sources are listed in public/logos/SOURCES.md.
const organisations = {
  'AlgoVerse Ltd.': 'algoverse.jpg',
  'GAOTek Inc.': 'gao.png',
  'BRAC University': 'brac.svg',
  'Udayan Higher Secondary School': 'udayan.png',
  'Willes Little Flower School & College': 'willes.jpg',
  'BRAC University Computer Club': 'bucc.svg',
  'BASIS Students’ Forum': 'basis.png',
  'Pro5.ai': 'pro5.png',
  NASA: 'nasa.png',
  DataCamp: 'datacamp.svg',
  Coursera: 'coursera.png',
  'Notre Dame College': 'ndc-icon.png'
}
export function mark(name) {
  const file = organisations[name]
  if (!file) return ''
  return `<span class="mark"><img src="/public/logos/${file}" alt="" loading="lazy" width="48" height="48"></span>`
}
const tools = {
  React:'react', Python:'python', 'Next.js':'nextjs', TypeScript:'typescript',
  'Node.js':'nodejs', PyTorch:'pytorch', MongoDB:'mongodb', PostgreSQL:'postgresql',
  Arduino:'arduino', 'Tailwind CSS':'tailwindcss', Playwright:'playwright', 'C++':'cplusplus',
  JavaScript:'javascript', PHP:'php', Bootstrap:'bootstrap', C:'c', SQLite:'sqlite',
  MySQL:'mysql', Express:'express', 'scikit-learn':'scikitlearn', Supabase:'supabase',
  OpenGL:'opengl', Vercel:'vercel', WordPress:'wordpress'
}
export function toolName(tag) {
  return tag === 'Next.js 15' ? 'Next.js' : tag === 'MongoDB Atlas' ? 'MongoDB' : tag
}
export function toolIcon(tag) {
  const file = tools[toolName(tag)]
  return file ? `<img class="tool-icon ${file}" src="/public/tech/${file}.svg" alt="" width="24" height="24" loading="lazy">` : ''
}
export function toolLink(tag) {
  return `/projects/?tool=${encodeURIComponent(toolName(tag))}`
}
const strip = ['React','Python','Next.js','TypeScript','Node.js','PyTorch','MongoDB','PostgreSQL','Arduino','Tailwind CSS','Playwright','C++']
export const toolBelt = `<div class="belt" role="group" aria-label="Explore projects by technology">
  <div class="belt-window"><div class="belt-track">${strip.map(t=>`<a href="${toolLink(t)}" title="View ${t} projects">${toolIcon(t)}${t}</a>`).join('')}</div></div>
</div>`
