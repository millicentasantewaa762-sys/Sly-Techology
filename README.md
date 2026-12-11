# SLY-TECHNOLOGY

SLY-TECHNOLOGY is a responsive digital services website for showcasing the
company, its services, articles, and contact information. It is built with
React and Vite, with styling provided by Tailwind CSS.

## Features

- Responsive navigation and page layouts
- Home, About, Services, Blogs, and Contact pages
- Individual blog article pages
- Reusable header and footer components

## Requirements

- Node.js
- npm

## Getting started

Install the project dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite prints the local URL in the terminal when the server is ready.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project structure

```text
src/
  assets/       Images and other static assets
  components/   Shared interface components
  data/         Blog article content
  pages/        Site pages and article views
  App.jsx       Application component
  main.jsx      React entry point and route configuration
```

## Tech stack

- React
- Vite
- React Router
- Tailwind CSS
- Lucide React and React Icons
