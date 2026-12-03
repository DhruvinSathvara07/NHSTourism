import type { APIRoute } from "astro";
import { toursData } from "../data/tours";
import { blogPosts } from "../data/blogs";
import { SITE_URL } from "../utils/seo";

interface SitemapEntry {
	loc: string;
	priority: string;
	changefreq: string;
}

export const GET: APIRoute = () => {
	const entries: SitemapEntry[] = [
		{ loc: "/", priority: "1.0", changefreq: "weekly" },
		{ loc: "/about/", priority: "0.8", changefreq: "monthly" },
		{ loc: "/blogs/", priority: "0.8", changefreq: "weekly" },
		{ loc: "/contact/", priority: "0.8", changefreq: "monthly" },
	];

	for (const tour of toursData) {
		entries.push({
			loc: `/tours/${tour.slug}/`,
			priority: "0.9",
			changefreq: "weekly",
		});

		if (
			(tour.slug === "buggy-rides" || tour.slug === "quad-biking") &&
			tour.vehicles
		) {
			for (const v of tour.vehicles) {
				entries.push({
					loc: `/tours/${tour.slug}/${v.id}/`,
					priority: "0.85",
					changefreq: "weekly",
				});
			}
		}
	}

	for (const post of blogPosts) {
		entries.push({
			loc: `/blogs/${post.slug}/`,
			priority: "0.7",
			changefreq: "monthly",
		});
	}

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
	.map(
		(e) => `  <url>
    <loc>${SITE_URL}${e.loc}</loc>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
	)
	.join("\n")}
</urlset>
`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
