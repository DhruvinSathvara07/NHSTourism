/**
 * Common Dubai pickup & desert location registry.
 * Single source of truth for schema `areaServed`, pickup copy, and SEO strips.
 */

export interface PickupZone {
	id: string;
	name: string;
	landmarks: string[];
	pickupWindow?: string;
}

export const OFFICE_BASE = {
	name: "NHS Tourism",
	address: "Office Hyatt Regency Deira, Al Khaleej Street, Deira, Dubai, UAE",
	phones: ["+971 55 960 7765", "+971 56 926 9661"],
	email: "nhstourism@gmail.com",
};

export const DESERT_ZONES: string[] = [
	"Lahbab Red Dunes, Dubai",
	"Al Awir Desert, Dubai",
	"Al Badayer (Big Red Dune), Hatta Road",
	"Al Marmoom Desert Conservation Area, Dubai",
];

export const DUBAI_PICKUP_ZONES: PickupZone[] = [
	{
		id: "deira",
		name: "Deira, Dubai",
		landmarks: [
			"Hyatt Regency Deira",
			"Al Rigga",
			"Port Saeed",
			"Deira City Centre",
			"Gold Souk",
			"Al Mamzar",
		],
		pickupWindow: "2:15 PM – 2:45 PM",
	},
	{
		id: "bur-dubai",
		name: "Bur Dubai & Al Karama",
		landmarks: [
			"Al Fahidi",
			"Al Seef",
			"Mankhool",
			"Oud Metha",
			"Al Karama",
			"Al Jaddaf",
		],
		pickupWindow: "2:15 PM – 2:45 PM",
	},
	{
		id: "downtown-dubai",
		name: "Downtown Dubai & DIFC",
		landmarks: [
			"Burj Khalifa",
			"The Dubai Mall",
			"Sheikh Zayed Road",
			"DIFC",
			"City Walk",
		],
		pickupWindow: "2:30 PM – 3:15 PM",
	},
	{
		id: "business-bay",
		name: "Business Bay & Creek Harbour",
		landmarks: [
			"Business Bay Canal",
			"Marasi Drive",
			"Dubai Creek Harbour",
			"Festival City",
		],
		pickupWindow: "2:30 PM – 3:15 PM",
	},
	{
		id: "dubai-marina",
		name: "Dubai Marina, JBR & JLT",
		landmarks: [
			"Marina Walk",
			"Jumeirah Beach Residence (JBR)",
			"Bluewaters Island",
			"Jumeirah Lake Towers (JLT)",
			"Dubai Internet City",
		],
		pickupWindow: "2:30 PM – 3:15 PM",
	},
	{
		id: "palm-jumeirah",
		name: "Palm Jumeirah",
		landmarks: [
			"Palm Trunk",
			"Palm West Beach",
			"Nakheel Mall",
			"Atlantis The Palm",
			"Atlantis The Royal",
		],
		pickupWindow: "2:15 PM – 3:00 PM",
	},
	{
		id: "al-barsha",
		name: "Al Barsha & Jumeirah",
		landmarks: [
			"Mall of the Emirates",
			"Al Barsha 1–3",
			"Barsha Heights (TECOM)",
			"Madinat Jumeirah",
			"Jumeirah 1–3",
		],
		pickupWindow: "2:30 PM – 3:15 PM",
	},
	{
		id: "jvc-dubai-hills",
		name: "JVC, Dubai Hills & Ranches",
		landmarks: [
			"Jumeirah Village Circle (JVC)",
			"Dubai Hills Estate",
			"Arabian Ranches 1–3",
			"Discovery Gardens",
			"Al Furjan",
		],
		pickupWindow: "2:30 PM – 3:15 PM",
	},
];

/**
 * Returns flat list of primary pickup zone names for JSON-LD `areaServed` and meta copy.
 */
export function getAllPickupAreaNames(): string[] {
	return DUBAI_PICKUP_ZONES.map((z) => z.name);
}

/**
 * Returns a comma-separated summary of key Dubai pickup districts.
 */
export function getPickupSummaryText(limit?: number): string {
	const names = getAllPickupAreaNames();
	const slice = limit ? names.slice(0, limit) : names;
	return slice.join(", ");
}
