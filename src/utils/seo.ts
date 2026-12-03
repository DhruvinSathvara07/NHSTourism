import {
	DESERT_ZONES,
	OFFICE_BASE,
	getAllPickupAreaNames,
} from "../data/locations";

export const SITE_URL = "https://nhstourism.com";
export const SITE_NAME = "NHS Tourism";
export const DEFAULT_OG_IMAGE = "/images/DesertSafari/1.webp";

export const LOCAL_BUSINESS_JSON_LD = {
	"@context": "https://schema.org",
	"@type": "TravelAgency",
	name: OFFICE_BASE.name,
	url: SITE_URL,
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
	areaServed: [...getAllPickupAreaNames(), ...DESERT_ZONES].map((place) => ({
		"@type": "Place",
		name: place,
	})),
};
