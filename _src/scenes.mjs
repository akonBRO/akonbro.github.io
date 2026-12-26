// Decorative illustrations share the site's motion preference. No remote assets.
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const row=(n,x,y,w,h,step)=>repeat(n,i=>`<rect x="${x+i*step}" y="${y}" width="${w}" height="${h}"/>`)
const buildings=(n,ground,seed)=>repeat(n,i=>{
  const h=25+Math.round(Math.abs(Math.cos((i+seed)*9.96)*94))
  const x=i*31
  return `<path d="M${x} ${ground}v-${h}h6v-8h14v8h10v${h}Z"/>`
})
export const skyline=`<figure class="dhaka">
<figcaption><span>Dhaka, Bangladesh</span><time class="clock"></time></figcaption>
<svg role="img" aria-label="An illustrated Dhaka skyline with the National Parliament House, Shaheed Minar and an elevated metro train" viewBox="0 0 640 380">
<defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#ffd3a5"/><stop offset="1" stop-color="#ffede0"/></linearGradient>
  <linearGradient id="river" x2="0" y2="1"><stop stop-color="#448586"/><stop offset="1" stop-color="#153f50"/></linearGradient>
</defs>
<path class="sky" fill="url(#sky)" d="M0 0H640V380H0Z"/>
<circle class="dusk" cx="419" cy="165" r="102" fill="#ff622e"/>
<g class="night" fill="#fff9d1"><circle cx="426" cy="90" r="43"/>
${repeat(45,i=>`<circle cx="${(i*163)%640}" cy="${(i*137)%153}" r="${i%2+1}"/>`)}</g>
<g class="clouds" fill="#fff2d8">
<path d="M217 106h172q0-13-30-12-19-33-46-8-22-44-52 5-37 0-44 15M485 79h155q-5-12-26-12-14-21-32-6-28-35-53 3-32-2-44 15M-5 139h207q-14-17-45-11-35-45-66-5-16-15-31 2-49-5-65 14"/>
</g>
<g class="birds" stroke="#173748" stroke-linecap="round" stroke-width="3" fill="none">
  <path d="M170 94q12-4 17 7 5-10 15-9m-63-18q9-4 14 6 5-9 13-7m57 11q5-4 11 4 3-7 11-6"/>
</g>
<g class="far" fill="#e59166">${buildings(21,258,2)}</g>
<g class="near" fill="#bb7050">${buildings(21,291,6)}</g>
<g class="night" fill="#ffde96">${repeat(21,i=>row(3,i*31+2,246-(i%3)*12,5,7,9))}</g>
<g fill="#923c35">
<circle cx="498" cy="227" r="42"/>
</g>
<g stroke="#fff1ca" fill="none" stroke-width="9">
<path d="M459 276V163l18-31h43l18 31v113M498 276V163l10-29M413 276v-91h26v91m119 0v-91h26v91M377 276v-64h18v64m207 0v-64h18v64"/>
</g>
<path d="M0 285h640v42H0Z" fill="#235b61"/>
<path d="M30 294V183l40-21 39 21v-25l69-32 71 32v25l32-21 39 21v111Z" fill="#fce2ae"/>
<g fill="#dc8458"><path d="M30 294V183l40-21v132M178 126l71 32v136h-71zm103 36 39 21v111h-39Z"/></g>
<g fill="#174450"><circle cx="71" cy="211" r="25"/><circle cx="282" cy="211" r="25"/>
<path d="M127 207l51-62 52 62ZM150 223h56v50h-56Z"/><path fill="#ffc99a" d="M174 144h8v64h-8zM30 210h80v5H30zm220 0h71v5h-71z"/></g>
<path d="M0 307h640v73H0Z" fill="url(#river)"/>
<g fill="#fbb586" opacity=".68" class="reflections">${repeat(18,i=>`<rect x="${329+Math.sin(i)*90}" y="${310+4*i}" width="${135-i*5}" height="2"/>`)}</g>
<g fill="#143845"><path d="M0 279h640v13H0Z"/>${repeat(5,i=>`<path d="M0 287h62l-21 16v17H21V303Z" transform="translate(${i*146} 0)"/>`)}</g>
<g class="metro">
${repeat(3,i=>`<g transform="translate(${i*122},0)"><rect width="120" height="32" y="247" rx="6" fill="#fff8da"/><path d="M0 271h120" stroke="#1ab97b" stroke-width="5"/><g fill="#112e3a">${row(7,6,252,12,12,16)}</g></g>`)}
<path d="M366 247h20q18 1 22 32h-42Z" fill="#fff5d3"/><path d="M378 251h18l8 14h-26Z" fill="#112e3a"/>
</g>
<g class="ferry"><path d="M59 344h129l-25 13H84Z" fill="#091e2b"/><path d="M90 343q25-33 58 0Z" fill="#ffba64"/><path d="M155 329l32 35" stroke="#ffdcc1" stroke-width="3"/></g>
</svg></figure>`

