# crown-cuts-app — Product Requirements Document

**Version:** 1.0  
**Date:** 2023-10-27  
**Status:** Draft  

---

## 0. Project Overview

### Product

**Name:** crown-cuts-app  
**Type:** Cross-platform Web App (Mobile-responsive for Clients, Desktop-optimized for Admin)  
**Deadline:** Q1 2024  
**Status:** Draft  

### Description

Crown Cuts is a custom-built barbershop management ecosystem designed for a high-volume shop in Atlanta, GA. Currently operating on Booksy, the business requires a proprietary solution to eliminate third-party booking fees, own their client data, and integrate a specialized "Walk-in Queue" alongside traditional appointments. The app provides a seamless booking experience for clients, a schedule management tool for 5 barbers, and a robust analytics suite for the shop owner.

### Goals

1.  **Reduce Operational Costs:** Migrate away from Booksy to eliminate per-booking commissions and monthly subscription overhead.
2.  **Hybrid Queue Management:** Successfully manage both scheduled appointments and real-time walk-in customers to maximize chair occupancy.
3.  **Client Retention:** Build a proprietary CRM to track client preferences (e.g., "Number 2 guard on sides") and automate SMS reminders to reduce no-shows by 30%.

### Target Audience

| Audience | Description |
|----------|-------------|
| **Primary** | **Local Clients:** Residents in Atlanta seeking professional grooming with the convenience of mobile booking. |
| **Secondary** | **Barbers (Staff):** Professional barbers needing to manage their daily hustle, earnings, and client notes. |
| **Tertiary** | **Shop Owner:** Needs high-level visibility into revenue, peak hours, and staff performance. |

### User Types

| Type | DB Value | Description | Key Actions |
|------|----------|-------------|-------------|
| **Client** | `0` | General public | Book appointments, join walk-in queue, pay for services, manage profile. |
| **Barber** | `1` | Service providers | View personal schedule, manage availability, update client hair-cut notes, view personal earnings. |
| **Admin** | `99` | Shop Owner/Manager | Manage shop-wide settings, add/remove barbers, adjust service pricing, view full analytics. |

### User Status

| Status | DB Value | Behavior |
|--------|----------|----------|
| **Active** | `0` | Full access to relevant features. |
| **Suspended** | `1` | Cannot log in — show: "Your account has been flagged for multiple no-shows. Please contact the shop." |
| **Withdrawn** | `2` | Data anonymized after 30 days; user cannot log in. |

### MVP Scope

**Included:**
- User Authentication (Email/Social)
- Appointment Booking Engine (Calendar-based)
- Real-time Walk-in Queue (Digital Waitlist)
- SMS Notifications (Twilio Integration)
- Stripe Payment Integration (Deposits & Full Payments)
- Basic Admin Analytics (Revenue, Appointment Volume)

**Excluded (deferred):**
- Inventory/Product Sales (Retail)
- Multi-location support
- Barber-to-Client In-app Chat (SMS only for MVP)

---

## 1. Terminology

### Core Concepts

| Term | Definition |
|------|------------|
| **The Chair** | Refers to an active barber station. Crown Cuts has 5 chairs. |
| **Walk-in Queue** | A digital list of clients physically present or nearby who do not have an appointment but are waiting for the next available barber. |
| **No-Show** | A client who misses a scheduled appointment without cancelling within the 2-hour window. |
| **Service Block** | The duration assigned to a specific service (e.g., 30 mins for a Line-up, 60 mins for a Full Service). |

### User Roles

| Role | Description |
|------|-------------|
| **Guest** | Can view barber profiles, service menus, and current walk-in wait times. |
| **Client** | Authenticated user who can hold a spot in the queue or book a future date. |
| **Barber** | Staff member with access to their specific "Chair Dashboard." |

### Status Values

