import fs from "node:fs";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([".webp", ".jpg", ".jpeg", ".png", ".avif"]);

/**
 * Dynamically reads all image files from `public/images/<folder>` in natural order.
 * Adding or removing files in that folder automatically updates tour galleries with no blank gaps.
 */
function getFolderImages(
	folder: string,
	altPrefix: string,
): { src: string; alt: string }[] {
	const dir = path.join(process.cwd(), "public", "images", folder);
	if (!fs.existsSync(dir)) return [];
	return fs
		.readdirSync(dir)
		.filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
		.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
		.map((file, idx) => ({
			src: `/images/${folder}/${file}`,
			alt: `${altPrefix} (${idx + 1})`,
		}));
}

export interface TourSection {
	heading: string;
	paragraphs: string[];
}

export interface TourVehicleOption {
	id: string;
	label: string;
	duration: string;
	price: number;
	originalPrice: number;
	seoTitle?: string;
	seoDescription?: string;
	bookingOption?: string;
	images: { src: string; alt: string }[];
	videos?: string[];
	overview: string[];
	sections: TourSection[];
	highlights?: TourHighlight[];
	included: string[];
	faqs?: { question: string; answer: string }[];
}

export interface TourHighlight {
	label: string;
	value: string;
	items?: string[];
}

export interface TourItem {
	slug: string;
	title: string;
	subtitle: string;
	priceDisplay: string;
	originalPrice?: number;
	basePrice: number;
	unit: string;
	duration: string;
	pickup: string;
	tourType: string;
	heroImage: string;
	images: { src: string; alt: string }[];
	videos?: string[];
	vehicles?: TourVehicleOption[];
	overview: string[];
	sections: TourSection[];
	highlights: TourHighlight[];
	included: string[];
	excluded: string[];
	faqs?: { question: string; answer: string }[];
}

