# 05 — Consolidated Admin & Operations Portal (`/admin/*`)

> **Design Principle:** Replace fragmented multi-page admin menus with clean, tabbed, filter-driven modules. Exclude unused reports (`Staff Exit Report`, `Top Destination Report`, `Online/Offline Search Report`).

---

## Sidebar & Module Specification

| Route | Module | Detailed Features & Workflows |
|---|---|---|
| `/admin` | **Dashboard** | KPI cards: Total Sales (Online vs. Offline), Confirmed / Unconfirmed / Cancelled counts, Pending Refunds, Pending Agent Verifications, Recent Bookings feed |
| `/admin/organization` | **Org & Staff** | **Tabs:**<br>1. **Company & Branches:** Multi-country/city branch CRUD<br>2. **Departments & Designations:** CRUD lists<br>3. **Staff Directory:** Add, edit, search, branch assignment<br>4. **Staff Login History** & **Staff Booking Report** *(Staff Exit Report excluded)* |
| `/admin/sales-rules` | **Unified Sales Rules** | Single table managing both **B2C** and **B2B** rules (`Scope` filter, Product `HOTEL`/`PACKAGE`, Star Rating 1–5, optional specific Agent override, `%` or Fixed markup, Commission `%`) |
| `/admin/bookings` | **Bookings Console** | Unified filterable table with status tabs (`All`, `Online Confirmed`, `Manual Offline`, `Unconfirmed`, `Cancel & Reschedule Queue`). Columns: Booking Ref, File #, Channel, Product, Travel Date, Booked By, Cost, Commission, Agent Amt, Total Amt, Status. Row actions: **Copy, PDF, Print, View Voucher+Invoice, Cancel / Initiate Refund** |
| `/admin/bookings/manual/new` | **Create Manual Booking** | Role-aware form: Super Admin/Staff can choose any Customer or B2B Agent; **B2B Agent login auto-locks to own agency**. Supports Hotel or Holiday Package manual entry, traveler details, cost/markup/commission inputs, and instant Voucher+Invoice PDF |
| `/admin/vouchers-invoices` | **Vouchers & Invoices** | Unified search by Booking Ref, Voucher #, Invoice #, or Customer; preview combined document, download PDF, or email to customer/agent |
| `/admin/finance` | **Finance Hub** | **Consolidated Tabs:**<br>1. **Statement of Accounts (SOA):** Date-filtered financial ledger<br>2. **Invoices:** Filter by date/customer, view & send website/manual invoices<br>3. **Admin Transactions:** Platform credit/debit log<br>4. **Refunds:** Track & process Stripe/manual refunds<br>5. **Agent Statements & Credit Logs:** Month-wise credit, debit, running balance & credit top-ups<br>6. **Customer Finance:** Customer Sales Summary, Customer Profitability (`total - cost - commission - tax`), and `CustomerLedgerEntry` view<br>7. **Trade Licenses & Verification:** Review/approve Agent & Customer Trade Licenses |
| `/admin/reports` | **Consolidated Reports** | **Single Filter-Driven Report Hub** (Date Range, Branch, Channel, Status, Agent, Country filters) with CSV/PDF export:<br>• **Sales Summary** (Online vs. Offline)<br>• **Outstanding Balance** & **Credit/Debit**<br>• **Agent Commission & Performance**<br>• **Team & Transaction (Month-wise)**<br>• **Hotel & Land/Package Product Sales** (File #, Booked By, Hotel/Package, Price, Customer, Status; by Country/Destination/Month)<br>• **B2B & B2C Booking Reports** *(Confirmed/Cancelled unified via status filter; Top Destination & Search reports excluded)* |
| `/admin/suppliers` | **Suppliers** | Add, Edit, Search, and **Deactivate** (`isActive = false`) suppliers (Name, Address, City, State, Country dropdown, Phone, Email) |
| `/admin/agents` | **B2B Agents** | Add, View, Search agents; set initial password + email self-service reset link; manage Credit Limit & Verification Status; view **Agent Login History** & **Invalid Login History** |
| `/admin/packages` | **Holiday Packages** | Full CRUD for multi-day packages: Title, Destination, Days/Nights, Hero & Gallery images, **Day-by-Day Itinerary Builder** (Day #, Title, Description, Hotel, Meals), Inclusions/Exclusions, **Pricing Tiers** (Cost & Selling Price for Adult/Child), Featured on Homepage toggle |
| `/admin/cms` | **Website CMS** | Manage Homepage **Recommended Hotels**, **Featured Deals**, Static/Partner pages (`About Us`, `FAQ` accordion items, `Terms & Conditions`, `Privacy Policy`, `Become a Partner`, `List Your Property`), Footer contact/social links & Copyright |
| `/admin/messages` | **Messages (Redesigned)** | Modern 2-pane threaded Inbox UI: searchable thread list on left (with unread badges), conversation stream + quick-link to related Booking/Agent on right |
| `/admin/inquiries` | **Inquiries & Newsletter** | **Tabs:** Contact Us Inquiries, Customer Feedback, Partner & Property Applications (with status workflow `NEW → IN_PROGRESS → RESOLVED`), Newsletter Subscribers list + CSV export |
| `/admin/loyalty` | **Loyalty & Rewards** | Configure Points per 100 THB earned, THB value per redeemed point, toggle Customer/Agent eligibility, switch provider (**In-House** vs **PointPlus**), and audit `RewardTransaction` ledger |
