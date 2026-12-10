# 03 — Storefront Specification & Google Stitch UI Prompts

---

## Part 1: Public Storefront & Portal Route Specifications

All storefront pages share the design tokens (`#004668` Deep Ocean Teal, `#FF5A36` Sunset Coral CTA, `#F8FAFC` Canvas, `Poppins` + `Inter`).

1. **Global Header & Currency Switcher (`src/components/layout/Header.tsx`)**
   - Brand logo → `/`, Nav links: `Hotels`, `Holiday Packages`, `Find My Booking`, `Become a Partner`.
   - **Currency Switcher:** Persists selected currency (`THB` default + `EUR`, `USD`, `CHF`, `GBP`, `AUD` + full `CurrencyRate` list) in cookie/context; formats displayed prices using `rateFromThb`, while Checkout stores exact `THB` + `displayCurrency` + `fxRateSnapshot`.
   - **Auth Button:** Opens `Login / Register` modal or displays User/Agent profile menu (`My Bookings`, `Quotations`, `Rewards`, `Agent Portal`, `Logout`).
2. **Homepage (`/`)**
   - **Dual-Tab Hero Search:**
     - *Hotels Tab:* Destination autocomplete (`DestinationCache` / `HotelContentCache`), Check-in/Check-out range picker, Rooms (1–3) + Adults (1–6) + Children (0–2 + ages) → `/hotels/search?...`.
     - *Holiday Packages Tab:* Destination + Duration + Travelers → `/packages?...`.
   - **Recommended Hotels for You:** Powered by `CmsFeaturedHotel`; *Book Now* opens `/hotels/search` pre-filtered for that property/city.
   - **Curated Holiday Packages:** Powered by `HolidayPackage` (`isFeaturedHome: true`); *View Itinerary & Book* navigates to `/packages/[slug]`.
   - **Newsletter Bar:** Submits to `POST /api/inquiries/newsletter`.
3. **Hotel Search Results (`/hotels/search`)**
   - Calls `POST /api/hotels/search` (Hotelbeds Availability + `HotelContentCache` + `SalesRule` markup).
   - **20-Minute Session Timer:** Tracked against `searchSessionId` in Redis; at `00:00`, displays *"Refresh Search for Latest Prices"* modal.
   - **Sidebar Filters:** Hotel Name, Price Slider, Star Rating (0–5), TripAdvisor Rating, Meal Plans (`RO/BB/HB/FB`), Landmarks (*View All* modal), Location Zones, Facilities.
   - **View on Map Toggle:** Interactive map markers synced with filtered properties.
4. **Hotel Details & Quotation Builder (`/hotels/[hotelCode]`)**
   - Displays `HotelContentCache` gallery/amenities + live room rates for selected occupancy/dates.
   - Meal Plan filter pills (`RO`, `BB`, `HB`, `FB`) + Free Cancellation toggle.
   - **Quotation Drawer:** *"Add to Quote"* (`POST /api/quotations`); *"Send Quote"* emails formatted quote HTML/PDF (`POST /api/quotations/[id]/send`).
   - *"Book Now"* calls `POST /api/hotels/checkrate` and routes to `/checkout?session=...`.
5. **Holiday Packages Catalog & Detail (`/packages` & `/packages/[slug]`)**
   - Filterable by destination, duration (`2–3 days`, `4–5 days`, `5–8 days`, `2–9 days`), and budget.
   - Detail view renders `PackageItineraryDay` timeline, Inclusions/Exclusions, `PackageTier` selector, Travel Date + Adult/Child stepper, live price calculation, and *"Book Package Online"* → `/checkout?packageSession=...`.
6. **Guest / B2B Checkout & Unified Voucher/Invoice (`/checkout` & `/bookings/[ref]/confirmation`)**
   - **Checkout:** Re-validates price server-side. Collects Lead Email, Mobile + Country Code, Per-Room Traveler Details (`Title`, `First Name`, `Last Name`), Special Requests, optional Loyalty Points redemption, and Terms acceptance.
     - **B2C / Guest:** Pays via **Stripe `PaymentElement`**.
     - **Verified B2B Agent:** Can choose **Stripe `PaymentElement`** OR **Pay via Agent Credit Wallet** (if `currentBalance + totalAmount <= creditLimit`).
   - **Confirmation Page:** Renders **one unified view** combining the **Hotel/Package Voucher** and **Tax Invoice**, with **Download Combined PDF** and **Print** actions.
