# photonicolas.com

Landscape and travel photographs by Nicolas Erny. Static site built with [Astro](https://astro.build), deployed on Netlify.

```sh
pnpm install
pnpm dev         # local server
pnpm typecheck
pnpm build       # output in dist/
```

## Add a photograph

1. Put the JPEG in `src/assets/photos/` (2560 px on the long side is enough). The file name starts with its gallery: `travel-15.jpg` or `journey-into-nature-15.jpg`.
2. Add an entry with the same `id` in `src/data/photos.ts`, including the `alt` description and the latitude.

Order, responsive sizes and structured data are generated.

## Analytics

Page views and engagement (scroll depth, time on page) are sent to [Plausible](https://plausible.io) by `src/components/Analytics.astro`. The site must be registered in Plausible under the same domain as `site` in `astro.config.mjs`. Only visits to that domain are counted.

## Design

Photographs are ordered by latitude, from north to south. This design ("Latitude") was chosen over a horizontal strip and a one-photo-per-screen layout.
