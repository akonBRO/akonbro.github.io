# Md. Sabbir Akon’s portfolio

The site serves static HTML on GitHub Pages. The build uses Node.js with no package dependencies. Each project has its own URL under `/projects/`. Navigation, project links and HTML form submissions work without a JavaScript framework.

## Preview and check

Run these commands from the repository root with Node.js 22 and Python 3.

```powershell
node _src/build.mjs
node _src/check.mjs
python -m http.server 4187 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:4187/). Serve the root over HTTP because the site uses root-relative links.

## Editing

- Edit `_src/projects.mjs` to add projects and choose the featured list. Keep each slug unique and stable.
- Define the matching artwork in `_src/covers.mjs`. Add a custom design or a study with a title, colour and SVG path.
- Edit `_src/profile.mjs` for experience, education, skills, awards, credentials, volunteering and clubs.
- Edit `_src/build.mjs` for page templates, social links, contact details and Formspree endpoints. The portrait framing in `_src/portrait.html` follows the outline of `public/me.jpg`.
- Edit `style.css` and `app.js` directly. Fonts and their licences are under `public/fonts/`.
- Use `_src/marks.mjs` for company, school and technology icons. Asset credits are in [SOURCES.md](public/logos/SOURCES.md). The technology strip and project detail links use `?tool=` to match an exact stack entry.
- Set the related project slugs in the third field of each skill in `_src/profile.mjs`. Each opens from the corresponding skill panel.
- The research section and `/research/` share the content in `_src/research.mjs`. The [BRAC University thesis record](https://hdl.handle.net/10361/27958) supplies the authors and dates. The comparison uses Table 5.2 on page 39 of the thesis. The heart in `research.js` is an original illustration. No patient scans are included.
- The header wordmark is in `_src/signature.svg`. The matching favicon is in `public/icon.svg`. Rebuild to refresh the inline header.
- Edit `_src/scenes.mjs` and `scenes.css` for the section artwork. The hero and animation controls live in `motion.js` and `motion.css`. The site remembers the pause setting locally and respects the system reduced-motion setting.
- The CV preview and download use the same public résumé. Keep private addresses and referees’ contact details out of this repository. When replacing `public/Md. Sabbir Akon_Resume.pdf`, run `python _src/preview.py` with PyMuPDF installed before rebuilding. It regenerates the single-page SVG and link positions from the public PDF. The regular site build only requires Node.js.
- Edit the CV dialog and the full-width Experience and Education sections in `_src/build.mjs`, `profile.css` and `app.js`. The spiral staircase and turning pages in `chapters.js` share the visibility and motion controls in `motion.js`.

After editing the source, rebuild and check the site. Include the generated HTML and SVG files when publishing. If retiring a slug, remove or redirect its old page and cover manually. The generator never deletes files.

The public profile and project descriptions draw on [LinkedIn](https://www.linkedin.com/in/akon-sabbir/), [GitHub](https://github.com/akonBRO), the supplied CV and the existing portfolio.