7. **Trip Lookup & Support/CMS Pages**
   - `/find-booking`: Public lookup requiring `bookingRef` + `leadEmail` (or `bookedAt` date).
   - `/contact-us`: Inquiry/Feedback form (`POST /api/inquiries`).
   - `/faq`, `/about-us`, `/terms-and-conditions`, `/privacy-policy`, `/become-a-partner`, `/list-your-property`: Rendered dynamically from `CmsPage` with onboarding forms on partner/property pages.

---

## Part 2: Google Stitch UI Design Prompts (Generate One Screen Per Prompt)

> **Instructions:** Create a new Google Stitch project and generate **Screen 1** first, then generate **Screens 2–7** in the same project so all screens inherit the same visual system.

### Screen 1: Homepage
```markdown
A modern, high-converting Thailand travel booking homepage with an editorial luxury hospitality vibe, clean hierarchy, and effortless search experience.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first (1440px container), responsive
- Theme: Light, clean, trustworthy tropical-luxury travel portal
- Canvas & Surface: Crisp Off-White (#F8FAFC) page background; Pure White (#FFFFFF) floating cards
- Primary Brand Color: Deep Ocean Teal (#004668) for header, active tabs, and brand accents
- Primary CTA Accent: Sunset Coral (#FF5A36) for primary "Search" and "Book Now" buttons
- Secondary Accents: Warm Amber (#F59E0B) for star ratings; Emerald Green (#10B981) for free cancellation tags
- Text: Deep Slate (#0F172A) for headings, Muted Slate (#475569) for body text
- Typography: Poppins Bold/SemiBold for headings and prices; Inter for labels
- Styles: Softly rounded (16px) cards, pill-shaped badges, whisper-soft floating shadows, crisp 1px (#E2E8F0) borders

**PAGE STRUCTURE:**
1. **Sticky Top Header:** Clean white bar with VacayyMode logo on the left; center navigation links ("Hotels", "Holiday Packages", "Find My Booking", "Become a Partner"); right utility group with Currency selector dropdown ("THB ฿" with flag/code), "Login / Register" pill button in Deep Ocean Teal (#004668).
2. **High-Impact Hero Section & Floating Search Widget:** Full-width scenic Thailand coastal/Bangkok riverside hero banner with dark gradient scrim, headline "Discover Your Perfect Thailand Stay & Getaway", and subtext "Curated hotels, real-time availability, and all-in-one holiday packages". Overlapping the bottom edge is a floating Pure White search card with two mode tabs ("Hotels" active, "Holiday Packages"), containing: Destination autocomplete input ("Bangkok, Phuket, Pattaya..."), Check-in & Check-out date picker fields, Rooms & Guests dropdown ("1 Room, 2 Adults, 0 Children"), and a prominent Sunset Coral (#FF5A36) "Search" button.
3. **Recommended Hotels for You (4-Column Card Grid):** Section title with "View All" link. Each hotel card has a 16:9 photo with top-right star badge ("5★"), heart save icon, hotel name ("Avani+ Riverside Bangkok", "Centara Grand Mirage Pattaya", "Andaz Jomtien Beach", "Amari Phuket"), location pin subtext, "Per Night" label with bold price ("THB 4,250"), and "Book Now" button.
4. **Bookable Holiday Packages Section (3-Column Grid):** Section title "Curated Thailand Holiday Packages" with itinerary badge highlights. Cards show destination photo (Phuket, Pattaya, Chiang Mai, Krabi), duration pill ("4 Nights / 5 Days"), itinerary summary icons (Hotel + Transfers + Tours), starting price ("From THB 12,000"), and "View Itinerary & Book" CTA.
5. **Why VacayyMode Trust Strip:** 4 minimal horizontal icon-cards ("Real-Time Availability", "Curated Thailand Experts", "Instant Vouchers & Invoices", "24/7 Local Support").
6. **Newsletter Banner & Dark Teal Footer:** Rounded light-slate newsletter card with email input and Deep Ocean Teal "Subscribe" button. Below it, a structured Deep Ocean Teal (#004668) footer with 4 columns: Contact Us (+66 0803002866, WhatsApp, info@vacayymode.com), Company (About Us, Contact Us, FAQ), Policies & Partners (Terms & Conditions, Privacy Statement, Become a Partner, List Your Property), and Social Links (Facebook, Instagram, LinkedIn) plus copyright bar.
```

