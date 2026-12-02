import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

// Photos are resized on the server by Cloudflare's Images binding, through `cloudflare-binding`, the adapter's default:
// Piny's publishing binds `IMAGES` and the site's own `ASSETS` to an EmDash site, so `/_image` resizes both a photo that
// a page draws through astro:assets and EmDash's own media. EmDash sends its media through `/_image` only where Astro
// allows their path, and it adds that pattern at build time only when it knows the site's address, which Piny gives a
// site only when it runs; so the pattern is named here, with no host. EmDash reads a matched file from its own storage
// by its key, never from another site.
export default defineConfig({
	// Every stylesheet is written into its page, so that no request for styles holds back the first paint: measured on a
	// phone with slow 4G, a linked stylesheet held each page's first paint back by 300 to 990 milliseconds.
	build: { inlineStylesheets: "always" },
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
					{ src: ["@fontsource-variable/fraunces/files/fraunces-latin-wonk-italic.woff2"], weight: "300 700", style: "italic" },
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
					{ src: ["@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2"], weight: "400 700", style: "normal" },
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
	adapter: cloudflare(),
	image: {
		remotePatterns: [{ pathname: "/_emdash/api/media/file/**" }],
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
