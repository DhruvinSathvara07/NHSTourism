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
		"Operated by licensed multilingual desert guides with roll-bar 4x4 vehicles, sanitized helmets, goggles, and gloves. No driving license is required for buggy or quad rides.",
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
		title: "Dubai Desert Safari | Dune Bashing & BBQ - NHS Tourism",
		description:
			"Book Dubai Desert Safari from AED 120 or VIP Safari from AED 150. Enjoy 4x4 hotel pickup, Lahbab red-dune bashing, camel ride, BBQ dinner & live shows today.",
		ogImage: "/images/DesertSafari/1.webp",
	},
	about: {
		title: "About NHS Tourism | Dubai Desert Safari Tour Operator",
		description:
			"Discover NHS Tourism Dubai at Hyatt Regency Deira. Over 10 years of licensed 4x4 desert safari tours, VIP Arabian camps, dune bashing & family hospitality.",
		ogImage: "/images/DesertSafari/7.webp",
	},
	blogs: {
		title: "Dubai Desert Safari Blog | Travel Tips & Guides - NHS",
		description:
			"Read expert Dubai desert safari guides, package comparisons, hotel pickup timings, what to wear tips, and Lahbab dune advice from NHS Tourism Dubai.",
		ogImage: "/images/DesertSafari/1.webp",
	},
	contact: {
		title: "Contact NHS Tourism | Dubai Desert Safari Bookings",
		description:
			"Contact NHS Tourism at Hyatt Regency Deira, Dubai for instant desert safari bookings, private 4x4 family packages, UAE pickups & direct WhatsApp support.",
		ogImage: "/images/DesertSafari/1.webp",
	},
	"desert-safari": {
		title: "Dubai Desert Safari Tour | AED 120 BBQ & Shows - NHS",
		description:
			"Reserve your 8-hour Dubai Desert Safari tour from AED 120. Includes 4x4 hotel pickup, Lahbab dune bashing, sandboarding, camel ride, BBQ dinner & 3 shows.",
		ogImage: "/images/DesertSafari/7.webp",
	},
	"premium-desert-safari": {
		title: "Luxury Desert Safari Dubai | VIP Camp AED 150 - NHS",
		description:
			"Experience our Luxury VIP Desert Safari in Dubai from AED 150. Includes 4x4 pickup, VIP Majlis camp, sunset starters, live BBQ buffets, fireworks & shows.",
		ogImage: "/images/tours/premium-desert-safari-card.webp",
	},
	"buggy-rides": {
		title: "Dune Buggy Safari Dubai | Can-Am & Polaris - NHS Tourism",
		description:
			"Drive self-drive 2-seater & 4-seater Can-Am Maverick R and Polaris dune buggies in Dubai Lahbab red dunes. Full safety gear included, no license needed.",
		ogImage: "/images/buggyrides/CAN-AM Maverick R/buggyrides1.webp",
	},
	"quad-biking": {
		title: "Quad Biking Dubai | Yamaha Raptor 700R & 500cc - NHS",
		description:
			"Ride Yamaha Raptor 700R and 500cc 4x4 quad bikes across Dubai Lahbab red dunes with experienced desert marshals, safety gear & instant WhatsApp booking.",
		ogImage: "/images/quadbiking/Raptor 700 R/1.webp",
	},
	"camel-ride": {
		title: "Camel Ride Dubai Desert | AED 35 Trekking - NHS Tourism",
		description:
			"Enjoy a guided 15-minute camel ride in Dubai desert for AED 35 per person. Scenic red-dune caravan, sunset photo stops, family-friendly pace & instant booking.",
		ogImage: "/images/Camelride/1.webp",
	},
};

/**
 * Resolves a page's full SEO props (`title`, `description`, `ogImage`, etc.)
 * from `PAGE_SEO_META`, with optional per-page overrides.
 */
export function getPageSeo(
	pageKey: SeoPageKey,
	overrides: Partial<PageSeoMeta> = {},
	_extraKeywords: string[] = [],
	_includeLocations = false,
): PageSeoMeta {
	const base = PAGE_SEO_META[pageKey] ?? {
		title: "",
		description: "",
	};

	return {
		...base,
		...overrides,
	};
}
