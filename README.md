# Zwivhuya Davhana — Personal Website

A multi-page personal website for Software Developer and Test Engineer Zwivhuya Davhana. Built with React, Vite, JavaScript, and Tailwind CSS.

## Features

- Six client-side routes plus a custom 404 page
- Responsive navigation, project search, category filters, and keyboard-accessible project dialogs
- Persistent light and dark themes
- Locally hosted fonts, SVG project covers, scroll reveals and progress indicator
- Centralized career and project content and a downloadable PDF CV
- Accessible controls, focus states, and reduced-motion support
- SEO, Open Graph, favicon, robots, and sitemap metadata

## Installation

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

## Structure

```text
src/
|-- components/   Reusable interface and layout components
|-- data/         Career, project, skill, and contact content
|-- lib/          Lightweight client-side routing
|-- pages/        Route-level page components
|-- sections/     Shared navbar and footer
|-- App.jsx       Application shell and route map
|-- index.css     Theme tokens and component styles
`-- main.jsx      Application entry point
```

Update portfolio content in `src/data/index.js`. Keep both versions of the CV in `public/` in sync with career changes.

The project galleries load real app screenshots from `public/images/projects/`. Use the first screenshot as the project card preview. For private systems, capture only sample data. Label archived and development captures in the project data.

The homepage SVG frames the existing studio photo using a custom path. If you replace the image, adjust the path in `src/components/Portrait.jsx` to match. The About page displays the full photograph. The contact page links directly to LinkedIn and needs no backend.

## Checks before publishing

- Test each route on desktop and mobile, toggle the theme, and reload to check persistence.
- Search by technology, filter by category, clear an empty result and open each project. Check that Escape closes the dialog and restores focus.
- Open a screenshot, zoom in, and browse with swipes or the left and right arrow keys. Check that Escape returns to the project.
- Download the CV and check the professional profile links. Confirm that private projects have no admin or repository links.
- Run `npm ci` and `npm run build` to reproduce the Pages build.

## GitHub Pages

The production site uses the `/zwivhuya-portfolio/` base path. Client-side pages use hash routing, and `public/404.html` redirects direct route requests to their refresh-safe hash equivalent.

Pushes to `main` are built and deployed by `.github/workflows/deploy.yml`.
