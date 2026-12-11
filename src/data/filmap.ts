// All copy and image imports for the FilMap case study (src/pages/work/filmap.astro).
// Source: docs/2026-12-10-filmap-case-study-mockup.html (approved design). Copy is the
// mockup text verbatim, except the "Try it" section, which is new and not in the mockup.
//
// Images are imported from src/assets/work/filmap/ and resized by astro:assets.
// Phone screenshots are 480 x 972 (v0 exports 479 x 971).
// Not used on the page: mid-map.png, v1-map-hero.jpg, v1-phone-entrance.png.
// card.png is the hero and the homepage card. style-guide.png opens from the style
// guide card (optional at build time, see styleGuide).

import type { ImageMetadata } from "astro";
import glide from "../assets/work/filmap/glide.mp4?url";
import scheduleToMap from "../assets/work/filmap/schedule-to-map.mp4?url";
import card from "../assets/work/filmap/card.png";
import v1Map from "../assets/work/filmap/v1-map.png";
import v1MapNoSearch from "../assets/work/filmap/v1-map-nosearch.png";
import v1Vendors from "../assets/work/filmap/v1-vendors.png";
import v1Schedule from "../assets/work/filmap/v1-schedule.png";
import v1WaterSelected from "../assets/work/filmap/v1-water-selected.png";
import v0Map from "../assets/work/filmap/v0-map.png";
import v0WaterSelected from "../assets/work/filmap/v0-water-selected.png";

export const page = {
	title: "FilMap",
};

export const liveApp = "https://filmapv1.josh-design.workers.dev/e/demo/";

// Hero: the mockup's three-screen panel (Map, Vendors, Schedule on #E6ECD2), 1920 x 1080.
export const hero = {
	src: card,
	alt: "FilMap's Map, Vendors and Schedule tabs on three phone screens",
};

export const meta = [
	{ label: "Timeline", value: "2024 concept · Nov 2026 rebuild" },
	{ label: "Role", value: "Product Designer (solo)" },
	{ label: "Tools", value: "Figma, Claude Code, Astro, MapLibre" },
	{ label: "Deliverables", value: "Live web app, UI kit, 2 test rounds" },
];

export const outcome = {
	eyebrow: "Outcome",
	heading: "A festival map that tells you what's where, rebuilt from a concept that never shipped",
	// Screen recording, 720 x 1270 (re-export with the full tab bar), no audio, 392 KB.
	video: {
		src: glide,
		width: 720,
		height: 1270,
		label: "Tapping a vendor in FilMap: the map glides to its spot and rings it in its category color",
		play: "Play",
		pause: "Pause",
	},
	stats: [
		{ value: "0 → 1", label: "live, tested mobile app in about 3 weeks" },
		{ value: "2 rounds", label: "of user testing, 4 people each" },
		{ value: "5 / 5", label: "ease rating from 2 of 3 round 2 testers" },
		{ value: "2 fixes", label: "shipped within days of round 2" },
	],
	body: "FilMap is a map-first companion app for festivals. I designed it in Figma and directed Claude Code to build it, then tested it with 4 people, rebuilt the UI, and tested again.",
	link: "Try the live app",
};

export const context = {
	eyebrow: "Context",
	heading: "A volunteer project that never launched",
	body: [
		"In 2024 I volunteered with FilAM Arts for FPAC, a Filipino-American cultural festival in Southern California. They brought me on to design the map graphics and wanted an online companion tool, so I offered to design its UI using my product background.",
		"The printed map was used at the festival. The app never launched. Two years later I still had the frames, so I rebuilt it as a working product.",
	],
};

export const problem = {
	eyebrow: "Problem",
	heading: "Hard-to-read maps and no app to help",
	cards: [
		{
			heading: "#1 Maps confuse first-timers",
			body: "Festival maps are dense. First-time visitors don't know where food, restrooms or stages are.",
		},
		{
			heading: "#2 The app never shipped",
			body: "The festival's only engineer was stretched across other event work, so the tool stayed in Figma.",
		},
		{
			heading: "#3 Built for one event",
			body: "The original design only fit FPAC. Every new event would need its own tool.",
		},
	],
};

// Tab images: src is filled in by the page (optimized with getImage), see solutionImages.
export const solutionImages = { map: v1Map, vendors: v1Vendors, schedule: v1Schedule };

