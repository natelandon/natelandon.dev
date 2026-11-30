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

## Deploy

Hosted on Cloudflare Pages, which builds from this repo on every push to `main`.

| Setting | Value |
| --- | --- |
| Framework preset | Vite (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 22 (from `.nvmrc`) |

There's no `404.html`, so Pages serves `index.html` for unknown paths and the router handles `/the-route`, `/badges` and the rest.
