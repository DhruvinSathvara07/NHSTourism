import { getPageKeywords, type SeoPageKey } from "./seoKeywords";

/**
 * Common reusable SEO sentences, page meta presets, and helper builder.
 */

export interface PageSeoMeta {
	title: string;
	description: string;
	keywords?: string;
	ogImage?: string;
	ogType?: "website" | "article";
	robots?: string;
}

export const COMMON_SEO_SENTENCES = {
	pickupNotice:
		"Complimentary 4x4 Land Cruiser hotel pickup & drop-off across Deira, Bur Dubai, Downtown Dubai, Business Bay, Dubai Marina, Palm Jumeirah, JBR, Al Barsha, JVC, Dubai Hills Estate, Arabian Ranches, Dubai Creek Harbour & Discovery Gardens.",
	safetyNotice:
		"Operated by licensed multilingual desert guides with roll-bar 4x4 vehicles, sanitized helmets, goggles, and gloves—no driving license required for buggy or quad rides.",
	bookingNotice:
		"Instant WhatsApp confirmation with transparent AED pricing and zero hidden camp fees.",
	desertLocationNotice:
		"All dune bashing, Can-Am buggy, quad biking, and camel trekking routes run in Dubai’s Lahbab Red Dunes, Al Awir, and Al Marmoom desert corridors.",
};

export const PAGE_PICKUP_NOTES: Record<SeoPageKey, string> = {
	home: "Door-to-door 4x4 Land Cruiser hotel pickup & drop-off for all Dubai Desert Safari, Can-Am Buggy, Quad Biking, and Camel Ride bookings.",
	about: "Dispatched daily from our Hyatt Regency Deira office to hotels, residences, and resorts across every major Dubai district.",
	blogs: "Planning your trip? Every NHS Tourism desert safari and off-road tour includes convenient pickup across these Dubai areas.",
	contact: "Share your hotel or building name on WhatsApp for exact 4x4 pickup timing from any of these Dubai locations.",
	"desert-safari": "Included in your AED 120 Desert Safari: air-conditioned 4x4 Land Cruiser pickup straight from your Dubai hotel to Lahbab Red Dunes.",
	"premium-desert-safari": "VIP 4x4 Land Cruiser pickup from your Dubai hotel lobby directly to our Premium Top VIP Desert Camp.",
	"buggy-rides": "Optional 4x4 hotel transfers available from your Dubai accommodation straight to our Lahbab Can-Am & Polaris buggy base.",
	"quad-biking": "Convenient transfers available from all major Dubai hotels and residences to our Yamaha Raptor 700R & 500cc quad trails.",
	"camel-ride": "Easy access and hotel pickup options across Dubai for your 15-minute scenic red-dune camel trek.",
};

export const PAGE_SEO_META: Partial<Record<SeoPageKey, PageSeoMeta>> = {
	home: {
		title: "NHS Tourism Dubai – Desert Safari, Dune Buggy & Quad Biking",
		description:
			"Book #1 Dubai Desert Safari (AED 120), VIP Premium Desert Safari (AED 150), Can-Am Dune Buggy, Yamaha Raptor 700R Quad Biking & Camel Rides with 4x4 hotel pickup across Dubai.",
		ogImage: "/images/DesertSafari/1.webp",
	},
	about: {
		title: "About Us – NHS Tourism Dubai | 10+ Years of Desert Safari & Off-Road Adventures",
		description:
			"Learn about NHS Tourism Dubai—over 10 years of guided 4x4 desert safaris, VIP Arabian camps, Can-Am dune buggy rides, quad biking, and camel treks from our Hyatt Regency Deira office.",
		ogImage: "/images/DesertSafari/7.webp",
	},
	blogs: {
		title: "Blogs – NHS Tourism Dubai | Desert Safari & Dune Buggy Guides",
		description:
			"Read Dubai desert safari tips, buggy & quad biking guides, seasonal advice, and insider recommendations from NHS Tourism.",
		ogImage: "/images/DesertSafari/1.webp",
	},
	contact: {
		title: "Contact Us – NHS Tourism Dubai | Instant WhatsApp Tour Booking",
		description:
			"Contact NHS Tourism Dubai at Hyatt Regency Deira for instant desert safari, dune buggy, quad biking, and camel ride bookings via WhatsApp, phone, or email.",
		ogImage: "/images/DesertSafari/1.webp",
	},
	"desert-safari": {
		title: "Desert Safari Dubai | From AED 120 · 4x4 Dune Bashing & BBQ – NHS Tourism",
		description:
			"Book the best Dubai Desert Safari from AED 120. Includes 4x4 hotel pickup across Dubai, Lahbab red-dune bashing, sandboarding, camel ride, live BBQ dinner & 3 shows.",
		ogImage: "/images/DesertSafari/7.webp",
	},
	"premium-desert-safari": {
		title: "Premium VIP Desert Safari Dubai | From AED 150 · VIP Majlis & Buffet – NHS Tourism",
		description:
			"Upgrade to our Premium VIP Desert Safari in Dubai from AED 150. VIP Majlis seating, starters, live veg & non-veg BBQ buffets, fireworks, Belly Dance, Fire & Tanura shows.",
		ogImage: "/images/tours/premium-desert-safari-card.webp",
	},
	"buggy-rides": {
		title: "Dune Buggy Rides Dubai | Can-Am Maverick R & Polaris – NHS Tourism",
		description:
			"Self-drive 2-Seater & 4-Seater Can-Am Maverick R and Polaris dune buggy rides in Dubai’s Lahbab red dunes. Full safety gear included—no driving license required.",
		ogImage: "/images/buggyrides/CAN-AM Maverick R/buggyrides1.webp",
	},
	"quad-biking": {
		title: "Quad Biking Dubai | Yamaha Raptor 700R & 500cc ATV – NHS Tourism",
		description:
			"Ride a Yamaha Raptor 700R or 500cc quad bike across Dubai’s open red sand dunes with experienced marshals, sanitized safety gear, and optional hotel transfers.",
		ogImage: "/images/quadbiking/Raptor 700 R/1.webp",
	},
	"camel-ride": {
		title: "#1 Camel Ride in Dubai Desert Safari | AED 35 for 15 Mins – NHS Tourism",
		description:
			"Book the #1 Camel Ride in Dubai Desert Safari for just AED 35 per person (15 minutes). Enjoy scenic red-dune camel trekking, Bedouin hospitality, photo stops & instant booking with NHS Tourism.",
		ogImage: "/images/Camelride/1.webp",
	},
};

/**
 * Resolves a page's full SEO props (`title`, `description`, `keywords`, etc.)
 * from `PAGE_SEO_META` + `getPageKeywords()`, with optional per-page overrides.
 */
export function getPageSeo(
	pageKey: SeoPageKey,
	overrides: Partial<PageSeoMeta> = {},
	extraKeywords: string[] = [],
	includeLocations = false,
): PageSeoMeta {
	const base = PAGE_SEO_META[pageKey] ?? {
		title: "",
		description: "",
	};
	const resolvedKeywords =
		overrides.keywords ??
		getPageKeywords(pageKey, extraKeywords, includeLocations);

	return {
		...base,
		...overrides,
		...(resolvedKeywords ? { keywords: resolvedKeywords } : {}),
	};
}
