# Lee Corrosion Group
Research group website, Changwon National University.

## Updating the website

The site is static and published from `main` at the repository root. All public content is in `content.js`; this file can be edited through GitHub. Preserve the quotes, commas and brackets.

- `publications`: year, title, citation and DOI. Put `null` for a DOI that is not yet available. The site sorts years automatically.
- `profile`: PI name, education, career, and professional activities.
- `members.students` / `members.alumni`: member names, Korean names and periods.
- `site.homeImage`: empty by default. Set it to an image path such as `assets/home.jpg` after adding that image to this folder.
- `assets/research.png` and `assets/campus_web.jpg`: replace these files when their photographs change. Use the same name or update the corresponding content field.

The website contains only information already public on the former Wix website. Source layout, CSS, and JavaScript are separate from the content file. No server, password, API key, or database is required.
