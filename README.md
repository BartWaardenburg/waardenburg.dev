# waardenburg.dev

Personal site of Bart Waardenburg: developer tools (Fallow, Fallow Cloud, IsAgentReady), talks and career.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion. The page is styled as a Dutch modernist factory. `DESIGN.md` documents the design system.

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Create production build
- `pnpm start` - Start production server
- `pnpm type-check` - Run TypeScript type checking
- `pnpm lint` - Run Oxlint
- `pnpm format` - Format code with Prettier
- `pnpm generate:favicons` - Make the favicons and app icons from `scripts/art/icon.svg`
- `pnpm generate:social` - Make the Open Graph and Twitter images from `scripts/art`
- `pnpm generate:logo-masks` - Make the one-colour masks for the client logos from `public/logos`

## Editing content

All copy lives in `src/content.ts`. Fallow's npm downloads and GitHub stars are fetched on the server and revalidated daily (`src/lib/stats.ts`).
