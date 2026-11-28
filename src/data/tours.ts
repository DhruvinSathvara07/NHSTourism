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
		subtitle: "4x4 Dune Bashing · Sunset Views · Desert Camp",
		priceDisplay: "AED 120",
		originalPrice: 150,
		basePrice: 120,
		unit: "person",
		duration: "8 Hours",
		pickup: "Dubai",
		tourType: "4x4 Desert Adventure",
		heroImage: "/images/DesertSafari/7.webp",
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
		],
		overview: [
			"Experience the thrill of Dubai’s red sand dunes aboard an air-conditioned 4x4 Land Cruiser driven by a licensed desert marshal.",
			"Enjoy exhilarating dune bashing across sweeping red sands, scenic ridge photo stops, and authentic desert hospitality.",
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
				],
				overview: [
					"Experience the thrill of Dubai’s red sand dunes aboard an air-conditioned 4x4 Land Cruiser driven by a licensed desert marshal.",
					"Enjoy exhilarating dune bashing across sweeping red sands, scenic ridge photo stops, and authentic desert hospitality.",
				],
				sections: [
					{
						heading: "What is a Desert Safari Experience in Dubai?",
						paragraphs: [
							"Venture into the sweeping red dunes of the Lahbab desert aboard a spacious 4x4 Land Cruiser. Your marshal adjusts tire pressure for deep sand traction before taking you on an exciting dune bashing session across towering ridges and open desert bowls.",
							"Between dune runs, we pause at elevated desert overlooks so you can capture panoramic photos across the open red dunes.",
						],
					},
					{
						heading: "Why Choose NHS Tourism Desert Safari?",
						paragraphs: [
							"Every 4x4 Land Cruiser in our fleet is maintained to strict safety standards with roll-bar protection, air conditioning, and licensed desert drivers who tailor the pace to your comfort—ideal for families, couples, and first-time visitors.",
							"Our desert guides know the finest dune routes away from crowded convoys, giving you clear horizons and unhurried time to soak in the Arabian Desert landscape.",
						],
					},
					{
						heading: "What to Expect During Your 8-Hour Adventure",
						paragraphs: [
							"From high-energy 4x4 dune climbs to relaxing with chilled refreshments and evening desert camp hospitality, this full-length experience lets you enjoy every highlight of Dubai’s desert at an easy, memorable pace.",
						],
					},
				],
				included: [
					"4x4 red dune bashing with licensed marshal",
					"Panoramic desert ridge photo stops",
					"Desert camp hospitality & refreshments",
					"Chilled bottled water & soft drinks",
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
					"Enjoy an exclusive private 4x4 Land Cruiser reserved solely for your family or group—with flexible dune pace, dedicated photo stops, and complete privacy.",
					"Perfect for couples, families with children, or small groups seeking an unhurried, personalized escape across Dubai’s red sand dunes.",
				],
				sections: [
					{
						heading: "Exclusive Private 4x4 Desert Experience",
						paragraphs: [
							"Travel exclusively with your own group in a private air-conditioned Land Cruiser. Your dedicated marshal customizes the dune bashing intensity—gentle and scenic for families or thrilling for adventure seekers.",
						],
					},
					{
						heading: "Why Book a Private 4x4 Safari?",
						paragraphs: [
							"No waiting for other guests, unhurried desert ridge photo stops, and complete flexibility on routes and stops throughout your 8-hour desert escape.",
						],
					},
					{
						heading: "What to Expect on a Private Tour",
						paragraphs: [
							"Includes up to 6 guests in one private 4x4 vehicle, chilled bottled water, soft drinks, and desert camp access.",
						],
					},
				],
				included: [
					"Private 4x4 Land Cruiser (up to 6 guests)",
					"Custom-paced 4x4 red dune bashing",
					"Panoramic desert ridge photo stops",
					"Desert camp hospitality & refreshments",
					"Chilled bottled water & soft drinks",
				],
			},
		],
		sections: [
			{
				heading: "What is a Desert Safari Experience in Dubai?",
				paragraphs: [
					"Venture into the sweeping red dunes of the Lahbab desert aboard a spacious 4x4 Land Cruiser. Your marshal adjusts tire pressure for deep sand traction before taking you on an exciting dune bashing session across towering ridges and open desert bowls.",
					"Between dune runs, we pause at elevated desert overlooks so you can capture panoramic photos across the open red dunes.",
				],
			},
			{
				heading: "Why Choose NHS Tourism Desert Safari?",
				paragraphs: [
					"Every 4x4 Land Cruiser in our fleet is maintained to strict safety standards with roll-bar protection, air conditioning, and licensed desert drivers who tailor the pace to your comfort—ideal for families, couples, and first-time visitors.",
					"Our desert guides know the finest dune routes away from crowded convoys, giving you clear horizons and unhurried time to soak in the Arabian Desert landscape.",
				],
			},
			{
				heading: "What to Expect During Your 8-Hour Adventure",
				paragraphs: [
					"From high-energy 4x4 dune climbs to relaxing with chilled refreshments and evening desert camp hospitality, this full-length experience lets you enjoy every highlight of Dubai’s desert at an easy, memorable pace.",
				],
			},
		],
		highlights: [
			{ label: "Vehicle", value: "Air-conditioned 4x4 Land Cruiser" },
			{ label: "Duration", value: "8 Hours" },
			{ label: "Activities", value: "4x4 dune bashing & desert camp" },
			{ label: "Experience", value: "Shared or private 4x4 options" },
		],
		included: [
			"4x4 red dune bashing with licensed marshal",
			"Panoramic desert ridge photo stops",
			"Desert camp hospitality & refreshments",
			"Chilled bottled water & soft drinks",
		],
		excluded: [
			"Personal travel and accident insurance",
			"Quad biking or dune buggy add-ons",
			"Gratuities for the driver (optional)",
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
			{ label: "Vehicle", value: "Luxury 4x4 Land Cruiser" },
			{ label: "Duration", value: "Approx. 6 hours (afternoon to evening)" },
			{ label: "Dining", value: "Live BBQ buffet (veg & non-veg) + Arabic sweets" },
			{ label: "Camp", value: "VIP majlis seating & evening live shows" },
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
							"Embark on an exhilarating adventure through the Arabian Desert in a 2-Seater dune buggy. Enjoy the freedom of driving your own automatic buggy across open dunes and desert ridges with a dedicated marshal guiding the route.",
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
					"Professional marshal & lead desert guide",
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
							"Your dedicated desert marshal leads you along private, crowd-free trails tailored to your group’s comfort and pace.",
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
					"Professional marshal & lead desert guide",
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
					"Embark on an exhilarating adventure through the Arabian Desert in a 2-Seater dune buggy. Enjoy the freedom of driving your own automatic buggy across open dunes and desert ridges with a dedicated marshal guiding the route.",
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
			{ label: "Seating", value: "2 Seater or 4 Seater Buggy" },
			{ label: "License", value: "No driving license required (12+)" },
			{ label: "Safety", value: "Roll cage, 4-point harness & protective gear" },
			{ label: "Activities", value: "Private dune trail & scenic photo stops" },
		],
		included: [
			"2-seater dune buggy rental",
			"Professional marshal & lead desert guide",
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
			"Tailored for both first-time riders and experienced enthusiasts, every session begins with a hands-on orientation and safety briefing from our desert marshals before heading into the open sands.",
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
					"Tailored for both first-time riders and experienced enthusiasts, every session begins with a hands-on orientation and safety briefing from our desert marshals before heading into the open sands.",
				],
				sections: [
					{
						heading: "Yamaha Raptor 700R Open-Dune Performance",
						paragraphs: [
							"The Raptor 700R delivers crisp torque and agile balance across soft desert sand. Our marshals inspect every machine before your ride and guide you along scenic open-desert loops with plenty of room to climb and carve.",
							"Halfway through the session, we pause at a high dune ridge for chilled water and sunset or morning desert photography.",
						],
					},
					{
						heading: "Guided Routes for Beginners & Pros",
						paragraphs: [
							"New riders start on wide, forgiving sand flats to build confidence before tackling larger dunes, while experienced riders can opt for a faster-paced ridge route—all with full helmet, goggles, and marshal escort included.",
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
					"Prefer a roll-cage off-road trail? Experience our Polaris RZR 1000cc across 60 minutes of open desert ridges with a dedicated marshal.",
					"Equipped with bucket seats, 4-point harnesses, and automatic transmission for effortless dune handling.",
				],
				sections: [
					{
						heading: "Polaris RZR 1000cc Trail Experience",
						paragraphs: [
							"Carve through sweeping desert valleys and high dune crests in a responsive 1000cc Polaris RZR guided by our experienced desert marshals.",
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
					"The Raptor 700R delivers crisp torque and agile balance across soft desert sand. Our marshals inspect every machine before your ride and guide you along scenic open-desert loops with plenty of room to climb and carve.",
					"Halfway through the session, we pause at a high dune ridge for chilled water and sunset or morning desert photography.",
				],
			},
			{
				heading: "Guided Routes for Beginners & Pros",
				paragraphs: [
					"New riders start on wide, forgiving sand flats to build confidence before tackling larger dunes, while experienced riders can opt for a faster-paced ridge route—all with full helmet, goggles, and marshal escort included.",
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
			{ label: "Machine", value: "Yamaha Raptor 700R Sport Quad" },
			{ label: "Riding Duration", value: "60 minutes open desert trail" },
			{ label: "Skill Level", value: "Beginner-friendly & pro routes" },
			{ label: "Safety", value: "Full protective gear & marshal escort" },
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