export const solution = {
	eyebrow: "Solution",
	heading: "Solutions at a glance",
	tabs: [
		{
			id: "map",
			label: "Map",
			tag: "Solution 01",
			heading: "A map that reads like signage",
			body: "Category pins on the illustrated map, with First Aid and the entrance always visible.",
			imageAlt: "FilMap's Map tab: the illustrated festival map with colored category pins",
			stat: "8",
			statLabel: "place categories, one color each",
		},
		{
			id: "vendors",
			label: "Vendors",
			tag: "Solution 02",
			heading: "Search by name or need",
			body: 'Vendor search matches names and tags like "vegetarian", and tapping a result opens it on the map.',
			imageAlt: "FilMap's Vendors tab: a search field above vendor cards with tags",
			stat: "1 tap",
			statLabel: "from a result to its spot on the map",
		},
		{
			id: "schedule",
			label: "Schedule",
			tag: "Solution 03",
			heading: "One app for any event",
			body: "Each event plugs in its own map, places, vendors and schedule. The schedule groups sets into Now, Up next and Later.",
			imageAlt: "FilMap's Schedule tab: sets grouped under Now, Up next and Later",
			stat: "1 app",
			statLabel: "for festivals, conventions or fairs",
		},
	],
} as const;

// New, not in the mockup: the live app in a phone frame, loaded on request.
export const tryIt = {
	eyebrow: "Try it",
	heading: "The live app",
	body: "This is the real app running Lantern Meadow Festival, the demo event. It's built for phones, so it loads here at phone size.",
	load: "Load the live app",
	loading: "Loading the live app…",
	open: "Open in new tab",
	mobileNote: "The app is built for phones, so it opens best full screen.",
	iframeTitle: "FilMap live app, Lantern Meadow Festival demo",
};

export const fpac = {
	eyebrow: "Design Decision",
	heading: "Letting go of FPAC",
	body: "The festival's map and brand belong to FilAM Arts, so rather than depend on their assets I built a fictional demo event, Lantern Meadow Festival. That pushed a bigger decision: make FilMap a reusable tool, not a one-off. It meant less of the original story, but a stronger product.",
	// Screen recording, 720 x 1270 (re-export with the full tab bar), 5.0s, no audio, 383 KB.
	video: {
		src: scheduleToMap,
		width: 720,
		height: 1270,
		label: "Tapping a set in FilMap's schedule: the map opens and centers on its stage",
		play: "Play",
		pause: "Pause",
	},
	caption: "Lantern Meadow, the fictional demo event: tap a set in the schedule and the map takes you there.",
};

export const uiKit = {
	eyebrow: "Design Decision",
	heading: 'Turning "looks AI-made" into a UI kit',
	cards: [
		{
			heading: "What I found",
			body: 'In round 1, vegetarian food was the hardest task, red was everywhere, and parts of the UI "looked AI-made."',
		},
		{
			heading: "What I noticed",
			body: "Rounded pills, default spacing and too many accent colors made it generic. Nothing said wayfinding.",
		},
		{
			heading: "The fix",
			body: "Square 4/8/12px corners, one color per category, red only for medical, Inter on a 4px grid, 44px tap targets.",
		},
	],
	slider: {
		before: { src: v0Map, alt: "Map before testing" },
		after: { src: v1MapNoSearch, alt: "Map after the UI kit" },
		beforeLabel: "v0, round 1",
		afterLabel: "v1, after the UI kit",
		label: "Compare the map before and after the UI kit",
		caption: "Drag to compare the same map before testing and after the UI kit.",
	},
};

// Style guide card (in the UI kit section) and its lightbox. The image is optional at
// build time: import.meta.glob finds nothing until style-guide.png is added, and the
// card then opens a "not added yet" note instead of the image.
const styleGuideImage = Object.values(
	import.meta.glob<ImageMetadata>("../assets/work/filmap/style-guide.png", { eager: true, import: "default" }),
)[0];

