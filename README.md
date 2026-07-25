# Zwivhuya Portfolio

Zwivhuya Davhana's personal portfolio, built with React, Vite, JavaScript, and Tailwind CSS. The site presents software development and test engineering experience in a responsive, accessible dark interface.

## Features

- Responsive single-page layout with mobile navigation
- Reusable components and data-driven portfolio content
- Motion with reduced-motion accessibility support
- Recruiter-focused project, skills, and experience sections
- Optimized Vite production build

## Prerequisites

- Node.js 20.19 or newer
- npm 10 or newer

## Installation

Install the project dependencies:

```bash
npm install
```

## Development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Production build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project structure

```text
src/
├── assets/       # Images, icons, and other static assets
├── components/   # Reusable interface components
├── data/         # Portfolio content and configuration
├── sections/     # Page-level portfolio sections
├── App.jsx       # Root application component
├── index.css     # Global styles and Tailwind import
└── main.jsx      # Application entry point
```

Portfolio copy, skills, projects, certification details, and social links are maintained in `src/data/index.js`.
