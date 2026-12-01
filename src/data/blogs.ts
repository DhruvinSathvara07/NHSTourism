export interface BlogPost {
	slug: string;
	title: string;
	excerpt: string;
	category: "Desert Safari" | "Buggy & Quad" | "Travel Tips";
	readTime: string;
	date: string;
	image: string;
	alt: string;
	featured?: boolean;
	tourHref: string;
	tourLabel: string;
	sections: {
		heading: string;
		paragraphs: string[];
	}[];
}

export const blogPosts: BlogPost[] = [
	{
		slug: "best-time-for-dubai-desert-safari",
		title: "Best Time of Year & Day for a Dubai Desert Safari",
		excerpt:
			"From crisp November–March evenings to golden-hour sunset slots, here is how to pick the ideal season and departure time for your desert trip.",
		category: "Travel Tips",
		readTime: "4 min read",
		date: "November 2026",
		image: "/images/blogs/best-time-desert-safari.jpg",
		alt: "4x4 Land Cruiser on golden Dubai desert dunes at sunset",
		featured: true,
		tourHref: "/tours/desert-safari",
		tourLabel: "Explore Desert Safari",
		sections: [
			{
				heading: "Cooler Months: November to March",
				paragraphs: [
					"Between November and March, daytime temperatures in Dubai sit comfortably around 22°C to 28°C, and desert evenings cool down nicely under clear skies. This is peak season for evening desert safaris, open-air BBQ dinners, and longer buggy or quad sessions.",
					"If you are traveling during these months, booking your slot a few days ahead ensures you get your preferred 4x4 hotel pickup window.",
				],
			},
			{
				heading: "Morning vs. Sunset Departures",
				paragraphs: [
					"Morning slots (around 8:00 AM – 9:00 AM) are ideal if you want cooler sand, softer morning light, and fewer convoys on the Lahbab red dunes—especially for self-drive Can-Am buggy rides and Yamaha Raptor 700R quad biking.",
					"Sunset and evening safaris (afternoon pickup) give you dramatic golden-hour ridge photography followed by camel rides, henna painting, live BBQ dinner, and Belly Dance, Fire, and Tanura shows at camp.",
				],
			},
		],
	},
	{
		slug: "desert-safari-vs-premium-desert-safari",
		title: "Desert Safari vs. Premium Desert Safari: Which Should You Book?",
		excerpt:
			"Compare our AED 120 all-in-one Desert Safari with our AED 150 VIP Premium camp experience—seating, live buffets, fireworks, and inclusions.",
		category: "Desert Safari",
		readTime: "5 min read",
		date: "November 2026",
		image: "/images/PremiumDesert Safari/5.webp",
		alt: "VIP Arabian desert camp seating and evening lighting in Dubai",
		tourHref: "/tours/premium-desert-safari",
		tourLabel: "Explore Premium Safari",
		sections: [
			{
				heading: "What Both Safaris Share",
				paragraphs: [
					"Both tours include door-to-door 4x4 Land Cruiser hotel pickup and drop-off in Dubai, thrilling red-dune bashing with experienced guides, sandboarding, a camel ride, henna painting, and the three signature evening shows: Belly Dance, Fire Show, and Tanura Show.",
				],
			},
			{
				heading: "When to Choose Premium VIP",
				paragraphs: [
					"Upgrade to the Premium Desert Safari if you want luxurious VIP Majlis seating, starters and appetizers served after sunset, live veg & non-veg BBQ buffets open until camp end, Arabic costume photography, unlimited tea/coffee/refreshments, and fireworks.",
				],
			},
		],
	},
	{
		slug: "first-timers-guide-dune-buggy-dubai",
		title: "First-Timer’s Guide to Driving a Dune Buggy in Dubai",
		excerpt:
			"No driving license required—everything you need to know about 2-seater vs. 4-seater Can-Am Maverick R buggies, safety gear, and dune etiquette.",
		category: "Buggy & Quad",
		readTime: "4 min read",
		date: "November 2026",
		image: "/images/buggyrides/CAN-AM Maverick R/buggyrides1.webp",
		alt: "Can-Am Maverick R dune buggy carving across Dubai sand dunes",
		tourHref: "/tours/buggy-rides",
		tourLabel: "Explore Buggy Rides",
		sections: [
			{
				heading: "No Driving License Needed",
				paragraphs: [
					"You do not need a driving license to drive a dune buggy or quad bike in the open desert with NHS Tourism. Riders aged 12+ receive a full safety briefing from our desert marshals before heading out.",
				],
			},
			{
				heading: "2-Seater vs. 4-Seater Buggies",
				paragraphs: [
					"Our 2-seater Can-Am Maverick is perfect for couples or solo-plus-guide thrills, while the 4-seater lets families and friend groups share the same vehicle across the red-sand bowls. Every buggy is equipped with full roll cages, four-point harnesses, and comes with sanitized helmets, goggles, and gloves.",
				],
			},
		],
	},
	{
		slug: "yamaha-raptor-700r-vs-polaris-rzr",
		title: "Yamaha Raptor 700R vs. Polaris RZR 1000cc: Choosing Your Ride",
		excerpt:
			"Should you pick the agile 1-hour Raptor 700R quad bike or the 30-minute Polaris RZR 1000cc? Here is how they feel on Dubai’s red dunes.",
		category: "Buggy & Quad",
		readTime: "3 min read",
		date: "October 2026",
		image: "/images/quadbiking/Raptor 700 R/1.webp",
		alt: "Yamaha Raptor 700R quad bike lineup in Dubai desert",
		tourHref: "/tours/quad-biking",
		tourLabel: "Explore Quad Biking",
		sections: [
			{
				heading: "Yamaha Raptor 700R (1 Hour)",
				paragraphs: [
					"The Raptor 700R is a true sport quad for riders who want direct handlebar control, nimble cornering, and a full 60 minutes across wide-open Lahbab dunes.",
				],
			},
			{
				heading: "Polaris RZR (30 Minutes)",
				paragraphs: [
					"If you prefer seated side-by-side stability with steering-wheel control and roll-cage protection, the Polaris RZR 1000cc delivers punchy acceleration over steep dune crests in a focused 30-minute session.",
				],
			},
		],
	},
	{
		slug: "what-to-wear-dubai-desert-safari",
		title: "What to Wear & Pack for a Dubai Desert Safari",
		excerpt:
			"Simple outfit, footwear, and camera tips so you stay comfortable from afternoon dune bashing through breezy desert nights.",
		category: "Travel Tips",
		readTime: "3 min read",
		date: "October 2026",
		image: "/images/DesertSafari/15.webp",
		alt: "Sandboarding down golden Dubai desert dunes",
		tourHref: "/tours/desert-safari",
		tourLabel: "Book Desert Safari",
		sections: [
			{
				heading: "Dress Light, Bring One Layer",
				paragraphs: [
					"Wear breathable cotton or linen during the day, and pack a light jacket or cardigan for winter evenings (November–March) when desert temperatures drop after sunset.",
				],
			},
			{
				heading: "Footwear & Essentials",
				paragraphs: [
					"Sandals or easy slip-on shoes are best for walking on soft sand and kicking off for sandboarding. For buggy and quad rides, closed-toe sneakers are recommended. Don’t forget sunglasses, sunscreen, and a fully charged phone for sunset ridge photos.",
				],
			},
		],
	},
	{
		slug: "camel-ride-dubai-what-to-expect",
		title: "Camel Ride in Dubai: What to Expect on a 15-Minute Red-Dune Trek",
		excerpt:
			"Why our AED 35 guided camel ride is a favorite for families, kids, and first-time visitors looking for classic Arabian desert photos.",
		category: "Desert Safari",
		readTime: "3 min read",
		date: "October 2026",
		image: "/images/Camelride/3.webp",
		alt: "Guided camel caravan across Dubai red sand dunes",
		tourHref: "/tours/camel-ride",
		tourLabel: "Explore Camel Ride",
		sections: [
			{
				heading: "Gentle Pace for All Ages",
				paragraphs: [
					"Led by experienced handlers, our 15-minute camel trek moves at a calm, steady pace across scenic red dunes—making it comfortable for children, parents, and solo travelers alike.",
				],
			},
			{
				heading: "Golden-Hour Photo Stops",
				paragraphs: [
					"Your handler pauses at open dune ridges so you can capture timeless Arabian desert photos before returning to camp hospitality.",
				],
			},
		],
	},
];
