import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

// Local font provider that forwards each variant's `subset` into `meta.subset`, so `<Font preload>` can preload only
// the primary face while each Latin-1 supplement `@font-face` loads on demand through `unicode-range`.
function localWithSubsets() {
	const base = fontProviders.local();
	return {
		name: "local-subsets",
		init: (context) => base.init?.(context),
		async resolveFont(options) {
			const resolved = await base.resolveFont(options);
			const variants = options.options?.variants ?? [];
			return {
				fonts: (resolved?.fonts ?? []).map((font, index) =>
					variants[index]?.subset
						? { ...font, meta: { ...font.meta, subset: variants[index].subset } }
						: font,
				),
			};
		},
	};
}

const primaryRange = ["U+0020-007E", "U+00B0", "U+00B7", "U+2013-2014", "U+2018-201D", "U+2026"];
const latin1Range = ["U+00A0-00AF", "U+00B1-00B6", "U+00B8-00FF"];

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
	// The fonts are self-hosted through Astro's fonts option: each face is split into a primary glyph subset and a
	// Latin-1 supplement (`U+00A0-00FF` minus the primary glyphs) in src/fonts/, with every variation axis and layout
	// feature intact. The browser fetches the Latin-1 supplement only on a page that uses those glyphs. No request goes
	// to a font service, only Fraunces normal's primary face is preloaded, and fallbacks match metrics so text does not
	// move when a face arrives. Each family keeps its licence, the SIL Open Font License 1.1; see src/fonts/OFL.txt and
	// the README.
	fonts: [
		{
			provider: localWithSubsets(),
			name: "Fraunces",
			cssVariable: "--font-fraunces",
			fallbacks: ["serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["./src/fonts/fraunces-subset.woff2"], weight: "300 700", style: "normal", unicodeRange: primaryRange, subset: "primary" },
					{ src: ["./src/fonts/fraunces-latin1-subset.woff2"], weight: "300 700", style: "normal", unicodeRange: latin1Range, subset: "latin1" },
					{ src: ["./src/fonts/fraunces-italic-subset.woff2"], weight: "300 700", style: "italic", unicodeRange: primaryRange },
					{ src: ["./src/fonts/fraunces-italic-latin1-subset.woff2"], weight: "300 700", style: "italic", unicodeRange: latin1Range },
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
					{ src: ["./src/fonts/dm-sans-subset.woff2"], weight: "400 700", style: "normal", unicodeRange: primaryRange },
					{ src: ["./src/fonts/dm-sans-latin1-subset.woff2"], weight: "400 700", style: "normal", unicodeRange: latin1Range },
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
					{ src: ["./src/fonts/dm-mono-400-subset.woff2"], weight: 400, style: "normal", unicodeRange: primaryRange },
					{ src: ["./src/fonts/dm-mono-400-latin1-subset.woff2"], weight: 400, style: "normal", unicodeRange: latin1Range },
					{ src: ["./src/fonts/dm-mono-500-subset.woff2"], weight: 500, style: "normal", unicodeRange: primaryRange },
					{ src: ["./src/fonts/dm-mono-500-latin1-subset.woff2"], weight: 500, style: "normal", unicodeRange: latin1Range },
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