// Blueprint for the work gallery. Blocks stack to form the assembled corner.
const cube=`<path fill="#ffecd7" d="M0 0l44-24L88 0 44 24Z"/><path fill="#ff9058" d="M0 0v49l44 24V24Z"/><path fill="#f95a23" d="M88 0v49L44 73V24Z"/>`
const blueprints=`<svg viewBox="0 0 420 160" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
<g opacity=".48" stroke-dasharray="5 6"><path d="M10 141 269 0M38 159 335 0M0 52l200 108M151 0l265 143M46 1l295 159"/></g>
<path d="M65 35h18m-9-9v18m272 31h18m-9-9v18M118 74V30m153 51V32m-153 5h153m-151 6 8-12m131 12 8-12"/>
<g transform="translate(150 82) scale(.82)"><g class="block-one">${cube}</g></g>
<g transform="translate(224 82) scale(.82)"><g class="block-two">${cube}</g></g>
<g transform="translate(187 102) scale(.82)">${cube}</g>
<g transform="translate(187 58) scale(.82)"><g class="block-three">${cube}</g></g></svg>`

const chip=`<svg viewBox="0 0 520 164" fill="none" stroke="currentColor" stroke-width="2">
${repeat(2,i=>`<g transform="translate(${i*520} 0) scale(${i?-1:1} 1)">
${repeat(6,j=>`<path d="M${j%2*44+14} ${11+j*28}H${130+j*5}L185 ${52+j*12}H210" opacity=".48"/>
<circle cx="${j%2*44+14}" cy="${11+j*28}" r="4"/>
<path class="packet" style="--d:-${i*1.2+j*.38}s" d="M${j%2*44+14} ${11+j*28}H${130+j*5}L185 ${52+j*12}H210"/>`)}</g>`)}
<rect x="210" y="32" width="100" height="100" rx="16" fill="#173659"/>
<rect x="220" y="42" width="80" height="80" rx="10" stroke="#7fc0ff"/>
<path d="M244 70l-12 12 12 12m32 0 12-12-12-12m-10-8-12 40" stroke="#d6f4ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
// Isometric illustrations for the two timeline headers.
const laptop=`<svg viewBox="0 0 270 180" fill="none" stroke-linejoin="round" stroke-linecap="round">
<g stroke="#b3481c" stroke-width="1.6" opacity=".53">
  <path d="M3 59h22l14-16h22m133 96h34l12-18h21M200 37h24l12-16h17" stroke-dasharray="3 5"/>
  <circle cx="5" cy="59" r="3"/><circle cx="254" cy="21" r="3"/><circle cx="263" cy="121" r="3"/>
</g>
<path d="m28 130 111 45 105-35-121-36Z" fill="#bd4b17" opacity=".16"/>
<g stroke="#302737" stroke-width="2.4">
  <path d="m31 122 101-39 106 43v8l-99 36-108-41Z" fill="#ee7840"/>
  <path d="m31 122 107 40 100-36-107-40Z" fill="#fff0cf"/>
  <path fill="#453649" d="M115 17q1-9 10-7l107 34q7 2 5 11l-10 74-123-43Z"/>
  <path fill="#263044" d="M109 20q1-9 10-7l106 34q8 2 6 11l-10 73-123-42Z"/>
