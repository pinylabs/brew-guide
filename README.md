# Brew Guide

> **Preview: the full template is being built by the Pinies.** This repository is a small working EmDash site: its home page is the accepted design, and the rest is EmDash's own `starter-cloudflare` template. The Pinies' real build lands here later.

Better coffee at home, one method at a time: a dark-led EmDash docs site with a guide per method.

The guides, the notes and the plain pages are EmDash content, seeded from `seed/seed.json` and edited in the admin or, with EmDash's Edit mode turned on, in place on the page itself: a title, an excerpt, a guide's ratio, grind and time, the words and the featured picture. The preview home's words and pictures are still written into its page, so Edit mode does not reach them yet.

![Brew Guide's home page](.piny/preview.webp)

## Demo

The live demo: [brew-guide.piny.cloud](https://brew-guide.piny.cloud/).

## Start it

- **In Piny:** pick it in the Templates tab.
- **Outside Piny:** `npm create astro -- --template github:pinylabs/brew-guide`, then `pnpm install` and `pnpm dev`, and open `/_emdash/admin` to set up the site.

It needs Node 22 or later and pnpm. On Cloudflare it uses a D1 database (`DB`) and an R2 bucket (`MEDIA`), as EmDash's Cloudflare templates do.

## Build and deploy it

It runs on Cloudflare Workers and keeps its content in Cloudflare's services, named in `wrangler.jsonc`: a D1 database (`DB`) and an R2 bucket for media (`MEDIA`). To put it on your own Cloudflare account:

1. Sign in with Wrangler: `pnpm exec wrangler login`.
2. Make the database and the bucket, and put the database's id that Wrangler prints into `wrangler.jsonc`, as its `database_id`:

   ```sh
   pnpm exec wrangler d1 create brew-guide
   pnpm exec wrangler r2 bucket create brew-guide-media
   ```

3. Build and deploy: `pnpm run deploy`, which runs `astro build` and then `wrangler deploy`.

Then open `/_emdash/admin` on the deployed site to set it up. Cloudflare's [Astro guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/) and Wrangler's [commands](https://developers.cloudflare.com/workers/wrangler/commands/) say more.

## Change its look

It is styled with Tailwind CSS 4. Every colour, font, type size, radius, width and spacing step is a token in `src/styles/theme.css`, so the site's look changes there: the colours are the `primary` (crema), `secondary` (foam), `tertiary` (green) and `neutral` (espresso) scales, and `dark:` gives the deeper roast under a dark colour scheme. `src/styles/global.css` holds the rest: the base, the few repeated pieces (cards, chips, the button), EmDash's prose and components, and the motion, which stops under reduced motion.

## Photos and video

The site's own copies are in the repository, each at the width its largest place needs. The photos are in `seed/media`: the seed brings them into the site's media library (R2, and the local copy of it in development) as the featured pictures of the guides and notes, so an editor can replace any of them in the admin or in place, and every page draws them through EmDash's `<Image>` at the sizes its place needs, which Cloudflare's Images binding resizes for each width a page asks on a site that Piny publishes. Each `$media` entry in `seed/seed.json` names its file by the repository's raw address at the commit that added it, since EmDash only downloads seeded media from a public address. The preview home draws the same files through Astro's `<Image>`, and its espresso clip and the clip's still frame are in `public/media`. Every page's footer credits them:

- Home: Pour-over card; the Pour-over guide and the pour-over test notes: the picture: [Nadia Valko](https://unsplash.com/@nadiavalko) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/pouring-hot-water-over-coffee-grounds-in-a-pour-over-brewer-F0XGFD9Z1Uk), kept as `seed/media/pour-over.jpg`.
- The guide page: inline: [Karl Fredrickson](https://unsplash.com/@kfred) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/person-filling-glass-container-TYIzeCiZ_60). It belongs to the accepted design's guide page, which no page of this preview shows yet, so no copy is kept.
- Home: AeroPress card; the AeroPress guide: [Monaz Hastam](https://unsplash.com/@monazme) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-person-pours-hot-water-into-an-aeropress-coffee-maker-tT_WIvHzH1Q), kept as `seed/media/aeropress.jpg`.
- Home: French press card; the French press guide: [Hrushi Chavhan](https://unsplash.com/@hcphotos) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-french-press-coffee-maker-on-a-wooden-table-U8Kq-UbCkOY), kept as `seed/media/french-press.jpg`.
- Home: Moka pot card; the Moka pot guide: [Aaron Simpson](https://unsplash.com/@theaaronsimpson) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-silver-moka-pot-brewing-coffee-on-a-stove-burner-xVvqC0pbvuM), kept as `seed/media/moka-pot.jpg`.
- Home: Espresso card; the Espresso guide and the note on grinding one step finer: [charlesdeluvio](https://unsplash.com/@charlesdeluvio) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-woman-is-using-a-grinder-on-a-blue-mat-7QhTwU-hfYU), kept as `seed/media/espresso.jpg`.
- Home: Cold brew card; the Cold brew guide: [Nadia Valko](https://unsplash.com/@nadiavalko) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/cold-brew-coffee-in-a-mason-jar-with-ice-WCmMU38zg1c), kept as `seed/media/cold-brew.jpg`.
- Home: Start here, beans and grind; the note on weighing your coffee: [Alin Luna](https://unsplash.com/@alin_luna) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/brown-coffee-beans-in-white-ceramic-bowl-fHZYP7QR8NI), kept as `seed/media/beans.jpg`.
- Home: the hero, looped beside the headline, and its still frame: [Bobby Brown](https://www.pexels.com/video/barista-crafting-fresh-espresso-shot-30353740/) on Pexels, [Pexels License](https://www.pexels.com/license/), from [its page](https://www.pexels.com/video/barista-crafting-fresh-espresso-shot-30353740/), kept as `public/media/espresso-shot.mp4` and `espresso-shot-poster.webp`.

## Licence

MIT. Built on EmDash's `starter-cloudflare` template, MIT, Copyright 2026 Cloudflare Inc.; its notice is kept in [LICENSE](LICENSE). Made by the Pinies in [Piny](https://piny.studio/). The Piny Studio mark in `public/brand/` is Piny's and isn't covered by the template's MIT licence.

The footer shows the five Pinies who made the site, drawn as Piny draws them, in `src/components/PiniesFaces.astro`. From left to right: Sara, the Designer (a violet circle, with her pencil); Kai, the Developer (a coral triangle, with a laptop); Your Innie, in the middle and a little larger (a green square, with the golden key); Lee, QA (an amber hexagon, with a magnifying glass); and Mia, the Reviewer (a blue diamond, with a lightbulb). Beside "EmDash" in the footer is EmDash's mark, `src/components/EmDashMark.astro`: the `LogoIcon` of `@emdash-cms/admin` 1.4.0, MIT, Copyright 2026 Cloudflare Inc.

The fonts, Fraunces, DM Sans and DM Mono, are served from the site itself through Astro: no font service is asked. Each face in `src/fonts/` is split by `unicode-range` into a primary subset (which includes `U+00B0` and `U+00B7`) and a Latin-1 supplement (`U+00A0-00FF` without those two) from its Fontsource package, keeping every variation axis and layout feature, so a browser loads the Latin-1 supplement only on a page that uses those glyphs. All three families are under the SIL Open Font License 1.1, whose copyright notices and text are in [src/fonts/OFL.txt](src/fonts/OFL.txt).
