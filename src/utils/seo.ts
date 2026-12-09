import {
	DESERT_ZONES,
	OFFICE_BASE,
	getAllPickupAreaNames,
} from "../data/locations";

export const SITE_URL = "https://nhstourism.com";
export const SITE_NAME = "NHS Tourism";
export const DEFAULT_OG_IMAGE = "/images/DesertSafari/1.webp";
export const SITE_LOGO_URL = `${SITE_URL}/images/logo/nhs-logo.webp`;

/**
 * Normalizes a pathname or URL to match the canonical trailing-slash convention.
 */
export function normalizeCanonicalUrl(pathname: string): string {
	if (pathname.startsWith("http")) return pathname;
	const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
	if (clean === "/") return `${SITE_URL}/`;
	const hasExt = /\.[a-z0-9]+$/i.test(clean);
	const withSlash = hasExt || clean.endsWith("/") ? clean : `${clean}/`;
	return `${SITE_URL}${withSlash}`;
}

export function buildBreadcrumbJsonLd(
	items: Array<{ name: string; path: string }>,
) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, idx) => ({
			"@type": "ListItem",
			position: idx + 1,
			name: item.name,
			item: normalizeCanonicalUrl(item.path),
		})),
	};
}

export const WEBSITE_JSON_LD = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	"@id": `${SITE_URL}/#website`,
	name: SITE_NAME,
	alternateName: "NHS Tourism Dubai",
	url: `${SITE_URL}/`,
	inLanguage: "en",
	publisher: {
		"@id": `${SITE_URL}/#organization`,
	},
};

export const LOCAL_BUSINESS_JSON_LD = {
	"@context": "https://schema.org",
	"@type": ["TravelAgency", "Organization"],
	"@id": `${SITE_URL}/#organization`,
	name: OFFICE_BASE.name,
	alternateName: ["NHS Tourism Dubai", "NHS Tourism Desert Safari", "NHS Tourism UAE"],
	description:
		"NHS Tourism is a licensed Dubai desert safari tour operator based at Hyatt Regency Deira, Dubai, UAE, offering 4x4 dune bashing, VIP desert camps, camel rides, dune buggies, and quad biking.",
	knowsAbout: [
		"Dubai Desert Safari",
		"4x4 Dune Bashing",
		"Lahbab Red Dunes",
		"Arabian Desert Camp BBQ Dinner",
		"Camel Ride Dubai",
		"Dune Buggy Dubai",
	],
	url: `${SITE_URL}/`,
	logo: {
		"@type": "ImageObject",
		url: SITE_LOGO_URL,
		width: 360,
		height: 124,
	},
	image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
	telephone: ["+971559607765", "+971569269661"],
	email: OFFICE_BASE.email,
	priceRange: "AED 35 - AED 999",
	address: {
		"@type": "PostalAddress",
		streetAddress: "Office Hyatt Regency Deira, Al Khaleej Street",
		addressLocality: "Dubai",
		addressRegion: "Dubai",
		addressCountry: "AE",
	},
	contactPoint: [
		{
			"@type": "ContactPoint",
			telephone: "+971-55-960-7765",
			contactType: "customer service",
			areaServed: ["AE", "IN", "PK", "US"],
			availableLanguage: ["English", "Arabic", "Hindi"],
		},
	],
	areaServed: [
		...getAllPickupAreaNames(),
		...DESERT_ZONES,
		"Dubai, UAE",
		"Sharjah, UAE",
		"Abu Dhabi, UAE",
		"Ajman, UAE",
		"Ras Al Khaimah, UAE",
	].map((place) => ({
		"@type": "Place",
		name: place,
	})),
};