</g>
<g transform="matrix(1 .33 -.135 1 116 22)">
  <rect width="109" height="61" rx="3" fill="#111a2b"/>
  <path d="M0 12h109" stroke="#3b465f" stroke-width="1.6"/>
  <circle cx="6" cy="6" r="2" fill="#ff8754"/><circle cx="13" cy="6" r="2" fill="#ffcd69"/><circle cx="20" cy="6" r="2" fill="#55e2ae"/>
  <g stroke-width="3">
    <path d="M9 21h20m-14 8h15M9 52h11" stroke="#ff8b54"/>
    <path class="code-line" d="M35 21h37m-36 8h16m-33 8h41m-45 8h21" stroke="#fff1dd"/>
    <path class="code-line later" d="M79 21h12m-33 8h23m-15 8h24M42 45h16" stroke="#67cdbd"/>
    <path class="caret" d="M26 50v5" stroke="#ffab40"/>
  </g>
</g>
<g transform="matrix(1 .37 -1 .36 106 95)">
  <rect width="96" height="43" fill="#3a3547" rx="3"/>
  <path d="M0 11h96M0 22h96M0 33h96M12 0v43M24 0v33M36 0v33M48 0v33M60 0v33M72 0v33M84 0v43" stroke="#ffdfc2" stroke-width="2"/>
  <rect x="31" y="47" width="36" height="17" rx="2" fill="#e9c7af" stroke="#9e7763"/>
</g>
<g class="code-window">
  <g transform="matrix(1 -.32 0 1 34 68)" stroke-linejoin="round">
    <rect x="-4" y="-4" width="64" height="45" rx="7" fill="#ffba72" stroke="#82361d" stroke-width="2.3"/>
    <rect width="64" height="45" rx="7" fill="#ff601e" stroke="#82361d" stroke-width="2.3"/>
    <path d="m20 14-9 9 9 8m23-17 9 9-9 8m-8-21-7 25" stroke="#fff6df" stroke-width="4.7"/>
  </g>
</g>
<path class="shine" d="M72 10q1 12 13 13-12 1-13 13-1-12-13-13 12-1 13-13M250 67q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8" fill="#ff661b"/>
</svg>`
const bookLayer=colour=>`<path d="m52 107 83-32 89 35v20l-84 35-88-35q-9-9 0-23Z" fill="${colour}"/>
  <path d="m140 145 80-32v14l-80 33Z" fill="#fff5d6"/>
  <path d="m145 150 57-23m-43 22 59-24" stroke="#c8ac8b" stroke-width="1.3"/>
  <path d="M52 107l88 35v23" fill="none"/>
  <path d="m65 118 55 22" stroke="#fff6cd" stroke-width="3"/>`
const cap=`<svg viewBox="0 0 270 180">
<g fill="none" stroke="#606cbb" stroke-width="1.7" opacity=".64">
  <path d="m7 83 52-47 73 24 85-35 43 47" stroke-dasharray="4 5"/>
  <circle cx="8" cy="83" r="3"/><circle cx="59" cy="36" r="3"/><circle cx="217" cy="25" r="3"/><circle cx="260" cy="72" r="3"/>
</g>
<path d="m23 134 110 41 108-38-118-41Z" fill="#4443ab" opacity=".21"/>
<g stroke="#242a51" stroke-linejoin="round" stroke-width="2">
  <g transform="translate(-9 1)">${bookLayer('#526bd9')}</g>
  <g transform="translate(4 -22)">${bookLayer('#ff854c')}</g>
  <path d="m56 85 89 35 83-32-88-35Z" fill="#ffab70"/>
  <path d="m161 124 12-5v25l-6-3-6 8Z" fill="#4168ca"/>
</g>
<g class="mortarboard" stroke-linejoin="round" stroke="#172343" stroke-width="2.4">
  <path d="M84 53v36q51 34 102 0V53Z" fill="#213456"/>
  <path d="M136 60v44q25-1 50-15V53Z" fill="#111d37"/>
  <path d="m39 48 98-34 95 34v7l-95 36-98-36Z" fill="#243357"/>
  <path d="m39 48 98-34 95 34-95 36Z" fill="#445997"/>
  <path d="m56 48 81-28 78 28-78 29Z" fill="#344575" stroke="#6578b5" stroke-width="1.7"/>
  <path d="m137 48-65 14v10" stroke="#ffbd35" stroke-width="4" fill="none"/>
  <ellipse cx="137" cy="47" rx="8" ry="4.5" fill="#ffcb4c" stroke-width="1.6"/>
  <g class="tassel" stroke="#a56124" stroke-width="1.6">
    <path d="M72 70v24" stroke="#f39930" stroke-width="4"/>
    <path d="M70 92q-7 8-7 28 9 5 18 0 0-20-7-28Z" fill="#ffb938"/>
    <circle cx="72" cy="92" r="5" fill="#ffe19b"/>
    <path d="m72 100-2 17" stroke="#fff1b0"/>
  </g>
