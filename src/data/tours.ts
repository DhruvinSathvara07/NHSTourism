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
			"Rated #1 for value and authentic Arabian hospitality—experience Dubai’s best all-in-one Desert Safari aboard an air-conditioned 4x4 Land Cruiser driven by a experienced desert guide.",
			"We deliver more benefits in one seamless 8-hour journey than standard tours: 4x4 hotel pickup and drop-off, thrilling red-dune bashing, sandboarding, a short camel ride, traditional camp welcome, henna painting, live BBQ dinner, and three iconic evening shows (Belly Dance, Fire Show, and Tanura).",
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
					"Rated #1 for value and authentic Arabian hospitality—experience Dubai’s best all-in-one Desert Safari aboard an air-conditioned 4x4 Land Cruiser driven by a experienced desert guide.",
					"We deliver more benefits in one seamless 8-hour journey than standard tours: 4x4 hotel pickup and drop-off, thrilling red-dune bashing, sandboarding, a short camel ride, traditional camp welcome, henna painting, live BBQ dinner, and three iconic evening shows (Belly Dance, Fire Show, and Tanura).",
				],
				sections: [
					{
						heading: "What Makes Our Dubai Desert Safari Experience #1",
						paragraphs: [
							"Your journey begins in a spacious, climate-controlled 4x4 Land Cruiser heading straight into Dubai’s iconic red sand dunes. Our experienced desert guides adjust tire pressure for deep-sand grip before taking you on an adrenaline-filled dune bashing session across towering crests and golden bowls.",
							"We pause on scenic high-dune ridges for unforgettable sunset photography and sandboarding before welcoming you into our traditional Arabian desert camp—complete with Arabic hospitality, chilled soft drinks, water bottles, henna painting, and a short camel ride around the track.",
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
					"Rated #1 for private families and groups—reserve an exclusive 4x4 Land Cruiser for up to 6 guests with full access to our 8-hour Dubai Desert Safari, BBQ dinner, and live evening shows.",
					"Enjoy custom-paced dune bashing, unhurried sunset photo stops, sandboarding, camel ride, henna painting, and authentic camp hospitality in total privacy.",
				],
				sections: [
					{
						heading: "What Makes Our Private 4x4 Safari #1",
						paragraphs: [
							"Travel exclusively with your own family or friends in a private air-conditioned 4x4 Land Cruiser. Your dedicated guide customizes the dune bashing intensity—gentle and smooth for kids or thrilling for adventure seekers.",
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
					"Your journey begins in a spacious, climate-controlled 4x4 Land Cruiser heading straight into Dubai’s iconic red sand dunes. Our experienced desert guides adjust tire pressure for deep-sand grip before taking you on an adrenaline-filled dune bashing session across towering crests and golden bowls.",
					"We pause on scenic high-dune ridges for unforgettable sunset photography and sandboarding before welcoming you into our traditional Arabian desert camp—complete with Arabic hospitality, chilled soft drinks, water bottles, henna painting, and a short camel ride around the track.",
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
		subtitle: "Sunset Dune Drive · VIP Majlis Camp · Live BBQ · Evening Shows",
		priceDisplay: "AED 150",
		basePrice: 150,
		unit: "person",
		duration: "6 Hours",
		pickup: "Dubai Hotel Pickup",
		tourType: "Luxury Evening Safari",
		heroImage: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.05 AM.webp",
		images: [
			{
				src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.05 AM.webp",
				alt: "4x4 Land Cruiser carving golden sand dunes at sunset",
			},
			{
				src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.07 AM.webp",
				alt: "Luxury Arabian desert camp with lantern-lit majlis seating",
			},
			{
				src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.10 AM.webp",
				alt: "Evening desert safari dining and entertainment setup",
			},
		],
		overview: [
			"Watch the Arabian desert transform at golden hour before unwinding at our curated luxury desert camp with VIP majlis seating.",
			"Enjoy smooth 4x4 dune bashing, sunset photography on high red dunes, Arabic coffee and dates, a freshly grilled live BBQ buffet dinner, and traditional evening performances under the stars.",
		],
		vehicles: [
			{
				id: "premium-shared-6h",
				label: "Premium VIP Camp (6 Hours)",
				duration: "6 Hours",
				price: 150,
				originalPrice: 150,
				images: [
					{
						src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.05 AM.webp",
						alt: "4x4 Land Cruiser carving golden sand dunes at sunset",
					},
					{
						src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.07 AM.webp",
						alt: "Luxury Arabian desert camp with lantern-lit majlis seating",
					},
					{
						src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.10 AM.webp",
						alt: "Evening desert safari dining and entertainment setup",
					},
				],
				overview: [
					"Watch the Arabian desert transform at golden hour before unwinding at our curated luxury desert camp with VIP majlis seating.",
					"Enjoy smooth 4x4 dune bashing, sunset photography on high red dunes, Arabic coffee and dates, a freshly grilled live BBQ buffet dinner, and traditional evening performances under the stars.",
				],
				sections: [
					{
						heading: "Sunset Dunes & VIP Arabian Camp",
						paragraphs: [
							"Timed for the coolest, most photogenic hours of the day, the Premium Desert Safari pairs exhilarating 4x4 dune driving with a relaxed evening at our boutique desert camp.",
							"Upon arrival at camp, you’re welcomed with traditional Gahwa (Arabic coffee), dates, and cold refreshments before enjoying henna art and unobstructed views of the desert sunset.",
						],
					},
					{
						heading: "Live BBQ Dinner & Evening Shows",
						paragraphs: [
							"Savor a freshly prepared BBQ buffet featuring grilled meats, vegetarian specialties, fresh salads, and Arabian desserts—served in comfortable VIP majlis seating alongside live Tanoura, fire, and cultural performances.",
						],
					},
					{
						heading: "What to Expect from Your Evening Safari",
						paragraphs: [
							"Includes door-to-door Dubai transfers in a 4x4 Land Cruiser, high-dune sunset photography, camp hospitality, live shows, and comfortable return drop-off around 9:00 PM.",
						],
					},
				],
				included: [
					"Door-to-door Dubai hotel pickup & drop-off",
					"Sunset 4x4 dune bashing & high-dune photo stop",
					"Welcome Arabic coffee (Gahwa), dates & refreshments",
					"Henna painting & sunset desert camp",
					"Live BBQ dinner buffet & traditional desert shows",
				],
			},
			{
				id: "premium-private-6h",
				label: "Private VIP 4x4 & Camp (6 Hours)",
				duration: "6 Hours",
				price: 850,
				originalPrice: 850,
				images: [
					{
						src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.07 AM.webp",
						alt: "Private luxury Arabian desert camp at sunset",
					},
					{
						src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.05 AM.webp",
						alt: "Private 4x4 Land Cruiser on red sand dunes",
					},
					{
						src: "/images/PremiumDesert Safari/WhatsApp Image 2026-11-27 at 1.55.10 AM (1).webp",
						alt: "VIP majlis dining under the desert stars",
					},
				],
				overview: [
					"Upgrade to a private 4x4 Land Cruiser for up to 6 guests with reserved VIP majlis seating at our luxury evening desert camp.",
					"Ideal for families and private groups looking for personalized dune bashing, sunset views, and table-served hospitality.",
				],
				sections: [
					{
						heading: "Private Sunset Drive & Reserved VIP Lounge",
						paragraphs: [
							"Travel exclusively with your group in a private Land Cruiser, then step straight into reserved VIP majlis seating with table service for starters, Gahwa, and dates.",
						],
					},
					{
						heading: "Live BBQ & Cultural Performances",
						paragraphs: [
							"Enjoy priority access to the live BBQ buffet alongside front-row views of traditional Tanoura, fire show, and Arabian evening entertainment.",
						],
					},
					{
						heading: "Seamless Door-to-Door Transfers",
						paragraphs: [
							"Your private driver handles pickup and drop-off from any Dubai hotel, residence, or cruise terminal at your convenience.",
						],
					},
				],
				included: [
					"Private 4x4 Land Cruiser (up to 6 guests)",
					"Reserved VIP majlis seating & table service",
					"Sunset dune bashing & high-dune photo stop",
					"Henna painting & sunset desert camp",
					"Live BBQ dinner buffet & evening shows",
				],
			},
		],
		sections: [
			{
				heading: "Sunset Dunes & VIP Arabian Camp",
				paragraphs: [
					"Timed for the coolest, most photogenic hours of the day, the Premium Desert Safari pairs exhilarating 4x4 dune driving with a relaxed evening at our boutique desert camp.",
					"Upon arrival at camp, you’re welcomed with traditional Gahwa (Arabic coffee), dates, and cold refreshments before enjoying henna art and unobstructed views of the desert sunset.",
				],
			},
			{
				heading: "Live BBQ Dinner & Evening Shows",
				paragraphs: [
					"Savor a freshly prepared BBQ buffet featuring grilled meats, vegetarian specialties, fresh salads, and Arabian desserts—served in comfortable VIP majlis seating alongside live Tanoura, fire, and cultural performances.",
				],
			},
			{
				heading: "What to Expect from Your Evening Safari",
				paragraphs: [
					"Includes door-to-door Dubai transfers in a 4x4 Land Cruiser, high-dune sunset photography, camp hospitality, live shows, and comfortable return drop-off around 9:00 PM.",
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
				value: "6 Hours",
				items: ["6 Hours", "Golden-hour departure to evening return"],
			},
			{
				label: "Dune & Sunset",
				value: "Sunset Dune Drive",
				items: ["Sunset 4x4 dune bashing", "High-dune golden hour photography"],
			},
			{
				label: "Camp & Dining",
				value: "VIP Majlis & BBQ",
				items: ["VIP majlis seating", "Arabic coffee (Gahwa) & dates", "Live BBQ buffet (Veg & Non-Veg)"],
			},
			{
				label: "Entertainment",
				value: "Evening Shows",
				items: ["Tanoura Show", "Fire Show", "Henna painting"],
			},
		],
		included: [
			"Door-to-door Dubai hotel pickup & drop-off",
			"Sunset 4x4 dune bashing & high-dune photo stop",
			"Welcome Arabic coffee (Gahwa), dates & refreshments",
			"Henna painting & sunset desert camp",
			"Live BBQ dinner buffet & traditional desert shows",
		],
		excluded: [
			"Personal travel and accident insurance",
			"Alcoholic beverages or premium shisha table service",
			"Gratuities for the guide (optional)",
		],
	},
	{
		slug: "buggy-rides",
		title: "Buggy Rides",
		subtitle: "2 Seater & 4 Seater · Self-Drive · Full Safety Gear",
		priceDisplay: "AED 799",
		originalPrice: 850,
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
				originalPrice: 850,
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
							"Ideal for solo riders or couples, the 2-Seater buggy combines nimble cornering with long-travel desert suspension—letting you conquer steep dunes and pause for scenic photography along the way.",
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
					"Share the adrenaline together in our flagship 4-Seater dune buggy—built for families and groups who want pure desert power in one vehicle.",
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
					"Ideal for solo riders or couples, the 2-Seater buggy combines nimble cornering with long-travel desert suspension—letting you conquer steep dunes and pause for scenic photography along the way.",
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
		subtitle: "Yamaha Raptor 700R · Open Dunes · Safety Gear · Guided Trail",
		priceDisplay: "AED 700",
		basePrice: 700,
		unit: "rider",
		duration: "60 Mins Ride",
		pickup: "Dubai Hotel Pickup",
		tourType: "Sport Quad Adventure",
		heroImage: "/images/quadbiking/Raptor 700 R/WhatsApp Image 2026-11-26 at 3.04.20 AM.webp",
		images: [
			{
				src: "/images/quadbiking/Raptor 700 R/WhatsApp Image 2026-11-26 at 3.04.20 AM.webp",
				alt: "Yamaha Raptor 700R sport quad bike on Dubai dunes",
			},
			{
				src: "/images/quadbiking/Raptor 700 R/WhatsApp Image 2026-11-26 at 3.04.20 AM (1).webp",
				alt: "Rider tearing across open red sand dunes on Raptor 700R",
			},
			{
				src: "/images/quadbiking/Raptor 700 R/WhatsApp Image 2026-11-26 at 3.04.20 AM (3).webp",
				alt: "Fleet of Yamaha Raptor 700R quads ready in Dubai desert",
			},
		],
		overview: [
			"Feel pure desert adrenaline on a Yamaha Raptor 700R, engineered for steep climbs, sweeping dune ridges, and responsive off-road handling.",
			"Tailored for both first-time riders and experienced enthusiasts, every session begins with a hands-on orientation and safety briefing from our desert guides before heading into the open sands.",
		],
		vehicles: [
			{
				id: "raptor-700r-60m",
				label: "Yamaha Raptor 700R (60 Mins)",
				duration: "60 Mins",
				price: 700,
				originalPrice: 700,
				images: [
					{
						src: "/images/quadbiking/Raptor 700 R/WhatsApp Image 2026-11-26 at 3.04.20 AM.webp",
						alt: "Yamaha Raptor 700R sport quad bike on Dubai dunes",
					},
					{
						src: "/images/quadbiking/Raptor 700 R/WhatsApp Image 2026-11-26 at 3.04.20 AM (1).webp",
						alt: "Rider tearing across open red sand dunes on Raptor 700R",
					},
					{
						src: "/images/quadbiking/Raptor 700 R/WhatsApp Image 2026-11-26 at 3.04.20 AM (3).webp",
						alt: "Fleet of Yamaha Raptor 700R quads ready in Dubai desert",
					},
				],
				overview: [
					"Feel pure desert adrenaline on a Yamaha Raptor 700R, engineered for steep climbs, sweeping dune ridges, and responsive off-road handling.",
					"Tailored for both first-time riders and experienced enthusiasts, every session begins with a hands-on orientation and safety briefing from our desert guides before heading into the open sands.",
				],
				sections: [
					{
						heading: "Yamaha Raptor 700R Open-Dune Performance",
						paragraphs: [
							"The Raptor 700R delivers crisp torque and agile balance across soft desert sand. Our guides inspect every machine before your ride and guide you along scenic open-desert loops with plenty of room to climb and carve.",
							"Halfway through the session, we pause at a high dune ridge for chilled water and sunset or morning desert photography.",
						],
					},
					{
						heading: "Guided Routes for Beginners & Pros",
						paragraphs: [
							"New riders start on wide, forgiving sand flats to build confidence before tackling larger dunes, while experienced riders can opt for a faster-paced ridge route—all with full helmet, goggles, and guide escort included.",
						],
					},
					{
						heading: "What to Expect on Your Quad Biking Tour",
						paragraphs: [
							"Includes Dubai hotel pickup and drop-off, sanitized protective gear, a 60-minute guided ride across open red dunes, and chilled refreshments.",
						],
					},
				],
				included: [
					"Round-trip Dubai hotel pickup & drop-off",
					"1-hour guided Yamaha Raptor 700R ride",
					"Sanitized helmet, goggles & protective gloves",
					"Hands-on safety briefing before departure",
					"Chilled bottled water & desert photo stops",
				],
			},
			{
				id: "polaris-rzr-60m",
				label: "Polaris RZR 1000cc (60 Mins)",
				duration: "60 Mins",
				price: 700,
				originalPrice: 700,
				images: [
					{
						src: "/images/quadbiking/PolarisRZR/75b28318-8637-475d-940a-8f5f5af1d017.webp",
						alt: "Polaris RZR 1000cc off-road ride in Dubai desert",
					},
					{
						src: "/images/quadbiking/PolarisRZR/b23645df-d586-47ef-8710-85760bb18ba7.webp",
						alt: "Polaris RZR parked overlooking Dubai sand dunes",
					},
					{
						src: "/images/quadbiking/Raptor 700 R/WhatsApp Image 2026-11-26 at 3.04.20 AM (2).webp",
						alt: "Open red sand dunes in Dubai desert",
					},
				],
				overview: [
					"Prefer a roll-cage off-road trail? Experience our Polaris RZR 1000cc across 60 minutes of open desert ridges with a dedicated guide.",
					"Equipped with bucket seats, 4-point harnesses, and automatic transmission for effortless dune handling.",
				],
				sections: [
					{
						heading: "Polaris RZR 1000cc Trail Experience",
						paragraphs: [
							"Carve through sweeping desert valleys and high dune crests in a responsive 1000cc Polaris RZR guided by our experienced desert guides.",
						],
					},
					{
						heading: "Safety Gear & Briefing Included",
						paragraphs: [
							"Every ride includes sanitized helmets, dust goggles, gloves, and a full safety orientation before heading out onto the dunes.",
						],
					},
					{
						heading: "What to Expect",
						paragraphs: [
							"Enjoy Dubai hotel transfers, 60 minutes of guided off-road driving, ridge photo stops, and chilled bottled water.",
						],
					},
				],
				included: [
					"Round-trip Dubai hotel pickup & drop-off",
					"1-hour guided Polaris RZR 1000cc ride",
					"Sanitized helmet, goggles & protective gloves",
					"Hands-on safety briefing before departure",
					"Chilled bottled water & desert photo stops",
				],
			},
		],
		sections: [
			{
				heading: "Yamaha Raptor 700R Open-Dune Performance",
				paragraphs: [
					"The Raptor 700R delivers crisp torque and agile balance across soft desert sand. Our guides inspect every machine before your ride and guide you along scenic open-desert loops with plenty of room to climb and carve.",
					"Halfway through the session, we pause at a high dune ridge for chilled water and sunset or morning desert photography.",
				],
			},
			{
				heading: "Guided Routes for Beginners & Pros",
				paragraphs: [
					"New riders start on wide, forgiving sand flats to build confidence before tackling larger dunes, while experienced riders can opt for a faster-paced ridge route—all with full helmet, goggles, and guide escort included.",
				],
			},
			{
				heading: "What to Expect on Your Quad Biking Tour",
				paragraphs: [
					"Includes Dubai hotel pickup and drop-off, sanitized protective gear, a 60-minute guided ride across open red dunes, and chilled refreshments.",
				],
			},
		],
		highlights: [
			{
				label: "Machine",
				value: "Sport Quad & Off-Road",
				items: ["Yamaha Raptor 700R Sport Quad", "Polaris RZR 1000cc option"],
			},
			{
				label: "Riding Duration",
				value: "60 Minutes",
				items: ["60 minutes open desert trail", "Morning, afternoon & sunset slots"],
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
			"Round-trip Dubai hotel pickup & drop-off",
			"1-hour guided Yamaha Raptor 700R ride",
			"Sanitized helmet, goggles & protective gloves",
			"Hands-on safety briefing before departure",
			"Chilled bottled water & desert photo stops",
		],
		excluded: [
			"Personal travel and accident insurance",
			"Meals beyond provided chilled refreshments",
			"Gratuities for the guide (optional)",
		],
	},
];
