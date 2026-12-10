# 04 — Backend APIs & Core Integrations

---

## 1. REST API Route Map (`src/app/api/*`)

| Domain | Endpoints | Auth / Role |
|---|---|---|
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/otp/send`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `POST /api/auth/logout` | Public |
| **Hotels (Hotelbeds)** | `GET /api/destinations?q=`, `POST /api/hotels/search`, `GET /api/hotels/[code]`, `POST /api/hotels/checkrate` | Public |
| **Currency** | `GET /api/currencies`, `POST /api/currencies/select` | Public |
| **Packages** | `GET /api/packages`, `GET /api/packages/[slug]`, `POST /api/admin/packages`, `PATCH /api/admin/packages/[id]` | Public / Admin |
| **Quotations** | `GET /api/quotations`, `POST /api/quotations`, `POST /api/quotations/[id]/send`, `DELETE /api/quotations/[id]` | Public / Auth |
| **Checkout & Payments** | `POST /api/checkout/session`, `POST /api/checkout/agent-credit`, `POST /api/webhooks/stripe` | Public / Agent / Stripe |
| **Bookings & Docs** | `GET /api/bookings`, `GET /api/bookings/lookup`, `GET /api/bookings/[ref]/pdf`, `POST /api/bookings/[ref]/cancel` | Auth / Public Lookup |
| **Manual Bookings** | `POST /api/bookings/manual` | `SUPER_ADMIN`, `STAFF`, `B2B_AGENT` |
| **Admin Org & Rules** | `/api/admin/organization/*`, `/api/admin/sales-rules/*`, `/api/admin/suppliers/*`, `/api/admin/agents/*` | `SUPER_ADMIN` / `STAFF` |
| **Finance & Reports** | `GET /api/admin/finance/soa`, `GET /api/admin/finance/customer-ledger`, `POST /api/admin/finance/refunds`, `GET /api/admin/reports/export` | `SUPER_ADMIN` / `STAFF` |
| **CMS, Messages, Inquiries** | `/api/admin/cms/*`, `/api/messages/*`, `POST /api/inquiries`, `POST /api/inquiries/newsletter` | Mixed |
| **Loyalty** | `GET /api/loyalty/balance`, `POST /api/admin/loyalty/config` | Auth / Admin |

---

## 2. Hotelbeds APItude Integration Pipeline (`src/lib/hotelbeds/`)

### 2.1 Request Signing (`client.ts`)
Every Hotelbeds APItude HTTP request must include:
```ts
const timestamp = Math.floor(Date.now() / 1000).toString();
const signature = crypto
  .createHash("sha256")
  .update(process.env.HOTELBEDS_API_KEY! + process.env.HOTELBEDS_API_SECRET! + timestamp)
  .digest("hex");

// Headers:
// "Api-key": process.env.HOTELBEDS_API_KEY
// "X-Signature": signature
// "Accept": "application/json"
// "Content-Type": "application/json"
```

### 2.2 Static Content Sync & Cache Strategy (`HotelContentCache` + `DestinationCache`)
Hotelbeds Availability responses do not include full hotel photo galleries, facility descriptions, or destination autocomplete lists.
- Build a background sync script/job (`scripts/sync-hotelbeds-content.ts` + `/api/admin/hotelbeds/sync`) that fetches Thailand destinations & hotel static metadata from Hotelbeds **Content API** (`/hotel-content-api/1.0/hotels`, `/locations/destinations`) into `DestinationCache` and `HotelContentCache`.
- Homepage destination autocomplete queries `DestinationCache` & `HotelContentCache` locally (< 20ms) without hitting Hotelbeds rate limits.

### 2.3 Search → Markup → CheckRate → Book Flow
1. **Search (`POST /api/hotels/search`):**
   - Calls Hotelbeds `/hotel-api/1.0/hotels` with check-in, check-out, occupancy, and destination/hotel codes.
   - Merges static metadata from `HotelContentCache`.
   - Applies `SalesRule` markup (`src/lib/pricing.ts`):
     - Priority: `B2B Agent-specific` → `B2B Global` → `B2C Star-rating` → `B2C Global`.
   - Caches search session (`searchSessionId`) in Redis with a **20-minute TTL** for the countdown timer.
2. **CheckRate (`POST /api/hotels/checkrate`):**
   - Triggered when user clicks **Book Now** on a room rate.
   - Calls `/hotel-api/1.0/checkrates` using the `rateKey` to confirm live price and cancellation policy.
   - Locks `rateKey` + server-calculated `THB` pricing into a checkout session (Redis / `UNCONFIRMED` `Booking`).
3. **Booking Confirmation:**
   - Executed **only after** verified payment (Stripe webhook OR atomic Agent Credit deduction).
   - Calls `/hotel-api/1.0/bookings` with traveler names and `clientReference = booking.bookingRef`.
   - **Failure / Rollback Guard:** If Hotelbeds rejects confirmation after Stripe payment succeeds (e.g., room sold out), automatically mark `Booking` status `CANCELLED` / create a `Refund` record (triggering Stripe Refund API or queueing manual recovery) and post a high-priority alert in Admin `Messages`.

---

## 3. Dual Checkout Pipeline (Stripe + B2B Agent Credit)

### 3.1 Option A: Stripe Card Checkout (`POST /api/checkout/session` + `POST /api/webhooks/stripe`)
1. Server re-validates Hotelbeds CheckRate or `PackageTier` price in `THB` + optional Loyalty discount.
2. Converts `totalAmount` to user's `displayCurrency` using `CurrencyRate` and snapshots `fxRateSnapshot`.
3. Creates `Booking` (`status: UNCONFIRMED`, `paymentMethod: STRIPE_CARD`, `paymentStatus: PENDING`) and Stripe `PaymentIntent` with `metadata: { bookingId, bookingRef }`.
4. Webhook `/api/webhooks/stripe`:
   - Verifies `stripe-signature` header.
   - Idempotency check: if `booking.paymentStatus === 'PAID'`, return `200 OK` immediately.
   - On `payment_intent.succeeded`: confirm with Hotelbeds (if `HOTEL`) → update `Booking` (`CONFIRMED`, `PAID`) → insert `FinancialTransaction` + `CustomerLedgerEntry` → create linked `Voucher` + `Invoice` → generate **Combined PDF** → award loyalty points → send confirmation email.
   - On `charge.refunded`: update `Refund` (`COMPLETED`) and `Booking` (`REFUNDED`), reverse loyalty points.

### 3.2 Option B: B2B Agent Credit Wallet Checkout (`POST /api/checkout/agent-credit`)
- Available only when authenticated as `B2B_AGENT` with `verificationStatus === 'VERIFIED'`.
- Runs inside a single Prisma `db.$transaction`:
  1. Checks `(agent.currentBalance + booking.totalAmount) <= agent.creditLimit` (or available prepaid credit depending on credit model).
  2. Deducts/updates `AgentProfile.currentBalance`.
  3. Writes `AgentCreditLog` and `AgentStatementEntry` (`monthKey`, `debit`, `credit`, `balance`, `bookingRef`).
  4. Confirms Hotelbeds booking (if `HOTEL`), updates `Booking` (`CONFIRMED`, `PAID`, `paymentMethod: AGENT_CREDIT`), generates **Combined Voucher+Invoice PDF**, and awards agent loyalty points.

---

## 4. Manual Booking Endpoint (`POST /api/bookings/manual`)
- Allowed roles: `SUPER_ADMIN`, `STAFF`, `B2B_AGENT`.
- **Role scoping:**
  - If `B2B_AGENT`: `agentId` is **forced** to `session.user.id` server-side.
  - If `SUPER_ADMIN` or `STAFF`: accepts optional `agentId` or `customerId` from form.
- Generates unique `bookingRef` (`VM-YYYY-XXXXXX`) and `fileNumber` (`VM-FILE-YYYY-XXXXXX`), computes financials (`costAmount`, `markupAmount`, `commissionAmount`, `agentAmount`, `taxAmount`, `totalAmount`), inserts `Booking` (`channel: MANUAL_OFFLINE`), creates `Voucher` + `Invoice`, and generates the Combined PDF.

---

## 5. Unified Voucher & Invoice PDF Generator (`src/lib/pdf/`)
- **Single Combined Document:** Renders **Page 1: Booking Voucher** (VacayyMode branding, Voucher #, Booking Ref, File #, Hotel/Package details, Check-in/out, Room & Meal Plan, Guest names, Special Requests, Cancellation Policy) and **Page 2 (or bottom section): Tax Invoice** (Invoice #, Billing entity/Agent Trade License, Itemized Fare, Taxes, Loyalty Discount, Paid Amount, Payment Method/Ref).
- Exposed via `GET /api/bookings/[ref]/pdf` (authorized by session or matching lookup token) and stored in S3/R2 (`combinedPdfUrl`).

---

## 6. Loyalty & PointPlus Adapter (`src/lib/loyalty/`)

```ts
export interface ILoyaltyProvider {
  getBalance(userId: string): Promise<number>;
  earnPoints(userId: string, bookingRef: string, amountThb: number): Promise<number>;
  redeemPoints(userId: string, bookingRef: string, points: number): Promise<{ discountThb: number }>;
  reversePoints(userId: string, bookingRef: string): Promise<void>;
}
```

- `getLoyaltyProvider()` inspects `RewardProgramConfig.provider`:
  - `IN_HOUSE` → uses `InHouseLoyaltyProvider` (Prisma `RewardAccount` + `RewardTransaction`).
  - `POINTPLUS` → uses `PointPlusLoyaltyProvider` (wraps PointPlus REST API using `RewardAccount.pointPlusId`).
- Respects `enableForCustomers` and `enableForAgents` flags before awarding or redeeming points.
