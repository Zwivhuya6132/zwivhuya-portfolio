# Zwivhuya Davhana — Personal Website

A multi-page personal website for Software Developer and Test Engineer Zwivhuya Davhana. Built with React, Vite, JavaScript, and Tailwind CSS.

## Features

- Six client-side routes plus a custom 404 page
- Responsive navigation, project search, and project filtering
- Persistent light and dark themes
- Page transitions, scroll reveals, loading animation, and progress indicator
- Centralized career and project content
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

Update portfolio content in `src/data/index.js`.

## GitHub Pages

The production site uses the `/zwivhuya-portfolio/` base path. Client-side pages use hash routing, and `public/404.html` redirects direct route requests to their refresh-safe hash equivalent.

Pushes to `main` are built and deployed by `.github/workflows/deploy.yml`.
