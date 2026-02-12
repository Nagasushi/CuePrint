# Implementation Decisions

## Framework and language
- Used Next.js with TypeScript to satisfy the requirement for a typed React-based MVP.

## Routing approach
- Used the `pages/` router for a minimal and clear two-page setup (`/` and `/calendar`).

## Layout strategy
- Implemented a shared sidebar + main content shell in `pages/_app.tsx` via a reusable `Layout` component.

## UI scope
- Built a static weekly calendar grid as a placeholder MVP view without external calendar dependencies.

## Dependency policy
- Kept dependencies minimal: only `next`, `react`, `react-dom`, `typescript`, and essential React/Node type packages.
