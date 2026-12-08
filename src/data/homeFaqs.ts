export interface HomeFaqItem {
	question: string;
	answer?: string;
	included?: string[];
	excluded?: string[];
}

export const HOMEPAGE_FAQS: HomeFaqItem[] = [
	{
		question: "Which is the best desert safari in Dubai: Standard or Premium?",
		answer: "Both tours include 4x4 hotel pickup, Lahbab red-dune bashing, sandboarding, camel ride, live BBQ dinner, and Belly Dance, Fire, and Tanura shows. Our Standard Desert Safari (AED 120) is ideal for all-in-one value, while our Premium Desert Safari (AED 150) upgrades you to a VIP Majlis camp, sunset starters, live veg & non-veg BBQ buffets until camp end, Arabic costume photos, and fireworks.",
	},
	{
		question: "What desert is in Dubai for a desert safari?",
		answer: "NHS Tourism operates desert safari tours in the Arabian Desert—specifically Dubai's Lahbab Red Dunes, Al Awir Desert, Al Badayer (Big Red), and the Al Marmoom desert corridor, located 35 to 55 minutes from central Dubai.",
	},
	{
		question: "How much is a desert safari in Dubai?",
		answer: "Our Shared 4x4 Dubai Desert Safari costs AED 120 per person (regularly AED 150), and our VIP Premium Desert Safari is AED 150 per person (regularly AED 200). Private 4x4 Land Cruisers for up to 6 guests are AED 699 (Standard) or AED 850 (VIP), and a 15-minute Camel Ride is AED 35.",
	},
	{
		question: "What time does desert safari start and finish in Dubai?",
		answer: "Our 8-hour evening desert safari experience begins with door-to-door 4x4 pickup between 2:15 PM and 3:15 PM across Dubai and returns around 9:30 PM to 10:00 PM. Morning desert safari departures are also available on request.",
	},
	{
		question: "Is desert safari safe for families, kids, and seniors?",
		answer: "Yes. Every 4x4 Land Cruiser features roll-bar protection, seatbelts, and first-aid equipment with licensed desert guides. Families with young kids or elderly guests can book a Private 4x4 Safari for gentle dune driving or skip dune bashing and head straight to the desert camp.",
	},
	{
		question: "What is included in the Desert Safari?",
		included: [
			"Hotel Pickup and Drop-off in a 4x4 Vehicle",
			"Short Camel Ride Around a Track",
			"Traditional Welcome in Camp",
			"Soft Drinks, Water Bottles",
			"Dune Bashing",
			"Sand Boarding",
			"Henna Painting",
			"BBQ Dinner (Veg & Non-Veg)",
			"Belly Dance",
			"Fire Show",
			"Tanura Show",
		],
		excluded: [
			"Quad Bike Ride (Optional)",
			"Waiter Service",
			"Souvenir",
			"Beverage Alcohol",
		],
	},
	{
		question: "What is included in the Premium Desert Safari?",
		included: [
			"Pick-up & Drop-off (From Your Location)",
			"Thrilling Dune Bashing in 4x4",
			"Traditional Welcome in Camp",
			"Camel Ride",
			"Premium Top VIP Camp",
			"Luxurious Sitting Area",
			"Live Buffets Until Camp End",
			"Live Veg BBQ and Non-Veg BBQ",
			"Sandboarding (Optional)",
			"Starters & Appetizers After Sunset",
			"Buffet Dinner (Veg & Non-Veg) with Top Quality Food",
			"Arabic Costume Photography",
			"Unlimited Soft Drinks, Water, Tea & Coffee",
			"Henna Painting",
			"Belly Dance",
			"Fire Show",
			"Tanura Show",
			"Additional Shows: Fireworks",
		],
		excluded: ["ATV Quad Bike Ride", "Souvenir", "Beverage Alcohol"],
	},
	{
		question: "What should I wear for a desert safari in Dubai?",
		answer: "Wear lightweight, breathable cotton or linen clothing during the afternoon, sunglasses, sunscreen, and open sandals or slip-on shoes for soft sand. Between November and March, bring a light jacket or shawl for cooler evening breezes at camp.",
	},
	{
		question: "Can I book a private group, sunrise, or Sharjah/Abu Dhabi pickup tour?",
		answer: "Yes. We arrange Private 4x4 Desert Safaris for couples, families, and corporate groups with morning, sunrise, or sunset departures. Complimentary 4x4 pickup covers all Dubai districts, and transfers from Sharjah, Abu Dhabi, Ajman, and Ras Al Khaimah can be arranged via WhatsApp (+971 55 960 7765).",
	},
	{
		question: "Do I need a driving license for dune buggy rental and quad biking in Dubai?",
		answer: "No driving license is required for self-drive dune buggy or quad bike tours in Dubai's open desert. Our desert marshals provide a full safety briefing, sanitized helmet, goggles, and gloves before every ride (minimum age 12+).",
	},
];

export function faqItemToPlainText(item: HomeFaqItem): string {
	if (item.answer) return item.answer;
	const parts: string[] = [];
	if (item.included?.length) {
		parts.push(`Included: ${item.included.join(", ")}.`);
	}
	if (item.excluded?.length) {
		parts.push(`Excluded: ${item.excluded.join(", ")}.`);
	}
	return parts.join(" ");
}
