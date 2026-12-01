import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

// The home page draws the seed's photos through astro:assets. `compile` makes WebP at build time with Sharp for any
// page that is prerendered and asks Cloudflare for no image binding. A page rendered on the server, as EmDash's pages
// are, serves the copy as it is from the site's own assets, which is why each copy is kept at the width its largest
// place needs. `cloudflare-binding`, the default, would resize them on the server, but its `/_image` route cannot
// load the original on a site that Piny publishes, so every photo there would be broken.
export default defineConfig({
	output: "server",
	adapter: cloudflare({ imageService: "compile" }),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
		}),
	],
	devToolbar: { enabled: false },
	vite: {
		plugins: [tailwindcss()],
	},
});
