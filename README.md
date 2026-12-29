# matthiasks.com

Source of [matthiasks.com](https://matthiasks.com), the portfolio of Matthias Schaefle, UX/UI Designer in Berlin. Designed in Figma, built and shipped by me in React and Vite.

The site is a React app compiled to static files and served by Apache. Every page is pre-rendered at build time (`scripts/prerender.mjs`), so its HTML carries the full content, structured data (JSON-LD) and its own head tags before any script runs; React then takes over. There is no backend, no cookies, no analytics and no third-party request: fonts, images, video and captions are all self-hosted.

## Run it

```bash
npm ci
npm run dev       # http://localhost:5173
npm run verify    # everything CI runs: lint, format, image sizes, build, tests, browser smoke test
```

Node 20.19 or newer. The smoke test needs Chrome or Edge (`CHROME_PATH` overrides the lookup).

## How it is put together

```
src/
  lib/routes.js        the only list of pages: path, title, description, preview text
  lib/seo.js           head tags for a route (shared by the browser and the build)
  App.jsx              router built from routes.js; root layout with header, footer, scroll restoration
  Home.jsx, About.jsx, Resume.jsx, Legal.jsx
  MarceloGramas.jsx, Delivery.jsx, Mappe.jsx, Artesano.jsx, Doctor.jsx, DuoPet.jsx   case studies
  lib/projects.js      the projects once: title, result, role and picture for the home, the cases and "Next project"
  components/          header, footer, project pictures, video
  components/case/     the frame of a case: opening, section bar, before and after, closing
  components/mockups/  device frames, before/after, annotated pages, hotspots, gallery, lightbox
  styles/              one stylesheet per page, one for the main cases (case.css), shared pieces (system.css), CSS reset
scripts/
  vite-plugin-route-html.js   writes one HTML file per route, 404.html and sitemap.xml
  security-headers.js         CSP and other headers, served by `vite preview`
  avatar-poster.mjs           photographs the hero poster from the live 3D scene
  image-manifest.mjs          records the size of every image the source uses
  smoke.mjs                   end-to-end check of the build in a real browser
tests/                        node:test suites (no test framework dependency)
public/.htaccess              production server config
branding/                     scripts that render the resume PDF, Open Graph image and LinkedIn assets
```

### One route table

`src/lib/routes.js` lists every page once. The router, the `<head>` tags, the per-route HTML files and the sitemap are all derived from it, and `tests/routes.test.js` fails if a page is listed without a module, a title or a canonical URL. Adding a page means one entry there and one import in `App.jsx`.

### HTML per route, rendered by React

Link previews on LinkedIn, Slack and WhatsApp read only the HTML, not what JavaScript renders. The build therefore writes `about.html`, `delivery.html` and so on: copies of the app shell whose `<head>` carries that page's title, description, Open Graph tags and canonical URL. Apache maps `/about` to `about.html`. Unknown paths get `404.html` with a real 404 status and `noindex`, instead of the usual single-page-app answer of 200 for everything.

### Navigation

The router loads a page's code before it switches, so the previous page stays on screen instead of flashing a loader. New pages open at the top; Back and Forward return to the previous scroll position, including after jumping through a case's contents. If a tab opened before a deploy asks for a file the deploy removed, the app reloads once to pick up the new build.

This uses React Router's data router, about 17 kB gzipped more than the plain `BrowserRouter`. The scroll and loading behaviour above is the reason.

### Styles

Each page keeps its own stylesheet in `src/styles/`; the five main cases share `case.css`. Page stylesheets are mounted with the page and removed when it unmounts, because pages intentionally reuse class names such as `.page` with different values. Shared tokens and components live in `src/index.css` and `src/components/mockups/mockups.css`.

### Motion and accessibility

Motion runs through Framer Motion with `reducedMotion="user"`, and components read the same setting through `useReducedMotion`, so the operating system preference turns off reveals and autoplay everywhere. Images reserve their size before loading (from `imageManifest.json`), the lightbox traps focus and restores it, and the section bar moves focus to the section it jumps to.

### The clay figure in the home hero

`HeroAvatar.jsx` shows a poster that is part of the page's HTML. Once the page is idle it downloads `lib/avatarScene.js` with three.js (165 kB gzipped, in its own chunk, only on the home) and the model in `public/media/avatar/` (6.1 MB), and the live scene takes over in the same view. The figure types and his dog Nicolas wags his tail in a 6 second loop. The figure and the table keep one view. Scrolling makes Nicolas get up, trot around the table (`lib/nicolasWalk.js`) and sit down in front of it, and scrolling up brings him back. The walk eases in, and with a mouse the scene leaves the screen a little slower than the page. The poster stays when the visitor asks for reduced motion or data saving, or when the browser has no hardware WebGL. The model keeps its textures in separate files because embedded ones need `blob:` URLs, which the CSP blocks. After changing the model, the light or the opening view, run `node scripts/avatar-poster.mjs`.

### Cases

Every main case uses the same frame: title, three points, facts, the product, the numbers, my role, a section bar that stays at the top while reading, and a closing with the next project. Every project has a film (`video` in `lib/projects.js`), shown whole on the home card and at the top of the case; DuoPet, as course work, has one only on its own page. `AmbientVideo` plays it muted and in a loop, one film at a time, and downloads it only when it comes near the screen; with reduced motion the poster stays. `ClipVideo` plays one part of a longer film further down a case.

### Security

The production policy only allows scripts, styles, fonts, images, media and connections from this origin, and the build contains no inline script. `style-src` allows inline styles because page stylesheets are mounted as `<style>` elements. Headers are defined once in `scripts/security-headers.js`, served by `vite preview`, and checked against `public/.htaccess` by `tests/htaccess.test.js`. The smoke test fails on any CSP violation in the browser.

## Checks

| Command | What it proves |
| --- | --- |
| `npm run lint` | ESLint with the React hooks rules |
| `npm run format:check` | Prettier formatting |
| `npm run images:check` | `imageManifest.json` matches the image files |
| `npm test` | Route table, head tags, sitemap, server config, house style, and that no client name under NDA appears anywhere (stored only as hashes) |
| `npm run smoke` | Every route at 1440 and 390 px in a browser: one `<h1>`, the right title, no horizontal overflow, the section bar in place, no console error, no CSP violation, the project films playing uncropped at 16:9, posters instead of films with reduced motion, scroll position on navigation |

## Deploy

`npm run build` writes the static site to `dist/` (Vite build, then the pre-render in Chrome; `llms.txt` and `sitemap.xml` are generated from `src/lib/routes.js`). Production is that folder on Apache with `public/.htaccess`; no server code is involved.
