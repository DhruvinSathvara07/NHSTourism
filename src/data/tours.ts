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
		tourType: "4x4 Desert Adventure",
		heroImage: "/images/DesertSafari/7.webp",
		videos: [
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872265/1_eelrdz.mp4",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872456/1127_4_az89by.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872459/1127_2_knnhdz.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872463/1127_1_wmpmkp.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872465/1127_zjemux.mov",
			"https://res.cloudinary.com/dpqdendsm/video/upload/v1795872463/1127_3_oqvw9y.mov",
		],
		images: [
			{ src: "/images/DesertSafari/1.webp", alt: "4x4 Land Cruiser dune bashing across Dubai red sand dunes" },
			{ src: "/images/DesertSafari/4.webp", alt: "Desert safari 4x4 adventure in golden Dubai sands" },
			{ src: "/images/DesertSafari/7.webp", alt: "NHS Tourism 4x4 SUV across golden Dubai dunes" },
			{ src: "/images/DesertSafari/8.webp", alt: "Guided 4x4 desert tour in Dubai" },
			{ src: "/images/DesertSafari/14.webp", alt: "4x4 Land Cruiser climbing Dubai red sand dunes" },
			{ src: "/images/DesertSafari/11.webp", alt: "Evening desert safari landscape in Dubai" },
			{ src: "/images/DesertSafari/12.webp", alt: "Dubai desert safari ridge adventure" },
			{ src: "/images/DesertSafari/13.webp", alt: "4x4 desert safari fleet on golden dunes" },
			{ src: "/images/DesertSafari/5.webp", alt: "Desert sunset dunes and camp view in Dubai" },
			{ src: "/images/DesertSafari/6.webp", alt: "Sunset desert safari ridge view in Dubai" },
			{ src: "/images/DesertSafari/9.webp", alt: "Golden hour desert ridge views in Dubai" },
			{ src: "/images/DesertSafari/10.webp", alt: "Arabian desert safari camp experience in Dubai" },
			{ src: "/images/DesertSafari/2.webp", alt: "Dubai red sand dunes 4x4 adventure" },
			{ src: "/images/DesertSafari/3.webp", alt: "Arabian desert safari experience in Dubai" },
		],
		overview: [
			"Rated #1 for Value and Authentic Arabian Hospitality: Experience Dubai’s best all-in-one Desert Safari aboard an air-conditioned 4x4 Land Cruiser driven by an experienced Desert Guide.",
			"We deliver more benefits in one seamless 8-Hour Journey than standard tours: 4x4 Hotel Pickup and Drop-off, Thrilling Red-Dune Bashing, Sandboarding, a Camel Ride, Traditional Camp Welcome, Henna Painting, Live BBQ Dinner, and three iconic Evening Shows (Belly Dance, Fire Show, and Tanura Show).",
		],
		vehicles: [
			{
				id: "shared-safari",
				label: "Shared 4x4 Safari",
				duration: "8 Hours",
				price: 120,
				originalPrice: 150,
				images: [
					{
						src: "/images/DesertSafari/5.webp",
						alt: "4x4 Land Cruiser dune bashing across Dubai red sand dunes",
					},
					{
						src: "/images/DesertSafari/4.webp",
						alt: "Desert safari 4x4 adventure in golden Dubai sands",
					},
					{
						src: "/images/DesertSafari/7.webp",
						alt: "NHS Tourism 4x4 SUV across golden Dubai dunes",
					},
					{
						src: "/images/DesertSafari/6.webp",
						alt: "Sunset desert safari ridge view in Dubai",
					},
					{
						src: "/images/DesertSafari/8.webp",
						alt: "Guided 4x4 desert tour in Dubai",
					},
					{
						src: "/images/DesertSafari/9.webp",
						alt: "Golden hour desert ridge views in Dubai",
					},
					{
						src: "/images/DesertSafari/10.webp",
						alt: "Arabian desert safari camp experience in Dubai",
					},
					{
						src: "/images/DesertSafari/11.webp",
						alt: "Evening desert safari landscape in Dubai",
					},
					{
						src: "/images/DesertSafari/2.webp",
						alt: "Dubai red sand dunes 4x4 adventure",
					},
				],
				overview: [
					"Rated #1 for Value and Authentic Arabian Hospitality: Experience Dubai’s best all-in-one Desert Safari aboard an air-conditioned 4x4 Land Cruiser driven by an experienced Desert Guide.",
					"We deliver more benefits in one seamless 8-Hour Journey than standard tours: 4x4 Hotel Pickup and Drop-off, Thrilling Red-Dune Bashing, Sandboarding, a Camel Ride, Traditional Camp Welcome, Henna Painting, Live BBQ Dinner, and three iconic Evening Shows (Belly Dance, Fire Show, and Tanura Show).",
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
					"Hotel pickup and drop-off in a 4x4 vehicle",
					"Short camel ride around a track",
					"Traditional welcome in camp",
					"Soft drinks, water bottles",
					"Dune bashing",
					"Sand boarding",
					"Henna painting",
					"BBQ dinner",
					"Belly dance",
					"Fire show",
					"Tanura show",
				],
			},
			{
				id: "private-safari",
				label: "Private 4x4 Safari",
				duration: "8 Hours",
				price: 699,
				originalPrice: 699,
				images: [
					{
						src: "/images/DesertSafari/4.webp",
						alt: "Private 4x4 Land Cruiser on golden Dubai desert dunes",
					},
					{
						src: "/images/DesertSafari/5.webp",
						alt: "Private 4x4 dune bashing across Dubai red sands",
					},
					{
						src: "/images/DesertSafari/9.webp",
						alt: "Private desert ridge photo stop in Dubai",
					},
					{
						src: "/images/DesertSafari/10.webp",
						alt: "Desert safari camp in Dubai",
					},
					{
						src: "/images/DesertSafari/11.webp",
						alt: "Scenic desert dune view in Dubai",
					},
				],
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
			"Hotel pickup and drop-off in a 4x4 vehicle",
			"Short camel ride around a track",
			"Traditional welcome in camp",
			"Soft drinks, water bottles",
			"Dune bashing",
			"Sand boarding",
			"Henna painting",
			"BBQ dinner",
			"Belly dance",
			"Fire show",
			"Tanura show",
		],
		excluded: [
			"Quad bike ride (Optional)",
			"Waiter service",
			"Souvenir",
			"Beverage alcohol",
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
			"Rated #1 Dubai Premium Desert Safari for Luxury, Value & Authentic Arabian Hospitality: Experience an unforgettable 8-Hour VIP Desert Adventure with Door-to-Door 4x4 Pick-up & Drop-off, Thrilling Red-Dune Bashing, Sunset Camel Ride, and Optional Sandboarding.",
			"Step into our Premium Top VIP Camp with Luxurious Sitting Areas, Traditional Welcome, Starters & Appetizers after sunset, Live Buffets Until Camp End, Live Veg BBQ and Non-Veg BBQ, Arabic Costume Photography, Unlimited Soft Drinks, Water, Tea & Coffee, plus Belly Dance, Fire Show, Tanura Show, and Additional Shows: Fireworks.",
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
					"Rated #1 Dubai Premium Desert Safari for Luxury, Value & Authentic Arabian Hospitality: Experience an unforgettable 8-Hour VIP Desert Adventure with Door-to-Door 4x4 Pick-up & Drop-off, Thrilling Red-Dune Bashing, Sunset Camel Ride, and Optional Sandboarding.",
					"Step into our Premium Top VIP Camp with Luxurious Sitting Areas, Traditional Welcome, Starters & Appetizers after sunset, Live Buffets Until Camp End, Live Veg BBQ and Non-Veg BBQ, Arabic Costume Photography, Unlimited Soft Drinks, Water, Tea & Coffee, plus Belly Dance, Fire Show, Tanura Show, and Additional Shows: Fireworks.",
				],
				sections: [
					{
						heading: "What Can You Expect from #1 Dubai Premium Desert Safari?",
						paragraphs: [
							"Our #1 Dubai Premium Desert Safari pairs a carefully curated 8-Hour itinerary with the highest comfort standards in the UAE. From punctual Pick-up & Drop-off from your location in an air-conditioned 4x4 Land Cruiser to thrilling Dune Bashing across Dubai’s golden red dunes, every moment is designed for both adventure and relaxation.",
							"At our Premium Top VIP Camp, you are greeted with a Traditional Welcome and escorted to a Luxurious Sitting Area away from crowded standard zones, ensuring uninterrupted views of the stage and desert sky.",
						],
					},
					{
						heading: "Highlight Activities in Your VIP Desert Safari",
						paragraphs: [
							"Key activities include Thrilling Dune Bashing in 4x4 with licensed desert drivers, scenic Sunset Photography stops on towering crests, Optional Sandboarding down soft slopes, and an authentic Camel Ride.",
							"Inside camp, enjoy Henna Painting, Arabic Costume Photography, and four spectacular live performances under the stars: Belly Dance, Fire Show, Tanura Show, and our grand Additional Fireworks Show.",
						],
					},
					{
						heading: "Culinary Delights: Live BBQ Dinner & VIP Buffet Experience",
						paragraphs: [
							"One of the signature highlights of our Dubai Premium Desert Safari is the exquisite dining experience. Start with freshly prepared Starters & Appetizers right after sunset, paired with Unlimited Soft Drinks, Water, Tea & Coffee.",
							"Then indulge in Live Buffets Until Camp End featuring Live Veg BBQ and Non-Veg BBQ grilled to perfection by expert chefs, alongside a Top-Quality Buffet Dinner with fresh salads, Arabic specialties, and traditional desserts.",
						],
					},
					{
						heading: "Benefits of Choosing NHS Tourism’s VIP Package",
						paragraphs: [
							"Unlike standard crowded camps, our VIP Desert Safari gives you priority seating in a Luxurious Sitting Area, extended Live Buffets Until Camp End, top-quality food service, and all four live shows including Fireworks at one transparent price of AED 150 (down from AED 200).",
						],
					},
					{
						heading: "Essential Tips for an Unforgettable Dubai Premium Desert Safari",
						paragraphs: [
							"Wear breathable, comfortable clothing and bring sunglasses and a camera to capture the golden-hour dunes. Stay hydrated with our Unlimited Water and Soft Drinks throughout the 8-Hour journey, and book in advance to lock in your preferred date and VIP seating with instant WhatsApp confirmation.",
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
				heading: "What Can You Expect from #1 Dubai Premium Desert Safari?",
				paragraphs: [
					"Our #1 Dubai Premium Desert Safari pairs a carefully curated 8-Hour itinerary with the highest comfort standards in the UAE. From punctual Pick-up & Drop-off from your location in an air-conditioned 4x4 Land Cruiser to thrilling Dune Bashing across Dubai’s golden red dunes, every moment is designed for both adventure and relaxation.",
					"At our Premium Top VIP Camp, you are greeted with a Traditional Welcome and escorted to a Luxurious Sitting Area away from crowded standard zones, ensuring uninterrupted views of the stage and desert sky.",
				],
			},
			{
				heading: "Highlight Activities in Your VIP Desert Safari",
				paragraphs: [
					"Key activities include Thrilling Dune Bashing in 4x4 with licensed desert drivers, scenic Sunset Photography stops on towering crests, Optional Sandboarding down soft slopes, and an authentic Camel Ride.",
					"Inside camp, enjoy Henna Painting, Arabic Costume Photography, and four spectacular live performances under the stars: Belly Dance, Fire Show, Tanura Show, and our grand Additional Fireworks Show.",
				],
			},
			{
				heading: "Culinary Delights: Live BBQ Dinner & VIP Buffet Experience",
				paragraphs: [
					"One of the signature highlights of our Dubai Premium Desert Safari is the exquisite dining experience. Start with freshly prepared Starters & Appetizers right after sunset, paired with Unlimited Soft Drinks, Water, Tea & Coffee.",
					"Then indulge in Live Buffets Until Camp End featuring Live Veg BBQ and Non-Veg BBQ grilled to perfection by expert chefs, alongside a Top-Quality Buffet Dinner with fresh salads, Arabic specialties, and traditional desserts.",
				],
			},
			{
				heading: "Benefits of Choosing NHS Tourism’s VIP Package",
				paragraphs: [
					"Unlike standard crowded camps, our VIP Desert Safari gives you priority seating in a Luxurious Sitting Area, extended Live Buffets Until Camp End, top-quality food service, and all four live shows including Fireworks at one transparent price of AED 150 (down from AED 200).",
				],
			},
			{
				heading: "Essential Tips for an Unforgettable Dubai Premium Desert Safari",
				paragraphs: [
					"Wear breathable, comfortable clothing and bring sunglasses and a camera to capture the golden-hour dunes. Stay hydrated with our Unlimited Water and Soft Drinks throughout the 8-Hour journey, and book in advance to lock in your preferred date and VIP seating with instant WhatsApp confirmation.",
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
	},
	{
		slug: "buggy-rides",
		title: "Buggy Rides",
		subtitle: "2 Seater & 4 Seater · Self-Drive · Full Safety Gear",
		priceDisplay: "AED 799",
		originalPrice: 900,
		basePrice: 799,
		unit: "buggy",
		duration: "",
		pickup: "Dubai",
		tourType: "Self-Drive Dune Buggy",
		heroImage: "/images/buggyrides/CAN-AM Maverick R/buggyrides1.webp",
		images: [
			{
				src: "/images/buggyrides/CAN-AM Maverick/buggyride1.webp",
				alt: "2 Seater dune buggy in Dubai desert",
			},
			{
				src: "/images/buggyrides/CAN-AM Maverick/buggyride2.webp",
				alt: "2 Seater dune buggy ready on golden sand dunes",
			},
			{
				src: "/images/buggyrides/CAN-AM Maverick/buggyride3.webp",
				alt: "Off-road 2 Seater buggy carving Dubai desert dunes",
			},
			{
				src: "/images/buggyrides/CAN-AM Maverick/buggyride4.webp",
				alt: "2 Seater buggy side view on red desert sand",
			},
		],
		vehicles: [
			{
				id: "2-seater",
				label: "2 Seater",
				duration: "",
				price: 799,
				originalPrice: 900,
				images: [
					{
						src: "/images/buggyrides/CAN-AM Maverick/buggyride1.webp",
						alt: "2 Seater dune buggy in Dubai desert",
					},
					{
						src: "/images/buggyrides/CAN-AM Maverick/buggyride2.webp",
						alt: "2 Seater dune buggy ready on golden sand dunes",
					},
					{
						src: "/images/buggyrides/CAN-AM Maverick/buggyride3.webp",
						alt: "Off-road 2 Seater buggy carving Dubai desert dunes",
					},
					{
						src: "/images/buggyrides/CAN-AM Maverick/buggyride4.webp",
						alt: "2 Seater buggy side view on red desert sand",
					},
				],
				overview: [
					"Experience the thrill of buggy riding in Dubai with a self-drive 2-Seater dune buggy adventure across sweeping red sand dunes.",
					"Whether you’re a beginner or an experienced off-road driver, the 2-Seater buggy delivers agile handling, full safety gear, and an unforgettable private desert trail.",
				],
				sections: [
					{
						heading: "What is a Dune Buggy 2 Seater Experience in Dubai?",
						paragraphs: [
							"Embark on an exhilarating adventure through the Arabian Desert in a 2-Seater dune buggy. Enjoy the freedom of driving your own automatic buggy across open dunes and desert ridges with a dedicated guide guiding the route.",
							"Before departure, our team provides a thorough safety briefing, sanitized helmet, dust goggles, and gloves so you can ride with complete confidence.",
						],
					},
					{
						heading: "Why Choose a Self-Drive Dune Buggy 2 Seater?",
						paragraphs: [
							"Ideal for solo riders or couples, the 2-Seater buggy combines nimble cornering with long-travel desert suspension, letting you conquer steep dunes and pause for scenic photography along the way.",
						],
					},
					{
						heading: "What to Expect from a 2-Seater Tour",
						paragraphs: [
							"Gear up at our desert base, take the wheel across open red dunes, and unwind afterward with chilled refreshments in our air-conditioned lounge.",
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
				duration: "",
				price: 999,
				originalPrice: 1100,
				images: [
					{
						src: "/images/buggyrides/CAN-AM Maverick R/buggyrides1.webp",
						alt: "4 Seater dune buggy in Dubai desert",
					},
					{
						src: "/images/buggyrides/CAN-AM Maverick R/buggyrides4.webp",
						alt: "4 Seater dune buggy on Dubai red sand dunes",
					},
					{
						src: "/images/buggyrides/CAN-AM Maverick R/buggyrides12.webp",
						alt: "4 Seater desert suspension and cockpit view",
					},
					{
						src: "/images/buggyrides/CAN-AM Maverick R/buggyrides13.webp",
						alt: "4 Seater dune buggy desert trail adventure",
					},
				],
				overview: [
					"Share the adrenaline together in our flagship 4-Seater dune buggy, built for families and groups who want pure desert power in one vehicle.",
					"Equipped with 4-point racing harnesses, full roll cage, Fox suspension, and effortless automatic transmission, no driving license is required.",
				],
				sections: [
					{
						heading: "What is a Dune Buggy 4 Seater Experience in Dubai?",
						paragraphs: [
							"Designed for up to four guests in a single high-performance cockpit, the 4-Seater dune buggy lets friends or family experience Dubai’s towering red dunes side-by-side behind one wheel.",
							"Your dedicated desert guide leads you along private, crowd-free trails tailored to your group’s comfort and pace.",
						],
					},
					{
						heading: "Why Choose a Self-Drive Dune Buggy 4 Seater?",
						paragraphs: [
							"With extra torque, wide-stance stability, and spacious bucket seating for four, the 4-Seater delivers flagship comfort and thrilling climbs without splitting up your group across multiple vehicles.",
						],
					},
					{
						heading: "What to Expect from a 4-Seater Tour",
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
			"Experience the thrill of buggy riding in Dubai with a self-drive 2-Seater dune buggy adventure across sweeping red sand dunes.",
			"Whether you’re a beginner or an experienced off-road driver, the 2-Seater buggy delivers agile handling, full safety gear, and an unforgettable private desert trail.",
		],
		sections: [
			{
				heading: "What is a Dune Buggy 2 Seater Experience in Dubai?",
				paragraphs: [
					"Embark on an exhilarating adventure through the Arabian Desert in a 2-Seater dune buggy. Enjoy the freedom of driving your own automatic buggy across open dunes and desert ridges with a dedicated guide guiding the route.",
					"Before departure, our team provides a thorough safety briefing, sanitized helmet, dust goggles, and gloves so you can ride with complete confidence.",
				],
			},
			{
				heading: "Why Choose a Self-Drive Dune Buggy 2 Seater?",
				paragraphs: [
					"Ideal for solo riders or couples, the 2-Seater buggy combines nimble cornering with long-travel desert suspension, letting you conquer steep dunes and pause for scenic photography along the way.",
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
			"Experience #1 Quad Biking in Dubai aboard the legendary Yamaha Raptor 700R for a full 1-Hour Open-Desert Ride, engineered for steep dune climbs, sweeping ridges, and razor-sharp off-road control.",
			"Tailored for both first-time riders and seasoned enthusiasts, every session includes a hands-on safety briefing, sanitized helmet, goggles, gloves, and an expert desert guide.",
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
			"Rated #1 Camel Ride Experience in Dubai Desert Safari — just AED 35 per person for 15 minutes. Embark on an authentic Arabian journey across Dubai’s mesmerizing red sand dunes aboard a gentle, well-cared-for camel led by an experienced Bedouin handler.",
			"Experience the timeless charm of a Dubai camel ride tour as the gentle sway of the camel and serene desert horizons immerse you in rich Emirati heritage. Perfect for families, couples, and solo travelers looking for unforgettable desert photography, morning or sunset views, and seamless add-ons like 4x4 dune bashing, sandboarding, and quad biking.",
		],
		sections: [
			{
				heading: "#1 Camel Ride Tour in Dubai — Authentic Arabian Heritage",
				paragraphs: [
					"Exploring the Arabian desert on a camel offers a unique, elevated perspective of Dubai’s vast golden dunes and breathtaking scenery. As you ride across the tranquil red sands for 15 unforgettable minutes, you connect directly with the region’s nomadic Bedouin history and natural beauty.",
					"Whether you choose a crisp morning camel trek or a golden-hour sunset camel ride in Dubai, the rhythmic pace and peaceful surroundings create a serene atmosphere that stands out as a must-do highlight of any Dubai desert safari.",
				],
			},
			{
				heading: "How to Book the Best Camel Riding Tour in Dubai",
				paragraphs: [
					"Booking the #1 camel riding tour in Dubai starts with transparent pricing, experienced handlers, and flexible scheduling. At AED 35 per person for 15 minutes, NHS Tourism gives you instant confirmation, clear safety briefings, and zero hidden charges.",
					"Want to make the most of your desert adventure? Pair your 15-minute camel ride with thrilling 4x4 dune bashing, sandboarding, or a Bedouin camp dinner, or book it as a standalone desert highlight with optional hotel pickup and drop-off.",
				],
			},
			{
				heading: "What to Expect During Your Dubai Camel Safari",
				paragraphs: [
					"Upon arrival at our traditional desert camp or designated meeting point, our friendly camel handlers greet you with a short briefing on camel riding techniques and safety so first-time riders feel completely comfortable.",
					"Once mounted, enjoy a scenic 15-minute camel trek across the sweeping red dunes with dedicated photo opportunities with the camels, complimentary refreshments (water, Arabic tea, or coffee), and the option to extend your visit with morning sunrise views, falcon interaction, sandboarding, or evening Bedouin camp entertainment.",
				],
			},
			{
				heading: "How to Optimize Your Camel Ride Experience in Dubai",
				paragraphs: [
					"Wear comfortable, breathable clothing, sturdy closed-toe shoes or secure sandals, and sunglasses for your desert ride. Morning camel safaris offer cool temperatures and soft sunrise colors, while late-afternoon rides reward you with dramatic sunset silhouettes across the dunes.",
					"Looking for extra adrenaline? Combine your serene camel trekking session with high-speed quad biking, dune buggy rides, or a 4x4 Dubai desert safari for the ultimate balance of adventure and relaxation.",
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
				label: "Add-On Options",
				value: "Full Safari Upgrades",
				items: [
					"4x4 Dune Bashing & Sandboarding",
					"Bedouin Camp, BBQ & Quad Biking",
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
			"Evening BBQ dinner (available with Desert Safari upgrade)",
			"Gratuities for handlers (optional)",
		],
	},
];
