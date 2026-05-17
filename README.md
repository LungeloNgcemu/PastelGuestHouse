# Pastel Guest House

A heritage 1903 colonial guesthouse in Musgrave, Berea, Durban — overlooking
the CBD and the bay. This is the marketing site.

Built with [Astro](https://astro.build/) and Sharp for image optimisation.

## Quick start

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to ./dist
npm run preview  # preview the build locally
```

## Stack

- Astro 4 (static, no client framework)
- TypeScript (strict)
- Fraunces + Inter, served from Google Fonts
- View Transitions, parallax, lightbox — vanilla JS in `src/layouts/Base.astro`

## Structure

```
src/
  assets/images/   # site photos
  components/      # reusable .astro components
  data/            # site config, rooms, amenities, day vignettes
  layouts/Base.astro
  pages/           # / · /rooms · /about · /contact
  styles/          # tokens.css + global.css
public/            # favicon, robots.txt
```

## Brand tokens

Defined in [`src/styles/tokens.css`](src/styles/tokens.css). The component
variables (`--c-leaf`, `--c-brass`, etc.) are kept generic so the palette can
be re-skinned without touching components — Pastel's values are dusty rose,
warm cream and champagne blush.

## Contact

WhatsApp: 083 700 0189 · stay@pastelguesthouse.co.za
