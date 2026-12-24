# Shams Al Thamid: portfolio

## Publish on GitHub Pages
1. Create a repository and upload the contents of this folder (index.html at the root).
2. Settings > Pages > Deploy from a branch > main, / (root).
3. In index.html, change `og:image` to the full URL (https://USER.github.io/REPO/assets/images/og.png).

## Add links
Edit `js/config.js`: `projects.atelier.url`, `projects.nexora.url`, `behance`, `availability`.

## Dependencies (CDN)
GSAP 3.12.5 and ScrollTrigger (cdnjs); Space Grotesk and Instrument Serif (Google Fonts). Lenis is not used.

## Assets
All in assets/ were generated for this project: two placeholder illustrations (atelier.svg, nexora.svg), favicon.svg, og.png. Replace the illustrations with real project screenshots (3:2), and the `.portrait` block in index.html with your photo.

## QA report
Tested (headless Chromium, external requests blocked):
- Local asset paths exist; JS passes a syntax check.
- 360, 390, 430, 768, 1024, 1440px: no script errors; headings and links stay within the screen.
- Mobile menu opens, navigates and closes; "View project" opens its dialog.

Not tested: GSAP animations and pinned scrolling (CDN unreachable), Google Fonts rendering (fallback font used), reduced motion, email and external links, Safari, Firefox, real devices, the live GitHub Pages site.
