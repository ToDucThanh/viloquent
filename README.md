# Viloquent - Landing Page

**Viloquent** is an AI phone agent platform for home service businesses. This repository contains the marketing landing page - built with Next.js 16 App Router, Tailwind CSS v4, and TypeScript.

Live site: [https://landingpage-six-gamma-30.vercel.app](https://landingpage-six-gamma-30.vercel.app)

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16 | App Router framework |
| React | 19 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4 | Utility-first styling (config in `globals.css`) |
| framer-motion | 12 | Animations and modal transitions |
| Supabase | 2 | Database (waitlist + demo requests) |
| Resend | 6 | Transactional email |
| PostHog | 1 | Analytics and event tracking |
| Upstash Redis | 1 | Rate limiting for API routes |

---

## Prerequisites

- **Node.js** 18 or higher
- **npm** 9 or higher
- Accounts for: [Supabase](https://supabase.com), [Resend](https://resend.com), [PostHog](https://posthog.com), [Upstash](https://upstash.com)

---

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```bash
# Supabase - get from your project's API settings
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>   # server-only, never expose to client

# Resend - get from resend.com/api-keys
RESEND_API_KEY=re_<your-key>
RESEND_AUDIENCE_ID=<your-audience-id>               # used for newsletter contacts list
FROM_EMAIL=hello@yourdomain.com                     # verified sender address
NOTIFY_EMAIL=you@yourdomain.com                     # internal notification recipient

# PostHog - get from posthog.com project settings
NEXT_PUBLIC_POSTHOG_KEY=phc_<your-key>
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com

# Upstash Redis - get from console.upstash.com
UPSTASH_REDIS_REST_URL=https://<your-db>.upstash.io
UPSTASH_REDIS_REST_TOKEN=<your-token>

# Optional - defaults to the Vercel deployment URL if not set
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set up Supabase tables

Run the following SQL in your Supabase SQL editor:

```sql
create table waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  business_type text,
  created_at timestamptz default now()
);

create table demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  created_at timestamptz default now()
);
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Commands

```bash
npm run dev      # Start dev server with hot reload at http://localhost:3000
npm run build    # Production build (runs type-check + ESLint)
npm run start    # Start the production server (after build)
npm run lint     # Run ESLint
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout - providers, fonts, metadata
│   ├── page.tsx                # Home page (composes all sections)
│   ├── globals.css             # Tailwind v4 imports + CSS custom properties
│   ├── api/
│   │   ├── subscribe/          # POST - newsletter signup via Resend
│   │   ├── waitlist/           # POST - waitlist signup saved to Supabase
│   │   ├── demo-request/       # POST - demo booking, notifies team via Resend
│   │   └── og/                 # GET  - dynamic Open Graph image (Edge runtime)
│   ├── privacy/                # Privacy policy page
│   └── terms/                  # Terms of service page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Fixed top navigation bar
│   │   └── Footer.tsx          # Site footer with links and legal
│   ├── sections/
│   │   ├── Hero.tsx            # Main hero with headline and CTA
│   │   ├── Features.tsx        # Feature highlights grid
│   │   ├── Pricing.tsx         # Pricing tiers with billing toggle
│   │   ├── Testimonials.tsx    # Customer quotes carousel
│   │   ├── FAQ.tsx             # Accordion FAQ section
│   │   └── Newsletter.tsx      # Email capture form
│   ├── ui/
│   │   ├── GridLines.tsx       # Fixed decorative vertical grid lines
│   │   ├── DemoModal.tsx       # Demo request modal form
│   │   └── WaitlistModal.tsx   # Waitlist signup modal form
│   └── providers/
│       └── PostHogProvider.tsx # Client wrapper for PostHog analytics
├── context/
│   └── ModalContext.tsx        # Global modal state (waitlist + demo modals)
└── lib/
    ├── rateLimit.ts            # Upstash sliding-window rate limiter (5 req/IP/10min)
    └── sanitize.ts             # Input validation and XSS escaping for API routes
```

---

## How Key Features Work

### Modal System

Both the waitlist and demo modals are managed globally. Any component can trigger them without local state:

```tsx
import { useModal } from "@/context/ModalContext";

const { openWaitlist, openDemo } = useModal();
```

`ModalProvider` in `layout.tsx` mounts both modals once at the app level, so they are never re-rendered by individual sections.

### API Routes

All three POST routes follow the same pattern:

1. **Rate limit** - checked via Upstash Redis (5 requests per IP per 10 minutes). Returns `429` with a `Retry-After` header if exceeded.
2. **Validate & sanitize** - input is validated and XSS-escaped via `src/lib/sanitize.ts`. Returns `400` on invalid input.
3. **Persist / send** - writes to Supabase and/or sends email via Resend.
4. **Error handling** - duplicate emails return `409`; DB errors return `500`. Resend failures are non-fatal (`.catch()`).

> Supabase and Resend clients are instantiated **inside** route handlers, not at module level, to avoid build-time environment variable errors.

### Analytics Events

The following PostHog events are tracked:

| Event | Trigger |
|---|---|
| `cta_clicked` | Any primary call-to-action button |
| `waitlist_signup_completed` | Successful waitlist form submission |
| `demo_request_completed` | Successful demo form submission |
| `pricing_billing_toggle` | Monthly/annual billing switch |
| `faq_item_expanded` | FAQ accordion item opened |
| `newsletter_subscribed` | Newsletter form submission |

### Rate Limiting

API routes are protected by a sliding-window rate limiter via Upstash Redis. The limit is **5 requests per IP per 10 minutes** per route. Because this uses Redis, limits persist across serverless function instances and cold starts.

---

## Design System

| Token | Value | Usage |
|---|---|---|
| Background | `#09090b` | Page base (zinc near-black) |
| Accent | `#ea580c` / `#f97316` | Labels, borders, glows, interactive highlights |
| Primary text | `text-white` | Headlines, primary copy |
| Muted text | `text-[#a1a1aa]` | Secondary/descriptive copy |
| Max content width | `1200px` | Navbar, GridLines, section containers |

**Card borders** are implemented with a `p-px` wrapper and a `linear-gradient` background - not a standard `border` property - to achieve the glowing orange-tinted border effect.

**Tailwind v4** is configured entirely in `src/app/globals.css` via `@import "tailwindcss"` and `@theme {}`. There is no `tailwind.config.js`.

---

## Deployment

The project is deployed on Vercel. To deploy your own instance:

1. Push the repository to GitHub.
2. Import the project in the [Vercel dashboard](https://vercel.com/new).
3. Add all environment variables from the `.env.local` section above in **Project Settings → Environment Variables**.
4. Deploy. Vercel will run `npm run build` automatically.

> The `NEXT_PUBLIC_APP_URL` variable is optional on Vercel - it defaults to the deployment URL automatically.

---

## Security

The following HTTP security headers are set on every response via `next.config.ts`:

- `Content-Security-Policy` - restricts script, style, image, and connect sources to known-safe origins
- `X-Frame-Options: DENY` - prevents clickjacking
- `X-Content-Type-Options: nosniff` - prevents MIME sniffing
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` - disables camera, microphone, and geolocation access

`SUPABASE_SERVICE_ROLE_KEY` is a server-only secret. It is never exposed to the client.
