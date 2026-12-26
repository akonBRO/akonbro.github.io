"""Regenerate the preview from the reviewed, public single-page CV only."""
from hashlib import sha256
import json
from pathlib import Path
from urllib.parse import urlsplit

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
pdf = ROOT / 'public' / 'Md. Sabbir Akon_Resume.pdf'
svg = ROOT / 'public' / 'cv-preview.svg'
metadata = ROOT / '_src' / 'preview.json'

with pymupdf.open(pdf) as doc:
    if len(doc) != 1:
        raise ValueError('The current viewer requires a single-page CV.')
    page = doc[0]
    w, h = page.rect.width, page.rect.height
    links = []
    for annotation in page.get_links():
        uri = annotation.get('uri', '')
        if urlsplit(uri).scheme not in {'https', 'mailto'}:
            continue
        box = annotation['from']
        label = page.get_textbox(box + (-1, -1, 1, 1)).strip() or uri
        links.append({
            'label': label,
            'href': uri,
            'area': [round(i * 100, 4) for i in
                     (box.x0 / w, box.y0 / h, box.width / w, box.height / h)]
        })
    svg.write_bytes(page.get_svg_image(text_as_path=True).encode('utf-8'))
    data = {'pdf': pdf.name, 'revision': sha256(pdf.read_bytes()).hexdigest(),
            'width': w, 'height': h, 'links': links}
    metadata.write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
