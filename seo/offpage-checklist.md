# Off-Page SEO & Local Citation Checklist — nhstourism.com

## 1. Google Business Profile (GBP) Setup & Optimization
- **Business Name:** NHS Tourism (exact NAP match with website & schema)
- **Primary Category:** `Tour Operator` (or `Desert Safari Service` / `Tour Agency`)
- **Secondary Categories:** `Sightseeing Tour Agency`, `Adventure Sports Center`, `Tourist Attraction`
- **Address:** Office Hyatt Regency Deira, Al Khaleej Street, Deira, Dubai, UAE
- **Phone:** `+971 55 960 7765` (Primary) / `+971 56 926 9661` (Secondary)
- **Website:** `https://nhstourism.com/`
- **Service Areas:** Dubai, Sharjah, Abu Dhabi, Ajman, Ras Al Khaimah, Lahbab Red Dunes, Al Awir
- **Services to Add in GBP:**
  - Dubai Desert Safari (AED 120)
  - Premium VIP Desert Safari (AED 150)
  - Private 4x4 Desert Safari (AED 699)
  - Private 4x4 VIP Desert Safari (AED 850)
  - Camel Ride in Dubai Desert (AED 35)
  - Can-Am Maverick R Dune Buggy (AED 799 / AED 999)
  - Yamaha Raptor 700R & 500cc Quad Biking (AED 150 – AED 550)
- **Weekly GBP Actions:**
  - Upload 5–10 authentic desert photos/videos per week (4x4 Land Cruisers, Lahbab dunes, VIP camp, live BBQ, sunset camel treks).
  - Publish 1–2 Google Posts weekly (seasonal winter offers, sunset tour timings, family packages).
  - Seed & answer GBP Q&A (pickup zones, timings, vegetarian BBQ options, child safety).
- **TODO:** Confirm exact Google Maps Pin / Place ID and official opening hours (`TODO_OPENING_HOURS`) in GBP.

---

## 2. Local & Travel Directory Citations (Strict NAP Consistency)
Use identical Name, Address, Phone (`+971 55 960 7765`), and URL (`https://nhstourism.com/`) across all listings:
- [ ] **Google Business Profile** (Dubai / Deira)
- [ ] **Bing Places for Business** (sync with GBP)
- [ ] **Apple Business Connect / Apple Maps**
- [ ] **TripAdvisor** (Experiences / Things to Do in Dubai)
- [ ] **GetYourGuide** (Supplier listing)
- [ ] **Viator** (TripAdvisor Experiences)
- [ ] **Klook** (Popular with India, Pakistan & US travellers)
- [ ] **Yelp**
- [ ] **Visit Dubai / UAE Business Directories** (Dubai Local, Yellow Pages UAE, YallaBanana, Etisalat Yellow Pages, Khaleej Times Business Directory)
- [ ] **Social Profiles:** Instagram, Facebook, YouTube, TikTok (`TODO_SOCIAL_LINKS` — add real handles to Footer and `sameAs` in schema once verified)

---

## 3. Real Review Collection Plan
*(Strict rule: real customer reviews only — never fabricate reviews or `AggregateRating` markup.)*
1. Create a short GBP Review Link from your Google Business Profile dashboard.
2. Send a polite WhatsApp follow-up the morning after each tour:
   > *"Thank you for exploring Dubai's desert with NHS Tourism! If you enjoyed your 4x4 dune bashing and camp experience, we'd truly appreciate a 30-second Google review with a photo: [GBP Link]"*
3. Encourage guests from UAE, India, Pakistan, and the USA to mention the tour they booked (e.g., *"Dubai Desert Safari"*, *"Lahbab red dunes"*, *"Hyatt Regency Deira pickup"*) naturally in their review.
4. Reply to 100% of reviews within 48 hours mentioning the tour type and Dubai area.
5. Once verified GBP / TripAdvisor reviews are live, link the authentic review profile and add verified `AggregateRating` schema if compliant with Google's self-serving review guidelines.

---

## 4. Safe, White-Hat Link-Building Plan
*(No paid link farms, PBNs, or spammy directory blasts.)*
- **Dubai Hotel & Concierge Partnerships:** Provide Deira, Bur Dubai, Downtown, and Marina boutique hotels/hostels with digital concierge brochures linking to `https://nhstourism.com/tours/desert-safari/`.
- **Travel Bloggers & Creators (India / Pakistan / US / UAE):** Host verified travel vloggers on complimentary desert safaris in exchange for honest trip recaps (with `rel="sponsored"` if compensated, or genuine editorial links).
- **Digital PR & UAE Seasonal Guides:** Contribute expert desert safety, photography, and winter-season (Nov–Mar) tips to UAE lifestyle/travel publications.
- **OTA & Marketplace Profiles:** Optimize TripAdvisor, Viator, GetYourGuide, and Klook operator profiles pointing back to `https://nhstourism.com/`.

---

## 5. Search Console, Bing Webmaster Tools, GA4 & GTM Conversion Setup
- [ ] **Google Search Console (`https://nhstourism.com/`):**
  - Replace `TODO_VERIFICATION_CODE` in `src/layouts/Layout.astro` (or verify via Cloudflare DNS TXT).
  - Submit `https://nhstourism.com/sitemap.xml`.
  - Inspect `/` and `/tours/desert-safari/` to confirm indexing and mobile rendering.
- [ ] **Bing Webmaster Tools:**
  - Import from GSC or replace `TODO_BING_CODE` in `src/layouts/Layout.astro`.
  - Submit `https://nhstourism.com/sitemap.xml`.
- [ ] **GA4 (`G-ZE120Q0LTJ`) & GTM (`GTM-T77CVFKJ`, `GTM-MBN2F5Q7`):**
  - Verify inside GA4 Admin → Events → Mark as **Key Events**:
    - `whatsapp_click`
    - `phone_click`
    - `email_click`
    - `booking_form_submit`
    - `book_enquire_click`
  - **Important Double-Counting Check:** Ensure neither `GTM-T77CVFKJ` nor `GTM-MBN2F5Q7` has a duplicate GA4 Configuration tag for `G-ZE120Q0LTJ` while direct `gtag.js` is active in `<head>`.
