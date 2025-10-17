Project name and concept:

Project name: Philippine Kitchen
Concept: A static, responsive recipe site that showcases Filipino dishes by category (Breakfast, Lunch, Dinner, Dessert). The site centralizes styling, improves accessibility and responsiveness, and links recipe pages to their categories. It’s intended as an approachable hub for home cooks to find authentic Filipino recipes and quick how-to videos.

Group members and their contributions:
Jay R Santos - compile the code
Jarelle Calimlim - HTML & Content
Nard Villiar - CSS & Content
Luis Buen - HTML & Content

Features implemented:

Semantic HTML5 structure across pages (header, nav, main, sections, figure/figcaption, footer).
Centralized stylesheet: Styles/styles.css (site-wide variables, responsive grid, typography, nav styles).
CSS-only hamburger navigation with mobile-visible close control.
Recipe pages with hero images and overlayed titles via <figcaption class="hero-title">.
Category pages (HTML/Categories/*.html) populated with responsive recipe cards that:
Use the same hero image and title as each recipe page.
Link to the correct recipe file under HTML/Recipes/<Category>/.
Home Page (HTML/Navigation/Home Page.html) updated with the official Top 10 ranked list; each item links to its recipe page and uses that recipe’s image.
Minimal site JavaScript stub included at JS/javascript.js.
Small content hygiene fixes:
Replaced .logo placeholders with the provided CDN image across nav.
Converted some inline images to responsive <img class="responsive">.
Repaired CSS parse issues and tightened markup for consistent card layout.
Basic local link verification performed — internal recipe links were checked and matched to files in the workspace.

Instructions to run the project:

This is a static site; no build step or server is required.
To open locally:
Open the project folder in your editor (for example, Visual Studio Code) or file explorer: c:\Users\user\Documents\Midterm Project\Philippine kitchen
Open HTML/Navigation/Home Page.html in your browser (double-click the file or right-click → Open With → your browser).
Navigate through Categories via the header nav or the Categories section on the home page. Recipe pages are in HTML/Recipes/<Category>/.
