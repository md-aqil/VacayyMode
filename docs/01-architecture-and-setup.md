# 01 — Architecture, Repo Setup & RBAC

---

## 1. Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | **Next.js (App Router, TypeScript)** | Unified React frontend, Server Components, and API Route Handlers (`/api/*`) |
| **Styling & UI** | **Tailwind CSS + `shadcn/ui` + `lucide-react`** | Rapid component system matching VacayyMode Stitch tokens (`#004668` & `#FF5A36`) |
| **Typography** | **`Poppins` + `Inter`** (`next/font/google`) | Headings/prices in `Poppins`; tables/UI copy in `Inter` |
| **Database & ORM** | **PostgreSQL + Prisma ORM** | ACID transactions for financial ledgers, credit balances, and `Decimal(12,2)` precision |
| **Auth** | **Auth.js (NextAuth v5) / Custom JWT + HTTP-Only Cookies** | Email/Password, OTP login, password reset, and strict 4-role RBAC |
| **Hotel API** | **Hotelbeds APItude (Booking + Content API)** | Real-time availability, CheckRate price lock, booking, cancellation, and cached static content |
| **Payments** | **Stripe (`stripe` + `@stripe/react-stripe-js`)** | Card checkout (`PaymentIntents`) + idempotent webhooks + refunds |
| **Cache** | **Redis (Upstash / Docker)** | 20-minute Hotelbeds search/rateKey session locks and FX currency rates |
| **PDFs** | **`@react-pdf/renderer` or Playwright HTML→PDF** | Unified Voucher + Tax Invoice PDF and Manual Booking PDF |
| **Storage & Email** | **S3 / Cloudflare R2 + Resend / SMTP** | Trade licenses, CMS images, PDFs, OTPs, quotes, and booking confirmations |

---

## 2. Repository Directory Structure

```text
vacayymode/
├── docs/                          # Modular engineering & design specs
├── prisma/
│   ├── schema.prisma              # Full PostgreSQL schema (docs/02-database-schema.md)
│   ├── seed.ts                    # Super Admin, default branch, currency rates, CMS pages
│   └── migrations/
├── src/
│   ├── app/
│   │   ├── (public)/              # Customer & Guest Storefront
│   │   │   ├── page.tsx                         # Homepage (Hotels + Packages search, deals)
│   │   │   ├── hotels/
│   │   │   │   ├── search/page.tsx              # Results + filters + map + 20m timer
│   │   │   │   └── [hotelCode]/page.tsx         # Hotel details + rooms + Quotation builder
│   │   │   ├── packages/
│   │   │   │   ├── page.tsx                     # Holiday Packages catalog
│   │   │   │   └── [slug]/page.tsx              # Day-by-day itinerary + online booking
│   │   │   ├── checkout/page.tsx                # Guest details + Stripe / Agent Credit checkout
│   │   │   ├── bookings/[ref]/confirmation/page.tsx  # Unified Voucher + Invoice view
│   │   │   ├── find-booking/page.tsx            # Trip lookup by ref + email/date
│   │   │   ├── contact-us/page.tsx
│   │   │   ├── faq/page.tsx
│   │   │   ├── about-us/page.tsx
│   │   │   ├── terms-and-conditions/page.tsx
│   │   │   ├── privacy-policy/page.tsx
│   │   │   ├── become-a-partner/page.tsx
│   │   │   └── list-your-property/page.tsx
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx                   # Email/Password + OTP login + Forgot password
│   │   │   ├── register/page.tsx                # B2C registration
│   │   │   └── reset-password/page.tsx          # Password reset & Agent initial setup
│   │   ├── (portal)/              # Authenticated Customer & B2B Agent Portal
│   │   │   ├── my-bookings/page.tsx
│   │   │   ├── quotations/page.tsx
│   │   │   ├── rewards/page.tsx
│   │   │   └── agent/
│   │   │       ├── statements/page.tsx          # B2B Agent statements & credit ledger
│   │   │       └── manual-booking/page.tsx      # Agent self-scoped manual booking
│   │   ├── (admin)/admin/         # Admin & Branch Staff Operations Portal
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx                         # KPI Dashboard (Online vs Offline sales)
│   │   │   ├── organization/page.tsx            # Company, Branches, Depts, Designations, Staff
│   │   │   ├── sales-rules/page.tsx             # Unified B2C & B2B Markups
│   │   │   ├── bookings/
│   │   │   │   ├── page.tsx                     # Unified Bookings Console
│   │   │   │   └── manual/new/page.tsx          # Manual booking form
│   │   │   ├── vouchers-invoices/page.tsx
│   │   │   ├── finance/page.tsx                 # SOA, Invoices, Refunds, Ledgers, Licenses
│   │   │   ├── reports/page.tsx                 # Filter-driven unified Reports hub
│   │   │   ├── suppliers/page.tsx
│   │   │   ├── agents/page.tsx
│   │   │   ├── packages/page.tsx
│   │   │   ├── cms/page.tsx
│   │   │   ├── messages/page.tsx                # Redesigned modern Messages Inbox
│   │   │   ├── inquiries/page.tsx
│   │   │   └── loyalty/page.tsx
│   │   └── api/                   # Route Handlers (docs/04-backend-apis-and-integrations.md)
│   ├── components/
│   │   ├── ui/                    # shadcn/ui primitives
│   │   ├── layout/                # Header, Currency Switcher, Footer, Admin Sidebar
│   │   ├── search/                # Dual search, Filters, Map view, Session timer
│   │   ├── booking/               # Room list, Quotation drawer, Checkout, VoucherInvoicePDF
│   │   └── admin/                 # DataTables, Report filters, Messages thread UI
│   ├── lib/
│   │   ├── db.ts                  # Prisma singleton
│   │   ├── auth.ts                # Session, RBAC guards, OTP helpers
│   │   ├── currency.ts            # THB base FX conversion & formatting
│   │   ├── pricing.ts             # Cost + Markup + Commission + Tax calculator
│   │   ├── hotelbeds/             # APItude client, X-Signature auth, content cache
│   │   ├── stripe.ts              # Stripe client + webhook verifier
│   │   ├── loyalty/               # ILoyaltyProvider + InHouse + PointPlus adapter
│   │   ├── pdf/                   # Combined Voucher+Invoice PDF generator
│   │   ├── storage.ts             # S3/R2 upload & signed URLs
│   │   └── mail.ts                # Email sender & templates
│   └── types/                     # Shared TypeScript DTOs & Zod schemas
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 3. Environment Variables (`.env.example`)

```env
# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"

