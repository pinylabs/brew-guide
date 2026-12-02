import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

// The home page draws the seed's photos through astro:assets. `compile` makes WebP at build time with Sharp for any
// page that is prerendered and asks Cloudflare for no image binding. A page rendered on the server, as EmDash's pages
// are, serves the copy as it is from the site's own assets, which is why each copy is kept at the width its largest
// place needs. `cloudflare-binding`, the default, would resize them on the server, but its `/_image` route cannot
// load the original on a site that Piny publishes, so every photo there would be broken.
export default defineConfig({
	// The fonts are the @fontsource files that the lockfile installs, served from the site itself through Astro's fonts
	// option: no request to a font service, the first face preloaded, and fallbacks whose metrics match, so text does not move
	// when a face arrives. Each family keeps its licence, the SIL Open Font License; see the README.
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Fraunces",
			cssVariable: "--font-fraunces",
			fallbacks: ["serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2"], weight: "300 700", style: "normal" },
					{ src: ["@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2"], weight: "300 700", style: "italic" },
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: "DM Sans",
			cssVariable: "--font-dm-sans",
			fallbacks: ["sans-serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/dm-sans/files/dm-sans-latin-opsz-normal.woff2"], weight: "400 700", style: "normal" },
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: "DM Mono",
			cssVariable: "--font-dm-mono",
			fallbacks: ["monospace"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2"], weight: 400, style: "normal" },
					{ src: ["@fontsource/dm-mono/files/dm-mono-latin-500-normal.woff2"], weight: 500, style: "normal" },
				],
			},
		},
	],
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
