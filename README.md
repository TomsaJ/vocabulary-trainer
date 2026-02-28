# Vocabulary Trainer

A small Vue 3 + Vite single-page application for practicing vocabulary.

Short description

This repository contains a simple SPA for managing and practicing vocabulary. The application uses Vue 3, Vite and vue-router and is set up as an easily extensible starter template.

Features

- Navigation between views (e.g. home and language overview)
- Simple service for loading vocabulary
- Easily extensible for new practice modes

Tech stack

- Vue 3
- Vite
- vue-router

Prerequisites

- Node.js (recommended: 16+)
- npm (or a compatible package manager like pnpm/yarn)

Note: This project uses Vite and Vue 3 (see `package.json`). If you use a different Node version, please adjust accordingly.

Installation

1. Install dependencies

```bash
npm install
```

Development

```bash
npm run dev
```

This starts the Vite development server (typically at http://localhost:5173).

Build (for production)

```bash
npm run build
```

Preview a production build

```bash
npm run preview
```

Project structure (short overview)

- `index.html` – entry point
- `src/main.js` – app bootstrap
- `src/App.vue` – root component
- `src/router/index.js` – routing
- `src/views/` – views (e.g. `Home.vue`, `Language.vue`)
- `src/services/vocabularyService.js` – service for loading/managing vocabulary
- `public/` – static assets