| Enum | Values | Description |
|------|--------|-------------|
| **AppointmentStatus** | `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `NOSHOW` | Tracks the lifecycle of a booking. |
| **QueueStatus** | `WAITING`, `IN_CHAIR`, `FINISHED`, `LEFT` | Tracks the real-time status of walk-ins. |
| **PaymentStatus** | `UNPAID`, `DEPOSIT_PAID`, `FULLY_PAID`, `REFUNDED` | Tracks financial state of a transaction. |

---

## 2. System Modules

### Module 1 — Booking Engine

Handles the complex logic of matching client requests with barber availability and service durations.

#### Main Features

1. **Dynamic Availability** — Calculates open slots based on barber working hours and existing appointments.
2. **Buffer Management** — Automatically adds 5-10 minutes between appointments for station cleaning.
3. **Service Selection** — Allows clients to pick multiple services (e.g., Haircut + Beard Trim) and sums the duration.

#### Technical Flow

##### Appointment Booking Flow

1. User selects a **Barber** and a **Service**.
2. App queries the backend for available `TimeSlots` for the selected date.
3. User selects a slot and proceeds to the **Deposit Page**.
4. Backend creates an `Appointment` record with status `PENDING`.
5. On Stripe success:
   - Status updates to `CONFIRMED`.
   - SMS sent to Client and Barber via Twilio.
6. On failure:
   - Slot is released after 10 minutes of inactivity.

---

### Module 2 — Walk-in Queue Manager

A real-time "Digital Clipboard" that manages users who show up without an appointment.

#### Main Features

1. **Wait Time Estimator** — Calculates estimated wait based on average service time and number of people ahead.
2. **Check-in Kiosk Mode** — A simplified UI for a tablet at the shop entrance.

#### Technical Flow

1. User enters name and phone number at the shop kiosk.
2. System checks if the user is a returning client (via phone number) to pull CRM data.
3. User is added to the `Queue` table.
4. **WebSocket (Socket.io)** broadcasts the updated list to the Barber and Admin dashboards.
5. When a Barber is free, they click "Call Next" -> SMS is sent to the client: "You're up! Please head to Chair [X]."

---

### Module 3 — CRM & SMS Automation

The "Brain" of the shop that stores client history and handles communication.

#### Main Features

1. **Client Notes** — Barbers can save photos of cuts and text notes (e.g., "Uses pomade, cowlick on left").
2. **Automated Reminders** — SMS sent 24 hours and 2 hours before appointments.

#### Technical Flow

1. **Cron Job** runs every hour.
2. Identifies `CONFIRMED` appointments occurring in exactly 24 hours.
3. Triggers Twilio API to send personalized reminder.
4. Logs the SMS in the `CommunicationLog` table for Admin auditing.

---

## 3. User Application

### 3.1 Page Architecture

**Stack:** React (Vite), React Router, Tailwind CSS, React Query.

#### Route Groups

| Group | Access |
|-------|--------|
| Public | Anyone (Landing, Service Menu) |
| Auth | Unauthenticated (Login, Signup) |
| Protected | Clients (Bookings, Profile) |
| Staff | Barbers (Schedule, Client Notes) |

#### Page Map

**Public**
| Route | Page |
|-------|------|
| `/` | Home (Shop Info & Current Wait Time) |
| `/services` | Service Menu & Pricing |
| `/barbers` | Barber Profiles & Portfolios |

**Auth**
| Route | Page |
|-------|------|
| `/login` | Login (Phone/Email) |
| `/signup` | Client Registration |

**Protected (Client)**
| Route | Page |
|-------|------|
| `/book` | Booking Wizard (Select Barber -> Service -> Time) |
| `/queue` | Join Walk-in Queue |
| `/my-appointments` | List of upcoming and past cuts |
| `/profile` | Profile & Hair Preferences |

**Staff (Barber)**
| Route | Page |
|-------|------|
| `/staff/today` | Daily Schedule & Queue |
| `/staff/client/:id` | Client History & Notes |
| `/staff/settings` | Personal Hours & Break Times |

---

### 3.2 Feature List by Page

#### `/` — Home
- **Live Wait Time:** Displays "Current Wait: ~25 mins" based on the Queue Module.
- **CTA Buttons:** "Book Appointment" and "Join Queue."
- **Shop Status:** "Open Now" or "Closed" based on system clock.

#### `/book` — Booking Wizard
- **Barber Selection:** Grid of 5 barbers with "Next Available" option.
- **Calendar View:** Date picker showing the next 14 days.
- **Time Grid:** Buttons for available slots (e.g., 10:00 AM, 10:45 AM).
- **Summary:** Total price and duration shown before confirmation.

#### `/staff/today` — Barber Dashboard
- **Timeline View:** Vertical list of the day's appointments.
- **Queue Toggle:** Button to "Accept Walk-in" when a gap in the schedule appears.
- **Status Update:** One-click "Start Service" and "Complete Service" buttons.

---

## 4. Admin Dashboard

### 4.1 Page Architecture

**Access:** Admin role only.

| Route | Page |
|-------|------|
| `/admin` | Revenue & Booking Overview |
| `/admin/barbers` | Staff Management (Commission rates, Hours) |
| `/admin/clients` | Full CRM Database |
| `/admin/services` | Edit Menu (Add/Remove Services) |
| `/admin/reports` | Exportable CSVs for Taxes/Payroll |

---

### 4.2 Feature List by Page

#### `/admin` — Dashboard Overview
- **Key Metrics:** Total Revenue (Today/Week), No-show Rate, Top Performing Barber.
- **Real-time Map:** Visual representation of the 5 chairs and who is currently in them.

#### `/admin/barbers` — Staff Management
- **Commission Toggle:** Set if a barber gets 60/40 or 70/30 split.
- **Schedule Editor:** Set recurring weekly hours (e.g., "Tuesday 9-5").
- **Performance:** View average rating and total cuts per barber.

#### `/admin/services` — Service Management
- **CRUD:** Create/Read/Update/Delete services like "Bald Fade," "Hot Towel Shave."
- **Duration Setting:** Set time in 15-minute increments.
- **Deposit Setting:** Toggle if a service requires a $10 upfront deposit.

---

## 5. Tech Stack

### Architecture

The system uses a modern Monorepo-style or separated Frontend/Backend architecture for scalability.

```
crown-cuts-app/
├── backend/    ← NestJS API (Node.js)
├── frontend/   ← React (Client/Barber App)
└── admin/      ← React (Admin Dashboard)
```

### Technologies

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Backend | NestJS | 10.x | Scalable API Architecture |
| Language | TypeScript | 5.x | Type safety across the stack |
| ORM | TypeORM | 0.3.x | Database mapping |
| Database | PostgreSQL | 15 | Relational data (Users, Bookings) |
| Frontend | React | 18.x | UI Library |
| Routing | React Router | 6.x | Navigation |
| State | TanStack Query | 5.x | Server state management |
| CSS | Tailwind CSS | 3.x | Rapid styling |
| Build | Vite | 4.x | Fast development & bundling |

### Third-Party Integrations

| Service | Purpose |
|---------|---------|
| **Stripe** | Payment processing & deposit holding. |
| **Twilio** | SMS notifications for reminders and queue alerts. |
| **Cloudinary** | Hosting barber portfolio images and client "haircut history" photos. |
| **Google Auth** | Optional social login for clients. |

---

## 6. Open Questions

| # | Question | Context / Impact | Owner | Status |
|:-:|----------|-----------------|-------|--------|
| 1 | **Booksy Data Migration** | Can we export the existing client list (names/phones) from Booksy to seed our CRM? | Client | ⏳ Open |
| 2 | **Hardware for Kiosk** | Will the shop provide an iPad/Tablet for the walk-in queue at the front desk? | Client | ⏳ Open |
| 3 | **Payment Split** | Does the shop want Stripe to automatically split payments to barbers, or will Admin handle payouts manually? | Admin | ⏳ Open |
| 4 | **SMS Provider** | Is Twilio the preferred provider, or should we look at local Atlanta-based SMS gateways? | Dev | ✅ Resolved (Twilio) |
| 5 | **Cancellation Policy** | What is the exact "cutoff" time for a client to cancel without losing their deposit? | Client | ⏳ Open |

---
**End of PRD**