### Screen 2: Hotel Search Results
```markdown
A clean, scannable hotel search results page with a sticky search modifier, rich left-side filtering, interactive map toggle, and clear pricing cards.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first (1440px container), responsive
- Theme: Light, clean, structured booking interface with generous spacing
- Canvas & Surface: Crisp Off-White (#F8FAFC) background; Pure White (#FFFFFF) filter sidebar and result cards
- Primary Brand Color: Deep Ocean Teal (#004668) for active filters, map button, and header
- Primary CTA Accent: Sunset Coral (#FF5A36) for "See Availability" primary action buttons
- Secondary Accents: Warm Amber (#F59E0B) for star ratings and session timer warning pill; Emerald Green (#10B981) for "Free Cancellation" badges
- Text: Deep Slate (#0F172A) for headings and total prices; Muted Slate (#475569) for addresses and taxes text
- Typography: Poppins SemiBold for hotel titles and fares; Inter for filter labels
- Styles: Gently rounded (12px) cards, crisp 1px (#E2E8F0) borders, subtle hover elevation

**PAGE STRUCTURE:**
1. **Header & Compact Search Modifier Bar:** Standard VacayyMode header, followed by a sleek sub-bar containing inline editable Destination ("Bangkok, Thailand"), Check-in/Check-out dates ("16 Dec – 21 Dec, 5 Nights"), Guests ("1 Room, 2 Adults"), and "Update Search" button.
2. **Utility & Session Bar:** Left: "Back to Search Results" link and property count heading ("Bangkok, Thailand: 48 properties found"). Right: Amber countdown pill ("Session Expires in 19:45"), "View on Map" toggle button, and "Sort by: Price Low to High" dropdown.
3. **Two-Column Main Layout:** Left Filter Sidebar (280px) with Mini Map preview, "Reset All", Hotel Name input, Price Per Night slider (THB), Star Rating (1★–5★), TripAdvisor Rating, Meal Plans, Landmarks ("View All"), Location Zones, and Facilities. Right Results Feed with "Recommended for You" highlight card and vertical property cards showing thumbnail, star badge, title, address, "Show on map • 2.4 km from centre", TripAdvisor score, per-night rate, bold Total Stay Fare, "Includes taxes & charges", and Sunset Coral "See Availability" CTA.
4. **Pagination & Footer:** Clean centered pagination ("First < 1 2 3 > Last") and standard VacayyMode footer.
```

### Screen 3: Hotel Details, Room Selection & Quotation Builder
```markdown
A comprehensive hotel detail and room booking page featuring an editorial photo gallery, structured room rate comparisons, meal plan filters, and a B2B/customer quotation drawer.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first (1440px container), responsive
- Theme: Light, polished, high-trust hospitality detail view
- Canvas & Surface: Crisp Off-White (#F8FAFC) canvas; Pure White (#FFFFFF) room cards and modals
- Primary Brand Color: Deep Ocean Teal (#004668) for section headers, active tabs, and "Add to Quote" secondary actions
- Primary CTA Accent: Sunset Coral (#FF5A36) for "Book Now" room action buttons
- Secondary Accents: Warm Amber (#F59E0B) for star ratings and session countdown; Emerald Green (#10B981) for "Free Cancellation" / "Breakfast Included" tags; Crimson (#DC2626) for "Non-Refundable" tag
- Text: Deep Slate (#0F172A) for headings and pricing; Muted Slate (#475569) for room descriptions
- Typography: Poppins SemiBold for hotel/room titles; Inter for policy specs and amenities
- Styles: Softly rounded (12px) containers, clean horizontal dividers, structured comparison rows

**PAGE STRUCTURE:**
1. **Header & Breadcrumb Utility Bar:** Standard VacayyMode header, compact search bar, "Back to Search Results" link, and "Session Expires in 19:30" pill.
2. **Property Hero & Bento Photo Gallery:** Property header showing name ("Avani+ Riverside Bangkok"), 5-star badge, full address, "Show on map", Nearby Landmarks chips, and "Share / Quotation (1)" button. Below it, a 5-photo bento grid with "See all 24 photos" button.
3. **Room Filter & Selection Section ("Select Your Room"):** Inline occupancy/date adjuster, Meal Plan pills ("All", "Room Only (RO)", "Bed & Breakfast (BB)", "Half Board (HB)", "Full Board (FB)"), "Free Cancellation Only" toggle, and room rate cards showing room thumbnail, title, benefits, max occupancy, cancellation badge, strikethrough & total price, outlined Deep Ocean Teal "Add to Quote" button, and Sunset Coral "Book Now" button.
4. **Property Details & Facilities Grid:** Categorized lists (Languages Spoken, Internet, Cleanliness, Dining, Services, Getting Around).
5. **Slide-Over Quotation Drawer:** Selected hotel/rooms summary, recipient email input, "Send Quote" button, and "Delete Quotation" button.
```

