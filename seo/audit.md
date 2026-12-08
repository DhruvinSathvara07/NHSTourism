# SEO Codebase Audit — nhstourism.com (Pre-Implementation Baseline)

**Site:** `https://nhstourism.com/`  
**Framework:** Astro 7.4.13 (Static Site Generation / SSG — `output: "static"`)  
**Methodology:** `claude-seo` audit, technical, on-page, schema, hreflang, and content workflows.  
**Hard Constraints Verified:** No routes, URLs, slugs, page paths, or navbar/footer navigation links altered.

---

## 1. Existing Routes & Navigation Links Inventory

### Public Routes (24 Indexable + 1 `404.html`)
| Route | Source File | Rendering |
|---|---|---|
| `/` | `src/pages/index.astro` | SSG |
| `/about/` | `src/pages/about.astro` | SSG |
| `/blogs/` | `src/pages/blogs.astro` | SSG |
| `/blogs/desert-safari-vs-premium-desert-safari/` | `src/pages/blogs/[slug].astro` | SSG |
| `/blogs/first-timers-guide-dune-buggy-dubai/` | `src/pages/blogs/[slug].astro` | SSG |
| `/blogs/yamaha-raptor-700r-vs-polaris-rzr/` | `src/pages/blogs/[slug].astro` | SSG |
| `/blogs/what-to-wear-dubai-desert-safari/` | `src/pages/blogs/[slug].astro` | SSG |
| `/blogs/camel-ride-dubai-what-to-expect/` | `src/pages/blogs/[slug].astro` | SSG |
| `/blogs/morning-vs-evening-desert-safari-dubai/` | `src/pages/blogs/[slug].astro` | SSG |
| `/blogs/private-vs-shared-desert-safari-dubai/` | `src/pages/blogs/[slug].astro` | SSG |
| `/blogs/dubai-desert-safari-hotel-pickup-guide/` | `src/pages/blogs/[slug].astro` | SSG |
| `/blogs/lahbab-red-dunes-buggy-and-quad-guide/` | `src/pages/blogs/[slug].astro` | SSG |
| `/contact/` | `src/pages/contact.astro` | SSG |
| `/tours/desert-safari/` | `src/pages/tours/[slug].astro` | SSG |
| `/tours/premium-desert-safari/` | `src/pages/tours/[slug].astro` | SSG |
| `/tours/buggy-rides/` | `src/pages/tours/[slug].astro` (`VehicleSelectorView`) | SSG |
| `/tours/buggy-rides/dune-buggy-can-am-maverick-r/` | `src/pages/tours/[slug]/[vehicle].astro` | SSG |
| `/tours/buggy-rides/dune-buggy-can-am-maverick-r-4-seater/` | `src/pages/tours/[slug]/[vehicle].astro` | SSG |
| `/tours/buggy-rides/polaris-buggy/` | `src/pages/tours/[slug]/[vehicle].astro` | SSG |
| `/tours/quad-biking/` | `src/pages/tours/[slug].astro` (`VehicleSelectorView`) | SSG |
| `/tours/quad-biking/raptor-700-bike/` | `src/pages/tours/[slug]/[vehicle].astro` | SSG |
| `/tours/quad-biking/quad-bike/` | `src/pages/tours/[slug]/[vehicle].astro` | SSG |
| `/tours/quad-biking/500cc-quad-bike/` | `src/pages/tours/[slug]/[vehicle].astro` | SSG |
| `/tours/camel-ride/` | `src/pages/tours/[slug].astro` | SSG |
| `/404.html` | `src/pages/404.astro` (`noindex, nofollow`) | SSG |

### Navigation Links (Frozen — Must Not Change)
- **Navbar (`src/components/Navbar.astro`):** Home (`/`), Tours (`/#tours` + dropdown: `/tours/desert-safari`, `/tours/premium-desert-safari`, `/tours/buggy-rides`, `/tours/quad-biking`, `/tours/camel-ride`), About (`/about`), Blogs (`/blogs`), Contact (`/contact`), Book now (`/#featured-tours`).
- **Footer (`src/components/Footer.astro`):** Home (`/#home`), Tours (`/#tours`), About (`/about`), Blogs (`/blogs`), Contact (`/contact`).

---

## 2. Baseline Page Metadata & Heading Audit (Pre-Fix)