</g>
<path class="shine" d="M37 61q1 13 14 14-13 1-14 14-1-13-14-14 13-1 14-14M239 58q2 10 11 11-9 1-11 11-1-10-11-11 10-1 11-11" fill="#5365cf"/>
</svg>`
const community=`<svg viewBox="0 0 340 150">
${repeat(5,i=>`<g transform="translate(${38+i*65} ${22+Math.sin(i*1.9)*9})">
  <g class="cheer" style="--d:-${i*.34}s" fill="${['#147869','#ffba52','#fc6124','#6851bc','#3f93a7'][i]}">
    <path d="M-22 119V76L-48 45Q-51 33-40 34L-12 55H12L40 27Q52 27 49 40L22 76v43Z"/>
    <circle cy="33" r="17"/><path fill="none" stroke="#181a23" stroke-width="2.5" d="M-7 35q6 9 14 0"/>
    <circle cx="-7" cy="28" r="2" fill="#181a23"/><circle cx="7" cy="28" r="2" fill="#181a23"/>
  </g>
</g>`)}</svg>`
const football=`<svg viewBox="0 0 200 155">
  <ellipse cx="100" cy="144" rx="54" ry="6" fill="#078055" opacity=".22" class="shadow"/>
  <g class="football" fill="#162134" stroke="#162134" stroke-width="3" stroke-linejoin="round">
    <circle cx="100" cy="75" r="53" fill="#fffdf6"/>
    <path d="M100 55 119 69 112 91H88L81 69Z"/>
    ${repeat(5,i=>`<path transform="rotate(${72*i} 100 75)" d="M100 56V38m-15-13 15 14 15-14Q100 19 85 25Z"/>`)}
  </g></svg>`
const award=`<svg viewBox="0 0 200 155" fill="#ffbc2d" stroke="#8c4a0f" stroke-width="3" stroke-linejoin="round">
<path d="M68 30H34q0 48 45 49m53-49h34q0 48-45 49" fill="none" stroke="#eda12c" stroke-width="10"/>
<path d="M92 87h16v30l21 9H71l21-9Z"/>
<path d="M54 14h92q-3 81-46 81T54 14Z"/>
<path d="M64 23q0 38 17 54" stroke="#fff4bc" stroke-width="6" fill="none"/>
<path d="M100 29l7 15 17 2-12 12 3 17-15-8-15 8 3-17-12-12 17-2Z" fill="#fff5d0" stroke="none"/>
<path d="M63 126h74v16H63Z" fill="#39261c"/>
<path class="glint" fill="#ff9221" stroke="none" d="M157 0q1 18 21 20-20 1-21 20-2-18-21-20 19-2 21-20"/></svg>${football}`
const seal=`<svg viewBox="0 0 240 155" fill="none" stroke="currentColor">
<rect x="20" y="12" width="183" height="126" rx="9" stroke-width="3" fill="var(--surface)"/>
<rect x="28" y="20" width="167" height="110" rx="6"/>
<path stroke-width="5" d="M50 52h100m-100 18h75m-75 19h36"/>
<path class="autograph" pathLength="1" d="M52 115q37-45 27-25t-8 19q14-19 15-8t9 0q7 8 17-2t8 3h32" stroke="#4272b0" stroke-width="3"/>
<path d="M177 99l-12 49 21-13 16 15 3-47" fill="#f35d33"/>
<circle cx="191" cy="88" r="34" fill="#ffbc39"/>
<circle cx="191" cy="88" r="26" stroke-dasharray="2 3" stroke-width="3"/>
<path class="seal-check" d="M176 88l10 10 19-23" stroke-width="6"/></svg>`
const grow=`<svg viewBox="0 0 272 156" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M14 88h54q17-15 38-12l42 11q9 3 5 13l75-23q10-3 17 6l-78 46q-16 9-35 7l-64-10H14" fill="#ffc69b"/>
<path d="M112 98q39 13 41 2" fill="none"/><path d="M11 77h59v62H11Z" fill="#057d71"/>
<g class="plant"><path d="M151 78q-1-39 40-65M153 68q-11-26-37-34" fill="none"/>
<path d="M158 52q-2-45 62-45-8 46-62 45Z" fill="#14916d"/><path d="M145 55Q98 59 93 20q44-1 52 35Z" fill="#9ecd65"/></g></svg>`
const mail=`<svg viewBox="0 0 515 184" fill="none" stroke-width="2.5" stroke="currentColor" stroke-linejoin="round">
<path stroke-dasharray="5 6" d="M14 83C89-4 254 71 173 128S86 26 315 78Q374 91 419 88" />
<g transform="translate(361 42)"><path d="M0 47l67-45 67 45v82H0Z" fill="#ed713f"/>
<g class="letter"><rect x="12" y="11" width="110" height="79" rx="6" fill="#fffaeb"/>
<path d="M28 32h74M28 44h39" /></g>
<path d="M0 47l67 43 67-43v82H0Z" fill="#ffb05d"/><path d="M0 129l67-48 67 48Z" fill="#ff874f"/></g>
<g class="send-plane"><path d="M-15-15 24 0l-39 15 9-15Z" fill="var(--orange)"/><path d="M-6 0h25"/></g></svg>`

const scenes={projects:blueprints,skills:chip,experience:laptop,education:cap,leadership:community,achievements:award,certs:seal,volunteering:grow,contact:mail}
// Wide layers sit behind the text. Keep detailed motion near the edges.
const backgrounds={
  skills:repeat(2,k=>`<g transform="translate(${k*1440} 0) scale(${k?-1:1} 1)">
    ${repeat(7,i=>`<g fill="none" stroke="currentColor" stroke-width="2"><path d="M0 ${105+i*54}h${60+i*8}l54 54h${150-i*12}"/><circle cx="${270-i*4}" cy="${159+i*54}" r="6"/></g>`)}
  </g>`),
  leadership:repeat(10,i=>`<g transform="translate(${i*160} ${45+Math.sin(i*37)*35}) rotate(${i%2?14:-12})">
    <path class="bubble" style="--d:-${i*.63}s" d="M0 0h81q19 0 19 19v30q0 18-19 18H36L13 86V67H0q-17 0-17-18V19Q-17 0 0 0Z" fill="${['#5b70eb','#ef712e','#149b87'][i%3]}"/>
  </g>`),
  achievements:repeat(38,i=>`<g transform="translate(${(i*233)%1440} ${(i*87)%250})">
    <path class="confetti" style="--d:-${i*.53}s" d="${i%3?'M-4-8h8V8h-8Z':'M0-8Q0 0 9 0 0 0 0 8 0 0-9 0 0 0 0-8Z'}" fill="${['#df8011','#f34b24','#9257d6','#09897d'][i%4]}"/>
  </g>`),
  certs:repeat(2,k=>`<g transform="translate(${k?1360:75} ${k?135:326})">
    <g class="engraving">${repeat(18,i=>`<ellipse rx="105" ry="222" transform="rotate(${i*10})" stroke="currentColor" fill="none" stroke-width="1.55"/>`)}</g>
  </g>`),
  volunteering:repeat(2,k=>`<g transform="translate(${k*1440} 500) scale(${k?-1:1} 1)">
    <g class="garden"><path d="M-3 6Q99-90 62-300" stroke="currentColor" stroke-width="6" fill="none"/>
    ${repeat(7,j=>`<path transform="translate(${j>2?67:12+j*20} ${-15-j*43}) rotate(${j%2?2:-85})" d="M0 0Q18-87 115-76 90-5 0 0Z" fill="currentColor"/>`)}</g>
  </g>`)
}
export function scene(id) {
  const backdrop=backgrounds[id]?`<div class="scenery" aria-hidden="true"><svg viewBox="0 0 1440 500" preserveAspectRatio="none">${backgrounds[id]}</svg></div>`:''
  return `${backdrop}<div class="drawing art-${id}" aria-hidden="true">${scenes[id]}</div>`
}