### Screen 4: Holiday Packages & Itinerary Detail
```markdown
An inspiring, conversion-focused Thailand Holiday Packages detail and booking page featuring day-by-day expandable itineraries, transparent inclusions, and direct online checkout.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first (1440px container), responsive
- Theme: Light, vibrant yet refined editorial travel experience
- Canvas & Surface: Crisp Off-White (#F8FAFC) canvas; Pure White (#FFFFFF) itinerary cards and sticky booking widget
- Primary Brand Color: Deep Ocean Teal (#004668) for timeline markers, active tabs, and badges
- Primary CTA Accent: Sunset Coral (#FF5A36) for "Book Package Online" button
- Secondary Accents: Emerald Green (#10B981) for "Included" checkmarks; Rose (#EF4444) for "Excluded" icons
- Text: Deep Slate (#0F172A) for day headings and price; Muted Slate (#475569) for itinerary descriptions
- Typography: Poppins SemiBold for package titles and day headers; Inter for timeline body copy
- Styles: Softly rounded (16px) cards, vertical timeline connector line, sticky right booking summary card

**PAGE STRUCTURE:**
1. **Header & Breadcrumb:** Standard VacayyMode header + breadcrumb ("Home / Holiday Packages / Phuket & Phi Phi 4N/5D Escape").
2. **Package Hero Header & Gallery:** Package title, duration pill ("4 Nights / 5 Days"), destinations covered, rating badge, and 4-image editorial photo collage.
3. **Two-Column Main Content:** Left Column with Highlights Bar, Day-by-Day Itinerary vertical timeline (Day 1–Day 5 collapsible cards with hotel & meals badges), Inclusions & Exclusions split card, and Cancellation Policy. Right Sticky Booking Widget (360px) with starting price, Travel Start Date picker, Package Tier selector ("Standard 4★" vs "Luxury 5★"), Adult/Child stepper, live total price, Sunset Coral "Book Package Online" button, and secondary "Send Inquiry" button.
4. **Related Packages Row & Footer:** 3-card row of "More Thailand Packages" and standard VacayyMode footer.
```

### Screen 5: Guest / B2B Checkout & Unified Voucher/Invoice
```markdown
A distraction-free, high-trust two-column travel checkout page with traveler input forms, Stripe card payment integration, and a post-booking unified Voucher & Invoice preview.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first (1280px focused checkout container), responsive
- Theme: Light, clean, secure fintech/travel checkout aesthetic
- Canvas & Surface: Crisp Off-White (#F8FAFC) canvas; Pure White (#FFFFFF) form sections and sticky summary
- Primary Brand Color: Deep Ocean Teal (#004668) for step progress indicator and security badges
- Primary CTA Accent: Sunset Coral (#FF5A36) for "Complete Booking & Pay" button
- Secondary Accents: Emerald Green (#10B981) for SSL/Stripe trust badges and confirmation banner; Crimson (#DC2626) for Non-Refundable notice
- Text: Deep Slate (#0F172A) for labels and totals; Muted Slate (#475569) for helper text
- Typography: Poppins SemiBold for section headers and final total; Inter for form inputs
- Styles: Gently rounded (12px) form cards, clear focus states, 3-step horizontal stepper at top

**PAGE STRUCTURE:**
1. **Minimal Secure Header & Stepper:** VacayyMode logo, "Session Expires in 18:40" warning pill + "256-bit Secure Checkout" badge, and 3-step stepper ("1. Selected ✓ → 2. Guest & Payment → 3. Instant Voucher & Invoice").
2. **Left Column (Forms — 65%):** Booking Summary Banner, Lead Contact Details (Email*, Mobile + Country Code*), Per-Room Traveler Details (Title, First Name*, Last Name*), Special Requests textarea, Payment Method selector (Stripe Card Elements + optional B2B Agent Credit Wallet radio when logged in as Agent), Terms checkbox, and full-width Sunset Coral "Pay & Confirm Booking" button.
3. **Right Sticky Price Breakup Sidebar (35%):** Length of stay, Guests count, Base Fare, Taxes & Charges, Loyalty Points redeem toggle, Bold Total Payable, and instant confirmation guarantee.
```

