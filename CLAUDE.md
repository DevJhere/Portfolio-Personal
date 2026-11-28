# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install` — install deps (Node 20.19+)
- `npm run dev` — Vite dev server (http://localhost:5173)
- `npm run build` — production build to `dist/`
- `npm run preview` — serve `dist/`

No linter or test runner is configured.

## Architecture

Single-page personal portfolio (React 19 + Vite 7, plain JS/JSX, no router, no state library). Site copy is in Spanish.

- `src/App.jsx` composes the page: `Background`, `Navbar`, then `<main>` with sections in order (Hero, Stack, Statement, About, Projects, InDevelopment, Contact), then `Footer`. Add/reorder sections here.
- `src/data/content.js` is the single source of editable content (texts, links, projects, hobbies, profile photo path). Edit content there rather than in components. (`README.md` documents this file; note the README's `Icons.jsx`/`TechLogos.jsx` casing vs. actual files may differ — check the real filenames.)
- `src/index.css` holds all styling (global, animations, responsive); accent colors/fonts are CSS variables in `:root`. No CSS modules or Tailwind.
- Scroll reveal: elements with class `.rv` animate via CSS `animation-timeline: view()`. `src/hooks/useScrollReveal.js` is only a fallback for browsers lacking it (e.g. Firefox): it uses IntersectionObserver to toggle `.is-visible` under a `js-reveal` class on `<html>`, and also drives the `.progress` bar. New reveal elements just need the `.rv` class.
- Contact form (`Contact.jsx`) posts to Formspree using `VITE_FORMSPREE_ID` (copy `.env.example` to `.env`). Without it, submission is simulated and logged to the console.
- `ProjectMock.jsx` draws temporary project previews; real screenshots go in `public/proyectos/` and are referenced via `image` in content.