| Route | Baseline Title (Chars) | Baseline Description (Chars) | Baseline H1 | Issues Found |
|---|---|---|---|---|
| `/` | `NHS Tourism Dubai – Desert Safari, Dune Buggy & Quad Biking` (59) | 179 chars (truncated in SERPs) | `Dubai's best Desert safari, Tourism & Adventure, all in one place.` | Title did not start with `Dubai Desert Safari` and promoted Buggy/Quad; description >160 chars; H1 lacked exact phrase `Dubai Desert Safari`; homepage copy <800 words; no dedicated Pricing table or International Travellers section; 7 FAQs (need 8–12). |
| `/about/` | `About Us – NHS Tourism Dubai \| 10+ Years of Desert Safari & Off-Road Adventures` (80) | 183 chars | `About Us` | Title >60 chars; description >160 chars; generic H1 (`About Us`) missing main keyword; missing `AboutPage` + `BreadcrumbList` schema. |
| `/blogs/` | `Blogs – NHS Tourism Dubai \| Desert Safari & Dune Buggy Guides` (61) | 127 chars | `Blogs` | Title slightly >60 chars; description <140 chars; generic H1 (`Blogs`); missing `Blog`/`CollectionPage` + `BreadcrumbList` schema. |
| `/contact/` | `Contact Us – NHS Tourism Dubai \| Instant WhatsApp Tour Booking` (63) | 149 chars | `Contact Us` | Title >60 chars; generic H1 (`Contact Us`); missing `ContactPage` + `BreadcrumbList` schema. |
| `/tours/desert-safari/` | `Desert Safari Dubai \| From AED 120 · 4x4 Dune Bashing & BBQ – NHS Tourism` (73) | 162 chars | `Desert Safari` | Title >60 chars; H1 lacked `Dubai Desert Safari`; body content <800 words; missing Sharjah/Abu Dhabi/Ajman/RAK pickup context, cancellation policy & expanded timings; 7 FAQs (need 8–12). |
| `/tours/premium-desert-safari/` | `Premium VIP Desert Safari Dubai \| From AED 150 · VIP Majlis & Buffet – NHS Tourism` (83) | 172 chars | `Premium Desert Safari` | Title >60 chars; description >160 chars; H1 lacked `Dubai`. |
| `/tours/buggy-rides/` | `Select Your Buggy Ride – NHS Tourism Dubai` (42) | 106 chars | `Select Your Buggy Ride` | Title <50 chars; description <140 chars; missing `BreadcrumbList` + `ItemList` schema. |
| `/tours/quad-biking/` | `Select Your Quad Bike – NHS Tourism Dubai` (41) | 105 chars | `Select Your Quad Bike` | Title <50 chars; description <140 chars; missing `BreadcrumbList` + `ItemList` schema. |
| `/tours/camel-ride/` | `#1 Camel Ride in Dubai Desert Safari \| AED 35 for 15 Mins – NHS Tourism` (72) | 187 chars | `Camel Ride` | Title >60 chars; description >160 chars; H1 lacked `Dubai Desert`. |
| `/tours/*/[vehicle]/` | 62–68 chars | 146–164 chars | Vehicle label only | Titles >60 chars; `BreadcrumbList` & `TouristTrip.image` used relative URLs instead of absolute `https://nhstourism.com/...` URLs. |
| `/blogs/[slug]/` | 64–95 chars | 112–162 chars | Post title | Several titles >60 chars; `Article.publisher` missing `logo`. |

---

## 3. Technical SEO, Schema, Analytics & CWV Audit

1. **Deprecated `<meta name="keywords">`:** Present in `src/layouts/Layout.astro` via `seoCopy.ts` / `seoKeywords.ts` — must be removed per specification.
2. **Search Engine Verification Tags:** Missing `google-site-verification` (`TODO_VERIFICATION_CODE`) and `msvalidate.01` (`TODO_BING_CODE`).
3. **Hreflang Tags:** Missing `en-AE`, `en-IN`, `en-PK`, `en-US`, and `x-default` self-referencing `<link rel="alternate" hreflang="...">` tags.
4. **Canonical & Trailing-Slash Alignment:** `sitemap.xml.ts` emits trailing slashes on all routes (`/about/`, `/tours/desert-safari/`, etc.), while `Layout.astro` used `new URL(Astro.url.pathname, SITE_URL).toString()` without normalizing trailing slashes on Astro directory URLs.
5. **Duplicate `og:image`:** `TourBookingView.astro` emitted a second relative `<meta property="og:image">` overriding `Layout.astro`'s absolute URL.
6. **JSON-LD Schema Gaps:**
   - `LOCAL_BUSINESS_JSON_LD` in `src/utils/seo.ts` lacked `Organization` `logo` (`ImageObject`), `openingHoursSpecification`, and `@id` linkage.
   - Homepage lacked `WebSite`, `ItemList` / `TouristTrip` + `Product`/`Offer` package markup, and `FAQPage` schema.
   - `TourBookingView.astro` used relative URLs in `BreadcrumbList` (`item: "/"`, `item: "/tours/..."`) and `TouristTrip.image`.
   - `about.astro`, `contact.astro`, `blogs.astro`, and `VehicleSelectorView.astro` lacked `BreadcrumbList` / page-type schema.
   - `blogs/[slug].astro` `Article.publisher` lacked `logo`.
7. **GA4 & GTM Tracking:** Missing GA4 (`G-ZE120Q0LTJ`), GTM Container 1 (`GTM-T77CVFKJ`), GTM Container 2 (`GTM-MBN2F5Q7`), and conversion tracking (`whatsapp_click`, `phone_click`, `email_click`, `booking_form_submit`, book/enquire CTA clicks).
8. **Robots & Sitemap:** `public/robots.txt` and `src/pages/sitemap.xml.ts` exist and properly reference `https://nhstourism.com/sitemap.xml`. No blocked JS/CSS/tracking paths.
9. **Core Web Vitals & Mobile:** Hero preload (`fetchpriority="high"`), responsive WebP images (`public/images/opt/`), font preloads with `font-display: swap`, sticky WhatsApp float, and `overflow-x: clip` already implemented; scripts added for GA4/GTM must load `async` with zero CLS/LCP regression.
10. **Prohibited Content Check:** Zero occurrences of `"book evening desert safari"` or competitor brand names (`desertsafaridubai`, `desert fun tourism`, `go dubai desert`, `dubai desert ventures`) found in `src/` or `public/`.
