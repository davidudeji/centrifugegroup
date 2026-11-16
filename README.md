# Centrifuge Group Website

A React + TypeScript web platform for Centrifuge Group, an enterprise software and digital solutions company. It combines a corporate marketing site, a hardware shop with an admin console, and Tawk.to live chat with a verified webhook receiver.

> **Status:** active development. The marketing site, shop flow and admin UI run entirely in the browser on mock data. Tawk.to provides live chat; the optional Express service receives its webhooks. See [Current Limitations](#current-limitations).

## Features

### Marketing site
- Home, About, Solutions, Services, Industries, Clients, Case Studies, Insights, Careers and Contact pages
- Product pages for Optimax (ERP), Logistics, Healthcare, Enterprise and Data Analytics
- Projects showcase with typed project data and per-project detail pages
- Dynamic routes for services, industries, case studies, insights, jobs and projects
- Legacy URL redirects for old site paths
- Per-page title and meta description via a small `SEO` component

### Shop
- Product listing and detail pages
- Persisted cart with a slide-out drawer
- Four-step checkout (customer, shipping, payment, confirmation) with 7.5% tax and free-shipping threshold logic
- Customer account area

### Admin console (`/admin`)
- Dashboard and analytics with Recharts
- Orders, products, categories, inventory, customers and discounts
- Showcase project and media management
- Users and roles, system settings
- Collapsible, responsive sidebar and toast notifications

### Tawk.to live chat
- Official Tawk.to JavaScript widget embed, enabled with property and widget IDs from the Tawk.to dashboard
- Detects common visitor requests for a human agent and marks the conversation with the `human-request` tag and `human-agent-requested` event
- Configure agent notifications/routing for the `human-request` tag and offline behavior in the Tawk.to dashboard; the site cannot directly assign an agent or guarantee availability
- Optional Express webhook endpoint that verifies Tawk.to's HMAC-SHA1 signature against the original request body

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, React Router v7 |
| Styling | Tailwind CSS v4, `clsx`, `tailwind-merge`, Lucide icons |
| State | Zustand (with `persist`), TanStack Query provider |
| Charts | Recharts |
| Live chat | Tawk.to JavaScript API |
| Webhook backend | Node.js, Express, dotenv, Node.js crypto |
| Tooling | ESLint, TypeScript project references |

## Architecture

**Tawk.to chat and webhook flow**

1. The frontend loads Tawk.to's official widget script using the property and widget IDs defined in `src/components/chatbot/TawkChatWidget.tsx`.
2. Tawk.to sends selected chat and ticket events to `POST /tawk-webhook`.
3. The Express endpoint verifies `X-Tawk-Signature` using HMAC-SHA1 over the exact raw JSON request body and `TAWK_WEBHOOK_SECRET`.
4. Verified events are acknowledged with HTTP 200; the server logs only the event name and retry-stable `X-Hook-Event-Id`, not visitor or transcript contents.

Configure the webhook URL and selected events in the Tawk.to dashboard. The endpoint must be publicly reachable over HTTPS in production.

**Data layer (shop and admin):** `productService`, `orderService` and `projectService` expose async methods and currently read and write `localStorage`, seeded from `src/data/mockData.ts`. `paymentService` defines a `PaymentGateway` interface with a simulated gateway, so a real provider such as Paystack can be plugged in without changing the checkout page.

## Project Structure

```
.
├── backend/                 # Tawk.to webhook receiver
│   ├── server.js            # Express health check and signed webhook endpoint
│   └── .env.example
├── src/
│   ├── components/
│   │   ├── chatbot/         # Tawk.to JavaScript widget embed
│   │   ├── layout/          # Public and admin layouts, header, footer, cart drawer
│   │   └── ui/              # Button, Input, Modal, Badge, SEO, etc.
│   ├── features/marketing/  # Homepage sections
│   ├── pages/
│   │   ├── public/          # Marketing pages
│   │   ├── shop/            # Shop, cart, checkout, account
│   │   └── admin/           # Admin console pages
│   ├── services/            # Data and payment service layer
│   ├── stores/              # Zustand stores (auth, cart, ui)
│   ├── types/               # Shared TypeScript domain types
│   ├── data/mockData.ts     # Seed data
│   └── App.tsx              # Route table
├── centrifuge_spec.md       # Product and content specification

```

## Getting Started

### Prerequisites
- Node.js 20.19+ (or 22+) and npm
- A Tawk.to property and chat widget; configure their IDs for the frontend integration

### 1. Run the frontend

The Tawk.to property and widget IDs are defined in `src/components/chatbot/TawkChatWidget.tsx`. Update those source-code constants with the IDs from **Tawk.to Admin > Channels > Chat Widget** when changing the configured widget.