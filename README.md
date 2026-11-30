# natelandon.dev

Personal portfolio for Nate Landon, built around a Route 66 / desert Southwest theme.

Built with React 19, TypeScript, Vite, TanStack Router and TanStack Query.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Edit content

Almost everything you'd change is in `src/data.ts`:

- `profile`: name, title, intro, story, links
- `stats`: the odometer numbers on the home page
- `route`: jobs on "The route" page
- `toolbox`: skill chips
- `featured`: the project on the billboard
- `badgeGroups`: certifications and badges

To update the résumé download, replace `public/Nathaniel-Landon-Resume.pdf`.

To regenerate the link-preview image (`public/og-image.png`), run `npm run dev`, then `npm run og` in a second terminal. The card itself is `src/pages/OgCard.tsx`, served at `/og` in development only.

## Deploy

Hosted on Cloudflare Workers (static assets), built from this repo on every push to `main`.
`wrangler.jsonc` serves `dist/` and falls back to `index.html` for unknown paths, so the
router handles `/the-route`, `/badges` and the rest.

| Dashboard setting | Value |
| --- | --- |
| Project (Worker) name | `natelandon-dev` (must match `name` in `wrangler.jsonc`) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

To deploy by hand instead: `npm run build && npx wrangler deploy`.
