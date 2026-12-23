# Lee Corrosion Group
Research group website, Changwon National University.

## Updating the website

The site is static and published from `main` at the repository root. All public content is in `content.js`; this file can be edited through GitHub. Preserve the quotes, commas and brackets.

- `publications`: year, title, citation and DOI. Put `null` for a DOI that is not yet available. The site sorts years automatically.
- `profile`: PI name, education, career, and professional activities.
- `members.students` / `members.alumni`: member names, Korean names and periods. B.Sc. students is an empty category until a student is added.
- `site.homeImage`: empty by default. Use the private management editor to attach PNG/JPEG/WebP files and adjust image sizes, text, and font scales with a PC/mobile preview. An attached image is embedded in `content.js`, so no separate upload is required. Existing image paths under `assets/` remain supported.
- Research and campus images can be changed using the same editor. If changing the campus photograph, adjust the building pointer position as needed.
- site.visualLayout stores optional PC/mobile element adjustments from the private visual editor. Position changes are bounded by the original layout; lists remain in document order. Missing layout values use the default design.

The website contains only information already public on the former Wix website. Source layout, CSS, and JavaScript are separate from the content file. No server, password, API key, or database is required.
