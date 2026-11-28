PORTFOLIO REORGANIZATION - SETUP GUIDE
======================================

This is a text instruction file. Open it with Notepad or VS Code.
Do not run it and do not paste it into an HTML file.

1) FINAL FOLDER STRUCTURE
-------------------------
Portfolio/                         (repository root)
|
|-- index.html                     (NEW: short profile landing page)
|-- portfolio.html                 (NEW: full portfolio page)
|-- visit.html                     (industrial visits listing)
|-- training.html                  (training listing)
|
|-- CSS/
|   |-- normalize.css              (keep your existing file)
|   |-- base.css                   (NEW: shared colors, fonts, body, container)
|   |-- landing.css                (NEW: index.html only)
|   |-- main.css                   (portfolio page only)
|   |-- typography.css             (portfolio and internal pages)
|   |-- interactions.css           (already installed; keep it)
|   |-- experience-pages.css       (visit.html and training.html)
|   |-- visit-details.css          (industrial visit detail page)
|   `-- project.css                (project detail pages)
|
|-- JS/
|   |-- theme-init.js              (already installed; keep it)
|   `-- interactions.js            (already installed; keep it)
|
|-- projects/
|   |-- project-1.html
|   `-- ...
|
|-- visits/
|   |-- greater-cairo-foundries.html
|   `-- ...
|
`-- images/
    |-- profile.png                (keep your existing portrait)
    `-- favicon.png                (keep your existing favicon)

IMPORTANT:
- index.html is now the short first page.
- portfolio.html contains the full portfolio sections.
- main.css is linked only to portfolio.html.
- base.css is shared by every page.
- Do not delete or move your images, projects, visits, or existing page files.

2) FILES TO COPY / REPLACE
--------------------------
From this package:
- Replace the root index.html.
- Add the root portfolio.html.
- Add CSS/base.css.
- Add CSS/landing.css.
- Replace CSS/main.css with the reorganized main.css in this package.

Keep your current files:
- CSS/normalize.css
- CSS/typography.css
- CSS/interactions.css
- CSS/experience-pages.css
- CSS/project.css
- CSS/visit-details.css (see spelling note below)
- JS/theme-init.js
- JS/interactions.js
- images/profile.png and all other images

The package includes the current interaction files only for reference. You do not
need to replace the interaction files again if your current version is working.

3) CSS / JS LINKS FOR EACH PAGE
-------------------------------
A) index.html (root landing page)
Inside <head>, before CSS links:
<script src="JS/theme-init.js"></script>

CSS links, in this order:
<link rel="stylesheet" href="CSS/normalize.css">
<link rel="stylesheet" href="CSS/base.css">
<link rel="stylesheet" href="CSS/landing.css">
<link rel="stylesheet" href="CSS/interactions.css">

Before </body>:
<script src="JS/interactions.js" defer></script>

B) portfolio.html (root full portfolio)
Inside <head>, before CSS links:
<script src="JS/theme-init.js"></script>

CSS links, in this order:
<link rel="stylesheet" href="CSS/normalize.css">
<link rel="stylesheet" href="CSS/base.css">
<link rel="stylesheet" href="CSS/main.css">
<link rel="stylesheet" href="CSS/typography.css">
<link rel="stylesheet" href="CSS/interactions.css">

Before </body>:
<script src="JS/interactions.js" defer></script>

C) visit.html and training.html (both in repository root)
Use these stylesheets:
<link rel="stylesheet" href="CSS/normalize.css">
<link rel="stylesheet" href="CSS/base.css">
<link rel="stylesheet" href="CSS/experience-pages.css">
<link rel="stylesheet" href="CSS/typography.css">
<link rel="stylesheet" href="CSS/interactions.css">

Remove the old main.css link from these two pages. They need base.css for the
shared variables and .container, not the full portfolio layout.

Keep/add in their head:
<script src="JS/theme-init.js"></script>

Before </body>:
<script src="JS/interactions.js" defer></script>

D) projects/project-1.html (one folder below root)
Use these stylesheets:
<link rel="stylesheet" href="../CSS/normalize.css">
<link rel="stylesheet" href="../CSS/base.css">
<link rel="stylesheet" href="../CSS/project.css">
<link rel="stylesheet" href="../CSS/typography.css">
<link rel="stylesheet" href="../CSS/interactions.css">

Remove the old ../CSS/main.css link. Keep/add:
<script src="../JS/theme-init.js"></script>
Before </body>:
<script src="../JS/interactions.js" defer></script>

E) visits/greater-cairo-foundries.html (one folder below root)
Use these stylesheets:
<link rel="stylesheet" href="../CSS/normalize.css">
<link rel="stylesheet" href="../CSS/base.css">
<link rel="stylesheet" href="../CSS/visit-details.css">
<link rel="stylesheet" href="../CSS/typography.css">
<link rel="stylesheet" href="../CSS/interactions.css">

Remove the old ../CSS/main.css link. Keep/add:
<script src="../JS/theme-init.js"></script>
Before </body>:
<script src="../JS/interactions.js" defer></script>

4) UPDATE THE OLD PAGE LINKS
----------------------------
The old full homepage is now portfolio.html. Update links that used to target
index.html sections:

- In visit.html and training.html:
  Change href="index.html#experience" to href="portfolio.html#experience"

- In projects/project-1.html and other project detail pages:
  Change href="../index.html#projects" to href="../portfolio.html#projects"
  Keep logo/home links as href="../index.html" (that is the new landing page).

- In visits/greater-cairo-foundries.html and other visit detail pages:
  Change href="../index.html#experience" to href="../portfolio.html#experience"

- On portfolio.html itself, the logo and Home menu item lead to index.html.
  About, Projects, Skills, Experience and Contact remain #section links.

The More Details button on index.html already links to portfolio.html.

5) IMPORTANT: ../ PATHS
-----------------------
Pages beside index.html use:
  CSS/base.css
  JS/theme-init.js
  JS/interactions.js

Pages inside projects/ or visits/ use:
  ../CSS/base.css
  ../JS/theme-init.js
  ../JS/interactions.js

../ means go up one folder. Use it only on pages inside a subfolder.

6) VISIT DETAILS FILENAME
-------------------------
The stylesheet name should be CSS/visit-details.css (details is spelled d-e-t-a-i-l-s).
If your existing file is named visit-detials.css, rename it to visit-details.css
and update the link in the visit detail HTML page to ../CSS/visit-details.css.

7) CHECK BEFORE PUSHING TO GITHUB
---------------------------------
- Confirm images/profile.png exists at the repository root inside images/.
- Confirm the new page names are index.html and portfolio.html.
- Confirm More Details opens portfolio.html.
- Confirm the portfolio logo/Home link returns to index.html.
- Confirm the old internal section links now point to portfolio.html#...
- Check every page loads base.css and interactions.css.
- Only portfolio.html loads main.css.
- Keep the folder names and letter case exactly as shown: CSS, JS, images.
- After publishing, hard-refresh with Ctrl + Shift + R.