export const styleGuide = {
	heading: "FilMap UI kit",
	cta: "View full style guide →",
	label: "FilMap UI kit: view full style guide",
	// Base palette, then one color per map marker. First Aid is the only white marker.
	base: [
		{ name: "Primary", hex: "#2F6B6E" },
		{ name: "Secondary", hex: "#5D701A" },
		{ name: "Ink", hex: "#0E0F11" },
		{ name: "Surface", hex: "#FDFDFD" },
		{ name: "Muted", hex: "#EEF0F0" },
	],
	markers: [
		{ name: "Stages", hex: "#6A3D7C" },
		{ name: "Food", hex: "#B4561C" },
		{ name: "Shopping", hex: "#2F6B6E" },
		{ name: "Restrooms", hex: "#2E4F86" },
		{ name: "Water", hex: "#1F7699" },
		{ name: "Info", hex: "#4B5563" },
		{ name: "Entrance", hex: "#0E0F11" },
		{ name: "First Aid", hex: "#FFFFFF", border: "#B3261E" },
	],
	type: { sample: "Aa", label: "Title 20 · Body 14" },
	radii: [4, 8, 12],
	rules: "44px tap targets · red only for medical · 4px grid",
	image: styleGuideImage
		? { src: styleGuideImage, alt: "FilMap style guide in Figma: color palette, map marker colors, type scale and components" }
		: undefined,
	missing: "The style guide image hasn't been added yet.",
	dialogLabel: "FilMap style guide",
	close: "Close",
};

export const fixes = {
	eyebrow: "Smaller fixes",
	heading: "Fixing what round 2 found",
	intro: "I retested with 4 people. Vegetarian food was still the hardest task, and this time I could see why. Both fixes shipped after round 2, so they haven't been tested yet.",
	items: [
		{
			body: "Search in the top bar. Testers looked for search on the map, not under Vendors. A search button now opens Vendors with the keyboard up.",
			// Show only the top ~25% (2:1 crop from the top), so the top bar difference is obvious.
			crop: true,
			before: { label: "Before", src: v1MapNoSearch, alt: "Top bar without search" },
			after: { label: "After", src: v1Map, alt: "Top bar with search button" },
		},
		{
			body: "Center on the selected place. After picking a vendor, the place was hard to spot. The map now glides to it, with a ring in its category color.",
			before: { label: "Before (v0)", src: v0WaterSelected, alt: "v0 selected pin, not centered" },
			after: { label: "After", src: v1WaterSelected, alt: "v1 selected pin centered with a category ring" },
		},
	],
	picker: {
		label: "Pick a category",
		caption: "Pick a category: the ring, pin and accent bar all take its color. Only First Aid uses red.",
	},
};

// Category picker. fill/edge/icon are the pin's inner square; ring is the outer ring and
// the details card's accent bar. First Aid is the only white pin, and the only red.
export const categories = [
	{ id: "food", name: "Food", ring: "#B4561C", fill: "#B4561C", edge: "#FFFFFF", icon: "#FFFFFF", place: "Ember Hill Flatbreads" },
	{ id: "stages", name: "Stages", ring: "#6A3D7C", fill: "#6A3D7C", edge: "#FFFFFF", icon: "#FFFFFF", place: "Grove Stage" },
	{ id: "shopping", name: "Shopping", ring: "#2F6B6E", fill: "#2F6B6E", edge: "#FFFFFF", icon: "#FFFFFF", place: "Makers Row" },
	{ id: "water", name: "Water", ring: "#1F7699", fill: "#1F7699", edge: "#FFFFFF", icon: "#FFFFFF", place: "Water Refill Station" },
	{ id: "firstaid", name: "First Aid", ring: "#B3261E", fill: "#FFFFFF", edge: "#B3261E", icon: "#B3261E", place: "North Medic Tent" },
];

export const next = {
	eyebrow: "If I kept going",
	heading: "What I'd do next",
	bullets: [
		'"You are here." Show the visitor\'s location on the illustrated map, the original business goal. I\'d test it first from a set starting point, since GPS only makes sense at a real venue.',
		"More event types. Demo packs for a convention and a fair, to prove the app works beyond festivals.",
	],
};

export const reflection = {
	eyebrow: "Reflection",
	heading: "Looking back",
	bullets: [
		"Scope. I parked tester requests like individual vendor pins and a new restroom icon so I could ship and retest on time.",
		"Working with an agent. Directing Claude Code let me move like a small team, but only because I reviewed every change and kept automated checks in place.",
	],
	body: "The biggest thing I took from it: the fastest way to a better design is a working version in people's hands.",
};
