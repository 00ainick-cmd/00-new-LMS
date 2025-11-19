import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
  typescript: true,
})

export const PLANS = {
  BASIC: {
    name: 'Basic',
    description: 'Perfect for individual learners',
    price: 29,
    priceId: process.env.STRIPE_PRICE_BASIC_MONTHLY!,
    features: [
      'Access to all basic courses',
      'Progress tracking',
      'Certificate of completion',
      'Community forum access',
      'Email support',
    ],
    notIncluded: [
      'Advanced courses',
      'Priority support',
      'Team features',
      'API access',
    ],
  },
  PRO: {
    name: 'Pro',
    description: 'For serious learners who want it all',
    price: 49,
    priceId: process.env.STRIPE_PRICE_PRO_MONTHLY!,
    features: [
      'Everything in Basic',
      'Access to ALL courses',
      'Priority email support',
      'Downloadable resources',
      'Early access to new content',
      '1-on-1 mentorship sessions',
    ],
    notIncluded: [
      'Team features',
      'API access',
    ],
    popular: true,
  },
  TEAM_5: {
    name: 'Team 5',
    description: 'Small team collaboration',
    price: 199,
    priceId: process.env.STRIPE_PRICE_TEAM_5_MONTHLY!,
    seats: 5,
    features: [
      'Everything in Pro',
      '5 team seats',
      'Team admin dashboard',
      'Progress analytics',
      'Custom learning paths',
      'Slack integration',
    ],
    notIncluded: [
      'API access',
      'Unlimited seats',
    ],
  },
  TEAM_20: {
    name: 'Team 20',
    description: 'Growing teams',
    price: 699,
    priceId: process.env.STRIPE_PRICE_TEAM_20_MONTHLY!,
    seats: 20,
    features: [
      'Everything in Team 5',
      '20 team seats',
      'API access',
      'SSO integration',
      'Advanced analytics',
      'Priority phone support',
    ],
    notIncluded: [
      'Unlimited seats',
    ],
  },
  ENTERPRISE: {
    name: 'Enterprise',
    description: 'Unlimited power for large organizations',
    price: 1499,
    priceId: process.env.STRIPE_PRICE_ENTERPRISE_MONTHLY!,
    seats: -1, // unlimited
    features: [
      'Everything in Team 20',
      'Unlimited seats',
      'Custom integrations',
      'Dedicated account manager',
      'Custom content creation',
      'On-premise deployment option',
      'SLA guarantee',
    ],
    notIncluded: [],
  },
} as const

export type PlanType = keyof typeof PLANS