### Screen 6: Auth (OTP) & My Bookings / Agent Portal
```markdown
A sleek split-screen authentication modal/page with OTP login support, paired with a clean Customer & B2B Agent "My Bookings & Trip Lookup" dashboard.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first (1440px container), responsive
- Theme: Light, sophisticated, trustworthy account portal
- Canvas & Surface: Crisp Off-White (#F8FAFC) canvas; Pure White (#FFFFFF) cards and tables
- Primary Brand Color: Deep Ocean Teal (#004668) for split-panel hero, tabs, and primary actions
- Primary CTA Accent: Sunset Coral (#FF5A36) for booking/payment actions
- Secondary Accents: Emerald Green (#10B981) for "Confirmed"; Amber (#F59E0B) for "Pending"; Rose (#EF4444) for "Cancelled"
- Text: Deep Slate (#0F172A) for headings; Muted Slate (#475569) for table rows
- Typography: Poppins SemiBold for headers; Inter for tabular booking data
- Styles: Softly rounded (16px) split auth card, clean data table with status pills

**PAGE STRUCTURE:**
1. **Split Auth View:** Left Deep Ocean Teal brand panel ("Welcome Back to VacayyMode") with Traveler vs B2B Agent toggle; Right Pure White form panel with Sign In / Create Account tabs, OTP toggle, and Forgot Password flow.
2. **My Bookings & Trip Lookup Portal:** Horizontal tabs ("My Bookings", "Find a Booking", "Saved Quotes", "Agent Statements & Credit"), quick Trip Lookup bar (Booking Ref + Email/Date), status filter pills, and bookings table with one-click **"View Voucher & Invoice (PDF)"** and **"Cancel / Reschedule"** actions.
```

### Screen 7: Support, FAQ & Partner Onboarding Pages
```markdown
A cohesive multi-purpose support and partner onboarding page template featuring a clean hero banner, interactive FAQ accordion, and structured inquiry/partner forms.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first (1440px container), responsive
- Theme: Light, approachable, professional hospitality brand aesthetic
- Canvas & Surface: Crisp Off-White (#F8FAFC) canvas; Pure White (#FFFFFF) form and accordion cards
- Primary Brand Color: Deep Ocean Teal (#004668) for banner overlay, contact info card, and section accents
- Primary CTA Accent: Sunset Coral (#FF5A36) for "Submit Inquiry" / "Apply as Partner" CTA buttons
- Text: Deep Slate (#0F172A) for questions/labels; Muted Slate (#475569) for answers
- Typography: Poppins SemiBold for banner and section headers; Inter for forms and accordion copy
- Styles: Softly rounded (16px) cards, crisp input borders, smooth accordion dividers

**PAGE STRUCTURE:**
1. **Header & Compact Hero Banner:** Standard header + 240px Deep Ocean Teal gradient banner with breadcrumb and title ("How Can We Help You?").
2. **Two-Column Contact & Support Section:** Left Deep Ocean Teal contact card (+66 0803002866, WhatsApp, info@vacayymode.com); Right Inquiry/Feedback form (Name, Phone, Email, Feedback Type, Related Topic, Product, Booking Reference, Message).
3. **Interactive FAQ Accordion:** Category pills + expandable Q&A items.
4. **Partner Onboarding Strip:** Two clean cards for "Become a B2B Travel Agent" and "List Your Property / Tour", followed by the standard VacayyMode footer.
```
