# Developer Portfolio Dashboard – Instagram Style Premium Portfolio

## Tech Stack
React 18 + Vite + Tailwind CSS + React Router DOM + Framer Motion + React Icons + Context API + Vitest/RTL (Jest-compatible).

## Setup
```bash
npm install
npm run dev       # start dev server
npm run build      # production build
npm test           # run unit + integration tests (Jest-compatible via Vitest)
```

## Notes
- Tests use **Vitest**, which provides the same describe/it/expect API as Jest
  and integrates cleanly with Vite (no extra Babel config needed). Run with `npm test`.
- All images are placeholder URLs from picsum.photos — replace with your own assets.
- Architecture: Container/Presenter pattern (ProjectsContainer + ProjectsUI/ProjectCard),
  global state via AppContext, custom hooks (useTheme, useLocalStorage), useReducer for
  filter state, controlled (ContactForm) + uncontrolled (NewsletterForm) inputs,
  ErrorBoundary + fallback, and protected /admin route via fake auth.
