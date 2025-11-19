# RetroLMS - Stripe Subscription Management

A retro-styled Learning Management System with comprehensive Stripe subscription management.

## Features

### Pricing Page (`/pricing`)
- Individual plans: Basic ($29) and Pro ($49)
- Company plans: Team 5, Team 20, and Enterprise
- Feature comparison table
- Retro-styled pricing cards with animations
- "INSERT COIN TO CONTINUE" call-to-action

### Checkout Flow (`/checkout`)
- Stripe Elements integration
- Coupon code support with validation
- Tax calculation (Stripe automatic tax)
- Company billing details for team plans
- Subscription agreement acceptance

### Billing Portal (`/settings/billing`)
- Current plan display with status
- Payment method management via Stripe Portal
- Invoice history with PDF downloads
- Plan upgrade/downgrade
- Subscription cancellation and reactivation

### Admin Billing (`/admin/billing`)
- Customer list with search and filtering
- Revenue and subscription statistics
- Failed payment recovery (retry payments)
- Manual invoice creation
- Refund processing
- Coupon code generation

### Additional Features
- Webhook handlers for subscription events
- 8-bit sound effects for interactions
- "CREDIT CARD ACCEPTED" animation
- CRT scanline effects and retro UI

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL with Prisma ORM
- **Payments**: Stripe
- **Auth**: NextAuth.js
- **Styling**: Tailwind CSS

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_URL` - Your app URL
- `NEXTAUTH_SECRET` - Random secret for NextAuth
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_PUBLISHABLE_KEY` - Stripe publishable key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook signing secret
- `STRIPE_PRICE_*` - Price IDs for each plan

### 3. Database Setup

```bash
npx prisma generate
npx prisma db push
```

### 4. Stripe Setup

1. Create products and prices in Stripe Dashboard
2. Copy the price IDs to your `.env` file
3. Set up webhooks pointing to `/api/stripe/webhook`
4. Enable automatic tax in Stripe Dashboard
5. Configure the customer portal

### 5. Run Development Server

```bash
npm run dev
```

## Stripe Webhook Events

The webhook handler processes:
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.paid`
- `invoice.payment_failed`
- `customer.subscription.trial_will_end`

## Database Models

- **User**: Customer accounts with Stripe customer ID
- **Subscription**: Active subscriptions with plan details
- **Invoice**: Payment history
- **Company**: Team plan organizations
- **Coupon**: Discount codes
- **WebhookEvent**: Event processing log

## Styling

The app uses a retro gaming theme with:
- Pixel fonts (Press Start 2P, VT323)
- Neon colors (cyan, pink, yellow, green)
- CRT effects and scanlines
- 8-bit sound effects
- Arcade-style animations

## License

MIT
