# CLAUDE.md

## Commands

```bash
# Development
pnpm dev          # Start Next.js development server with Turbopack
pnpm build        # Production build
pnpm start        # Start production server
pnpm type-check   # Run TypeScript type checking
pnpm lint         # Run Oxlint
pnpm format       # Format code with Prettier
pnpm format:check # Check code formatting

# Generated assets (run after a change of the source)
pnpm generate:favicons   # Favicons and app icons, from scripts/art/icon.svg
pnpm generate:social     # Open Graph and Twitter images, from scripts/art
pnpm generate:logo-masks # One-colour masks for the client logos, from public/logos
```

Before you report a change as done, run `pnpm lint`, `pnpm type-check` and `pnpm format:check`. CI runs these plus `pnpm build`.

## Architecture

This is a Next.js 16 personal website: a single page, styled as a Dutch modernist factory (Van Nelle Fabriek and BINK36). Read `DESIGN.md` before you change the look.

**Stack:**

- Next.js 16 with the App Router (`src/app/`)
- React 19
- TypeScript 7 with strict mode
- Tailwind CSS 4 for styling (theme tokens in `src/styles/globals.css`)
- CSS keyframes for the entrances, and Motion (`motion/react`) for what needs JavaScript: scroll, replay, the header and the split flaps
- Oxlint for linting, Prettier for formatting

**Directory Structure:**

- `src/app/` - Layout, metadata and the home page (ISR, revalidated daily for live npm/GitHub stats)
- `src/content.ts` - All copy on the site
- `src/components/` - One folder per component (`Name/Name.tsx` + `index.ts`)
- `public/logos/` - Client logos, and the generated one-colour masks in `mono/`
- `scripts/art/` - SVG sources of the icons and the social images
- `src/components/Motion/` - `MotionRoot` (reveals and conveyors), `Odometer` and `SplitFlap`
- `src/lib/` - Stats fetching, the `useReplay` and `useActiveSection` hooks, and the generated list of logo masks
- `src/styles/` - Global CSS (includes Tailwind imports)

**How the factory look works:**

All tokens and primitives live in `src/styles/globals.css`. `DESIGN.md` documents them.

- A section is a `Band` with one `material` (`yellow`, `black`, `plaster`, `daylight` or `concrete`). The class `on-<material>` sets the colour roles (`ground`, `fg`, `muted`, `line`, `rule`, `--focus`). Use the roles in components, not the raw colours.
- For a nested block in another material, add `on-<material> surface`.
- A `sign` on a `Band` adds the row of windows and the Dutch hall sign. The signs are in `halls` in `src/content.ts`.
- `display`, `display-sm` and `label` are the type classes. `btn` and `link` are the only controls. `RatingPlate` shows labels with values.
- `Factory` and `Bridge` draw the halls and the conveyor bridges as SVG geometry. The crates run on a CSS loop, and the scroll speed makes them faster.
- `useReplay` plays an animation when it is seen, and again on request. The server HTML has the end state, so the page is complete without JavaScript.

**How the motion works:**

`DESIGN.md` has the rules under "Motion". The short version:

- To reveal an element when it enters the screen, add `data-reveal` (`shutter`, `rise`, `wipe`, `row`, `hall`, `factory` or `odometer`). `MotionRoot` sets `data-seen`, and the CSS in `globals.css` plays the animation. Do not use `initial` with `opacity: 0` on a Motion component: the server HTML must be visible.
- Animate only `transform`, `opacity` and `clip-path`.
- Put motion CSS inside `prefers-reduced-motion: no-preference`. In JavaScript, read `useReducedMotion()`.
- Use `ease-out-expo` for an arrival and `ease-detent` for a short travel. Do not add a spring that bounces.
- A number that counts goes in `Odometer`. Text on a departure board goes in `SplitFlap`. Both keep the real text in the HTML.

**Copy rules:** no em-dashes, no invented numbers. Bart does AI-driven development with deterministic checks; do not describe the work with another method name.

**Path Aliases:**

- `@/*` maps to `./src/*` (e.g., `import '@/styles/globals.css'`)
