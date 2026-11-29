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
	images: { src: string; alt: string }[];
	videos?: string[];
	overview: string[];
	sections: TourSection[];
	included: string[];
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
							"Your journey begins in a spacious, climate-controlled 4x4 Land Cruiser heading straight into Dubai’s iconic Red Sand Dunes. Our experienced Desert Guides adjust tire pressure for deep-sand grip before taking you on an adrenaline-filled Dune Bashing session across towering crests and golden bowls.",
							"We pause on scenic high-dune ridges for unforgettable Sunset Photography and Sandboarding before welcoming you into our Traditional Arabian Desert Camp, complete with Arabic Hospitality, chilled Soft Drinks, Water Bottles, Henna Painting, and a Camel Ride around the track.",
						],
					},
					{
						heading: "Why Choose NHS Tourism for Your Desert Safari",
						paragraphs: [
							"Most standard safaris rush you through crowded stops or charge extra for camp activities. With NHS Tourism, you get maximum value and transparent inclusions from start to finish: well-maintained 4x4 Land Cruisers with full roll-bar safety, experienced multilingual guides, and a relaxed pace tailored for families, couples, and solo travelers.",
							"From the moment our 4x4 arrives at your hotel until your evening drop-off, every detail is handled with calm professionalism so you can simply enjoy the magic of the Arabian Desert.",
						],
					},
					{
						heading: "Inside Your 8-Hour Desert Adventure",
						paragraphs: [
							"Hour 1–3 (4x4 Pickup & Red Dune Thrills): Convenient 4x4 pickup from your Dubai hotel, scenic drive to the Lahbab red dunes, exhilarating dune bashing, sunset ridge photo stops, and sandboarding.",
							"Hour 4–8 (Arabian Camp, BBQ & Live Shows): Traditional welcome in camp with soft drinks and water, short camel ride, henna painting, freshly grilled live BBQ dinner (veg & non-veg), followed by Belly Dance, Fire Show, and Tanura Show under the desert stars before your comfortable 4x4 return.",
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
					"Your journey begins in a spacious, climate-controlled 4x4 Land Cruiser heading straight into Dubai’s iconic Red Sand Dunes. Our experienced Desert Guides adjust tire pressure for deep-sand grip before taking you on an adrenaline-filled Dune Bashing session across towering crests and golden bowls.",
					"We pause on scenic high-dune ridges for unforgettable Sunset Photography and Sandboarding before welcoming you into our Traditional Arabian Desert Camp, complete with Arabic Hospitality, chilled Soft Drinks, Water Bottles, Henna Painting, and a Camel Ride around the track.",
				],
			},
			{
				heading: "Why Choose NHS Tourism for Your Desert Safari",
				paragraphs: [
					"Most standard safaris rush you through crowded stops or charge extra for camp activities. With NHS Tourism, you get maximum value and transparent inclusions from start to finish: well-maintained 4x4 Land Cruisers with full roll-bar safety, experienced multilingual guides, and a relaxed pace tailored for families, couples, and solo travelers.",
					"From the moment our 4x4 arrives at your hotel until your evening drop-off, every detail is handled with calm professionalism so you can simply enjoy the magic of the Arabian Desert.",
				],
			},
			{
				heading: "Inside Your 8-Hour Desert Adventure",
				paragraphs: [
					"Hour 1–3 (4x4 Pickup & Red Dune Thrills): Convenient 4x4 pickup from your Dubai hotel, scenic drive to the Lahbab red dunes, exhilarating dune bashing, sunset ridge photo stops, and sandboarding.",
					"Hour 4–8 (Arabian Camp, BBQ & Live Shows): Traditional welcome in camp with soft drinks and water, short camel ride, henna painting, freshly grilled live BBQ dinner (veg & non-veg), followed by Belly Dance, Fire Show, and Tanura Show under the desert stars before your comfortable 4x4 return.",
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
				question: "What is a desert safari in Dubai?",
				answer: "A desert safari in Dubai is an adventure tour that typically includes dune bashing, camel rides, and cultural experiences in the Arabian desert. It offers a unique way to explore the stunning landscapes of the Dubai desert.",
			},
			{
				question: "What can I expect from an evening desert safari?",
				answer: "An evening desert safari usually includes activities such as dune bashing, a camel ride, henna painting, and a BBQ dinner under the stars. You may also enjoy live entertainment like belly dancing and a fire show.",
			},
			{
				question: "Are there different types of desert safaris available?",
				answer: "Yes, there are various types of desert safaris available, including morning desert safaris, evening desert safaris, overnight desert safaris, and exclusive desert experiences. Each offers a different way to experience the Dubai desert.",
			},
			{
				question: "Can I go on a desert safari if I have children?",
				answer: "Yes, many desert safaris are family-friendly and cater to children. However, it is essential to check with the tour operator about age restrictions for activities like dune bashing and quad biking to ensure a safe experience for your family.",
			},
			{
				question: "Is it safe to go on a desert safari?",
				answer: "Yes, desert safaris are generally safe, especially when conducted by licensed tour operators. Drivers are trained in off-road driving and safety protocols. However, it’s important to follow all safety instructions provided by your guide.",
			},
			{
				question: "What should I wear for a desert safari?",
				answer: "It is advisable to wear comfortable, loose-fitting clothing suitable for the desert climate. Light layers are recommended, as temperatures can drop in the evening. Closed-toed shoes are also recommended for activities like dune bashing and camel rides.",
			},
			{
				question: "What is dune bashing?",
				answer: "Dune bashing is an exhilarating off-road driving experience where you drive over sand dunes in a 4×4 vehicle. It is a popular activity during the desert safari tour and provides an adrenaline rush as you navigate the steep dunes.",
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
		tourType: "VIP Desert Safari",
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
				id: "2-seater",
				label: "2 Seater",
				duration: "30 Minutes",
				price: 799,
				originalPrice: 900,
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795938007/1127_5_ypgrju.mov",
				],
				images: getFolderImages("buggyrides/CAN-AM Maverick R", "2 Seater Can-Am Maverick R dune buggy in Dubai desert"),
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
					{
						heading: "What to Expect from Your 2-Seater Dubai Buggy Safari",
						paragraphs: [
							"Gear up at our desert base, take the wheel across crowd-free red dunes, and unwind afterward with chilled refreshments in our air-conditioned lounge.",
						],
					},
				],
				included: [
					"2-seater dune buggy rental",
					"Professional lead desert guide",
					"Safety briefing, helmet, goggles & gloves",
					"Full roll cage & 4-point racing harness",
					"Short breaks for photos & refreshments",
				],
			},
			{
				id: "4-seater",
				label: "4 Seater",
				duration: "30 Minutes",
				price: 999,
				originalPrice: 1100,
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795938007/1127_5_ypgrju.mov",
				],
				images: getFolderImages("buggyrides/CAN-AM Maverick", "4 Seater Can-Am Maverick dune buggy in Dubai desert"),
				overview: [
					"Rated #1 Best 4-Seater Family Dune Buggy in Dubai: Share the desert safari thrill together in our flagship 4-Seater Can-Am Maverick, built for families and groups.",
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
				included: [
					"4-seater dune buggy rental",
					"Professional lead desert guide",
					"Helmets, goggles & gloves for all riders",
					"Full roll cage & 4-point racing harness",
					"Short breaks for photos & refreshments",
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
		subtitle: "#1 Quad Biking in Dubai · Yamaha Raptor 700R · Polaris RZR 1000cc · Open Red Dunes",
		priceDisplay: "AED 550",
		originalPrice: 600,
		basePrice: 550,
		unit: "rider",
		duration: "1 Hour",
		pickup: "Dubai Hotel Pickup",
		tourType: "Sport Quad & Off-Road",
		heroImage: "/images/quadbiking/Raptor 700 R/1.webp",
		videos: [
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795884745/1128_1_f99nkr.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795884052/1128_2_m6pemg.mov",
		],
		images: [
			{ src: "/images/quadbiking/Raptor 700 R/1.webp", alt: "Yamaha Raptor 700R sport quad bike on Dubai red dunes" },
			{ src: "/images/quadbiking/Raptor 700 R/2.webp", alt: "Rider tearing across open sand dunes on Raptor 700R in Dubai" },
			{ src: "/images/quadbiking/Raptor 700 R/3.webp", alt: "Fleet of Yamaha Raptor 700R quads ready in Dubai desert" },
			{ src: "/images/quadbiking/Raptor 700 R/5.webp", alt: "Guided Yamaha Raptor 700R quad biking trail in Dubai" },
			{ src: "/images/quadbiking/Raptor 700 R/6.webp", alt: "Sport quad biking across golden Dubai desert ridges" },
			{ src: "/images/quadbiking/Raptor 700 R/7.webp", alt: "High-performance Yamaha Raptor 700R in Lahbab dunes" },
			{ src: "/images/quadbiking/Raptor 700 R/8.webp", alt: "Sunset quad biking tour on Yamaha Raptor 700R" },
			{ src: "/images/quadbiking/Raptor 700 R/9.webp", alt: "Open desert quad bike track in Dubai" },
			{ src: "/images/quadbiking/Raptor 700 R/10.webp", alt: "NHS Tourism Yamaha Raptor 700R desert lineup" },
		],
		overview: [
			"Rated #1 Quad Biking in Dubai Desert Safari: Ride the legendary Yamaha Raptor 700R for a full 1-Hour Open-Desert Quad Bike Tour across Dubai’s towering red dunes, engineered for steep climbs, sweeping ridges, and total off-road control.",
			"Perfect for both beginners and experienced riders looking for the best quad bike rental in Dubai, every session includes a hands-on safety briefing, sanitized helmet, dust goggles, protective gloves, and an expert desert guide.",
		],
		vehicles: [
			{
				id: "raptor-700r-1h",
				label: "Yamaha Raptor 700R (1 Hour)",
				duration: "1 Hour",
				price: 550,
				originalPrice: 600,
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795884745/1128_1_f99nkr.mov",
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795884052/1128_2_m6pemg.mov",
				],
				images: [
					{ src: "/images/quadbiking/Raptor 700 R/1.webp", alt: "Yamaha Raptor 700R sport quad bike on Dubai red dunes" },
					{ src: "/images/quadbiking/Raptor 700 R/2.webp", alt: "Rider tearing across open sand dunes on Raptor 700R in Dubai" },
					{ src: "/images/quadbiking/Raptor 700 R/3.webp", alt: "Fleet of Yamaha Raptor 700R quads ready in Dubai desert" },
					{ src: "/images/quadbiking/Raptor 700 R/5.webp", alt: "Guided Yamaha Raptor 700R quad biking trail in Dubai" },
					{ src: "/images/quadbiking/Raptor 700 R/6.webp", alt: "Sport quad biking across golden Dubai desert ridges" },
					{ src: "/images/quadbiking/Raptor 700 R/7.webp", alt: "High-performance Yamaha Raptor 700R in Lahbab dunes" },
					{ src: "/images/quadbiking/Raptor 700 R/8.webp", alt: "Sunset quad biking tour on Yamaha Raptor 700R" },
					{ src: "/images/quadbiking/Raptor 700 R/9.webp", alt: "Open desert quad bike track in Dubai" },
					{ src: "/images/quadbiking/Raptor 700 R/10.webp", alt: "NHS Tourism Yamaha Raptor 700R desert lineup" },
				],
				overview: [
					"Experience #1 Quad Biking in Dubai aboard the legendary Yamaha Raptor 700R for a full 1-Hour Open-Desert Ride, engineered for steep dune climbs, sweeping ridges, and razor-sharp off-road control.",
					"Tailored for both first-time riders and seasoned enthusiasts, every session includes a hands-on safety briefing, sanitized helmet, goggles, gloves, and an expert desert guide.",
				],
				sections: [
					{
						heading: "#1 Yamaha Raptor 700R Open-Dune Performance in Dubai",
						paragraphs: [
							"The Yamaha Raptor 700R is the gold standard for Dubai desert quad biking, delivering crisp 686cc torque and agile balance across deep red sand. Our technicians inspect every machine before your ride, and our guides lead you across open-desert loops with plenty of room to climb and carve.",
							"Midway through your 1-Hour adventure, we pause at a towering dune ridge for chilled bottled water and unforgettable Dubai desert photography.",
						],
					},
					{
						heading: "Guided Routes for Beginners & Experienced Riders",
						paragraphs: [
							"New riders begin on wide, forgiving sand flats to build confidence before tackling higher dunes, while experienced riders can follow a faster-paced ridge route, all with full protective gear and dedicated guide escort included.",
						],
					},
					{
						heading: "What to Expect on Your 1-Hour Raptor 700R Tour",
						paragraphs: [
							"Enjoy optional round-trip Dubai hotel pickup and drop-off, sanitized helmet, dust goggles, and gloves, 60 full minutes of guided Raptor 700R riding across open red dunes, and chilled refreshments at AED 550 (down from AED 600).",
						],
					},
				],
				included: [
					"1-Hour Guided Yamaha Raptor 700R Ride",
					"Round-Trip Dubai Hotel Pickup & Drop-off",
					"Sanitized Helmet, Dust Goggles & Protective Gloves",
					"Hands-on Safety Briefing Before Departure",
					"Chilled Bottled Water & High-Dune Photo Stops",
				],
			},
			{
				id: "polaris-rzr-30m",
				label: "Polaris RZR (30 Minutes)",
				duration: "30 Minutes",
				price: 600,
				originalPrice: 650,
				videos: [
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795883330/1128_ufyurd.mov",
					"https://res.cloudinary.com/dpqdendsm/video/upload/v1795884009/1128_1_mq1b6v.mov",
				],
				images: [
					{ src: "/images/quadbiking/PolarisRZR/1.webp", alt: "Polaris RZR 1000cc off-road ride in Dubai red dunes" },
					{ src: "/images/quadbiking/PolarisRZR/2.webp", alt: "Polaris RZR parked overlooking Dubai sand dunes" },
					{ src: "/images/quadbiking/PolarisRZR/3.webp", alt: "Polaris RZR carving high desert ridges in Dubai" },
					{ src: "/images/quadbiking/PolarisRZR/4.webp", alt: "Guided Polaris RZR off-road desert adventure in Dubai" },
					{ src: "/images/quadbiking/PolarisRZR/5.webp", alt: "Polaris RZR 1000cc suspension tackling steep sand dunes" },
					{ src: "/images/quadbiking/PolarisRZR/6.webp", alt: "Open-desert Polaris RZR trail at golden hour" },
					{ src: "/images/quadbiking/PolarisRZR/7.webp", alt: "NHS Tourism Polaris RZR fleet ready for desert ride" },
				],
				overview: [
					"Prefer a roll-cage 1000cc side-by-side thrill? Command our Polaris RZR for an action-packed 30-Minute Open-Desert Ride across Dubai’s towering red dunes with a dedicated lead guide.",
					"Equipped with bucket seats, 4-point racing harnesses, long-travel suspension, and automatic transmission for effortless, high-power dune handling at AED 600 (down from AED 650).",
				],
				sections: [
					{
						heading: "#1 Polaris RZR 1000cc Dubai Desert Trail",
						paragraphs: [
							"Built for pure desert power and stability, the Polaris RZR 1000cc lets you carve through sweeping valleys and climb high dune crests with confidence. Automatic transmission makes it easy to drive for beginners and thrilling for off-road enthusiasts.",
						],
					},
					{
						heading: "Full Roll-Cage Safety & Protective Gear Included",
						paragraphs: [
							"Every 30-Minute Polaris RZR session includes a reinforced steel roll cage, 4-point safety harnesses, sanitized helmets, dust goggles, gloves, and a complete pre-ride briefing from our experienced desert guides.",
						],
					},
					{
						heading: "What to Expect on Your 30-Minute Polaris RZR Ride",
						paragraphs: [
							"Includes round-trip Dubai hotel transfers, 30 minutes of guided Polaris RZR driving across open red dunes, scenic ridge photo stops, and chilled bottled water.",
						],
					},
				],
				included: [
					"30-Minute Guided Polaris RZR 1000cc Ride",
					"Round-Trip Dubai Hotel Pickup & Drop-off",
					"Full Roll Cage, Bucket Seats & 4-Point Harness",
					"Sanitized Helmet, Dust Goggles & Protective Gloves",
					"Chilled Bottled Water & Scenic Dune Photo Stops",
				],
			},
		],
		sections: [
			{
				heading: "#1 Yamaha Raptor 700R Open-Dune Performance in Dubai",
				paragraphs: [
					"The Yamaha Raptor 700R is the gold standard for Dubai desert quad biking, delivering crisp 686cc torque and agile balance across deep red sand. Our technicians inspect every machine before your ride, and our guides lead you across open-desert loops with plenty of room to climb and carve.",
					"Midway through your 1-Hour adventure, we pause at a towering dune ridge for chilled bottled water and unforgettable Dubai desert photography.",
				],
			},
			{
				heading: "Guided Routes for Beginners & Experienced Riders",
				paragraphs: [
					"New riders begin on wide, forgiving sand flats to build confidence before tackling higher dunes, while experienced riders can follow a faster-paced ridge route, all with full protective gear and dedicated guide escort included.",
				],
			},
			{
				heading: "What to Expect on Your 1-Hour Raptor 700R Tour",
				paragraphs: [
					"Enjoy optional round-trip Dubai hotel pickup and drop-off, sanitized helmet, dust goggles, and gloves, 60 full minutes of guided Raptor 700R riding across open red dunes, and chilled refreshments at AED 550 (down from AED 600).",
				],
			},
		],
		highlights: [
			{
				label: "Machine",
				value: "Yamaha Raptor 700R & Polaris RZR",
				items: ["Yamaha Raptor 700R (1 Hour)", "Polaris RZR 1000cc (30 Minutes)"],
			},
			{
				label: "Riding Duration",
				value: "1 Hour / 30 Mins",
				items: ["1 Hour on Yamaha Raptor 700R", "30 Minutes on Polaris RZR"],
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
			"1-Hour Guided Yamaha Raptor 700R Ride",
			"Round-Trip Dubai Hotel Pickup & Drop-off",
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
		tourType: "Traditional Camel Trek",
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
