# Lume: project context

A Zara-style luxury fashion shop. Portfolio project. Mock data only
(no real backend), no checkout, no login (all intentional).

## Stack

React 19, TypeScript (strict), Vite, Tailwind 4, React Router,
TanStack Query, Zustand (persist).

## Architecture

- Server data (products) goes through src/api (fake API with delay) and
  TanStack Query hooks in src/hooks. Components never import mockData.
- Client state (bag, saved) lives in Zustand stores. Stores keep only ids
  (+ size/color/quantity), never copies of product data.
- Derived values (totals, counts) are computed, not stored.
- Collection filters: draft state is local, the URL holds the applied
  filters (useSearchParams).
- Internal navigation uses Link, never <a href>.
- Query keys include every input that affects the result.

## Checks (must pass before committing)

npx tsc -b, npm run lint, npm run build. File names are case-sensitive
on Linux.

## Personal notes

If docs/NOTES.md exists locally, read it first. It has how I want to
work with you, open bugs and learning notes (not committed).
