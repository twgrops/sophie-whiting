# AGENTS.md

## Cursor Cloud specific instructions

This repo is a single-service static marketing website (Sophie Whiting — bookkeeper/VA) built with Vite + React 19 + TypeScript + Tailwind CSS. There is no backend, database, tests, or lint config.

- Package manager is npm (`package-lock.json`). Dependencies are refreshed automatically by the startup update script, so no manual install is normally needed.
- Standard commands live in `package.json` scripts:
  - Dev server: `npm run dev` (Vite, serves on `http://localhost:5173`). Use `npm run dev -- --host` to expose on the network interface.
  - Build + typecheck: `npm run build` (runs `tsc -b` then `vite build`). This is also the only "lint"/typecheck available — there is no ESLint config.
  - Preview production build: `npm run preview`.
- The contact form in `src/sections/Contact.tsx` is a placeholder: on submit it only toggles local React state to show a "Thank you" confirmation. It is not wired to any backend/email service, so no network/env config is required to test it.
