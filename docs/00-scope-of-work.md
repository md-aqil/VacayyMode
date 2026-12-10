# 00 — Client Scope of Work & Frontend Audit

**Prepared:** December 2026  
**Sources:** Live Frontend Audit ([vacayymode.com](https://vacayymode.com/)) & Product Requirements Meeting (Dec 2, 2026 — Rashma Ishlavath & Mukesh)

---

## Part 1: Legacy Frontend Page-by-Page Audit (`vacayymode.com`)

### Global Components
- **Header:** Brand logo, **Multi-Currency Switcher** (`THB` default + EUR, USD, CHF, GBP, AUD + 100+ currencies), and **Login / Register** modal (Email, Password, hidden OTP field, Forgot Password, Sign Up).
- **Footer:** Newsletter bar (Homepage), Contact details (`+66 0803002866`, WhatsApp, `info@vacayymode.com`), Company/Policy/Partner links, Social links, and copyright.

### Existing Page Inventory & Gaps

| # | Page / Route | Current Functionality | Gaps / Rebuild Fixes Needed |
|---|---|---|---|
| 1 | **Homepage** (`/`) | Hero search (destination, dates, rooms/adults/children), Recommended Hotels grid, Popular Destinations cards, Newsletter | Popular Destination cards look like multi-day packages but trigger hotel searches—must become true **itinerary-based bookable packages** |
| 2 | **Hotel Search Results** (`/accommodation/search-result.html`) | Modify search, 20-min session timer, Map view toggle, Sidebar filters (name, price, stars, TripAdvisor, landmarks, zones, facilities), Sort & Pagination | Static/cached data & leftover template text (e.g., *"Berlin: 566 properties found"*); replace with live **Hotelbeds API** + clean custom UI |
| 3 | **Hotel Details** (`/accommodation/search-details.html`) | Photo gallery, landmarks, room search modifier, Meal Plan filter (`RO/BB/HB/FB`), room cards, **Add to Quote / Send Quote** drawer, amenities | Preserve Quotation workflow & wire to live **Hotelbeds CheckRate** |
| 4 | **Guest Checkout** (`/accommodation/guest-detils.html`) | Booking summary, Email + Phone w/ country code, Per-room traveler details, Special requests, Price breakup, Terms checkbox | Fix route typo (`guest-detils.html`) & address artifact (`Bangkok, Italy`); add **Stripe** + **B2B Agent Credit** checkout & **Unified Voucher + Invoice** |
| 5 | **Contact Us** (`/contact-us`) | Contact info + Inquiry/Feedback form (`name`, `phone`, `email`, `feedback`, `related`, `product`, `reference_number`, `message`) | Route cleanly to Admin Inquiries & Feedback console |
| 6–8 | **About Us / Terms / Privacy** | Informational copy | Migrate to clean URLs & CMS editability |
| 9–11 | **FAQ / Become a Partner / List Your Property** | Breadcrumb header & footer only | **Empty stubs** — populate via CMS + add partner/property onboarding forms |

---

## Part 2: Full Platform Rebuild Scope of Work

### 1. Project Objective
Design and build the **VacayyMode** travel booking platform from scratch as a unified **B2C & B2B Travel Portal** featuring:
- A modern **Customer & Agent Storefront** with real-time hotel availability via the **Hotelbeds API**, bookable **Holiday Packages**, and **Stripe** / **Agent Credit** checkout.
- A consolidated **Admin & Operations Portal** covering organization/staff, manual & online bookings, sales markup rules, finance/accounting, supplier & agent management, CMS, and filter-driven reporting.

### 2. User Roles
1. **Super Admin:** Full access across branches, staff, sales rules, manual bookings (for any agent/customer), finance, CMS, suppliers, agents, packages, and reports.
2. **Branch Staff:** Branch-scoped operational access organized by Department and Designation, with login tracking.
3. **B2B Travel Agents:** Authenticated portal access with agency profile, trade license, custom markups/commissions, credit limit/ledger, account statements, quotations, and loyalty points.
4. **B2C Customers:** Public browsing, auth (with OTP & password reset), online booking, trip lookup, unified vouchers/invoices, inquiries, and loyalty points.
5. **Suppliers:** Managed in backend for contracting, package/manual booking fulfillment, and active/inactive control.

### 3. Explicit Exclusions & Consolidations (Agreed in Review)
- **Excluded — Staff Exit Report:** Confirmed unused by operations.
- **Excluded — Top Destination & Online/Offline Search Reports:** Confirmed unnecessary.
- **Consolidated — Reports & Sales Rules:** Merge duplicate Confirmed/Cancelled & B2B/B2C report pages into unified filter-driven views; merge duplicate B2C/B2B sales rules into one module.
- **Combined — Voucher + Invoice:** Generate and present Booking Voucher and Invoice together in a unified document/view.

### 4. Client Dependencies Before Live Launch
1. **Hotelbeds API Key & Secret:** Client already holds an API key; required to verify sandbox/live Hotelbeds APItude endpoints.
2. **Loyalty Decision:** Confirm **In-house points** vs. **PointPlus** API integration (system ships with an `ILoyaltyProvider` adapter supporting both).
3. **Content Assets:** Copy for `FAQ`, `Become a Partner`, `List Your Property`, plus initial Holiday Package itineraries and pricing.
4. **Stripe Keys:** Live/test Stripe API & webhook keys.
