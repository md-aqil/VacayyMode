# VacayyMode — B2C & B2B Travel Booking Platform

A modern, full-stack Thailand travel booking platform rebuilt from the ground up with **Next.js (App Router, TypeScript)**, **Tailwind CSS + `shadcn/ui`**, **PostgreSQL + Prisma**, **Hotelbeds APItude**, **Stripe**, and a consolidated **Admin & Operations Portal**.

---

## Documentation Index

Start here—the implementation blueprint is split by domain so frontend and backend developers can work in parallel without merge conflicts:

| Document | Scope & Contents |
|---|---|
| **[00 — Client Scope of Work](docs/00-scope-of-work.md)** | Live frontend audit (`vacayymode.com`), client requirements from Dec 2 review, deliverables, exclusions, and dependencies |
| **[01 — Architecture, Setup & Auth](docs/01-architecture-and-setup.md)** | Tech stack, repository tree, `.env.example`, scope consolidations, 4-role RBAC matrix, OTP & B2B agent onboarding flows |
| **[02 — Database Schema (`Prisma`)](docs/02-database-schema.md)** | Complete PostgreSQL + Prisma models (`Decimal(12,2)` financials, FX snapshots, Hotelbeds cache, Packages, Ledgers, Loyalty) |
| **[03 — Storefront & Stitch UI Spec](docs/03-storefront-and-stitch-design.md)** | Public routes, 20-min rate-hold UX, quotation drawer, Stripe/Agent checkout, plus all **7 Google Stitch Design Prompts** |
| **[04 — Backend APIs & Integrations](docs/04-backend-apis-and-integrations.md)** | REST API map, Hotelbeds Content + Search + CheckRate + Book pipeline, Dual Checkout (Stripe + B2B Credit), PDFs & `ILoyaltyProvider` |
| **[05 — Consolidated Admin Portal](docs/05-admin-portal-spec.md)** | All `/admin/*` screens: Bookings & Manual Booking, Finance Hub, Filter-Driven Reports, Suppliers/Agents, CMS & Redesigned Messages |
| **[06 — Roadmap & 2-Dev Task Split](docs/06-roadmap-and-team-split.md)** | Phase 1 (MVP) vs. Phase 2 milestones, Developer A vs. Developer B weekly split, and Pre-Launch QA checklist |

---

## Core Tech Stack

- **Frontend / Full-Stack:** Next.js (App Router, TypeScript), Tailwind CSS, `shadcn/ui`, `Poppins` + `Inter`
- **Database & Cache:** PostgreSQL + Prisma ORM, Redis (20-min rate-hold sessions & FX rates)
- **External Integrations:** Hotelbeds APItude (Hotels + Content API), Stripe (`PaymentIntents` + Webhooks), S3/R2 Storage, SMTP/Resend Email, Combined Voucher+Invoice PDF
- **Loyalty:** In-house Points system with `ILoyaltyProvider` adapter ready for **PointPlus**

---

## Quick Start (Once Bootstrapped)

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Run database migrations & seed initial Super Admin / CMS stubs
npx prisma migrate dev
npx prisma db seed

# 4. Start development server
npm run dev
```
