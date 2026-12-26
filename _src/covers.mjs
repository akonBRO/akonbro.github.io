// The artwork is decorative. Every card also has a text title and description.
const repeat = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const label = (text,x,y,size,fill='white') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="bold" letter-spacing="-3" fill="${fill}" font-family="Arial,sans-serif">${text}</text>`
const gradient = (id,a,b) => `<linearGradient id="${id}" x2=".9" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const canvas = (a,b,art) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 460">
${gradient('bg',a,b)}<rect width="800" height="460" fill="url(#bg)"/>${art}</svg>`

const designs = {
  nextern: canvas('#1e105b','#7547ff',`
    ${gradient('p','#cdbbff','#6542fb')}${gradient('q','#7b59ff','#241471')}
    ${repeat(7,i=>`<g style="--i:${i}" class="step" transform="translate(${260+i*103} ${530-i*64})">
      <path fill="url(#q)" d="M0 0l115-46v334L0 315Z"/>
      <path fill="url(#p)" d="M0 0l-88-50v300l88 65Z"/>
      <path fill="#d7ceff" d="M0 0l-88-50L27-96l88 50Z"/>
      </g>`)}
    <g fill="none" stroke="white" opacity=".18">${repeat(6,i=>`<path d="M${330+i*75} 0l-520 285"/>`)}</g>
    <path fill="white" d="M78 247v-73h19l37 44v-44h20v73h-20l-36-43v43Z"/>
    <path class="launch" fill="#c4ff56" d="M128 148h52v52l-15-15v-22h-22Z"/>
    ${label('Nextern',182,246,91)}`),
  'doctor-tracker':canvas('#023238','#0a8b83',`
    <g stroke="#75ffe4" stroke-width="1.4" fill="none">
    ${repeat(40,i=>`<path opacity="${(.18+i/80).toFixed(2)}" d="M-40 ${255+i*7} C280 ${60+i*12} 350 ${800-i*9} 850 ${60+i*6}"/>`)}
    </g>
    <path class="pulse-line" pathLength="1" d="M0 130h457l23-38 24 64 42-135 26 109h228" stroke="#47efc4" stroke-width="4" fill="none" opacity=".45"/>
    <path class="pulse" d="M77 213h34v-34h38v34h34v38h-34v34h-38v-34H77Z" fill="#73ffda"/>
    ${label('Doctor Tracker',207,255,75)}`),
  busalert: canvas('#ffdc69','#ff9c25',`
    <g fill="none" stroke="white" opacity=".28" stroke-width="14">
    <path d="M-10 60l230 55L430-9m-230 550L450 48l405 116M35-10l141 480m355-17L825 22M-20 322l860 70M611-90 490 600"/>
    </g>
    <path class="route" d="M-40 321C195 465 437 341 493 301S576 114 458 80Q383 58 362 124" fill="none" stroke="#512d17" stroke-dasharray="13 14" stroke-width="5"/>
    <g class="coach" transform="translate(524 100) rotate(-8 100 110)">
    <rect fill="#462209" opacity=".25" x="-18" y="211" rx="35" width="260" height="35"/>
    <path stroke="#202332" stroke-width="29" stroke-linecap="round" d="M40 187v35m140 0v-35"/>
    <rect width="220" height="207" fill="#222735" rx="45"/>
    <rect x="11" y="43" width="198" height="99" rx="17" fill="#a9e8ee"/>
    <path fill="#fff" opacity=".65" d="M66 43h57l-66 99H17ZM146 43h18l-64 99H82Z"/>
    <rect x="60" y="14" width="100" height="16" rx="8" fill="#ffbe30"/>
    <circle cx="39" cy="174" r="15" fill="white"/><circle cx="181" cy="174" r="15" fill="white"/>
    <path stroke="#fff" stroke-width="6" d="M80 169h60m-60 12h60"/>
    </g>${label('BusAlert BD',54,256,81,'#202332')}`),
  polashi:canvas('#200e18','#892b30',`
    <g stroke="#ffca76" fill="none" opacity=".3">${repeat(14,i=>`<circle cx="605" cy="218" r="${100+i*18}"/>`)}</g>
    ${repeat(3,i=>`<g class="playing-card" style="--angle:${24-i*22}deg"><g transform="translate(508 84) rotate(${i*22-24} 80 255)">
    <rect width="176" height="267" rx="14" fill="${['#351822','#c07a49','#591620'][i]}" stroke="#edc88d" stroke-width="4"/>
    <rect x="12" y="12" width="152" height="243" fill="none" stroke="#edc88d"/>
    <path fill="#ffda93" d="M31 97l35 26 22-43 22 43 35-26-21 66H52Zm22 74h70v9H53Z"/></g></g>`)}
    ${label('Polashi',62,237,103,'#ffdfa6') }${label('O N L I N E',70,293,34,'#ffdfa6')}`),
  bright:canvas('#1c48cd','#579aff',`
    <circle cx="672" cy="172" r="190" fill="#ffdb70"/>
    <g class="cap"><path d="M477 158l162-66 163 66-165 65Z" fill="#122a70"/>
    <path d="M540 198v58q99 74 196 0v-58l-98 41Z" fill="#163d9a"/>
    <path stroke="white" stroke-width="7" fill="none" d="M638 153l-121 12v105"/>
    <circle cx="517" cy="270" r="12" fill="white"/></g>
    ${label('Bright',57,208,100)}${label('Educations',61,290,75)}`),
  river:canvas('#083649','#007f95',`
    <circle cx="625" cy="164" r="109" fill="#ffd684"/>
    <path d="M0 350 Q180 311 381 338T800 297V460H0Z" fill="#018fa2"/>
    <g class="skimmer">
      <path d="M450 251H770L713 319H499Z" fill="#d7f8ed"/>
      <path d="M486 295h246l-19 24H499Z" fill="#fc6335"/>
      <path d="M522 251v-94h133v94M573 157v-37h35v37" fill="#14394c"/>
      <path d="M535 171h46v43h-46zm59 0h46v43h-46z" fill="#7ae9dd"/>
      <circle cx="591" cy="119" r="14" fill="#f55625"/>
      <path d="M555 95q36-35 72 0M538 77q53-52 106 0" class="ping" stroke="#174259" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M659 245l100 82" stroke="#15394b" stroke-linecap="round" stroke-width="30"/>
      <path class="route" d="M659 245l100 82" stroke="#7ae9dd" stroke-dasharray="12 15" stroke-width="13"/>
    </g>
    ${repeat(5,i=>`<path class="wake" d="M-40 ${340+i*28}q60-25 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0" stroke="#7ae9dd" opacity="${.8-i*.13}" stroke-width="5" fill="none"/>`)}
    ${label('River Cleaning',43,192,59)}${label('Robot',43,272,79)}`)
}

// Smaller studies use a two-tone poster and a subject-specific line drawing.
const studies = {
  'future':['Future Companies','#244c47','M-93 23v-75q0-25 28-25H65q28 0 28 25v75M-86 62v20m172-20v20M-84 20v-24a16 16 0 0 0-32 0v64h232V-4a16 16 0 0 0-32 0v24Z'],
  'bracu-share':['BRACU Share','#344aa7','M-90-73H90V53H3l-52 48V53h-41ZM-50-32H50M-50 7H7'],
  pasadena:['Pasadena','#194169','M-22-90h44v44h-44ZM0-46V8m-88 30V8H88v30M-108 38h40v40h-40ZM68 38h40v40H68Z'],
  cinebook:['CineBook','#a7372b','M-90-82H90V82H-90ZM-57-82V82M57-82V82M-90-32h33m114 0h33M-90 28h33m114 0h33M-20-35l52 35-52 35Z'],
  'line-robot':['BOT_BHAI','#4b3995','M-94-56H94V70H-94ZM0-56V-92M-51-10v20m102-20v20M-27 41h54'],
  src:['SRC','#602391','M80 0A80 80 0 1 0-80 0 80 80 0 1 0 80 0ZM0-74 64 41H-64ZM0-74V0L-64 41M0 0l64 41'],
  plane:['Plane Adventure','#0d5c99','M0-108 20-76V-28L110 19V42L20 20V68L49 95H-49L-20 68V20L-110 42V19L-20-28V-76Z'],
  minivsfs:['MiniVSFS','#445068','M-98-72h70l21 28H98V76H-98ZM-98-12H98'],
  electromber:['Electromber','#a44508','M25-100-72 14h65l-19 90L75-19H7Z'],
  insurance:['Travel Insurance','#0e746d','M0-92 83-60Q92 48 0 98Q-92 48-83-60ZM-40 0l25 25 56-60'],
  clubsync:['ClubSync','#5c43b8','M-94-70H94V83H-94ZM-94-20H94M-48-89v37m96-37v37M-36 24l21 21 45-43'],
  bank:['Banking','#12634e','M-103-37 0-96 103-37ZM-70-8v65M0-8v65M70-8v65M-96 82H96'],
  oca:['OCA','#514aa9','M-81-60a81 32 0 1 0 162 0 81 32 0 1 0-162 0V60a81 32 0 0 0 162 0V-60M-81 0a81 32 0 0 0 162 0'],
  football:['Summer ’22','#236035','M90 0a90 90 0 1 0-180 0 90 90 0 1 0 180 0ZM0-40 42-10 27 36H-27L-42-10ZM0-40V-90M42-10 85-29M27 36 53 72M-27 36-53 72M-42-10-85-29'],
  apple:['Homepage Study','#474855','M-110-73H110V60H-110ZM-110-37H110M-36 89H36M0 60V89'],
  billing:['Billing','#225675','M-72-91H72V91L40 71 0 91-37 71-72 91ZM-38-47H38M-38-8H38M-38 31H0'],
  city:['Modern City','#146b66','M-110 91H110M-95 91V-36H-32M-32 91V-94H37V91M37-15H93V91M-6-59H9M-6-24H9M-6 11H9']
}
export function cover({slug}) {
  if(designs[slug]) return designs[slug]
  const [name,color,path] = studies[slug]
  return canvas('#0d1722',color,`<g fill="none" stroke="white">
  ${repeat(12,i=>`<circle cx="643" cy="230" r="${140+i*i*2}" opacity=".22"/>`)}
  <path transform="translate(643 230) rotate(-10)" d="${path}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>
  ${label(name,50,254,Math.min(86,Math.round(880/name.length)))}`)
}
