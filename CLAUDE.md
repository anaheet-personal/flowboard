# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start Vite dev server (localhost:5173, or next available port)
npm run build      # tsc type-check + Vite production build → dist/
npm run lint       # Oxlint (not ESLint — different plugin/config system)
npm run preview    # serve the last production build locally
npx tsc --noEmit   # type-check only, no emit
```

There is no test runner configured.

## Architecture

**Stack:** React 19, TypeScript, Vite, Supabase (Postgres + Auth), @dnd-kit/core + @dnd-kit/sortable.

**Routing:** Hash-based, no router library. `App.tsx` reads `window.location.hash` — `#/` renders `Board`, `#/design-system` renders `DesignSystem`. The route and auth state both live in `App.tsx`.

**Auth gate:** `App.tsx` holds a `session` state typed `Session | null | undefined`. `undefined` = still resolving (renders nothing), `null` = logged out (renders `Login`), `Session` = logged in (renders `Board`). `session` is passed as a prop to `Board` and used to supply `user.id` on card creation and derive the navbar avatar initial.

**Data layer:** All Supabase access goes through `src/lib/cards.ts`. The client singleton is in `src/lib/supabase.ts`. RLS policies on the `cards` table enforce `user_id = auth.uid()` for every operation — queries in `cards.ts` are intentionally unfiltered because RLS is the boundary. `createCard` takes a `userId` parameter that must be `session.user.id`.

**Optimistic UI:** Every mutation in `Board.tsx` snapshots `cards` before updating state, fires the network call async, and calls `setCards(snapshot)` + `showError(...)` in the catch. The 5-second auto-dismiss error banner is wired to this pattern.

**Card ordering:** Cards have a `position: number` column. The DB returns them in insertion order; `Board.tsx` sorts by `position` when filtering per column. Drag-and-drop uses `arrayMove` to reorder within a column, reassigns `position: i` for each card, and batch-updates via `Promise.all`. Cross-column drops assign `position = colCards.length` (append).

**Styling:** No CSS modules, no Tailwind. All design tokens (colors, spacing, radii, shadows) are CSS custom properties in `src/tokens.css`. Component styles are in `src/App.css`. The `#/design-system` route is a live reference for all tokens and components.

## Key constraints

- `verbatimModuleSyntax` is on — use `import type` for type-only imports.
- `noUnusedLocals` and `noUnusedParameters` are enforced by tsc — unused variables are build errors.
- The `priority` and `column_id` DB columns are Postgres custom enum types (`priority_level`, `column_id`). Adding new values requires a migration.
- Field length limits are enforced at three layers: `maxLength` on inputs, a guard in `CardModal.handleSubmit`, and DB CHECK constraints + RLS `WITH CHECK`. All three must stay in sync (title ≤ 255, assignee ≤ 100, description ≤ 2000).
- The linter is **Oxlint** (`oxlint` binary, config in `.oxlintrc.json`), not ESLint. Oxlint rules and plugins differ from ESLint's.
