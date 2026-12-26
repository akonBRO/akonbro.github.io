// BRAC University handle 10361/27958. Dates and author order follow the repository.
// Technical details are from the thesis, especially sections 4.3–4.4, 5.5–5.6 and 6.3.
const record = 'https://hdl.handle.net/10361/27958'
const pdf = 'https://dspace.bracu.ac.bd/server/api/core/bitstreams/fd33aaec-7852-43df-a8cc-f646cd39eb78/content'
const authors = ['Ahanaf Abid Sazid','Mushfiqur Rahman','Md. Sabbir Akon','Jauad Ahmed Sadik','Md. Jabed Chowdhury']
const name = 'Coronary-3D-UNet'
const title = 'A 3D Convolutional Neural Network Architecture for Early Detection of Coronary Artery Blockage'
const summary = 'We built a compact neural network to trace coronary arteries through 3D CT scans. We then measured changes in vessel diameter to estimate where and how much each artery narrowed.'
const note = 'Undergraduate thesis · January 2026'
const topics = ['Coronary artery disease','Deep learning','Attention U-Net','Coronary-3D-UNet','Residual learning','Medical image segmentation']
export const citationMeta = `<meta name="citation_title" content="${title} (${name})">
${authors.map(a=>`<meta name="citation_author" content="${a}">`).join('\n')}
<meta name="citation_publication_date" content="2026/01">
<meta name="citation_dissertation_institution" content="BRAC University">
<meta name="citation_pdf_url" content="${pdf}">
<meta name="citation_language" content="en">`
const models = [
  ['ImageCAS baseline',70.2,null,19.1],
  ['UNet3D',78.2,83.7,22.6],
  ['VNet3D',77.0,81.9,5.7],
  ['AttentionUNet3D',78.1,84.0,22.6],
  [name,76.6,84.6,3.8]
]
function plate(icon,full) {
  const tag=full?'h1':'h3'
  return `<div class="plate">
  <div class="research-copy">
    <div class="kicker">${note}</div>
    <${tag}>${name}</${tag}>
    <p class="paper-title">${title}</p>
    <p>${summary}</p>
    <div class="paper-actions">
      <a class="btn" href="${full?pdf:'/research/'}">${full?'Read thesis PDF':'Explore research'} ${icon(full?'up':'arrow')}</a>
      <a class="all" href="${record}">BRAC repository ${icon('up')}</a>
    </div>
  </div>
  <div class="model-wrap">
    <svg class="ecg" viewBox="0 0 600 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
      <path id="rhythm" d="M0 51H37l9-7 8 7h12l8 13 8-60 9 94 9-47h9q7-17 14 0h310l9-7 8 7h12l8 13 8-60 9 94 9-47h9q7-17 14 0h81" />
      <use href="#rhythm"/>
    </svg>
    <canvas class="heart-model" tabindex="0" role="img" aria-label="Illustrative heart and coronary vessels. Drag or use the left and right arrow keys to rotate."></canvas>
    <div class="model-controls"><span>Illustration · Drag to rotate</span>
    <button type="button" aria-pressed="false">Vessels only</button></div>
  </div>
</div>`
}
function comparison(){
  return `<section class="benchmark">
    <h2>Model comparison</h2>
    <p>Dice measures how closely a predicted artery mask overlaps the reference mask. Our model had the highest peak score in this comparison. The internal UNet3D baseline had the highest mean.</p>
    <div class="chart-controls" role="group" aria-label="Comparison metric">
      <button aria-pressed="true">Mean Dice</button><button aria-pressed="false">Peak Dice</button><button aria-pressed="false">Parameters</button>
    </div>
    <div class="plot" aria-live="polite">${models.map(([model,mean,peak,size])=>`<div class="plot-row" data-values="${mean},${peak??''},${size}">
      <span>${model}</span><i aria-hidden="true"><b style="width:${mean}%"></b></i><strong>${mean.toFixed(1)}%</strong></div>`).join('')}</div>
    <small>Thesis, Table 5.2 · Page 39. The ImageCAS baseline has no reported peak score.</small>
  </section>`
}
export function research(icon, full=false) {
  if(!full)return `<section id="research" class="block">
    <h2>Research</h2>${plate(icon,false)}
  </section>`
  return `<article class="wrap paper">
    <a class="all" href="/#research">${icon('back')} Back to portfolio</a>
    ${plate(icon,true)}
    <div class="byline">
      <div><h2>Authors</h2><p>${authors.map(a=>a==='Md. Sabbir Akon'?`<strong>${a}</strong>`:a).join(', ')}</p></div>
      <div><h2>Supervisor</h2><p>Md. Ashraful Alam, PhD<br>Associate Professor, BRAC University</p></div>
    </div>
    <section class="method">
      <h2>From scan to measurement</h2>
      <ol>
        <li><h3>Prepare the volumes</h3><p>We standardised 1,000 coronary CT angiography (CCTA) volumes from ImageCAS. Resizing each scan to 128 × 128 × 128 voxels let us train on a single 16 GB GPU.</p></li>
        <li><h3>Trace the arteries</h3><p>We combined a residual 3D U-Net with spatial and channel attention. Merging features at four scales helped preserve small branches alongside larger vessels.</p></li>
        <li><h3>Estimate narrowing</h3><p>We extracted the centreline of each segmented vessel and measured its diameter along that path. We then graded the narrowing (stenosis) as mild, moderate or severe.</p></li>
      </ol>
      <p><strong>Implementation</strong> · Python, PyTorch 2.5.1, CUDA 12.1 and NVIDIA GeForce RTX 4080 Super.</p>
    </section>
    ${comparison()}
    <div class="discussion">
      <section><h2>What we found</h2>
        <p>The network used 3.8 million parameters, about 83% fewer than AttentionUNet3D. Mean Dice was 76.6%, up 6.4 percentage points from the official ImageCAS baseline. Peak Dice reached 84.6%.</p></section>
      <section><h2>What still needs testing</h2>
        <p>Our evaluation used single-centre data with few severe cases. Testing across scanners and hospitals, with more severe narrowing and finer image resolution, would help establish how well these results generalise.</p></section>
    </div>
    <section class="publication">
      <h2>Thesis record</h2>
      <p>Department of Computer Science and Engineering, BRAC University · Bachelor’s thesis · 64 pages · English</p>
      <p>Issued January 2026 · Available in the institutional repository since 20 April 2026.</p>
      <ul class="tags" aria-label="Research topics">${topics.map(t=>`<li>${t}</li>`).join('')}</ul>
      <blockquote>${authors.join(', ')} (2026). <cite>${title} (${name})</cite>. BRAC University. <a href="${record}">${record}</a></blockquote>
      <div class="paper-actions"><a class="btn primary" href="${pdf}">Read thesis PDF ${icon('up')}</a>
      <button class="all cite" hidden>Copy citation ${icon('copy')}</button><span role="status"></span></div>
    </section>
  </article>`
}
