# 02 — Complete Database Schema (`prisma/schema.prisma`)

> **Financial Rule:** Store all monetary values using `Decimal(12, 2)` in base accounting currency (`THB`), and snapshot `displayCurrency`, `displayTotalAmount`, and `fxRateSnapshot` on `Booking` when a user checks out in another currency. Never use floating-point numbers for money.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ==========================================
// 1. AUTH, RBAC & AUDIT
// ==========================================
enum UserRole {
  SUPER_ADMIN
  STAFF
  B2B_AGENT
  B2C_CUSTOMER
}

model User {
  id                  String    @id @default(cuid())
  email               String    @unique
  passwordHash        String
  role                UserRole  @default(B2C_CUSTOMER)
  firstName           String
  lastName            String
  phone               String?
  countryCode         String?   @default("+66")
  isActive            Boolean   @default(true)
  mustChangePassword  Boolean   @default(false)
  createdAt           DateTime  @default(now())
  updatedAt           DateTime  @updatedAt

  staffProfile        StaffProfile?
  agentProfile        AgentProfile?
  loginHistory        LoginHistory[]
  bookings            Booking[]            @relation("CustomerBookings")
  agentBookings       Booking[]            @relation("AgentBookings")
  createdManual       Booking[]            @relation("CreatedByStaff")
  quotations          Quotation[]
  rewardAccount       RewardAccount?
  sentMessages        Message[]            @relation("SentMessages")
  receivedMessages    Message[]            @relation("ReceivedMessages")
  tradeLicenses       TradeLicense[]
  customerLedgers     CustomerLedgerEntry[]
}

model OtpToken {
  id        String   @id @default(cuid())
  email     String
  codeHash  String
  purpose   String   // LOGIN_OTP | PASSWORD_RESET | AGENT_SETUP
  expiresAt DateTime
  usedAt    DateTime?
  createdAt DateTime @default(now())

  @@index([email, purpose])
}

model LoginHistory {
  id         String    @id @default(cuid())
  userId     String?
  emailTried String
  role       UserRole?
  success    Boolean
  ipAddress  String?
  userAgent  String?
  failReason String?
  createdAt  DateTime  @default(now())

  user       User?     @relation(fields: [userId], references: [id], onDelete: SetNull)

  @@index([userId, createdAt])
  @@index([success, createdAt])
}