# Database & Cache
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/vacayymode?schema=public"
REDIS_URL="redis://localhost:6379"

# Auth
AUTH_SECRET="replace-with-32-byte-random-secret"
OTP_EXPIRY_MINUTES=10

# Hotelbeds APItude
HOTELBEDS_API_KEY=""
HOTELBEDS_API_SECRET=""
HOTELBEDS_BASE_URL="https://api.test.hotelbeds.com" # switch to https://api.hotelbeds.com in prod

# Stripe
STRIPE_SECRET_KEY=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""
STRIPE_WEBHOOK_SECRET=""

# Storage (S3 / R2)
S3_ENDPOINT=""
S3_BUCKET="vacayymode-assets"
S3_ACCESS_KEY_ID=""
S3_SECRET_ACCESS_KEY=""

# Email (SMTP / Resend)
SMTP_HOST=""
SMTP_PORT=587
SMTP_USER=""
SMTP_PASS=""
EMAIL_FROM="VacayyMode <noreply@vacayymode.com>"

# Loyalty (Phase 2 PointPlus optional)
LOYALTY_PROVIDER="IN_HOUSE" # IN_HOUSE | POINTPLUS
POINTPLUS_API_URL=""
POINTPLUS_API_KEY=""
```

---

## 4. Authentication & RBAC Matrix

### 4.1 Role Capabilities

| Capability | `SUPER_ADMIN` | `STAFF` | `B2B_AGENT` | `B2C_CUSTOMER` |
|---|---|---|---|---|
| Browse Hotels, Packages & Checkout | Yes | Yes | Yes | Yes |
| Pay Online via B2B Agent Credit Wallet | No | No | Yes (if verified & within limit) | No |
| Save / Send Quotations | Yes | Yes | Yes | Yes |
| Create Manual Booking | Any Agent / Customer | Branch-scoped | Own Agency only (auto-selected) | No |
| View Bookings & Vouchers/Invoices | All | Branch-scoped | Own Agency bookings only | Own bookings only |
| Manage Organization, Staff, Suppliers | Yes | Limited (branch-scoped) | No | No |
| Manage Agents, Sales Rules, CMS, Finance | Yes | Configurable | No | No |
| View Agent Statements & Credit Logs | All Agents | Read-only (if permitted) | Own Statement & Credit | No |

### 4.2 Auth Flows
1. **Standard Sign Up (`B2C_CUSTOMER`):** Validates `firstName`, `lastName`, `email`, `phone`, `password` + `confirmPassword`. Hashes password with `bcrypt`/`argon2`.
2. **Sign In + Optional OTP:** Email + Password verification; optional **Login via OTP** (generates 6-digit hashed `OtpToken` with 10-min TTL via email). Every attempt (success or failure) writes to `LoginHistory`.
3. **Forgot Password:** Generates time-limited `OtpToken` (`purpose: PASSWORD_RESET`) and emails reset link.
4. **B2B Agent Onboarding:** Admin creates `User` (`role: B2B_AGENT`, `mustChangePassword: true`) + `AgentProfile`, and emails an initial password + one-time password setup link (`purpose: AGENT_SETUP`) so the agent can set their own password on first login.
