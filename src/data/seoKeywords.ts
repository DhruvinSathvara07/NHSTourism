/**
 * Page-distinct SEO keyword registry.
 * Each page gets its own unique `PAGE_KEYWORDS` + page-specific `service + location`
 * combinations, plus only 2 lightweight brand/city anchors so pages never look duplicated.
 */

export type SeoPageKey =
	| "home"
	| "about"
	| "blogs"
	| "contact"
	| "desert-safari"
	| "premium-desert-safari"
	| "buggy-rides"
	| "quad-biking"
	| "camel-ride";

export const DUBAI_LOCATIONS: string[] = [
	"Dubai",
	"Palm Jumeirah",
	"Dubai Marina",
	"Downtown Dubai",
	"Deira",
	"Lahbab Red Dunes",
];

/** Minimal brand/city anchors shared across pages */
export const ALL_DUBAI_KEYWORDS: string[] = [
	"nhs tourism dubai",
	"dubai desert adventures",
];

/** Unique primary service phrase per page for Location × Service generation */
const PAGE_SERVICE_BASE: Partial<Record<SeoPageKey, string>> = {
	home: "desert safari",
	about: "desert tour operator",
	contact: "desert tour booking",
	"desert-safari": "evening desert safari",
	"premium-desert-safari": "vip desert safari",
	"buggy-rides": "dune buggy",
	"quad-biking": "quad biking",
	"camel-ride": "camel ride",
};

export const PAGE_KEYWORDS: Record<SeoPageKey, string[]> = {
	home: [
		"best desert safari dubai",
		"dubai desert safari price",
		"evening desert safari dubai",
		"morning desert safari dubai",
		"4x4 land cruiser desert safari",
		"lahbab red dunes safari",
		"desert safari uae",
	],
	about: [
		"about nhs tourism",
		"hyatt regency deira dubai tours",
		"licensed desert safari operator dubai",
		"experienced desert guides dubai",
		"roll bar 4x4 safari fleet dubai",
		"10 years dubai desert tours",
	],
	blogs: [
		"dubai desert safari blog",
		"dubai desert travel tips",
		"desert safari vs premium desert safari",
		"morning vs evening desert safari dubai",
		"what to wear desert safari dubai",
		"raptor 700r vs polaris rzr",
	],
	contact: [
		"contact nhs tourism dubai",
		"book desert safari dubai whatsapp",
		"hyatt regency deira tour office",
		"dubai hotel pickup desert safari",
		"private group desert safari inquiry dubai",
		"0559607765 nhs tourism",
	],
	"desert-safari": [
		"desert safari dubai aed 120",
		"shared 4x4 desert safari dubai",
		"private 4x4 desert safari dubai",
		"4x4 dune bashing lahbab",
		"bbq dinner desert safari dubai",
		"belly dance fire show tanura dubai",
		"sandboarding dubai dunes",
	],
	"premium-desert-safari": [
		"premium desert safari dubai aed 150",
		"vip desert safari dubai",
		"vip majlis desert camp dubai",
		"luxury desert safari bbq buffet",
		"desert safari with fireworks dubai",
		"arabic costume photography desert camp",
		"private vip 4x4 safari dubai",
	],
	"buggy-rides": [
		"dune buggy dubai",
		"dune buggy rental dubai",
		"can am maverick r dubai",
		"2 seater dune buggy dubai",
		"4 seater dune buggy dubai",
		"polaris buggy dubai",
		"self drive dune buggy no license",
	],
	"quad-biking": [
		"quad biking dubai",
		"atv quad bike rental dubai",
		"yamaha raptor 700r dubai",
		"500cc 4x4 quad bike dubai",
		"polaris rzr 1000cc dubai",
		"guided quad biking lahbab red dunes",
		"self drive atv dubai",
	],
	"camel-ride": [
		"camel ride dubai",
		"camel trek dubai desert aed 35",
		"15 minute camel ride dubai",
		"sunset camel ride red dunes",
		"family camel safari dubai",
		"bedouin camel caravan dubai",
	],
};

/**
 * Generates page-unique `service + location` keywords using that page's own `PAGE_SERVICE_BASE`.
 */
export function buildLocationKeywords(pageKey: SeoPageKey): string[] {
	const service = PAGE_SERVICE_BASE[pageKey];
	if (!service) return [];
	return DUBAI_LOCATIONS.map((loc) => `${service} ${loc}`.toLowerCase());
}

/**
 * Combines page-specific keywords, page-unique `service + location` keywords,
 * and minimal brand anchors into a deduplicated string for `<meta name="keywords">`.
 */
export function getPageKeywords(
	pageKey: SeoPageKey,
	extraKeywords: string[] = [],
	includeLocations = false,
): string {
	const merged = [
		...(PAGE_KEYWORDS[pageKey] ?? []),
		...extraKeywords,
		...(includeLocations ? buildLocationKeywords(pageKey) : []),
		...ALL_DUBAI_KEYWORDS,
	];
	return Array.from(new Set(merged.map((k) => k.trim()).filter(Boolean))).join(
		", ",
	);
}