export const toursData: TourItem[] = [
	{
		slug: "desert-safari",
		title: "Desert Safari",
		subtitle: "4x4 Dune Bashing · Sunset Views · BBQ Dinner · Live Shows",
		priceDisplay: "AED 120",
		originalPrice: 150,
		basePrice: 120,
		unit: "person",
		duration: "8 Hours",
		pickup: "Dubai",
		tourType: "Adventure",
		heroImage: "/images/DesertSafari/7.webp",
		videos: [
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872265/1_eelrdz.mp4",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872456/1127_4_az89by.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872459/1127_2_knnhdz.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872463/1127_1_wmpmkp.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872465/1127_zjemux.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872463/1127_3_oqvw9y.mov",
		],
		images: getFolderImages("DesertSafari", "Dubai desert safari 4x4 dune adventure"),
		overview: [
			"Rated #1 for Value for Money and Authentic Arabian Experience: Discover the Best Dubai Desert Safari with NHS Tourism. Enjoy an unforgettable All-in-One Best Dubai Desert Safari Experience aboard an air-conditioned 4x4 Land Cruiser driven by an experienced Desert Guide.",
			"Our top-rated Desert Safari in Dubai delivers more benefits in one seamless 8-Hour Journey than standard tours: 4x4 Hotel Pickup and Drop-off, Thrilling Red-Dune Bashing, Sandboarding, a Camel Ride, Traditional Camp Welcome, Henna Painting, Live BBQ Dinner, and three iconic Evening Shows (Belly Dance, Fire Show, and Tanura Show).",
		],
		vehicles: [
			{
				id: "shared-safari",
				label: "Shared 4x4 Safari",
				duration: "8 Hours",
				price: 120,
				originalPrice: 150,
				images: getFolderImages("DesertSafari", "Shared 4x4 Dubai desert safari adventure"),
				overview: [
					"Rated #1 for Value for Money and Authentic Arabian Experience: Discover the Best Dubai Desert Safari with NHS Tourism. Enjoy an unforgettable All-in-One Best Dubai Desert Safari Experience aboard an air-conditioned 4x4 Land Cruiser driven by an experienced Desert Guide.",
					"Our top-rated Desert Safari in Dubai delivers more benefits in one seamless 8-Hour Journey than standard tours: 4x4 Hotel Pickup and Drop-off, Thrilling Red-Dune Bashing, Sandboarding, a Camel Ride, Traditional Camp Welcome, Henna Painting, Live BBQ Dinner, and three iconic Evening Shows (Belly Dance, Fire Show, and Tanura Show).",
				],
				sections: [
					{
						heading: "What Makes Our Dubai Desert Safari Experience #1",
						paragraphs: [
							"Your journey begins in a spacious, climate-controlled 4x4 Land Cruiser heading straight into Dubai’s iconic Lahbab Red Sand Dunes and Al Awir desert corridors. Our experienced Desert Guides adjust tire pressure for deep-sand grip before taking you on an adrenaline-filled Dune Bashing session across towering crests and golden bowls.",
							"We pause on scenic high-dune ridges for unforgettable Sunset Photography and Sandboarding before welcoming you into our Traditional Arabian Desert Camp, complete with Arabic Hospitality, chilled Soft Drinks, Water Bottles, Henna Painting, and a Camel Ride around the track.",
						],
					},
					{
						heading: "Timings, Pick-Up Areas Across Dubai & UAE Transfers",
						paragraphs: [
							"Our signature 8-hour evening desert safari experience begins with 4x4 hotel pickup between 2:15 PM and 3:15 PM and returns around 9:30 PM to 10:00 PM. Morning desert safari departures are also available for guests with tighter schedules.",
							"Complimentary door-to-door 4x4 pickup covers Downtown Dubai, Business Bay, Dubai Marina, JBR, Palm Jumeirah, Deira (near our Hyatt Regency Deira office), Bur Dubai, Al Barsha, JVC, Dubai Hills Estate, and Dubai Creek Harbour. Travellers staying in Sharjah, Abu Dhabi, Ajman, or Ras Al Khaimah can also arrange direct desert transfers via WhatsApp (+971 55 960 7765).",
						],
					},
					{
						heading: "What to Wear, Safety Standards & Who Can Join",
						paragraphs: [
							"Wear light, breathable cotton or linen clothing during the afternoon, open sandals or slip-on shoes for soft sand and sandboarding, sunglasses, and sunscreen. From November to March, pack a light jacket for cooler desert night air at the camp.",
							"Safety is central to every Dubai desert safari tour we operate. All 4x4 Land Cruisers carry full roll-bar protection, seatbelts, and first-aid kits, driven by licensed off-road guides. Families and children are welcome, with gentler dune driving available on private safaris (AED 699 for up to 6 guests). Pregnant guests or anyone with back or neck sensitivity may skip dune bashing and go straight to the desert camp.",
						],
					},
					{
						heading: "Desert Safari Packages, Prices & Cancellation Policy",
						paragraphs: [
							"Choose our Shared 4x4 Desert Safari at AED 120 per person (regularly AED 150) or reserve a Private 4x4 Land Cruiser for up to 6 guests at AED 699. Both packages include 4x4 pickup, dune bashing, sandboarding, camel ride, live BBQ dinner (veg and non-veg), and Belly Dance, Fire, and Tanura shows. Looking for VIP Majlis seating, sunset starters, extended live buffets, and fireworks? Upgrade to our Premium Desert Safari at AED 150 per person.",
							"Need to adjust your travel dates? Message our Dubai team on WhatsApp (+971 55 960 7765) before your pickup date for rescheduling or cancellation terms.",
						],
					},
					{
						heading: "Why Choose NHS Tourism for Your Desert Safari in Dubai",
						paragraphs: [
							"Most standard safaris rush you through crowded stops or charge extra for camp activities. With NHS Tourism, you get maximum value and transparent inclusions from start to finish: well-maintained 4x4 Land Cruisers with full roll-bar safety, experienced multilingual guides (English, Arabic, Hindi), and a relaxed pace tailored for families, couples, and travellers visiting Dubai from the UAE, India, Pakistan, and the USA.",
						],
					},
				],
				included: [
					"Hotel Pickup and Drop-off in a 4x4 Vehicle",
					"Short Camel Ride Around a Track",
					"Traditional Welcome in Camp",
					"Soft Drinks, Water Bottles",
					"Dune Bashing",
					"Sand Boarding",
					"Henna Painting",
					"BBQ Dinner",
					"Belly Dance",
					"Fire Show",
					"Tanura Show",
				],
			},
			{
				id: "private-safari",
				label: "Private 4x4 Safari",
				duration: "8 Hours",
				price: 699,
				originalPrice: 699,
				images: getFolderImages("DesertSafari", "Private 4x4 Dubai desert safari adventure"),
				overview: [
					"Rated #1 for Private Families and Groups: Reserve an exclusive 4x4 Land Cruiser for up to 6 Guests with full access to our 8-Hour Dubai Desert Safari, Live BBQ Dinner, and Evening Shows.",
					"Enjoy custom-paced Dune Bashing, unhurried Sunset Photo Stops, Sandboarding, Camel Ride, Henna Painting, and authentic Camp Hospitality in total privacy.",
				],
				sections: [
					{
						heading: "What Makes Our Private 4x4 Safari #1",
						paragraphs: [
							"Travel exclusively with your own family or friends in a private air-conditioned 4x4 Land Cruiser. Your dedicated guide customizes the Dune Bashing intensity: gentle and smooth for kids, or thrilling for adventure seekers.",
						],
					},
					{
						heading: "Why Choose a Private 4x4 Safari with NHS Tourism",
						paragraphs: [
							"Zero waiting for other guests, private hotel pickup and drop-off, unhurried sunset ridge photography, and every signature camp experience included at one transparent vehicle rate.",
						],
					},
					{
						heading: "Inside Your 8-Hour Private Desert Adventure",
						paragraphs: [
							"Covers private 4x4 transfers, custom red-dune bashing, sandboarding, camel ride around the camp track, henna painting, soft drinks & water, live BBQ dinner, and Belly Dance, Fire Show, and Tanura Show.",
						],
					},
				],
				included: [
					"Private 4x4 hotel pickup and drop-off (up to 6 guests)",
					"Custom-paced 4x4 dune bashing",
					"Short camel ride around a track",
					"Traditional welcome in camp & henna painting",
					"Soft drinks, water bottles & sand boarding",
					"BBQ dinner, Belly dance, Fire show & Tanura show",
				],
			},
		],
		sections: [
			{
				heading: "What Makes Our Dubai Desert Safari Experience #1",
				paragraphs: [
					"Your journey begins in a spacious, climate-controlled 4x4 Land Cruiser heading straight into Dubai’s iconic Lahbab Red Sand Dunes and Al Awir desert corridors. Our experienced Desert Guides adjust tire pressure for deep-sand grip before taking you on an adrenaline-filled Dune Bashing session across towering crests and golden bowls.",
					"We pause on scenic high-dune ridges for unforgettable Sunset Photography and Sandboarding before welcoming you into our Traditional Arabian Desert Camp, complete with Arabic Hospitality, chilled Soft Drinks, Water Bottles, Henna Painting, and a Camel Ride around the track.",
				],
			},
			{
				heading: "Timings, Pick-Up Areas Across Dubai & UAE Transfers",
				paragraphs: [
					"Our signature 8-hour evening desert safari experience begins with 4x4 hotel pickup between 2:15 PM and 3:15 PM and returns around 9:30 PM to 10:00 PM. Morning desert safari slots are also available for guests on layovers or tighter schedules.",
					"Complimentary door-to-door 4x4 pickup covers Downtown Dubai, Business Bay, Dubai Marina, JBR, Palm Jumeirah, Deira (near our Hyatt Regency Deira office), Bur Dubai, Al Barsha, JVC, Dubai Hills Estate, and Dubai Creek Harbour. Travellers staying in Sharjah, Abu Dhabi, Ajman, or Ras Al Khaimah can arrange transfers directly via WhatsApp (+971 55 960 7765).",
				],
			},
			{
				heading: "What to Wear, Safety Standards & Who Can Join",
				paragraphs: [
					"Wear light, breathable cotton or linen clothing during the afternoon, open sandals or slip-on shoes for soft sand and sandboarding, sunglasses, and sunscreen. From November to March, bring a light jacket or shawl for cooler evening temperatures at the desert camp.",
					"Safety is built into every tour. All 4x4 Land Cruisers feature roll-bar protection, seatbelts, and first-aid kits, operated by licensed desert guides. Families and children are welcome. Our Private 4x4 Safari (AED 699 for up to 6 guests) lets you request a gentler dune-bashing pace, while pregnant guests or anyone with back or neck issues can skip dune bashing and join camp directly.",
				],
			},
			{
				heading: "Desert Safari Prices, Packages & Cancellation Policy",
				paragraphs: [
					"Our Shared 4x4 Dubai Desert Safari costs AED 120 per person (regularly AED 150), and our Private 4x4 Land Cruiser option is AED 699 for up to 6 guests. Both include 4x4 pickup, dune bashing, sandboarding, short camel ride, henna painting, live veg & non-veg BBQ dinner, and Belly Dance, Fire, and Tanura shows. For VIP Majlis seating, sunset appetizers, extended live buffets, and fireworks, explore our Premium Desert Safari at AED 150 per person.",
					"Need to reschedule or cancel your booking? Contact our Dubai dispatch team on WhatsApp (+971 55 960 7765) before your tour date for date changes and cancellation terms.",
				],
			},
			{
				heading: "Why Choose NHS Tourism for Your Desert Safari",
				paragraphs: [
					"Most standard safaris rush you through crowded stops or charge extra for camp activities. With NHS Tourism, you get transparent inclusions from start to finish: well-maintained 4x4 Land Cruisers, experienced multilingual guides (English, Arabic, Hindi), and calm, family-friendly hospitality from hotel pickup to drop-off.",
				],
			},
		],
		highlights: [
			{
				label: "Vehicle",
				value: "Air-conditioned 4x4 Land Cruiser",
				items: ["Air-conditioned 4x4 Land Cruiser", "Shared or Private 4x4 options"],
			},
			{
				label: "Duration",
				value: "8 Hours",
				items: ["8 Hours"],
			},
			{
				label: "Dune Activities",
				value: "4x4 Dune Bashing",
				items: ["4x4 Red Dune Bashing", "Sandboarding on golden slopes", "Sunset high-dune photo stops"],
			},
			{
				label: "Camp Experience",
				value: "Arabian Camp",
				items: ["Traditional welcome in camp", "Short camel ride around track", "Henna painting"],
			},
			{
				label: "Dining & Drinks",
				value: "Live BBQ Dinner",
				items: ["Live BBQ dinner (Veg & Non-Veg)", "Soft drinks & chilled water bottles"],
			},
			{
				label: "Live Entertainment",
				value: "3 Evening Shows",
				items: ["Belly Dance Show", "Fire Show", "Tanura Show"],
			},
		],
		included: [
			"Hotel Pickup and Drop-off in a 4x4 Vehicle",
			"Short Camel Ride Around a Track",
			"Traditional Welcome in Camp",
			"Soft Drinks, Water Bottles",
			"Dune Bashing",
			"Sand Boarding",
			"Henna Painting",
			"BBQ Dinner",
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
		faqs: [
			{
				question: "What desert is in Dubai for a desert safari?",
				answer: "Dubai desert safaris take place in the Arabian Desert, most famously the Lahbab Red Dunes, Al Awir Desert, Al Badayer (Big Red), and the Al Marmoom Desert Conservation Area, all located 35 to 55 minutes from central Dubai.",
			},
			{
				question: "How much is a desert safari in Dubai?",
				answer: "NHS Tourism's Shared 4x4 Dubai Desert Safari starts at AED 120 per person (regularly AED 150) including 4x4 pickup, dune bashing, camel ride, sandboarding, BBQ dinner, and 3 live shows. Our VIP Premium Desert Safari is AED 150 per person, and a Private 4x4 Land Cruiser for up to 6 guests is AED 699.",
			},
			{
				question: "What time does desert safari start and finish in Dubai?",
				answer: "Our 8-hour evening desert safari experience starts with 4x4 hotel pickup between 2:15 PM and 3:15 PM depending on your Dubai district, and returns you to your hotel between 9:30 PM and 10:00 PM. Morning safari slots are also available on request.",
			},
			{
				question: "Is desert safari safe for families and children?",
				answer: "Yes. NHS Tourism operates roll-bar-equipped 4x4 Land Cruisers with licensed off-road drivers, seatbelts, and first-aid kits. Families with young children can also reserve a Private 4x4 Safari (AED 699) for gentler dune bashing, or skip dune bashing and head straight to camp.",
			},
			{
				question: "Which is the best desert safari in Dubai?",
				answer: "For value and all-in-one activities, our AED 120 Desert Safari is our top pick. For luxury VIP Majlis seating, sunset appetizers, extended live veg & non-veg BBQ buffets, Arabic costume photos, and fireworks, choose our AED 150 Premium Desert Safari.",
			},
			{
				question: "What is included in the Dubai Desert Safari camp and BBQ dinner?",
				answer: "Every tour includes 4x4 hotel pickup and drop-off, red-dune bashing, sandboarding, a short camel ride, traditional camp welcome, soft drinks and water bottles, henna painting, live vegetarian and non-vegetarian BBQ dinner, Belly Dance, Fire Show, and Tanura Show.",
			},
			{
				question: "What should I wear for a desert safari in Dubai?",
				answer: "Wear comfortable, loose-fitting cotton clothing, sunglasses, sunscreen, and sandals or easy slip-on shoes for soft sand. Between November and March, pack a light jacket because desert nights get breezy after sunset.",
			},
			{
				question: "Do you offer hotel pickup from Sharjah, Abu Dhabi, Ajman, or Ras Al Khaimah?",
				answer: "Yes. Complimentary 4x4 pickup covers Downtown Dubai, Marina, JBR, Palm Jumeirah, Deira, Bur Dubai, Al Barsha, JVC, and surrounding districts. Guests travelling from Sharjah, Abu Dhabi, Ajman, or Ras Al Khaimah can message us on WhatsApp (+971 55 960 7765) to arrange convenient transfers.",
			},
			{
				question: "What is dune bashing in Dubai?",
				answer: "Dune bashing is an exhilarating off-road 4x4 drive across steep desert sand dunes with deflated tires for deep-sand traction, guided by trained desert drivers with high-dune sunset photo stops.",
			},
			{
				question: "What is your rescheduling or cancellation policy?",
				answer: "We offer flexible date changes via WhatsApp (+971 55 960 7765). Please contact our team before your tour date to confirm current rescheduling and cancellation terms.",
			},
		],
	},
	{
		slug: "premium-desert-safari",
		title: "Premium Desert Safari",
		subtitle: "#1 Dubai Premium Desert Safari · VIP Camp · Live Buffets & BBQ · Fireworks & Shows",
		priceDisplay: "AED 150",
		originalPrice: 200,
		basePrice: 150,
		unit: "person",
		duration: "8 Hours",
		pickup: "Dubai Hotel Pickup",
		tourType: "Adventure",
		heroImage: "/images/PremiumDesert Safari/17.webp",
		videos: [
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872465/1127_zjemux.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872463/1127_3_oqvw9y.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872265/1_eelrdz.mp4",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872456/1127_4_az89by.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872459/1127_2_knnhdz.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872463/1127_1_wmpmkp.mov",
		],
		images: [
			{ src: "/images/PremiumDesert Safari/17.webp", alt: "Luxury VIP desert safari camp buffet and lantern dining area in Dubai" },
			{ src: "/images/PremiumDesert Safari/1.webp", alt: "4x4 Land Cruiser carving golden sand dunes at sunset" },
			{ src: "/images/PremiumDesert Safari/2.webp", alt: "Luxury Arabian desert camp with lantern-lit VIP seating" },
			{ src: "/images/PremiumDesert Safari/3.webp", alt: "Premium desert safari dining and entertainment setup" },
			{ src: "/images/PremiumDesert Safari/4.webp", alt: "Premium VIP desert camp lounge under the stars" },
			{ src: "/images/PremiumDesert Safari/5.webp", alt: "Golden hour desert ridge views in Dubai" },
			{ src: "/images/PremiumDesert Safari/6.webp", alt: "Live BBQ dinner and buffet at VIP desert camp" },
			{ src: "/images/PremiumDesert Safari/8.webp", alt: "Sunset camel ride experience in Dubai desert" },
			{ src: "/images/PremiumDesert Safari/9.webp", alt: "Traditional Arabian camp welcome and hospitality" },
			{ src: "/images/PremiumDesert Safari/10.webp", alt: "Thrilling dune bashing in air-conditioned 4x4" },
			{ src: "/images/PremiumDesert Safari/11.webp", alt: "Fire show performance at luxury desert camp" },
			{ src: "/images/PremiumDesert Safari/12.webp", alt: "Tanura dance show under the Arabian night sky" },
			{ src: "/images/PremiumDesert Safari/13.webp", alt: "Arabic costume photography and henna art at camp" },
			{ src: "/images/PremiumDesert Safari/14.webp", alt: "Sandboarding adventure on Dubai golden dunes" },
			{ src: "/images/PremiumDesert Safari/15.webp", alt: "Luxurious VIP sitting area in Arabian desert camp" },
			{ src: "/images/PremiumDesert Safari/16.webp", alt: "Fireworks finale at Premium Desert Safari camp" },
		],
		overview: [
			"Rated #1 Dubai Premium Desert Safari for Luxury, Value & Authentic Arabian Experience: Step into an elevated 8-Hour VIP Desert Safari in Dubai with door-to-door 4x4 pickup, thrilling red-dune bashing, a scenic camel ride, and optional sandboarding.",
			"Relax inside our exclusive Top VIP Camp featuring plush majlis seating, sunset appetizers, live veg and non-veg BBQ buffets served until camp end, Arabic costume photography, unlimited refreshments, and four live evening shows, culminating in a grand fireworks finale.",
		],
		vehicles: [
			{
				id: "premium-shared-8h",
				label: "VIP Desert Safari (8 Hours)",
				duration: "8 Hours",
				price: 150,
				originalPrice: 200,
				images: [
					{ src: "/images/PremiumDesert Safari/17.webp", alt: "Luxury VIP desert safari camp buffet and lantern dining area in Dubai" },
					{ src: "/images/PremiumDesert Safari/1.webp", alt: "4x4 Land Cruiser carving golden sand dunes at sunset" },
					{ src: "/images/PremiumDesert Safari/2.webp", alt: "Luxury Arabian desert camp with lantern-lit VIP seating" },
					{ src: "/images/PremiumDesert Safari/3.webp", alt: "Premium desert safari dining and entertainment setup" },
					{ src: "/images/PremiumDesert Safari/4.webp", alt: "Premium VIP desert camp lounge under the stars" },
					{ src: "/images/PremiumDesert Safari/5.webp", alt: "Golden hour desert ridge views in Dubai" },
					{ src: "/images/PremiumDesert Safari/6.webp", alt: "Live BBQ dinner and buffet at VIP desert camp" },
					{ src: "/images/PremiumDesert Safari/8.webp", alt: "Sunset camel ride experience in Dubai desert" },
					{ src: "/images/PremiumDesert Safari/9.webp", alt: "Traditional Arabian camp welcome and hospitality" },
					{ src: "/images/PremiumDesert Safari/10.webp", alt: "Thrilling dune bashing in air-conditioned 4x4" },
					{ src: "/images/PremiumDesert Safari/11.webp", alt: "Fire show performance at luxury desert camp" },
					{ src: "/images/PremiumDesert Safari/12.webp", alt: "Tanura dance show under the Arabian night sky" },
					{ src: "/images/PremiumDesert Safari/13.webp", alt: "Arabic costume photography and henna art at camp" },
					{ src: "/images/PremiumDesert Safari/14.webp", alt: "Sandboarding adventure on Dubai golden dunes" },
					{ src: "/images/PremiumDesert Safari/15.webp", alt: "Luxurious VIP sitting area in Arabian desert camp" },
					{ src: "/images/PremiumDesert Safari/16.webp", alt: "Fireworks finale at Premium Desert Safari camp" },
				],
				overview: [
					"Rated #1 Dubai Premium Desert Safari for Luxury, Value & Authentic Arabian Experience: Step into an elevated 8-Hour VIP Desert Safari in Dubai with door-to-door 4x4 pickup, thrilling red-dune bashing, a scenic camel ride, and optional sandboarding.",
					"Relax inside our exclusive Top VIP Camp featuring plush majlis seating, sunset appetizers, live veg and non-veg BBQ buffets served until camp end, Arabic costume photography, unlimited refreshments, and four live evening shows, culminating in a grand fireworks finale.",
				],
				sections: [
					{
						heading: "What Makes Our Dubai Premium Desert Safari #1?",
						paragraphs: [
							"Designed for travelers who want the finest VIP Desert Safari in Dubai without compromise, this 8-hour journey blends high-energy desert adventure with serene Bedouin luxury. Your licensed guide collects you directly from your hotel or residence in a climate-controlled 4x4 Land Cruiser and drives straight to Dubai’s sweeping red dunes.",
							"Once at our Premium Top VIP Camp, you bypass crowded standard areas and settle into a reserved luxury lounge with uninterrupted stage views, attentive hospitality, and a relaxed pace from sunset through the evening finale.",
						],
					},
					{
						heading: "Red-Dune Adventure & Cultural Camp Highlights",
						paragraphs: [
							"Feel the rush of 4x4 dune bashing across towering golden crests before pausing on a high ridge for sunset photography, optional sandboarding, and a traditional camel ride.",
							"Back at camp, immerse yourself in Emirati culture with henna artistry and Arabic costume photography, followed by mesmerizing live performances under the desert sky: Belly Dance, Fire Show, Tanura Show, and a sparkling fireworks display.",
						],
					},
					{
						heading: "VIP Dining: Sunset Starters & Live BBQ Buffets",
						paragraphs: [
							"As dusk settles, enjoy freshly served starters and appetizers paired with chilled soft drinks, water, Arabic tea, and coffee available throughout the evening.",
							"Our chefs prepare sizzling vegetarian and non-vegetarian BBQ platters alongside a generous gourmet buffet with fresh salads, regional specialties, and desserts, kept open until the very end of camp.",
						],
					},
					{
						heading: "Why Upgrade to NHS Tourism’s VIP Desert Safari?",
						paragraphs: [
							"Compared to standard safaris, the Premium package delivers priority VIP seating, elevated food quality, extended buffet service, and exclusive fireworks at an unbeatable value of AED 150 per person (regularly AED 200), with instant WhatsApp booking confirmation.",
						],
					},
				],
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
			},
			{
				id: "premium-private-8h",
				label: "Private 4x4 VIP Safari (8 Hours)",
				duration: "8 Hours",
				price: 850,
				originalPrice: 850,
				images: [
					{ src: "/images/PremiumDesert Safari/17.webp", alt: "Luxury VIP desert safari camp buffet and lantern dining area in Dubai" },
					{ src: "/images/PremiumDesert Safari/2.webp", alt: "Private luxury Arabian desert camp at sunset" },
					{ src: "/images/PremiumDesert Safari/1.webp", alt: "Private 4x4 Land Cruiser on red sand dunes" },
					{ src: "/images/PremiumDesert Safari/4.webp", alt: "VIP majlis dining under the desert stars" },
					{ src: "/images/PremiumDesert Safari/6.webp", alt: "Live BBQ dinner and buffet at VIP desert camp" },
					{ src: "/images/PremiumDesert Safari/15.webp", alt: "Reserved luxurious sitting area in VIP camp" },
					{ src: "/images/PremiumDesert Safari/16.webp", alt: "Fireworks finale at Premium Desert Safari camp" },
				],
				overview: [
					"Upgrade to a Private 4x4 Land Cruiser for up to 6 Guests with a reserved Luxurious Sitting Area at our #1 Dubai Premium Top VIP Camp for a complete 8-Hour VIP Desert Safari.",
					"Ideal for families, couples, and private groups seeking custom-paced 4x4 Dune Bashing, Sunset Views, Live Buffets Until Camp End, Live Veg & Non-Veg BBQ, and Fireworks.",
				],
				sections: [
					{
						heading: "Private 4x4 Sunset Drive & Reserved VIP Lounge",
						paragraphs: [
							"Travel exclusively with your group in a Private 4x4 Land Cruiser, then step straight into your reserved Luxurious Sitting Area with Traditional Welcome, Starters & Appetizers, and Unlimited Soft Drinks, Water, Tea & Coffee.",
						],
					},
					{
						heading: "Live Veg & Non-Veg BBQ, Shows & Fireworks",
						paragraphs: [
							"Enjoy priority access to Live Buffets Until Camp End, Live Veg BBQ and Non-Veg BBQ, Arabic Costume Photography, Henna Painting, Belly Dance, Fire Show, Tanura Show, and Additional Shows: Fireworks.",
						],
					},
				],
				included: [
					"Private 4x4 Pick-up & Drop-off (Up to 6 Guests)",
					"Thrilling Dune Bashing in 4x4",
					"Traditional Welcome in Camp",
					"Camel Ride",
					"Premium Top VIP Camp",
					"Reserved Luxurious Sitting Area",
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
			},
		],
		sections: [
			{
				heading: "What Makes Our Dubai Premium Desert Safari #1?",
				paragraphs: [
					"Designed for travelers who want the finest VIP Desert Safari in Dubai without compromise, this 8-hour journey blends high-energy desert adventure with serene Bedouin luxury. Your licensed guide collects you directly from your hotel or residence in a climate-controlled 4x4 Land Cruiser and drives straight to Dubai’s sweeping red dunes.",
					"Once at our Premium Top VIP Camp, you bypass crowded standard areas and settle into a reserved luxury lounge with uninterrupted stage views, attentive hospitality, and a relaxed pace from sunset through the evening finale.",
				],
			},
			{
				heading: "Red-Dune Adventure & Cultural Camp Highlights",
				paragraphs: [
					"Feel the rush of 4x4 dune bashing across towering golden crests before pausing on a high ridge for sunset photography, optional sandboarding, and a traditional camel ride.",
					"Back at camp, immerse yourself in Emirati culture with henna artistry and Arabic costume photography, followed by mesmerizing live performances under the desert sky: Belly Dance, Fire Show, Tanura Show, and a sparkling fireworks display.",
				],
			},
			{
				heading: "VIP Dining: Sunset Starters & Live BBQ Buffets",
				paragraphs: [
					"As dusk settles, enjoy freshly served starters and appetizers paired with chilled soft drinks, water, Arabic tea, and coffee available throughout the evening.",
					"Our chefs prepare sizzling vegetarian and non-vegetarian BBQ platters alongside a generous gourmet buffet with fresh salads, regional specialties, and desserts, kept open until the very end of camp.",
				],
			},
			{
				heading: "Why Upgrade to NHS Tourism’s VIP Desert Safari?",
				paragraphs: [
					"Compared to standard safaris, the Premium package delivers priority VIP seating, elevated food quality, extended buffet service, and exclusive fireworks at an unbeatable value of AED 150 per person (regularly AED 200), with instant WhatsApp booking confirmation.",
				],
			},
		],
		highlights: [
			{
				label: "Vehicle",
				value: "Luxury 4x4 Land Cruiser",
				items: ["Luxury 4x4 Land Cruiser", "Shared VIP or Private 4x4 options"],
			},
			{
				label: "Duration",
				value: "8 Hours",
				items: ["8 Hours", "Pickup to return drop-off"],
			},
			{
				label: "Dune & Sunset",
				value: "4x4 Dune Bashing & Camel Ride",
				items: ["Thrilling Dune Bashing in 4x4", "Sandboarding (Optional)", "Camel Ride"],
			},
			{
				label: "Camp & Dining",
				value: "Premium Top VIP Camp",
				items: ["Luxurious Sitting Area", "Live Buffets Until Camp End", "Live Veg & Non-Veg BBQ", "Starters & Buffet Dinner"],
			},
			{
				label: "Entertainment",
				value: "Shows & Fireworks",
				items: ["Belly Dance", "Fire Show", "Tanura Show", "Additional Shows: Fireworks"],
			},
		],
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
		excluded: [
			"ATV Quad Bike Ride",
			"Souvenir",
			"Beverage Alcohol",
		],
		faqs: [
			{
				question: "Which one is better: Desert Safari or Premium Desert Safari?",
				answer: "The Premium Desert Safari is best for a luxury, VIP Dubai desert safari experience, featuring a Premium Top VIP Camp, luxurious seating, starters & live veg/non-veg BBQ buffets until camp end, Arabic costume photography, unlimited refreshments, and fireworks alongside Belly Dance, Fire, and Tanura shows. Our standard Desert Safari is ideal if you want great value with all essential desert activities included.",
			},
			{
				question: "What should I wear for a Premium Desert Safari?",
				answer: "Wear comfortable, loose-fitting clothing. It’s advisable to wear closed shoes due to the sandy terrain. Don’t forget to bring sunglasses, a hat, and sunscreen.",
			},
			{
				question: "Is vegetarian food available on the Premium Desert Safari?",
				answer: "Yes. Our Premium Desert Safari evening package includes a live BBQ and gourmet buffet dinner with both vegetarian and non-vegetarian options, plus sunset starters and appetizers.",
			},
			{
				question: "How do I book a Premium Desert Safari?",
				answer: "Message us on WhatsApp with your preferred date, number of guests, and pickup area, or fill in the booking form on this page. We confirm your Premium Desert Safari booking instantly on WhatsApp.",
			},
			{
				question: "What is dune bashing?",
				answer: "Dune bashing is an exhilarating off-road driving experience where you drive over sand dunes in a 4×4 vehicle. It is a popular activity during the desert safari tour and provides an adrenaline rush as you navigate the steep dunes.",
			},
			{
				question: "Can I go on a Premium Desert Safari if I have children?",
				answer: "Yes, many desert safaris are family-friendly and cater to children. However, it is essential to check with the tour operator about age restrictions for activities like dune bashing and quad biking to ensure a safe experience for your family.",
			},
		],
	},
	{
		slug: "buggy-rides",
		title: "Buggy Rides",
		subtitle: "#1 Best Dubai Dune Buggy Rides · 2 Seater & 4 Seater · Self-Drive · Full Safety Gear",
		priceDisplay: "AED 799",
		originalPrice: 900,
		basePrice: 799,
		unit: "buggy",
		duration: "30 Minutes",
		pickup: "Dubai",
		tourType: "Adventure",
		heroImage: "/images/buggyrides/CAN-AM Maverick R/buggyrides1.webp",
		videos: [
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795938007/1127_5_ypgrju.mov",
		],
		images: getFolderImages("buggyrides/CAN-AM Maverick R", "2 Seater Can-Am Maverick R dune buggy in Dubai desert"),
		vehicles: [
			{
				id: "dune-buggy-can-am-maverick-r",
				label: "Dune Buggy CAN-AM Maverick R",
				duration: "30 Minutes",
				price: 799,
				originalPrice: 900,
				seoTitle: "Can-Am Maverick R Dune Buggy Dubai | AED 799 - NHS",
				seoDescription: "Drive a 2-seater Can-Am Maverick R dune buggy in Dubai Lahbab red dunes for AED 799 (30 mins). Roll-cage safety, helmet, goggles & lead marshal included.",
				bookingOption: "2-Seater Private Buggy",
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795938007/1127_5_ypgrju.mov",
				],
				images: getFolderImages("buggyrides/CAN-AM Maverick R", "Dune Buggy CAN-AM Maverick R in Dubai desert"),
				overview: [
					"Rated #1 Best Dune Buggy Ride in Dubai: Experience the ultimate self-drive Dune Buggy CAN-AM Maverick R desert safari adventure across Dubai’s towering red sand dunes.",
					"Whether you’re a first-time driver or an off-road enthusiast, our #1 Dubai buggy rental delivers razor-sharp handling, full protective gear, and an unforgettable private desert trail.",
				],
				sections: [
					{
						heading: "#1 Dune Buggy CAN-AM Maverick R Experience in Dubai",
						paragraphs: [
							"Embark on the best dune buggy ride in Dubai aboard a high-powered 2-Seater Can-Am Maverick R. Enjoy the freedom of driving your own automatic buggy across open golden dunes and dramatic desert ridges with a dedicated lead guide.",
							"Before departure, our team provides a complete safety briefing along with a sanitized helmet, dust goggles, and gloves so you can conquer the Dubai desert with total confidence.",
						],
					},
					{
						heading: "Why Choose the Can-Am Maverick R 2-Seater?",
						paragraphs: [
							"Ideal for solo riders or couples, our Can-Am Maverick R combines agile cornering with long-travel desert suspension, giving you #1 value, zero license requirement, and scenic high-dune photo stops.",
						],
					},
					{
						heading: "What to Expect on Your 30-Minute Dubai Buggy Ride",
						paragraphs: [
							"Gear up at our desert base, take the wheel across crowd-free red dunes, and unwind afterward with chilled refreshments in our air-conditioned lounge.",
						],
					},
				],
				highlights: [
					{
						label: "Vehicle",
						value: "Can-Am Maverick R (2 Seater)",
						items: ["Self-drive 2-seater cockpit", "Automatic transmission & Fox suspension"],
					},
					{
						label: "License & Age",
						value: "No driving license required",
						items: ["No driving license required", "12+ years to ride"],
					},
					{
						label: "Safety & Gear",
						value: "Full Protective Gear",
						items: ["Full steel roll cage & 4-point harness", "Sanitized helmet, goggles & gloves"],
					},
					{
						label: "Experience",
						value: "Guided Open Red Dunes",
						items: ["30 minutes open-desert dune trail", "Lead marshal & high-dune photo stop"],
					},
				],
				included: [
					"2-seater Can-Am Maverick R dune buggy rental",
					"Professional lead desert guide",
					"Safety briefing, helmet, goggles & gloves",
					"Full roll cage & 4-point racing harness",
					"Short breaks for photos & refreshments",
				],
				faqs: [
					{
						question: "Do I need a driving license for the Dune Buggy CAN-AM Maverick R?",
						answer: "No driving license is required. Before departure, our guides give a clear hands-on briefing so first-time drivers can handle the automatic Can-Am Maverick R comfortably.",
					},
					{
						question: "How many people fit in the Dune Buggy CAN-AM Maverick R?",
						answer: "This model seats up to 2 riders side-by-side (driver and passenger) with full bucket seats and 4-point racing harnesses.",
					},
					{
						question: "What safety equipment is included?",
						answer: "Every booking includes a steel roll cage, 4-point harness, sanitized helmet, dust goggles, gloves, and an experienced lead desert marshal.",
					},
				],
			},
			{
				id: "dune-buggy-can-am-maverick-r-4-seater",
				label: "Dune Buggy CAN-AM Maverick R 4 Seater",
				duration: "30 Minutes",
				price: 999,
				originalPrice: 1100,
				seoTitle: "4-Seater Can-Am Dune Buggy Dubai | AED 999 - NHS Tourism",
				seoDescription: "Share a 4-seater Can-Am Maverick R dune buggy in Dubai desert for AED 999 (30 mins). Built for families & groups with full safety gear & guided trails.",
				bookingOption: "4-Seater Family Buggy",
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795938007/1127_5_ypgrju.mov",
				],
				images: getFolderImages("buggyrides/CAN-AM Maverick", "Dune Buggy CAN-AM Maverick R 4 Seater in Dubai desert"),
				overview: [
					"Rated #1 Best 4-Seater Family Dune Buggy in Dubai: Share the desert safari thrill together in our flagship Dune Buggy CAN-AM Maverick R 4 Seater, built for families and groups.",
					"Equipped with 4-point racing harnesses, full roll cage, Fox suspension, and effortless automatic transmission, no driving license required.",
				],
				sections: [
					{
						heading: "#1 Best 4-Seater Dune Buggy Experience in Dubai",
						paragraphs: [
							"Designed for up to four guests in a single high-performance cockpit, our 4-Seater Can-Am Maverick lets friends or family experience Dubai’s towering red dunes side-by-side behind one wheel.",
							"Your dedicated desert guide leads you along private, crowd-free trails tailored to your group’s comfort and pace.",
						],
					},
					{
						heading: "Why Choose a Self-Drive 4-Seater Dune Buggy?",
						paragraphs: [
							"With extra torque, wide-stance stability, and spacious bucket seating for four, the 4-Seater delivers flagship comfort and thrilling climbs without splitting up your group across multiple vehicles.",
						],
					},
					{
						heading: "What to Expect from Your 4-Seater Buggy Tour",
						paragraphs: [
							"Enjoy a full safety orientation with helmets, goggles, and gloves for all four passengers, open-dune driving, ridge photo stops, and chilled bottled water.",
						],
					},
				],
				highlights: [
					{
						label: "Vehicle",
						value: "Can-Am Maverick R (4 Seater)",
						items: ["Spacious 4-passenger family cockpit", "Automatic transmission & Fox suspension"],
					},
					{
						label: "License & Age",
						value: "No driving license required",
						items: ["No driving license required", "Family-friendly guided pace"],
					},
					{
						label: "Safety & Gear",
						value: "Full Protective Gear",
						items: ["Full steel roll cage & 4-point harnesses", "Helmets, goggles & gloves for all 4 riders"],
					},
					{
						label: "Experience",
						value: "Guided Open Red Dunes",
						items: ["30 minutes private desert trail", "Lead marshal & scenic photo stop"],
					},
				],
				included: [
					"4-seater Can-Am Maverick dune buggy rental",
					"Professional lead desert guide",
					"Helmets, goggles & gloves for all riders",
					"Full roll cage & 4-point racing harness",
					"Short breaks for photos & refreshments",
				],
				faqs: [
					{
						question: "Can a family ride together in the 4-Seater Can-Am Maverick?",
						answer: "Yes! The Dune Buggy CAN-AM Maverick R 4 Seater accommodates up to 4 people together in one vehicle with individual bucket seats and harnesses.",
					},
					{
						question: "Is the 4-Seater easy to drive without off-road experience?",
						answer: "Yes, it features automatic transmission and responsive power steering, and our lead guide matches the pace to your group's comfort.",
					},
					{
						question: "Is safety gear provided for all four guests?",
						answer: "Yes, sanitized helmets, dust goggles, gloves, and refreshments are included for all 4 riders at no extra cost.",
					},
				],
			},
			{
				id: "polaris-buggy",
				label: "Polaris Buggy",
				duration: "30 Minutes",
				price: 450,
				originalPrice: 500,
				seoTitle: "Polaris Buggy Safari Dubai | AED 450 Ride - NHS Tourism",
				seoDescription: "Drive an automatic Polaris buggy in Dubai Lahbab desert for AED 450 (30 mins). Full roll cage, four-point harness, helmet, goggles & desert marshal included.",
				bookingOption: "Guided Self-Drive Buggy",
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795938007/1127_5_ypgrju.mov",
				],
				images: getFolderImages("buggyrides/Polaris Buggy", "Polaris Buggy off-road ride in Dubai desert"),
				overview: [
					"Experience agile, adrenaline-packed desert driving aboard our Polaris Buggy, built for smooth handling and responsive power across Dubai’s rolling red dunes.",
					"Equipped with full roll-cage protection, bucket seats, safety harnesses, and automatic transmission, with no driving license required.",
				],
				sections: [
					{
						heading: "Polaris Buggy Desert Adventure in Dubai",
						paragraphs: [
							"Ideal for thrill-seekers looking for an accessible yet powerful off-road ride, the Polaris Buggy carves effortlessly through open desert trails and sweeping sand bowls.",
							"Follow our experienced desert marshal on a guided route suited to your comfort and riding pace.",
						],
					},
					{
						heading: "Why Ride a Polaris Buggy?",
						paragraphs: [
							"Lightweight chassis agility, automatic drive simplicity, and rugged long-travel suspension make the Polaris Buggy one of the most enjoyable buggies for a 30-minute desert blast.",
						],
					},
					{
						heading: "What to Expect on Your 30-Minute Ride",
						paragraphs: [
							"Includes a complete pre-ride safety briefing, helmet, goggles, and gloves, guided open-dune riding, a photo stop on the dunes, and chilled bottled water.",
						],
					},
				],
				highlights: [
					{
						label: "Vehicle",
						value: "Polaris Dune Buggy",
						items: ["Lightweight automatic off-road buggy", "Long-travel desert suspension"],
					},
					{
						label: "License & Age",
						value: "No driving license required",
						items: ["Beginner friendly automatic drive", "12+ years to ride"],
					},
					{
						label: "Safety & Gear",
						value: "Full Protective Gear",
						items: ["Steel roll cage & safety harness", "Sanitized helmet, goggles & gloves"],
					},
					{
						label: "Experience",
						value: "Guided Red Dune Trail",
						items: ["30 minutes guided desert driving", "Dune ridge photo stop & water"],
					},
				],
				included: [
					"Polaris dune buggy rental (30 minutes)",
					"Professional lead desert guide",
					"Safety briefing, helmet, goggles & gloves",
					"Full roll cage & safety harness",
					"Short breaks for photos & refreshments",
				],
				faqs: [
					{
						question: "Is the Polaris Buggy suitable for beginners?",
						answer: "Yes! The Polaris Buggy is automatic and lightweight, making it easy for first-time desert drivers after our quick pre-ride briefing.",
					},
					{
						question: "What is included in the AED 450 Polaris Buggy package?",
						answer: "Your booking includes a 30-minute guided Polaris Buggy ride, safety helmet, goggles, gloves, lead marshal escort, and chilled bottled water.",
					},
					{
						question: "Do I need a UAE or international driving license?",
						answer: "No driving license is needed for our guided desert buggy sessions.",
					},
				],
			},
		],
		overview: [
			"Rated #1 Best Dune Buggy Ride in Dubai: Experience the ultimate self-drive 2-Seater Can-Am Maverick R desert safari adventure across Dubai’s towering red sand dunes.",
			"Whether you’re a first-time driver or an off-road enthusiast, our #1 Dubai buggy rental delivers razor-sharp handling, full protective gear, and an unforgettable private desert trail.",
		],
		sections: [
			{
				heading: "#1 Best 2-Seater Dune Buggy Experience in Dubai Desert Safari",
				paragraphs: [
					"Embark on the best dune buggy ride in Dubai aboard a high-powered 2-Seater Can-Am Maverick R. Enjoy the freedom of driving your own automatic buggy across open golden dunes and dramatic desert ridges with a dedicated lead guide.",
					"Before departure, our team provides a complete safety briefing along with a sanitized helmet, dust goggles, and gloves so you can conquer the Dubai desert with total confidence.",
				],
			},
			{
				heading: "Why Choose NHS Tourism for Self-Drive Buggy Rides in Dubai?",
				paragraphs: [
					"Ideal for solo riders or couples, our 2-Seater Can-Am Maverick R combines agile cornering with long-travel desert suspension, giving you #1 value, zero license requirement, and scenic high-dune photo stops.",
				],
			},
		],
		highlights: [
			{
				label: "Seating",
				value: "2 Seater or 4 Seater Buggy",
				items: ["2 Seater Dune Buggy", "4 Seater Dune Buggy"],
			},
			{
				label: "License & Age",
				value: "No driving license required",
				items: ["No driving license required", "12+ years to ride"],
			},
			{
				label: "Safety & Gear",
				value: "Full Protective Gear",
				items: ["Full steel roll cage & 4-point harness", "Sanitized helmet, goggles & gloves"],
			},
			{
				label: "Activities",
				value: "Private Dune Trail",
				items: ["Self-drive open red dune trail", "Guided ridge & scenic photo stops"],
			},
		],
		included: [
			"2-seater dune buggy rental",
			"Professional lead desert guide",
			"Safety briefing, helmet, goggles & gloves",
			"Full roll cage & 4-point racing harness",
			"Short breaks for photos & refreshments",
		],
		excluded: [
			"Personal travel and accident insurance",
			"Food and drinks beyond provided refreshments",
			"Gratuities for the guide (optional)",
		],
		faqs: [
			{
				question: "Is dune buggy riding safe in Dubai?",
				answer: "Yes, dune buggy Dubai rides are very safe when done with a professional company. NHS Tourism provides full safety gear and trained guides on every tour. We follow all safety rules strictly to protect our riders.",
			},
			{
				question: "Do I need a driving license for buggy rental in Dubai?",
				answer: "For most of our buggy rental Dubai packages, you do not need a driving license. Our guides will give you a quick briefing before the ride so you feel confident and ready to go.",
			},
			{
				question: "What is the best time for a dune buggy safari in Dubai?",
				answer: "The best time for a dune buggy Dubai safari is between October and April when the weather is cooler. Early morning and late afternoon slots are the most popular. The sunset rides are especially beautiful.",
			},
			{
				question: "What should I wear on a buggy ride in Dubai?",
				answer: "Wear comfortable clothes that cover your arms and legs. Closed shoes are a must. We also recommend sunglasses and sunscreen for extra comfort during your ride.",
			},
			{
				question: "Can families participate in dune buggy adventures in Dubai?",
				answer: "Yes, families can participate in dune buggy adventures in Dubai, although age restrictions may apply for younger children. Many tour operators provide options suitable for families, including tandem rides or child-friendly activities alongside the dune buggy experience.",
			},
			{
				question: "How long does the tour last?",
				answer: "Tour duration depends on the package you book.",
			},
			{
				question: "Is it safe for pregnant women?",
				answer: "No.",
			},
		],
	},
	{
		slug: "quad-biking",
		title: "Quad Biking",
		subtitle: "#1 Quad Biking in Dubai · Raptor 700 bike · Quad bike · 500cc Quad bike",
		priceDisplay: "AED 550",
		originalPrice: 600,
		basePrice: 550,
		unit: "rider",
		duration: "30 Minutes",
		pickup: "Dubai Hotel Pickup",
		tourType: "Adventure",
		heroImage: "/images/quadbiking/Raptor 700 R/1.webp",
		videos: [
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1796146011/WhatsApp_Video_2026-12-01_at_5.42.20_PM_at3myb.mp4",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1796146164/WhatsApp_Video_2026-12-01_at_6.35.43_PM_icwdgn.mp4",
		],
		images: getFolderImages("quadbiking/1", "Raptor 700 bike quad biking in Dubai desert"),
		overview: [
			"Experience Dubai’s thrilling red dunes with our guided quad biking lineup. Choose between the high-powered Raptor 700 bike, our agile 20-minute Quad bike ride, or the rugged 500cc Quad bike.",
			"Perfect for both first-time riders and experienced adventurers, every session includes a hands-on safety briefing, sanitized helmet, dust goggles, protective gloves, and an expert desert guide.",
		],
		vehicles: [
			{
				id: "raptor-700-bike",
				label: "Raptor 700 Bike",
				duration: "30 Minutes",
				price: 550,
				originalPrice: 600,
				seoTitle: "Yamaha Raptor 700R Quad Bike Dubai | AED 550 - NHS",
				seoDescription: "Ride the Yamaha Raptor 700R sport quad bike in Dubai desert for AED 550 (30 mins). Open red-dune trails, sanitized safety gear & experienced lead guide.",
				bookingOption: "Guided Sport Quad Ride",
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1796146011/WhatsApp_Video_2026-12-01_at_5.42.20_PM_at3myb.mp4",
				],
				images: getFolderImages("quadbiking/1", "Raptor 700 bike quad biking in Dubai desert"),
				overview: [
					"Experience #1 Quad Biking in Dubai aboard our flagship Raptor 700 bike, engineered for steep dune climbs, sweeping ridges, and razor-sharp off-road control.",
					"Tailored for both first-time riders and seasoned enthusiasts, every session includes a hands-on safety briefing, sanitized helmet, goggles, gloves, and an expert desert guide.",
				],
				sections: [
					{
						heading: "Raptor 700 Bike Open-Dune Performance in Dubai",
						paragraphs: [
							"The Raptor 700 bike delivers crisp sport torque and agile balance across deep red desert sand. Our technicians inspect every machine before departure, and our guides lead you across open-desert loops with room to climb and carve.",
							"Midway through your ride, we pause at a scenic dune ridge for chilled bottled water and memorable Dubai desert photography.",
						],
					},
					{
						heading: "Guided Routes for Beginners & Experienced Riders",
						paragraphs: [
							"New riders start on wide sand flats to build confidence before tackling higher dunes, while experienced riders can follow a faster-paced ridge route with full protective gear included.",
						],
					},
					{
						heading: "What to Expect on Your Raptor 700 Bike Tour",
						paragraphs: [
							"Enjoy optional round-trip Dubai hotel pickup and drop-off, sanitized helmet, dust goggles, and gloves, guided 30-minute Raptor 700 bike riding across open red dunes, and chilled refreshments at AED 550 (down from AED 600).",
						],
					},
				],
				highlights: [
					{
						label: "Quad Bike",
						value: "Yamaha Raptor 700R",
						items: ["High-torque 686cc sport quad", "Built for steep red-dune climbs"],
					},
					{
						label: "Duration",
						value: "30 Minutes Guided Ride",
						items: ["30 minutes open-desert trail", "Dune ridge photo stop included"],
					},
					{
						label: "Eligibility",
						value: "12+ Years · No License",
						items: ["No driving license required", "Beginner & pro-friendly routes"],
					},
					{
						label: "Safety & Gear",
						value: "Full Protective Gear",
						items: ["Sanitized helmet, goggles & gloves", "Lead desert marshal escort"],
					},
				],
				included: [
					"Guided Raptor 700 bike Ride (30 Minutes)",
					"Sanitized Helmet, Dust Goggles & Protective Gloves",
					"Hands-on Safety Briefing Before Departure",
					"Professional Lead Desert Guide",
					"Chilled Bottled Water & High-Dune Photo Stops",
				],
				faqs: [
					{
						question: "Do I need prior experience to ride the Raptor 700 bike?",
						answer: "No prior experience or driving license is needed. Our desert guides provide a full safety briefing and start you on wide, beginner-friendly dunes before tackling steeper slopes.",
					},
					{
						question: "What is included with the Raptor 700 bike booking at AED 550?",
						answer: "Your booking includes a 30-minute guided Raptor 700 bike ride across open Dubai dunes, sanitized helmet, dust goggles, gloves, lead guide escort, and chilled water.",
					},
					{
						question: "What is the minimum age to ride the Raptor 700 bike?",
						answer: "Riders should be 12+ years old. Guests under 16 ride on controlled open flats supervised directly by our desert marshal.",
					},
				],
			},
			{
				id: "quad-bike",
				label: "Quad Bike",
				duration: "20 Minutes",
				price: 150,
				originalPrice: 200,
				seoTitle: "Quad Bike Safari Dubai | AED 150 (20 Min) - NHS Tourism",
				seoDescription: "Ride an automatic quad bike across Dubai golden sand dunes for AED 150 (20 mins). Beginner-friendly desert trail with helmet, goggles & guide included.",
				bookingOption: "20-Min Guided Quad Ride",
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1796146164/WhatsApp_Video_2026-12-01_at_6.35.43_PM_icwdgn.mp4",
				],
				images: [
					{
						src: "/images/quadbiking/2/2.webp",
						alt: "Red quad bike riding in Dubai desert (1)",
					},
					{
						src: "/images/quadbiking/2/3.webp",
						alt: "Quad bike riding in Dubai desert (2)",
					},
				],
				overview: [
					"Hop on an easy-to-ride automatic Quad bike for an exhilarating 20-Minute desert adventure across Dubai’s rolling golden dunes.",
					"Ideal for beginners, families, and first-time riders looking for an accessible, action-packed quad bike ride at AED 150 for 20 minutes.",
				],
				sections: [
					{
						heading: "20-Minute Guided Quad Bike Adventure in Dubai",
						paragraphs: [
							"Automatic transmission and responsive handling make this Quad bike effortless to control from the moment you set off onto the dunes.",
							"Ride along open desert trails under the guidance of an experienced desert marshal.",
						],
					},
					{
						heading: "Safety Gear & Pre-Ride Briefing Included",
						paragraphs: [
							"Every rider receives a sanitized helmet, dust goggles, gloves, and a clear safety orientation before entering the dunes.",
						],
					},
					{
						heading: "What to Expect on Your 20-Minute Quad Bike Ride",
						paragraphs: [
							"Includes 20 minutes of guided quad bike riding, dune photo stops, safety gear, and chilled bottled water.",
						],
					},
				],
				highlights: [
					{
						label: "Quad Bike",
						value: "Automatic Desert Quad",
						items: ["Easy thumb-throttle automatic drive", "Ideal for beginners & first-time riders"],
					},
					{
						label: "Duration",
						value: "20 Minutes Guided Ride",
						items: ["20 minutes open-dune riding", "Quick pre-ride orientation included"],
					},
					{
						label: "Eligibility",
						value: "12+ Years · No License",
						items: ["No driving license required", "Beginner-friendly open sand area"],
					},
					{
						label: "Safety & Gear",
						value: "Full Protective Gear",
						items: ["Sanitized helmet, goggles & gloves", "Lead desert marshal escort"],
					},
				],
				included: [
					"20-Minute Guided Quad Bike Ride",
					"Sanitized Helmet, Dust Goggles & Protective Gloves",
					"Hands-on Safety Briefing Before Departure",
					"Lead Desert Marshal Support",
					"Chilled Bottled Water & Photo Stops",
				],
				faqs: [
					{
						question: "Is the 20-minute Quad bike ride easy for complete beginners?",
						answer: "Yes! Our Quad bikes are fully automatic, so you just throttle and steer. Our guide briefs you before you ride and stays nearby throughout the 20-minute session.",
					},
					{
						question: "What does the AED 150 Quad bike package include?",
						answer: "It includes a 20-minute quad bike session in the Dubai desert, sanitized helmet, goggles, gloves, safety briefing, and chilled water.",
					},
					{
						question: "Can kids or teens ride this Quad bike?",
						answer: "Guests aged 12 and above can ride under our desert marshal's supervision.",
					},
				],
			},
			{
				id: "500cc-quad-bike",
				label: "500cc Quad Bike",
				duration: "30 Minutes",
				price: 350,
				originalPrice: 400,
				seoTitle: "500cc 4x4 Quad Bike Dubai | AED 350 Ride - NHS Tourism",
				seoDescription: "Tackle steep Dubai red dunes on a 500cc 4x4 quad bike for AED 350 (30 mins). Guided trail, sanitized helmet, dust goggles, gloves & instant booking.",
				bookingOption: "30-Min 4x4 Quad Ride",
				videos: [],
				images: [
					{
						src: "/images/quadbiking/4x4 500cc Quad/4.webp",
						alt: "500cc Quad bike riding at sunset in Dubai desert (1)",
					},
					{
						src: "/images/quadbiking/4x4 500cc Quad/1.webp",
						alt: "500cc Quad bike riding in Dubai desert (2)",
					},
					{
						src: "/images/quadbiking/4x4 500cc Quad/2.webp",
						alt: "500cc Quad bike riding in Dubai desert (3)",
					},
					{
						src: "/images/quadbiking/4x4 500cc Quad/3.webp",
						alt: "500cc Quad bike riding in Dubai desert (4)",
					},
				],
				overview: [
					"Command extra 4x4 traction and steady dune-climbing power on our 500cc Quad bike for an action-packed 30-Minute Dubai desert ride.",
					"Built with wide-stance stability, automatic drive, and rugged suspension for confident off-road handling at AED 350 for 30 minutes.",
				],
				sections: [
					{
						heading: "500cc 4x4 Quad Bike Power on Open Red Dunes",
						paragraphs: [
							"With 500cc of smooth automatic power and balanced four-wheel traction, this quad bike tackles sweeping sand bowls and steep dune faces with ease.",
						],
					},
					{
						heading: "Safety-First Guided Desert Trail",
						paragraphs: [
							"Equipped with protective helmet, goggles, and gloves, you’ll ride a guided route tailored to your pace with photo stops at scenic ridge viewpoints.",
						],
					},
					{
						heading: "What to Expect on Your 30-Minute 500cc Quad Bike Tour",
						paragraphs: [
							"Enjoy 30 full minutes on the 500cc Quad bike across open desert dunes, complete safety gear, guide escort, and chilled refreshments.",
						],
					},
				],
				highlights: [
					{
						label: "Quad Bike",
						value: "4x4 500cc Automatic Quad",
						items: ["Powerful 500cc four-wheel traction", "Wide-stance stability on steep dunes"],
					},
					{
						label: "Duration",
						value: "30 Minutes Guided Ride",
						items: ["30 minutes open red-dune trail", "Scenic ridge photo stop included"],
					},
					{
						label: "Eligibility",
						value: "12+ Years · No License",
						items: ["Automatic transmission, no gears", "No driving license required"],
					},
					{
						label: "Safety & Gear",
						value: "Full Protective Gear",
						items: ["Sanitized helmet, goggles & gloves", "Professional desert guide escort"],
					},
				],
				included: [
					"30-Minute Guided 500cc Quad Bike Ride",
					"Sanitized Helmet, Dust Goggles & Protective Gloves",
					"Hands-on Safety Briefing Before Departure",
					"Professional Lead Desert Guide",
					"Chilled Bottled Water & High-Dune Photo Stops",
				],
				faqs: [
					{
						question: "What makes the 500cc Quad bike different from the standard Quad bike?",
						answer: "The 500cc Quad bike features 4x4 traction, higher torque, wider stance stability, and a longer 30-minute ride across taller red dunes.",
					},
					{
						question: "Is the 500cc Quad bike automatic?",
						answer: "Yes, it runs a smooth automatic transmission with no manual clutch or shifting required.",
					},
					{
						question: "What is included in the AED 350 500cc Quad bike ride?",
						answer: "Includes 30 minutes of guided 500cc 4x4 quad riding, helmet, goggles, gloves, pre-ride safety briefing, and chilled water.",
					},
				],
			},
		],
		sections: [
			{
				heading: "Guided Quad Biking Adventures in Dubai",
				paragraphs: [
					"From the agile 20-minute Quad bike and 30-minute 500cc Quad bike to the flagship Raptor 700 bike, our fleet covers every experience level across Dubai’s red sand dunes.",
					"Every bike is inspected daily and led by trained desert marshals for safe, unforgettable off-road thrills.",
				],
			},
			{
				heading: "Safety Briefing & Protective Gear Included",
				paragraphs: [
					"All riders receive sanitized helmets, dust goggles, gloves, and pre-ride instruction, with no driving license required.",
				],
			},
		],
		highlights: [
			{
				label: "Machines",
				value: "Raptor 700, 500cc & Quad Bike",
				items: ["Raptor 700 bike (AED 550)", "Quad bike (20 Min – AED 150)", "500cc Quad bike (30 Min – AED 350)"],
			},
			{
				label: "Riding Duration",
				value: "20 Min / 30 Min",
				items: ["20 Minutes on Quad bike", "30 Minutes on 500cc Quad bike", "30 Minutes on Raptor 700 bike"],
			},
			{
				label: "Skill Level",
				value: "All Skill Levels",
				items: ["Beginner-friendly sand flats", "Fast-paced ridge routes for pros"],
			},
			{
				label: "Safety & Gear",
				value: "Full Protective Gear",
				items: ["Sanitized helmet, goggles & gloves", "Hands-on safety briefing"],
			},
		],
		included: [
			"Guided Quad Bike Desert Ride",
			"Sanitized Helmet, Dust Goggles & Protective Gloves",
			"Hands-on Safety Briefing Before Departure",
			"Chilled Bottled Water & High-Dune Photo Stops",
		],
		excluded: [
			"Personal travel and accident insurance",
			"Meals beyond provided chilled refreshments",
			"Gratuities for the guide (optional)",
		],
		faqs: [
			{
				question: "What is quad biking in Dubai?",
				answer: "Quad biking in Dubai refers to riding all-terrain vehicles known as quad bikes across the stunning landscapes of the Dubai desert. It offers an exciting way to explore the open desert and experience the beauty of the desert while enjoying an adventurous ride.",
			},
			{
				question: "Where can I rent a quad bike in Dubai?",
				answer: "You can rent a quad bike at various rental locations throughout Dubai, particularly near desert safari operators. Many companies offer quad bike rental in Dubai as part of their desert adventure packages.",
			},
			{
				question: "What should I expect on a quad bike tour in Dubai?",
				answer: "A quad bike tour in Dubai typically includes a guided ride through the desert, where you’ll navigate dunes and take in the scenic desert landscape. Tours often include safety instructions, equipment rental, and sometimes additional activities like sandboarding or camel rides.",
			},
			{
				question: "Is it safe to ride a quad bike in the Dubai desert?",
				answer: "Yes, riding a quad bike in the Dubai desert is generally safe, especially when following safety guidelines provided by tour guides. Riders are equipped with safety gear, and guides ensure that all participants are briefed on how to operate the quad bikes correctly.",
			},
			{
				question: "Can beginners participate in quad biking in Dubai?",
				answer: "Yes, beginners can participate in quad biking in Dubai. Most tours and rentals provide basic training and safety briefings to ensure that inexperienced riders feel comfortable and confident on the quad bikes.",
			},
			{
				question: "What should I wear for quad biking in Dubai?",
				answer: "It is recommended to wear comfortable clothing suitable for outdoor activities, closed-toe shoes, and sunscreen. Wearing sunglasses or goggles is also advisable to protect your eyes from dust and sun during the ride.",
			},
			{
				question: "Is it safe for pregnant women?",
				answer: "No.",
			},
		],
	},
	{
		slug: "camel-ride",
		title: "Camel Ride",
		subtitle: "#1 Dubai Camel Ride · 15-Minute Red Dunes Trek · Sunset Photo Stops · Bedouin Heritage",
		priceDisplay: "AED 35",
		originalPrice: 50,
		basePrice: 35,
		unit: "person",
		duration: "15 Minutes",
		pickup: "Dubai",
		tourType: "Adventure",
		heroImage: "/images/Camelride/1.webp",
		videos: [
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872456/1127_4_az89by.mov",
		],
		images: [
			{
				src: "/images/Camelride/1.webp",
				alt: "Guided Dubai camel ride trek across golden Arabian red sand dunes",
			},
			{
				src: "/images/Camelride/2.webp",
				alt: "Tourists enjoying #1 Dubai desert safari camel ride at golden hour",
			},
			{
				src: "/images/Camelride/3.webp",
				alt: "Traditional Bedouin camel caravan walking over Dubai desert dunes",
			},
			{
				src: "/images/Camelride/4.webp",
				alt: "Scenic sunset camel riding experience in Dubai desert safari",
			},
			{
				src: "/images/Camelride/5.webp",
				alt: "Family-friendly 15-minute camel ride with experienced handler in Dubai",
			},
		],
		overview: [
			"Rated #1 Camel Ride Experience in Dubai Desert Safari: just AED 35 per person for 15 minutes. Embark on an authentic Arabian journey across Dubai’s mesmerizing red sand dunes aboard a gentle, well-cared-for camel led by an experienced Bedouin handler.",
			"Experience the charm of a Dubai camel ride tour as the gentle sway of the camel and serene desert horizons immerse you in rich Emirati heritage. Ideal for families, couples, and solo travelers seeking unforgettable camel photography, morning sunrise views, or golden-hour sunset rides.",
		],
		sections: [
			{
				heading: "#1 Camel Ride Tour in Dubai: Authentic Arabian Heritage",
				paragraphs: [
					"Exploring the Arabian desert on a camel offers a unique, elevated perspective of Dubai’s vast golden dunes and breathtaking scenery. As you ride across the tranquil red sands for 15 unforgettable minutes, you connect directly with the region’s nomadic Bedouin history and natural beauty.",
					"Whether you choose a crisp morning camel trek or a golden-hour sunset camel ride in Dubai, the rhythmic pace and peaceful surroundings create a serene atmosphere that stands out as a must-do highlight of any Dubai desert visit.",
				],
			},
			{
				heading: "How to Book the Best Camel Riding Tour in Dubai",
				paragraphs: [
					"Booking the #1 camel riding tour in Dubai starts with transparent pricing, experienced handlers, and flexible scheduling. At AED 35 per person for 15 minutes, NHS Tourism gives you instant WhatsApp confirmation, clear safety briefings, and zero hidden charges.",
					"Every session includes guided camel handling, chilled refreshments, and scenic dune photo stops, with optional hotel pickup and drop-off to and from the starting point.",
				],
			},
			{
				heading: "What to Expect During Your Dubai Camel Ride",
				paragraphs: [
					"Upon arrival at our traditional desert camp or designated meeting point, our friendly camel handlers greet you with a short briefing on camel riding techniques and safety so first-time riders feel completely comfortable.",
					"Once mounted, enjoy a scenic 15-minute camel trek across the sweeping red dunes with dedicated photo opportunities with the camels and complimentary refreshments including water, Arabic tea, or coffee.",
				],
			},
			{
				heading: "How to Optimize Your Camel Ride Experience in Dubai",
				paragraphs: [
					"Wear comfortable, breathable clothing, sturdy closed-toe shoes or secure sandals, and sunglasses for your ride on a camel. Morning camel rides offer cool temperatures and soft sunrise colors, while late-afternoon rides reward you with dramatic sunset silhouettes across the dunes.",
				],
			},
		],
		highlights: [
			{
				label: "Price & Duration",
				value: "AED 35 / 15 Mins",
				items: [
					"AED 35 per person (was AED 50)",
					"15-minute guided desert camel trek",
				],
			},
			{
				label: "Best For",
				value: "All Ages & Families",
				items: [
					"Gentle, well-trained camels",
					"Ideal for couples, kids & groups",
				],
			},
			{
				label: "Photo Stops",
				value: "Dune Ridge Views",
				items: [
					"Dedicated camel photo opportunities",
					"Morning & golden-hour sunset slots",
				],
			},
			{
				label: "Handlers & Care",
				value: "Experienced Bedouin Guides",
				items: [
					"Safety & riding technique briefing",
					"Chilled water, tea & coffee included",
				],
			},
		],
		included: [
			"15-minute camel ride in the Dubai desert",
			"Experienced camel handler & guide",
			"Briefing on camel riding techniques and safety",
			"Refreshments such as chilled water, tea, or coffee",
			"Photo opportunities with the camels on scenic dunes",
			"Transportation to and from the starting point (optional pickup)",
		],
		excluded: [
			"Personal expenses such as souvenirs",
			"Dinner",
			"Gratuities for handlers (optional)",
		],
		faqs: [
			{
				question: "How long is the Camel Ride in Dubai and what is the price?",
				answer: "Our Dubai Camel Ride is 15 minutes long and costs AED 35 per person, including an experienced camel handler, safety briefing, refreshments (water, tea, or coffee), and photo opportunities with the camels.",
			},
			{
				question: "Is camel riding in Dubai safe for beginners and children?",
				answer: "Yes. Our camels are gentle, well-trained, and led by experienced Bedouin handlers. Every participant receives a clear briefing on mounting, posture, and riding safety before the trek begins.",
			},
			{
				question: "What should I wear for a camel ride in the Dubai desert?",
				answer: "Wear comfortable, breathable clothing, sunglasses, and sturdy closed-toe shoes or secure sandals for walking on the desert sand.",
			},
			{
				question: "What is the best time of day for a camel ride in Dubai?",
				answer: "Early morning and late afternoon sunset slots offer the coolest desert temperatures, soft golden light, and the most scenic photo opportunities.",
			},
			{
				question: "Are refreshments and photo opportunities included?",
				answer: "Yes. Complimentary water, tea, or coffee and dedicated photo stops with the camels on the dunes are included in your tour.",
			},
			{
				question: "Is camel riding safe for pregnant women?",
				answer: "No. For safety reasons, camel riding is not recommended for pregnant women.",
			},
		],
	},
];