// ==========================================
// 2. ORGANIZATION & STAFF
// ==========================================
model Company {
  id        String   @id @default(cuid())
  name      String
  legalName String?
  taxId     String?
  email     String?
  phone     String?
  address   String?
  logoUrl   String?
  branches  Branch[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Branch {
  id        String         @id @default(cuid())
  companyId String
  name      String
  country   String
  city      String
  address   String?
  phone     String?
  isActive  Boolean        @default(true)
  company   Company        @relation(fields: [companyId], references: [id])
  staff     StaffProfile[]
  bookings  Booking[]
  createdAt DateTime       @default(now())
}

model Department {
  id        String         @id @default(cuid())
  name      String         @unique
  staff     StaffProfile[]
  createdAt DateTime       @default(now())
}

model Designation {
  id        String         @id @default(cuid())
  name      String         @unique
  staff     StaffProfile[]
  createdAt DateTime       @default(now())
}

model StaffProfile {
  id            String       @id @default(cuid())
  userId        String       @unique
  branchId      String
  departmentId  String?
  designationId String?
  employeeCode  String?      @unique

  user          User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  branch        Branch       @relation(fields: [branchId], references: [id])
  department    Department?  @relation(fields: [departmentId], references: [id])
  designation   Designation? @relation(fields: [designationId], references: [id])
}

// ==========================================
// 3. SUPPLIERS & B2B AGENTS
// ==========================================
model Supplier {
  id        String   @id @default(cuid())
  name      String
  address   String?
  city      String?
  state     String?
  country   String
  phone     String?
  email     String?
  isActive  Boolean  @default(true) // Deactivate without deleting history
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  bookings  Booking[]
  packages  HolidayPackage[]
}

enum VerificationStatus {
  PENDING
  VERIFIED
  REJECTED
}

model AgentProfile {
  id                 String                @id @default(cuid())
  userId             String                @unique
  agencyName         String
  country            String?
  city               String?
  address            String?
  creditLimit        Decimal               @default(0) @db.Decimal(12, 2)
  currentBalance     Decimal               @default(0) @db.Decimal(12, 2)
  verificationStatus VerificationStatus    @default(PENDING)
  createdAt          DateTime              @default(now())
  updatedAt          DateTime              @updatedAt

  user               User                  @relation(fields: [userId], references: [id], onDelete: Cascade)
  salesRules         SalesRule[]
  creditLogs         AgentCreditLog[]
  statements         AgentStatementEntry[]
}

model TradeLicense {
  id             String             @id @default(cuid())
  userId         String
  licenseNumber  String
  companyName    String
  documentUrl    String
  expiryDate     DateTime?
  status         VerificationStatus @default(PENDING)
  reviewedNote   String?
  createdAt      DateTime           @default(now())

  user           User               @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model AgentCreditLog {
  id            String       @id @default(cuid())
  agentId       String
  amount        Decimal      @db.Decimal(12, 2) // + credit topup / - debit booking
  balanceAfter  Decimal      @db.Decimal(12, 2)
  reference     String?
  note          String?
  createdAt     DateTime     @default(now())

  agent         AgentProfile @relation(fields: [agentId], references: [id])
}

// ==========================================
// 4. CURRENCY RATES & UNIFIED SALES RULES
// ==========================================
model CurrencyRate {
  code          String   @id // e.g. THB, USD, EUR, GBP, AUD, CHF
  name          String
  symbol        String
  rateFromThb   Decimal  @db.Decimal(12, 6) // 1 THB = rateFromThb display currency
  isTopCurrency Boolean  @default(false)
  isActive      Boolean  @default(true)
  updatedAt     DateTime @updatedAt
}

enum RuleScope {
  B2C
  B2B
}

enum ProductCategory {
  HOTEL
  PACKAGE
}

enum MarkupType {
  PERCENTAGE
  FIXED_AMOUNT
}

model SalesRule {
  id             String          @id @default(cuid())
  name           String
  scope          RuleScope
  productType    ProductCategory @default(HOTEL)
  starRating     Int?            // Nullable: e.g. 3, 4, 5-star hotel markup
  agentId        String?         // Null = global rule; set = specific B2B agent override
  markupType     MarkupType      @default(PERCENTAGE)
  markupValue    Decimal         @db.Decimal(10, 2)
  commissionPct  Decimal         @default(0) @db.Decimal(5, 2)
  currency       String          @default("THB")
  isActive       Boolean         @default(true)
  createdAt      DateTime        @default(now())
  updatedAt      DateTime        @updatedAt

  agent          AgentProfile?   @relation(fields: [agentId], references: [id])

  @@index([scope, productType, isActive])
}

// ==========================================
// 5. HOTELBEDS STATIC CONTENT CACHE
// ==========================================
model DestinationCache {
  code        String   @id // Hotelbeds destination code e.g. BKK, HKT, PYX
  name        String
  countryCode String   @default("TH")
  countryName String   @default("Thailand")
  latitude    Decimal? @db.Decimal(9, 6)
  longitude   Decimal? @db.Decimal(9, 6)
  updatedAt   DateTime @updatedAt

  @@index([name])
}

model HotelContentCache {
  hotelCode       String   @id
  destinationCode String
  name            String
  starRating      Int      @default(0)
  address         String?
  city            String?
  country         String   @default("Thailand")
  latitude        Decimal? @db.Decimal(9, 6)
  longitude       Decimal? @db.Decimal(9, 6)
  description     String?
  imagesJson      Json?    // Cached Hotelbeds photo URLs
  facilitiesJson  Json?    // Cached amenities & landmarks
  tripAdvisorScore Decimal? @db.Decimal(3, 1)
  updatedAt       DateTime @updatedAt

  @@index([destinationCode, starRating])
  @@index([name])
}

// ==========================================
// 6. HOLIDAY PACKAGES (NEW CORE MODULE)
// ==========================================
model HolidayPackage {
  id                 String                 @id @default(cuid())
  slug               String                 @unique
  title              String
  destination        String
  country            String                 @default("Thailand")
  days               Int
  nights             Int
  summary            String
  description        String
  heroImageUrl       String
  galleryUrls        String[]
  highlights         String[]
  inclusions         String[]
  exclusions         String[]
  cancellationPolicy String
  supplierId         String?
  isFeaturedHome     Boolean                @default(false)
  isPublished        Boolean                @default(true)
  createdAt          DateTime               @default(now())
  updatedAt          DateTime               @updatedAt

  supplier           Supplier?              @relation(fields: [supplierId], references: [id])
  itineraryDays      PackageItineraryDay[]
  tiers              PackageTier[]
  bookings           Booking[]
}

model PackageItineraryDay {
  id          String         @id @default(cuid())
  packageId   String
  dayNumber   Int
  title       String
  description String
  hotelName   String?
  meals       String[]       // ["Breakfast", "Lunch"]
  package     HolidayPackage @relation(fields: [packageId], references: [id], onDelete: Cascade)

  @@unique([packageId, dayNumber])
}

model PackageTier {
  id          String         @id @default(cuid())
  packageId   String
  name        String         // e.g. "Standard 4-Star", "Luxury 5-Star"
  costAdult   Decimal        @db.Decimal(12, 2) // Supplier net cost for profitability
  costChild   Decimal        @db.Decimal(12, 2)
  priceAdult  Decimal        @db.Decimal(12, 2) // Base selling price
  priceChild  Decimal        @db.Decimal(12, 2)
  currency    String         @default("THB")
  package     HolidayPackage @relation(fields: [packageId], references: [id], onDelete: Cascade)
  bookings    Booking[]
}

// ==========================================
// 7. BOOKINGS, QUOTATIONS & CANCELLATIONS
// ==========================================
enum BookingChannel {
  ONLINE_WEBSITE
  MANUAL_OFFLINE
}

enum BookingStatus {
  UNCONFIRMED
  CONFIRMED
  CANCELLED
  RESCHEDULE_REQUESTED
  REFUNDED
}

enum PaymentMethod {
  STRIPE_CARD
  AGENT_CREDIT
  OFFLINE_CASH_BANK
}

enum PaymentStatus {
  PENDING
  PAID
  FAILED
  PARTIALLY_REFUNDED
  REFUNDED
}

model Booking {
  id                   String          @id @default(cuid())
  bookingRef           String          @unique // e.g. VM-2026-000142
  fileNumber           String?         @unique // e.g. VM-FILE-2026-000142
  channel              BookingChannel
  productType          ProductCategory
  status               BookingStatus   @default(UNCONFIRMED)
  paymentMethod        PaymentMethod   @default(STRIPE_CARD)
  paymentStatus        PaymentStatus   @default(PENDING)

  // Ownership
  customerId           String?
  agentId              String?         // User ID of B2B agent
  createdByStaffId     String?         // Admin/Staff who created manual booking
  branchId             String?
  supplierId           String?
  packageId            String?
  packageTierId        String?

  // External Refs
  hotelbedsRef         String?
  hotelbedsClientRef   String?
  stripePaymentIntent  String?         @unique
  stripeSessionId      String?

  // Travel Snapshot
  hotelCode            String?
  productName          String
  tierNameSnapshot     String?
  destination          String
  country              String          @default("Thailand")
  checkIn              DateTime
  checkOut             DateTime
  nights               Int
  roomCount            Int             @default(1)
  adultsCount          Int             @default(2)
  childrenCount        Int             @default(0)
  mealPlan             String?
  cancellationPolicy   String?
  specialRequest       String?
  leadEmail            String
  leadPhone            String

  // Financials (base currency THB + display currency snapshot)
  currency             String          @default("THB")
  costAmount           Decimal         @db.Decimal(12, 2)
  markupAmount         Decimal         @default(0) @db.Decimal(12, 2)
  commissionAmount     Decimal         @default(0) @db.Decimal(12, 2)
  agentAmount          Decimal         @default(0) @db.Decimal(12, 2)
  taxAmount            Decimal         @default(0) @db.Decimal(12, 2)
  loyaltyDiscount      Decimal         @default(0) @db.Decimal(12, 2)
  totalAmount          Decimal         @db.Decimal(12, 2)

  displayCurrency      String          @default("THB")
  fxRateSnapshot       Decimal         @default(1) @db.Decimal(12, 6)
  displayTotalAmount   Decimal         @db.Decimal(12, 2)

  bookedAt             DateTime        @default(now())
  updatedAt            DateTime        @updatedAt

  customer             User?           @relation("CustomerBookings", fields: [customerId], references: [id])
  agent                User?           @relation("AgentBookings", fields: [agentId], references: [id])
  createdByStaff       User?           @relation("CreatedByStaff", fields: [createdByStaffId], references: [id])
  branch               Branch?         @relation(fields: [branchId], references: [id])
  supplier             Supplier?       @relation(fields: [supplierId], references: [id])
  package              HolidayPackage? @relation(fields: [packageId], references: [id])
  packageTier          PackageTier?    @relation(fields: [packageTierId], references: [id])

  rooms                BookingRoom[]
  travelers            BookingTraveler[]
  voucher              Voucher?
  invoice              Invoice?
  cancellations        CancellationRecord[]
  refunds              Refund[]
  transactions         FinancialTransaction[]
  customerLedgerRows   CustomerLedgerEntry[]

  @@index([status, channel, bookedAt])
  @@index([customerId])
  @@index([agentId])
}

model BookingRoom {
  id          String   @id @default(cuid())
  bookingId   String
  roomIndex   Int
  roomName    String
  rateKey     String?
  boardCode   String?
  price       Decimal  @db.Decimal(12, 2)
  booking     Booking  @relation(fields: [bookingId], references: [id], onDelete: Cascade)
}

model BookingTraveler {
  id         String  @id @default(cuid())
  bookingId  String
  roomIndex  Int     @default(1)
  type       String  // ADULT | CHILD
  title      String  // Mr. | Mrs. | Miss.
  firstName  String
  lastName   String
  age        Int?
  booking    Booking @relation(fields: [bookingId], references: [id], onDelete: Cascade)
}

model CancellationRecord {
  id                String    @id @default(cuid())
  bookingId         String
  reason            String
  requestedBy       String
  daysBeforeCheckIn Int?
  penaltyAmount     Decimal   @default(0) @db.Decimal(12, 2)
  status            String    @default("OPEN") // OPEN | PROCESSED | REJECTED
  processedAt       DateTime?
  createdAt         DateTime  @default(now())
  booking           Booking   @relation(fields: [bookingId], references: [id])
}

model Quotation {
  id             String          @id @default(cuid())
  quoteRef       String          @unique
  userId         String?
  recipientEmail String?
  notes          String?
  status         String          @default("DRAFT") // DRAFT | SENT | CONVERTED
  createdAt      DateTime        @default(now())
  user           User?           @relation(fields: [userId], references: [id])
  items          QuotationItem[]
}

model QuotationItem {
  id          String    @id @default(cuid())
  quotationId String
  hotelCode   String
  hotelName   String
  roomName    String
  checkIn     DateTime
  checkOut    DateTime
  price       Decimal   @db.Decimal(12, 2)
  currency    String    @default("THB")
  quotation   Quotation @relation(fields: [quotationId], references: [id], onDelete: Cascade)
}

// ==========================================
// 8. UNIFIED VOUCHERS, INVOICES & FINANCE
// ==========================================
model Voucher {
  id             String   @id @default(cuid())
  voucherNumber  String   @unique
  bookingId      String   @unique
  issuedAt       DateTime @default(now())
  combinedPdfUrl String?
  booking        Booking  @relation(fields: [bookingId], references: [id], onDelete: Cascade)
}

model Invoice {
  id             String    @id @default(cuid())
  invoiceNumber  String    @unique
  bookingId      String    @unique
  issuedAt       DateTime  @default(now())
  sentToEmail    String?
  sentAt         DateTime?
  subTotal       Decimal   @db.Decimal(12, 2)
  taxAmount      Decimal   @db.Decimal(12, 2)
  totalAmount    Decimal   @db.Decimal(12, 2)
  combinedPdfUrl String?
  booking        Booking   @relation(fields: [bookingId], references: [id], onDelete: Cascade)
}

model FinancialTransaction {
  id          String   @id @default(cuid())
  bookingId   String?
  type        String   // PAYMENT | REFUND | ADMIN_ADJUSTMENT | AGENT_CREDIT
  direction   String   // CREDIT | DEBIT
  amount      Decimal  @db.Decimal(12, 2)
  currency    String   @default("THB")
  description String
  externalRef String?
  createdAt   DateTime @default(now())
  booking     Booking? @relation(fields: [bookingId], references: [id])
}

model Refund {
  id             String    @id @default(cuid())
  bookingId      String
  amount         Decimal   @db.Decimal(12, 2)
  currency       String    @default("THB")
  reason         String
  stripeRefundId String?
  status         String    @default("PENDING") // PENDING | COMPLETED | FAILED
  processedAt    DateTime?
  createdAt      DateTime  @default(now())
  booking        Booking   @relation(fields: [bookingId], references: [id])
}

model AgentStatementEntry {
  id          String       @id @default(cuid())
  agentId     String
  entryDate   DateTime     @default(now())
  monthKey    String       // e.g. "2026-12"
  description String
  debit       Decimal      @default(0) @db.Decimal(12, 2)
  credit      Decimal      @default(0) @db.Decimal(12, 2)
  balance     Decimal      @db.Decimal(12, 2)
  bookingRef  String?
  agent       AgentProfile @relation(fields: [agentId], references: [id])

  @@index([agentId, monthKey])
}

model CustomerLedgerEntry {
  id          String   @id @default(cuid())
  customerId  String
  bookingId   String?
  entryDate   DateTime @default(now())
  description String
  debit       Decimal  @default(0) @db.Decimal(12, 2)
  credit      Decimal  @default(0) @db.Decimal(12, 2)
  balance     Decimal  @db.Decimal(12, 2)
  customer    User     @relation(fields: [customerId], references: [id])
  booking     Booking? @relation(fields: [bookingId], references: [id])

  @@index([customerId, entryDate])
}

// ==========================================
// 9. CMS, COMMUNICATIONS & LOYALTY
// ==========================================
model CmsPage {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  contentJson Json
  isPublished Boolean  @default(true)
  updatedAt   DateTime @updatedAt
}

model CmsFeaturedHotel {
  id            String  @id @default(cuid())
  hotelCode     String
  hotelName     String
  city          String
  country       String  @default("Thailand")
  starRating    Int
  pricePerNight Decimal @db.Decimal(12, 2)
  imageUrl      String
  sortOrder     Int     @default(0)
  isBestDeal    Boolean @default(true)
  isActive      Boolean @default(true)
}

model SiteSettings {
  id            String  @id @default("default")
  footerPhone   String  @default("+66 0803002866")
  whatsappPhone String  @default("660803002866")
  supportEmail  String  @default("info@vacayymode.com")
  facebookUrl   String?
  instagramUrl  String?
  linkedinUrl   String?
  copyrightText String  @default("copyright 2026 © vacayymode.com. All Rights Reserved")
}

model MessageThread {
  id        String    @id @default(cuid())
  subject   String
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  messages  Message[]
}

model Message {
  id          String        @id @default(cuid())
  threadId    String
  senderId    String
  recipientId String?
  body        String
  isRead      Boolean       @default(false)
  createdAt   DateTime      @default(now())
  thread      MessageThread @relation(fields: [threadId], references: [id], onDelete: Cascade)
  sender      User          @relation("SentMessages", fields: [senderId], references: [id])
  recipient   User?         @relation("ReceivedMessages", fields: [recipientId], references: [id])
}

model CustomerInquiry {
  id           String   @id @default(cuid())
  name         String
  phone        String
  email        String
  inquiryType  String   // CONTACT | FEEDBACK | PARTNER_APPLICATION | PROPERTY_LISTING
  feedbackType String?
  relatedTopic String?
  productType  String?
  bookingRef   String?
  message      String
  status       String   @default("NEW")
  createdAt    DateTime @default(now())
}

model NewsletterSubscriber {
  id           String   @id @default(cuid())
  email        String   @unique
  subscribedAt DateTime @default(now())
  isActive     Boolean  @default(true)
}

// ==========================================
// 10. LOYALTY & REWARDS (IN-HOUSE + POINTPLUS)
// ==========================================
model RewardProgramConfig {
  id                 String   @id @default("default")
  provider           String   @default("IN_HOUSE") // IN_HOUSE | POINTPLUS
  pointsPer100Thb    Int      @default(1)
  thbPerRedeemPoint  Decimal  @default(1.00) @db.Decimal(8, 2)
  enableForCustomers Boolean  @default(true)
  enableForAgents    Boolean  @default(true)
  updatedAt          DateTime @updatedAt
}

model RewardAccount {
  id          String              @id @default(cuid())
  userId      String              @unique
  points      Int                 @default(0)
  pointPlusId String?
  updatedAt   DateTime            @updatedAt
  user        User                @relation(fields: [userId], references: [id], onDelete: Cascade)
  transactions RewardTransaction[]
}

model RewardTransaction {
  id          String        @id @default(cuid())
  accountId   String
  type        String        // EARN | REDEEM | ADJUSTMENT | EXPIRE
  pointsDelta Int
  bookingRef  String?
  description String
  createdAt   DateTime      @default(now())
  account     RewardAccount @relation(fields: [accountId], references: [id], onDelete: Cascade)
}
```

---

## Financial Calculation Invariants (`src/lib/pricing.ts`)
- **Selling Total (before loyalty):** `totalBeforeLoyalty = costAmount + markupAmount + taxAmount`
- **Net Payable:** `totalAmount = max(0, totalBeforeLoyalty - loyaltyDiscount)`
- **Profitability per Booking:** `grossProfit = totalAmount - costAmount - commissionAmount - taxAmount`
- **Display Snapshot:** `displayTotalAmount = round(totalAmount * fxRateSnapshot, 2)`
