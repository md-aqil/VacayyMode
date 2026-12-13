# 07 — Master Prompt: Creative User-Facing Frontend UI (VacayyMode)

> **Purpose:** Copy-paste this master prompt into your AI UI/code generator (or use it as the architectural prompt in Cursor / Antigravity / v0 / Stitch) to generate the **entire user-facing frontend** (`(public)`, `(auth)`, and `(portal)` routes) for **VacayyMode** before building the Admin Portal.  
> **Visual Direction:** Synthesizes the 3 reference designs—blending **editorial tropical luxury**, **floating frosted glassmorphism**, **mixed serif-italic + geometric typography**, **asymmetrical folder-tab search docks**, **3D-elevated card carousels**, **organic wave-masked media**, and **postcard/flight-path micro-motifs**—while implementing 100% of the functional specifications in `docs/00` through `docs/04`.

---

## Copy-Paste Master Prompt

```markdown
Build the complete, production-grade **user-facing frontend** for **VacayyMode** — a luxury Thailand B2C & B2B travel booking platform built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **`shadcn/ui`**, and **`lucide-react`**.

Do NOT build the `/admin/*` portal in this phase. Focus exclusively on delivering an extraordinarily creative, editorial, high-converting, responsive experience across all **Public Storefront (`(public)`)**, **Authentication (`(auth)`)**, and **Customer & B2B Agent Portal (`(portal)`)** screens, wired with clean TypeScript mock/adapter interfaces ready to connect to the backend APIs (`/api/*`).

---

### 1. DESIGN SYSTEM & CREATIVE VISUAL DIRECTION (REQUIRED)

- **Platform & Responsiveness:** Web, Desktop-first (`1440px` max editorial container; `1280px` focused container for checkout), seamlessly responsive down to tablet and mobile (sticky bottom mobile booking bar where appropriate).
- **Theme & Atmosphere:** **Editorial Tropical Luxury meets Modern Travel Fintech.** Airy, sunlit, high-trust, immersive—never generic or boxy. Use fluid section transitions, subtle organic wave dividers, soft ambient gradients, and tactile travel-inspired details (dotted flight-path arcs with miniature airplane SVGs, subtle airmail/passport stamp watermarks, and faint Thai temple/botanical silhouettes in whitespace).
- **Color Palette (Exact Roles):**
  - **Canvas & Surfaces:** Crisp Off-White (`#F8FAFC`) main canvas, Pure White (`#FFFFFF`) elevated cards, and Frosted Sea-Glass (`rgba(255, 255, 255, 0.16)` with `backdrop-blur-xl` and `1px solid rgba(255, 255, 255, 0.28)`) for hero overlays and floating navbars.
  - **Primary Brand Color:** Deep Ocean Teal (`#004668`) and Midnight Lagoon (`#002E45`) for deep contrast sections, active filters, secondary buttons, footer, and auth split panels.
  - **Primary CTA Accent:** Sunset Coral (`#FF5A36`) — vibrant warm coral-orange (with subtle hover glow `#E64825`) exclusively for primary actions (`Search`, `Book Now`, `See Availability`, `Book Package Online`, `Pay & Confirm Booking`, `Subscribe`).
  - **Secondary Functional Accents:**
    - Warm Amber (`#F59E0B`) for star ratings (`5★`) and the 20-minute rate-hold countdown warning pill.
    - Emerald Green (`#10B981`) for `Free Cancellation`, `Breakfast Included`, `Confirmed`, and SSL trust badges.
    - Crimson / Rose (`#DC2626` / `#EF4444`) for `Non-Refundable`, `Excluded`, and `Cancelled` tags.
  - **Typography Colors:** Deep Slate (`#0F172A`) for headings and bold fares; Muted Slate (`#475569`) for descriptions, subtitles, and policy copy; Crisp White (`#FFFFFF`) on dark teal/hero surfaces.
  - **Borders & Elevation:** Hairline Ice Border (`#E2E8F0`) on crisp cards; whisper-soft floating layered shadows (`0 20px 50px -12px rgba(0, 70, 104, 0.12)`) on overlapping search docks and featured cards.
- **Typography Pairing (`next/font/google`):**
  - **Display Accent Serif:** `Cormorant Garamond` or `Playfair Display` (Bold + expressive *Italic* in Sunset Coral `#FF5A36` for signature emphasis words like *"Thailand."*, *"Your Own."*, *"Paradise."*, *"Calling."*, *"Experience."*).
  - **Headings & Prices:** `Poppins` (SemiBold / Bold) for crisp hotel titles, package headers, and numeric THB/currency fares (`tabular-nums`).
  - **Body & UI Controls:** `Inter` (Regular / Medium) for navigation, filters, forms, itineraries, and tables.
- **Signature Component Motifs (Inspired by Reference Design):**
  1. **Floating Glass Pill Navbar:** Rounded-full frosted glass navigation bar floating `16px` from the top edge over hero imagery, transitioning smoothly into a refined sticky frosted-white header on scroll.
  2. **Attached Folder-Tab Search Dock:** Two asymmetrical rounded top tabs (`Hotels` and `Holiday Packages` with icons) that sit seamlessly flush atop a pill/rounded-3xl floating white search bar—active tab in pure white, inactive tab in soft translucent sea-glass.
  3. **3D-Perspective Center-Elevated Carousel:** Center featured hotel card scaled slightly larger (`scale-105`, deep ambient shadow) flanked by slightly tilted/recessed adjacent cards with smooth slide transitions.
  4. **Editorial Portrait Cards & Organic Blob Media:** Vertical portrait destination cards with smooth dark bottom vignettes and circular arrow pills; fluid organic wave/blob-masked video showcase card (`Live the Thailand Vibe`) with glassmorphic play button and subtle floating botanical accents.
  5. **Postcard / Boarding-Pass Package Cards:** Slightly angled/tactile package preview cards featuring duration pills (`4 Nights / 5 Days`), iconized inclusions (`Hotel • Transfers • Tours`), and subtle airmail/flight-path watermark details.

---

### 2. GLOBAL COMPONENTS (SHARED ACROSS USER-FACING PAGES)

1. **Floating / Sticky Global Header (`Header.tsx`):**
   - **Left:** VacayyMode tropical-leaf + stylized wing emblem & wordmark linking to `/`.
   - **Center Nav:** `Hotels` (`/hotels/search`), `Holiday Packages` (`/packages`), `Find My Booking` (`/find-booking`), `Become a Partner` (`/become-a-partner`).
   - **Right Utility Group:**
     - **Interactive Multi-Currency Switcher:** Flag icon + currency code/symbol (`THB ฿` default, plus `USD $`, `EUR €`, `GBP £`, `CHF`, `AUD` and searchable list of 100+ currencies). Selecting a currency persists in React Context/cookie and dynamically converts & formats all displayed prices site-wide while retaining exact `THB` conversion awareness.
     - **Auth / Profile Pill:** When logged out: crisp pill button `Login / Register` (opens sleek Auth Modal or routes to `/login`). When logged in: User/Agent avatar chip with role badge (`Traveler` or `Verified B2B Agent`) + dropdown menu (`My Bookings`, `Saved Quotations`, `Loyalty Rewards`, `Agent Statements` & `Agent Manual Booking` for B2B Agents, `Logout`).
2. **Rich Editorial Footer (`Footer.tsx`):**
   - **Top Newsletter Glass Banner:** Rounded Deep Ocean Teal glassmorphic card (`STAY IN THE LOOP` / *"Your Next Adventure Starts in Your Inbox."*), white pill email input, and Sunset Coral `Subscribe →` button with instant feedback toast.
   - **Main Deep Ocean Teal (`#003B56` → `#004668`) Footer:** Subtle dotted airplane flight-path SVG arc across the background; Left brand block with VacayyMode logo and expressive italic tagline *"Thailand Is Better When You Explore More."*; 4 clean columns:
     - **Contact Us:** `+66 0803002866`, WhatsApp quick link, `info@vacayymode.com`
     - **Company:** `About Us` (`/about-us`), `Contact Us` (`/contact-us`), `FAQ` (`/faq`)
     - **Policies & Partners:** `Terms & Conditions` (`/terms-and-conditions`), `Privacy Statement` (`/privacy-policy`), `Become a Partner` (`/become-a-partner`), `List Your Property` (`/list-your-property`)
     - **Follow Us:** Circular glass social icon buttons (Facebook, Instagram, LinkedIn, YouTube)
   - **Bottom Bar:** `© 2026 VacayyMode. All rights reserved.` + compact Currency (`THB ฿`) & Language (`English`) quick selectors.

---

### 3. COMPLETE USER-FACING PAGES & SCREENS TO GENERATE

#### Screen 1: Homepage (`/`) — Editorial Storytelling & Conversion Showcase
Design a breathtaking scrolling homepage composed of 6 rhythmic, art-directed sections:
1. **Immersive Full-Bleed Thailand Hero + Overlapping Folder-Tab Search Dock:**
   - Full-viewport scenic coastal Thailand backdrop (Andaman limestone karsts, turquoise water, longtail boat, golden sunlight) with subtle dark ocean gradient scrim, delicate dotted airplane trail arc, and glowing floating destination pins (`Phuket`, `Krabi`).
   - Left editorial lockup: Eyebrow `— THAILAND AWAITS`, mixed headline *"Your Next Escape Starts in"* + large Sunset Coral italic serif *"Thailand."*, crisp subtext *"Discover extraordinary stays, unforgettable journeys, and handpicked experiences."*, plus two hero actions: Sunset Coral pill `Explore Thailand` and Frosted Glass pill `▶ Watch Experience` (opens immersive video modal).
   - Left vertical rail indicator `01 / SCROLL ↓` and right circular floating `Explore Thailand ↓` scroll cue.
   - **Overlapping Bottom Floating Search Dock:** Attached folder tabs (`Hotels` active | `Holiday Packages`):
     - *Hotels Tab Fields:* Destination autocomplete dropdown with instant Thailand suggestions (`Bangkok`, `Phuket`, `Pattaya`, `Krabi`, `Chiang Mai`, `Koh Samui` + specific hotels), Check-in & Check-out range calendar popover, Rooms (`1–3`) + Adults (`1–6`) + Children (`0–2` + dynamic child age selectors `0–17`) popover, and Sunset Coral `Search →` pill button → routes to `/hotels/search`.
     - *Holiday Packages Tab Fields:* Destination selector, Duration filter (`2–3 Days`, `4–5 Days`, `5–8 Days`, `2–9 Days`), Travelers count, and Sunset Coral `Explore Packages →` pill → routes to `/packages`.
2. **"HANDPICKED STAYS" — *Find Your Place In Paradise.* (Asymmetric 3D Carousel):**
   - Left 35%: Eyebrow `— HANDPICKED STAYS`, mixed serif headline *"Find Your Place In Paradise."* (Coral italic *"Paradise."*), descriptive subtext, outlined pill `Explore Hotels →`, and ultra-subtle faint Thai temple line-art watermark behind the copy.
   - Right 65%: Interactive **3D-elevated hotel carousel** showcasing featured hotels (`Avani+ Riverside Bangkok`, `Centara Grand Mirage Pattaya`, `Amari Phuket`, `Andaz Pattaya Jomtien Beach`). Center active card is elevated with `5★` Amber badge, heart favorite toggle, photo, location pin, bold `THB 4,250 / Per Night`, `✓ Free Cancellation` Emerald tag, and Sunset Coral `Book Now →` pill; left/right circular nav arrows + pagination dots.
3. **"EXPLORE DESTINATIONS" — *Thailand Is Calling.* (Portrait Bento Strip):**
   - Left editorial title lockup with Coral italic *"Calling."* and Deep Ocean Teal `Explore All →` pill.
   - Right 6-column responsive row of tall vertical **portrait destination cards** (`Bangkok — City Vibes`, `Phuket — Island Bliss`, `Pattaya — Beach Life`, `Krabi — Natural Beauty`, `Chiang Mai — Cultural Charm`, `Koh Samui — Tropical Escape`) with hover zoom, dark bottom gradient vignette, crisp white typography, and circular `→` button linking to pre-filtered `/hotels/search`.
4. **"CURATED PACKAGES" — *More Than a Stay. It's an Experience.*:**
   - Left: **Organic fluid wave/blob-masked video showcase card** displaying tropical lagoon imagery, centered glassmorphic play button, overlay script *"Live the Thailand Vibe"*, and subtle floating petal/botanical accents.
   - Right: Eyebrow `— CURATED PACKAGES`, mixed serif headline with Coral italic *"Experience."*, summary copy, `View Packages →` pill, paired with an **editorial floating postcard/boarding-pass style featured package card** (subtle tilt & airmail stamp motif, `4 Nights / 5 Days` pill, heart save icon, `Phuket Escape`, `Hotel + Transfers + Tours` icons, `From THB 12,000`, and Sunset Coral `View Details →` CTA) plus horizontal toggle/mini-cards for additional featured packages linking to `/packages/[slug]`.
5. **Trust & Value Strip:**
   - Floating white pill bar with 4 refined icon-badges separated by hairline dividers: `Real-Time Availability`, `Curated Thailand Experts`, `Instant Vouchers & Invoices`, `24/7 Local Support`.
6. **Newsletter Glass Banner & Deep Ocean Teal Footer.**

---

#### Screen 2: Hotel Search Results (`/hotels/search`) — Precision Discovery & Live Rate-Hold
Carry the editorial polish into a clean, high-utility search workspace:
1. **Sticky Search Modifier Sub-Bar:** Sleek frosted sub-bar below the header with inline editable `Destination`, `Check-in – Check-out (N Nights)`, `Rooms & Guests`, and Sunset Coral `Update Search` pill.
2. **Utility, Countdown & Map Controls Bar:**
   - Left: Breadcrumb / `"Back to Home"` + dynamic heading `"Bangkok, Thailand: 48 properties found"` with active filter chips (`Clear all`).
   - Right: Live **20-Minute Session Countdown Pill** in Warm Amber (`Session Expires in 19:45` with clock icon). At `00:00`, trigger an elegant glass-backdrop **"Your Search Session Expired — Refresh Search for Latest Prices"** modal. Plus `"View on Map"` split-view toggle button and `"Sort by: Recommended / Price Low to High / Price High to Low / Star Rating"` dropdown.
3. **Two-Column Workspace (280px Left Filter Sidebar + Results Feed / Split Map):**
   - **Left Sidebar (`bg-white rounded-2xl border border-slate-200 p-5`):** Mini interactive map preview card with `"Show on Map"` button, `Reset All` action, `Search by Hotel Name` input, dual-thumb `Price Per Night` range slider (`THB`), `Star Rating` checkboxes (`5★` down to `Unrated`), `TripAdvisor Rating` filter, `Meal Plans` (`Room Only (RO)`, `Bed & Breakfast (BB)`, `Half Board (HB)`, `Full Board (FB)`), `Nearby Landmarks` (top 5 + `"View All Landmarks"` modal), `Location Zones`, and `Facilities` (Pool, Spa, Beachfront, Airport Shuttle, Free Wi-Fi). Mobile: slide-over `Filters` drawer.
   - **Right Results Feed (or 60/40 Split with Interactive Map):**
     - Top highlighted `"Recommended for You"` card with subtle Coral/Teal accent border.
     - Rich horizontal property cards (`rounded-2xl`): 16:10 photo carousel/thumbnail with heart save & `5★` badge, Hotel Title (`Poppins SemiBold`), address + `"Show on map • 2.4 km from centre"`, TripAdvisor rating bubbles (`4.5/5 • 1,240 reviews`), key amenity pills (`Free Cancellation`, `Breakfast Available`), right-aligned pricing column (`THB 4,250 / night`, bold `Total Stay: THB 21,250`, `"Includes taxes & charges"`), and Sunset Coral `See Availability →` CTA routing to `/hotels/[hotelCode]`.

---

#### Screen 3: Hotel Details, Room Selection & Quotation Builder (`/hotels/[hotelCode]`)
1. **Sticky Utility Bar:** Compact search modifier, `"← Back to Search Results"`, and live `"Session Expires in 19:30"` Amber countdown pill.
2. **Property Hero & 5-Photo Bento Gallery:**
   - Property title (`Avani+ Riverside Bangkok`), Amber `5★` badge, full address + `"Show on map"` modal trigger, TripAdvisor badge, Nearby Landmarks distance chips, and top-right outlined Deep Ocean Teal `"Quotation Drawer (N)"` badge button.
   - Asymmetric 5-photo rounded Bento Gallery with `"See all 24 photos"` button opening a sleek full-screen photo lightbox modal.
3. **"Select Your Room" Section with Meal Plan Filters:**
   - Inline date/occupancy quick-adjuster bar (`Recalculate Rooms`).
   - Filter pills: `All Plans`, `Room Only (RO)`, `Bed & Breakfast (BB)`, `Half Board (HB)`, `Full Board (FB)` + `"Free Cancellation Only"` switch.
   - Structured Room Rate Cards (`rounded-2xl`): Room thumbnail, room title (`Deluxe River View King`), bed & size specs, max occupancy icons (`2 Adults, 1 Child`), meal plan pill, policy badge (Emerald `Free Cancellation before Dec 14` or Crimson `Non-Refundable`), strikethrough rack rate + bold total fare in active currency, outlined Deep Ocean Teal `Add to Quote` button, and Sunset Coral `Book Now →` button (simulates CheckRate lock and navigates to `/checkout`).
4. **Property Overview & Categorized Facilities Grid:** Clean multi-column card grid (`Internet`, `Dining & Bars`, `Wellness & Pool`, `Cleanliness & Safety`, `Services`, `Getting Around`, `Languages Spoken`).
5. **Slide-Over Quotation Drawer (`Sheet`):**
   - Triggered by `Add to Quote` or header quote button. Shows selected hotel + room options, traveler/dates summary, total quoted fare, recipient email input, `"Send Quote via Email / PDF"` Deep Ocean Teal CTA, `"Download Quote PDF"`, and `"Clear / Delete Quotation"` action.

---

#### Screen 4: Holiday Packages Catalog (`/packages`) & Itinerary Detail (`/packages/[slug]`)
1. **Packages Catalog (`/packages`):**
   - Editorial teal-gradient mini-hero with floating postcard visual, search/filter bar (Destination, Duration pills: `All`, `2–3 Days`, `4–5 Days`, `5–8 Days`, `2–9 Days`, Budget range slider), and a 3-column grid of stylish package cards showing destination photography, `N Nights / M Days` pill, highlights, inclusion icons (`Hotel + Transfers + Guided Tours`), starting price, and `"View Itinerary & Book →"` CTA.
2. **Package Detail & Booking (`/packages/[slug]`):**
   - Breadcrumb (`Home / Holiday Packages / Phuket & Phi Phi 4N/5D Escape`), package title, Coral italic highlight, duration pill, destinations covered badge, rating, and 4-image editorial collage.
   - **Two-Column Layout:**
     - **Left (65%):** Highlights Strip; **Day-by-Day Vertical Expandable Itinerary Timeline** (Day 1–Day N with Deep Ocean Teal circular day markers, connecting dashed/solid vertical line, expandable activity blocks, overnight hotel chip, and meal badges `B / L / D`); **Inclusions vs Exclusions** split card (Emerald checkmarks vs Rose cross icons); and Cancellation & Terms summary.
     - **Right Sticky Booking Widget (`380px`, `rounded-2xl` floating card):** `"Starting from THB 12,000 / person"`, **Travel Start Date** picker, **Package Tier** radio cards (`Standard 4★` vs `Luxury 5★` with price delta), **Adults & Children** steppers, live itemized price calculation, Sunset Coral full-width `Book Package Online →` button (routes to `/checkout`), and secondary outlined `Send Custom Inquiry` modal trigger.
   - **Bottom Row:** `"More Curated Thailand Packages"` 3-card row.

---

#### Screen 5: Guest / B2B Checkout (`/checkout`) & Unified Confirmation (`/bookings/[ref]/confirmation`)
1. **Checkout (`/checkout` — `1280px` distraction-free container):**
   - **Minimal Secure Header:** VacayyMode logo, `"Session Expires in 18:40"` Amber pill, `"256-Bit SSL Encrypted"` Emerald badge, and **3-Step Horizontal Stepper** (`1. Room/Package Selected ✓` → `2. Guest & Payment Details` → `3. Instant Voucher & Invoice`).
   - **Left Column (`65%`):**
     - Compact Booking Summary Banner (thumbnail, property/package name, dates, meal plan/tier, cancellation policy).
     - **Lead Contact Details Card:** Email*, Mobile Number with Country Code selector*.
     - **Per-Room Traveler Details Cards:** Dynamically renders Room 1, Room 2… inputs (`Title: Mr/Ms/Mrs`, `First Name*`, `Last Name*`, optional Lead Guest auto-fill toggle).
     - **Special Requests Card:** Checkboxes (`Early Check-in`, `High Floor`, `Honeymoon Setup`, `Airport Transfer Note`) + textarea.
     - **Payment Method Selector Card:**
       - Tab/Radio 1: **Pay with Card (Stripe)** — sleek styled card element UI (`Card Number`, `Expiry`, `CVC`, `Billing Country`, Visa/Mastercard/Amex badges).
       - Tab/Radio 2 (Visible & selectable for **Verified B2B Agents**; shown with subtle `"B2B Agent Wallet"` badge): **Pay via Agent Credit Wallet** — displays `Credit Limit`, `Current Used Balance`, `Available Credit`, and live post-booking balance preview.
     - Terms & Conditions + Cancellation Policy acceptance checkbox, and full-width Sunset Coral `Pay & Confirm Booking →` button.
   - **Right Sticky Price Breakup Sidebar (`35%`):** Stay/package summary, Base Fare, Taxes & Service Fees, optional **Loyalty Points Redemption Toggle** (`Use 1,500 pts = -THB 150`), bold **Total Payable** in active currency (plus `THB` settlement note if viewing in another currency), and instant confirmation guarantee.
2. **Confirmation & Unified Voucher + Tax Invoice (`/bookings/[ref]/confirmation`):**
   - Celebratory Emerald confirmation banner (`Booking Confirmed! Reference: VM-2026-849201 • File #: VM-FILE-2026-849201`) with action bar: **Download Combined PDF**, **Print Document**, and **Go to My Bookings**.
   - **Unified Single-Page Document Preview Card** styled like a crisp, print-ready luxury travel document with two clean sections:
     - **Section A — Booking Voucher:** VacayyMode header, Voucher #, Booking Ref, Hotel/Package details, Check-in/Check-out, Room & Meal Plan, Guest Names, Special Requests, Emergency Contact (`+66 0803002866`), and Cancellation Policy.
     - **Section B — Official Tax Invoice:** Invoice #, Billing Entity / B2B Trade License (if agent), Itemized Fare, Taxes, Loyalty Discount, Total Paid, Payment Method & Transaction ID.

---

#### Screen 6: Auth (OTP + B2B Agent Setup) & Customer / Agent Portal (`(auth)` & `(portal)`)
1. **Auth Experience (`/login`, `/register`, `/reset-password` + Quick Modal):**
   - **Split-Screen Editorial Card (`16px` rounded):**
     - Left Panel (`45%`, Deep Ocean Teal `#004668` with coastal overlay, dotted plane path, and handwritten tagline): `"Welcome Back to VacayyMode"` + Traveler vs B2B Travel Agent context switch.
     - Right Panel (`55%`, Pure White): Smooth tabs for **Sign In** and **Create Account**.
       - *Sign In:* Toggle between **Password Login** (`Email`, `Password`, `"Forgot Password?"`) and **6-Digit Email OTP Login** (enter email → `"Send OTP"` → 6-box OTP input with resend timer).
       - *Create Account (B2C):* `First Name`, `Last Name`, `Email`, `Phone (w/ Country Code)`, `Password`, `Confirm Password`.
       - *Reset / Agent Initial Setup (`/reset-password`):* Clean password creation flow for password resets and newly onboarded B2B Agents.
2. **Authenticated Portal (`(portal)` — Shared Clean Top Portal Sub-Nav):**
   - `/my-bookings`: Search/filter bar (`All`, `Confirmed`, `Pending`, `Cancelled`, `Refunded`), booking cards/table with property/package info, dates, total, status pill, and quick actions (`View Unified Voucher & Invoice`, `Download PDF`, `Cancel Booking` with confirmation modal).
   - `/quotations`: Saved Hotel Quotations list showing hotel, room rates, dates, recipient email, status (`Draft` / `Sent`), and actions (`Resend Email`, `Convert to Booking`, `Delete`).
   - `/rewards`: Loyalty Points Dashboard showing glowing Deep Ocean Teal **VacayyMode Rewards Card** (Available Points, THB Value Equivalent, In-House / PointPlus tier badge) + chronological Earn/Redeem transaction ledger.
   - `/agent/statements` *(B2B Agent Only)*: Agency Profile summary (Agency Name, Trade License badge, Verification status), Credit Gauge (`Credit Limit`, `Used Balance`, `Available Credit`), month filter, Debit/Credit/Running Balance statement table, and `Export Statement PDF/CSV`.
   - `/agent/manual-booking` *(B2B Agent Only)*: Clean self-scoped manual booking creation form (Agency pre-locked, Booking Type `Hotel` / `Package`, Guest & Stay details, Cost/Markup/Total live calculator, instant submit to generate Voucher + Invoice).

---

#### Screen 7: Trip Lookup, Editorial Support, FAQ, Legal & Partner Onboarding
1. **Find My Booking (`/find-booking`):** Focused frosted card over subtle coastal backdrop—lookup by `Booking Reference (e.g., VM-2026-XXXXXX)` + `Lead Email` or `Booking Date`, revealing live booking details & Unified Voucher/Invoice download without requiring login.
2. **Contact Us (`/contact-us`):** Compact Deep Ocean Teal editorial banner (`"How Can We Help You?"`), two-column layout with left **Deep Ocean Teal Contact Card** (`+66 0803002866`, WhatsApp chat button, `info@vacayymode.com`, Bangkok office hours) and right **Structured Inquiry/Feedback Form** (`Full Name`, `Phone`, `Email`, `Feedback Type`, `Related Topic`, `Product`, `Booking Reference`, `Message`, Sunset Coral `Submit Inquiry →`).
3. **FAQ (`/faq`):** Searchable FAQ with category filter pills (`Bookings & Vouchers`, `Payments & Currency`, `Cancellations & Refunds`, `B2B Travel Agents`, `Holiday Packages`) and smooth expandable accordion cards.
4. **About Us (`/about-us`), Terms (`/terms-and-conditions`), Privacy (`/privacy-policy`):** Clean editorial reading layouts with sticky table-of-contents sidebar on legal pages and visual story highlights on About Us.
5. **Become a Partner (`/become-a-partner`) & List Your Property (`/list-your-property`):** High-conversion onboarding pages featuring benefit cards (wholesale Thailand rates, instant B2B credit wallet, automated voucher+invoice PDFs, dedicated agent dashboard) and dedicated application forms (`Agency/Property Name`, `Contact Person`, `Email`, `Phone`, `Country/City`, `Trade License / Property License Upload` dropzone, `Submit Application →`).

---

### 4. CODE ARCHITECTURE & QUALITY REQUIREMENTS

- **File Organization (Matching `docs/01-architecture-and-setup.md`):**
  - Place routes cleanly under `src/app/(public)/...`, `src/app/(auth)/...`, and `src/app/(portal)/...`.
  - Place reusable UI primitives in `src/components/ui/`, layout components in `src/components/layout/`, search/map/timer components in `src/components/search/`, booking/quote/checkout/voucher components in `src/components/booking/`, and shared context/mock data/currency formatters in `src/lib/currency.ts` and `src/types/`.
- **Interactive Completeness:**
  - Make **every interactive element genuinely work** on the client with rich realistic Thailand travel data (`Bangkok`, `Phuket`, `Pattaya`, `Krabi`, `Chiang Mai`, `Koh Samui`): working currency converter (`THB`, `USD`, `EUR`, `GBP`, `CHF`, `AUD`), live hotel filters & sort, working 20-minute countdown timer, interactive Quotation Drawer add/remove/send, functional Package itinerary accordion & tier price calculator, dynamic Per-Room traveler form & payment method toggle on Checkout, and instant Unified Voucher + Invoice preview.
  - Use clean custom CSS animations/transitions (`framer-motion` or Tailwind transitions) for hero parallax, 3D carousel transitions, drawer slides, and smooth hover lifts—without sacrificing accessibility (`aria-labels`, keyboard navigation, proper contrast ratios).
```

---

## Usage Notes for the Team

- **Step 1 (Design / Visual Prototyping):** If generating screens individually in **Google Stitch**, use the individual screen prompts in [03-storefront-and-stitch-design.md](file:///Users/mdaqil/Documents/vacayymode/docs/03-storefront-and-stitch-design.md#L45-L200) alongside the **Visual Signature & Creative Motifs** in Section 1 above.
- **Step 2 (Full Frontend Code Generation):** Paste the **Copy-Paste Master Prompt** above directly into your AI coding assistant to scaffold the entire `(public)`, `(auth)`, and `(portal)` Next.js frontend first.
- **Step 3 (Next Phase — Admin Portal):** Once the user-facing storefront & portal UI is reviewed and finalized, generate the `/admin/*` operations portal separately from [05-admin-portal-spec.md](file:///Users/mdaqil/Documents/vacayymode/docs/05-admin-portal-spec.md).
