# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Local dev server (Vite HMR). /api/* functions only run on Vercel.
npm run build      # Fetch GitHub snapshot + make link-preview image + type-check + build to dist/
npm run preview    # Preview the production build locally
npm run lint       # Run ESLint
npm run shots      # Retake project card screenshots (needs Playwright browsers)
```

## Architecture

React + TypeScript + Tailwind portfolio (based on Ebeb123/Aebriam-Portfolio, used with permission), hosted on Vercel at `https://my-website-portfolio-gamma-green.vercel.app/`.

- **Content**: almost everything comes from `src/content/siteContent.ts`. Edit content there, not in components.
- **GitHub projects**: public repos of `Earl1201` with the `portfolio` topic appear automatically (`src/lib/github.ts`; config in `src/content/github.config.json`; build-time snapshot via `scripts/fetch-github.mjs`).
- **Serverless**: `api/github.js` (repo stats) and `api/credly.js` (Credly badges) are Vercel functions.
- **Screenshots**: `.github/workflows/project-shots.yml` runs `scripts/snap-projects.mjs` hourly and commits new images, so `git pull` before pushing.
- **Contact form**: EmailJS in `src/components/minimal/ContactForm.tsx`; IDs come from `VITE_EMAILJS_*` env vars (`.env` locally, Vercel env vars in production). The CSP in `vercel.json` must allow any new external host the browser calls.
- **Styles**: design tokens and classes in `src/index.css`; Tailwind utilities in components.
- **Routing**: React Router; `vercel.json` rewrites non-`/api` paths to `index.html`. Base path is `/`.
- See `HOW_TO_EDIT.md` for the day-to-day editing guide.

## Code Style Rules

- Use descriptive variable names
- Keep components focused — one responsibility per file
- Use the existing custom Tailwind tokens (`primary`, `accent`) not raw colors
- Follow existing patterns in nearby files before inventing new ones

## Important Rules

- NEVER hardcode credentials or API keys — use .env variables
- JWT is stored as `nh_token` and `nh_user` in localStorage — don't change these keys
- Always run `npm run lint` before finishing any task
- Test both frontend (:5173) and backend (:5000) are running before debugging API issues

## Deployment

Pushing to `main` on GitHub makes Vercel build and deploy automatically (~1 minute).
