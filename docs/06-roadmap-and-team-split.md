# 06 — Phased Delivery Roadmap & 2-Developer Task Split

---

## 1. Phase Breakdown

### Phase 1 — Core Storefront, Booking Engine & Essential Admin (MVP)
1. **Foundation:** Next.js + Tailwind/`shadcn/ui`, PostgreSQL + Prisma schema, Auth + 4-role RBAC + OTP + Login audit.
2. **Public Storefront:** Homepage (dual search, featured hotels & packages), Hotel Search Results (20-min timer, filters, map), Hotel Details + Quotation Drawer, Holiday Packages Catalog & Day-by-Day Itinerary, Checkout (Stripe + B2B Agent Credit), Unified Voucher+Invoice PDF, Contact/FAQ/CMS pages.
3. **Hotelbeds APItude:** Content sync/cache (`DestinationCache` + `HotelContentCache`), Availability Search + `SalesRule` markup, `CheckRate` lock, Booking & Cancellation with rollback guard.
4. **Core Admin:** Bookings Console + Manual Booking, Unified Sales Rules, Suppliers, Agents, Holiday Packages CRUD, Website CMS, Inquiries.

### Phase 2 — Full Finance, Consolidated Reports, Messages & Loyalty
1. **Finance Hub:** Statement of Accounts (SOA), Invoices sender, Refunds workflow, Agent Statements & Credit Logs, Customer Sales Summary / Profitability / Ledger, Trade License verification.
2. **Consolidated Reports:** Unified filter-driven reporting engine + CSV/PDF export.
3. **Operations Polish:** Redesigned Threaded Messages UI + Staff Login/Booking Reports.
4. **Loyalty Activation:** Enable In-House points earn/burn or wire `PointPlusLoyaltyProvider`.

---

## 2. Parallel 2-Developer Task Split

| Sprint | **Developer A (Frontend, Storefront & Admin UI)** | **Developer B (Backend API, DB, Hotelbeds & Stripe)** |
|---|---|---|
| **Week 1: Foundation** | • Scaffold Next.js + Tailwind + `shadcn/ui` + `Poppins`/`Inter` theme tokens<br>• Build Storefront Header, Currency Switcher, Login/OTP Modal, Footer<br>• Build Admin Layout, Sidebar & Role Guards | • Provision PostgreSQL + Redis + `prisma/schema.prisma` + `seed.ts`<br>• Implement Auth, OTP, Reset Password & RBAC middleware<br>• Build `/api/admin/organization/*`, `/api/admin/suppliers/*`, `/api/admin/agents/*` |
| **Week 2: Search & Packages** | • Build Homepage (Dual Search, Featured Hotels & Packages)<br>• Build Hotel Search Results (Sidebar filters, Map view, 20m timer)<br>• Build Hotel Details + Quotation Drawer & Package Itinerary Page | • Build Hotelbeds `X-Signature` client + Content Sync (`DestinationCache`, `HotelContentCache`)<br>• Build Hotel Search + `SalesRule` markup engine (`lib/pricing.ts`)<br>• Build Packages CRUD APIs & Quotations email API |
| **Week 3: Checkout, Docs & Core Admin** | • Build Checkout page (Stripe `PaymentElement` + Agent Credit option)<br>• Build Confirmation & Unified Voucher+Invoice view<br>• Build Admin Bookings Console, Manual Booking form, Packages & CMS UI | • Implement Hotelbeds `CheckRate` + Stripe `PaymentIntent` + `/api/webhooks/stripe` (with rollback guard) + Agent Credit checkout<br>• Build Combined Voucher+Invoice PDF generator (`lib/pdf`)<br>• Build Manual Booking & Cancel APIs |
| **Week 4+: Finance, Reports & Loyalty** | • Build Finance Hub tabs & Consolidated Reports UI<br>• Build Redesigned Messages Inbox UI<br>• Build Loyalty UI & Populate FAQ/Partner pages | • Build Finance SOA, Agent Statements, Credit Logs, Refunds, Customer Ledger & Profitability queries<br>• Build Consolidated Report aggregations + CSV exports<br>• Wire `ILoyaltyProvider` (In-House / PointPlus) + End-to-End QA |

---

## 3. Pre-Launch Verification & QA Checklist
- [ ] **Hotelbeds Certification:** Test Search → CheckRate → Confirm → Cancel against Hotelbeds sandbox & production credentials; verify 20-min expired `rateKey` modal UX.
- [ ] **Stripe Webhooks & Rollback:** Test `payment_intent.succeeded`, `payment_intent.payment_failed`, and `charge.refunded` via Stripe CLI; verify idempotency and automatic refund/alert when Hotelbeds rejects post-payment.
- [ ] **B2B Agent Credit Isolation:** Verify atomic balance updates in `AgentProfile`, `AgentCreditLog`, and `AgentStatementEntry`; ensure an agent cannot exceed `creditLimit` or view another agent's records.
- [ ] **Financial Precision:** Verify `costAmount + markupAmount + taxAmount - loyaltyDiscount == totalAmount` across `THB` and converted display currencies (`displayTotalAmount`, `fxRateSnapshot`).
- [ ] **RBAC Boundaries:** Confirm `B2C_CUSTOMER` cannot access `/admin/*` or `/api/admin/*`, and `B2B_AGENT` manual booking forces `agentId` to their own account.
- [ ] **Unified PDF Output:** Verify Combined Voucher + Tax Invoice PDF renders cleanly for single-room hotels, multi-room hotels, and multi-traveler Holiday Packages.
