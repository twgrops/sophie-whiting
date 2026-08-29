export interface PricingTier {
  id: string
  name: string
  priceFrom: string
  priceUnit?: string
  priceAlt?: string
  description: string
  features: string[]
  highlighted?: boolean
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'va-admin',
    name: 'Virtual Assistant / Admin',
    priceFrom: '£100',
    priceUnit: '/month',
    priceAlt: 'or from £25/hour for ad-hoc support',
    description:
      'Flexible admin help — ongoing monthly support or pay-as-you-go hours.',
    features: [
      'Inbox and email management',
      'Calendar and meeting scheduling',
      'Customer support and data entry',
      'Travel arrangements',
      'CRM updates and general admin',
    ],
  },
  {
    id: 'bookkeeping',
    name: 'Bookkeeping',
    priceFrom: '£150',
    priceUnit: '/month',
    description:
      'For sole traders and small businesses who want their books kept neat and current.',
    features: [
      'Monthly bank reconciliation',
      'Purchase invoice and expense processing',
      'Sales invoicing support',
      'Email support',
    ],
    highlighted: true,
  },
  {
    id: 'bookkeeping-admin',
    name: 'Bookkeeping + Admin',
    priceFrom: '£250',
    priceUnit: '/month',
    description:
      'Bookkeeping and regular virtual assistant support — a complete back-office package.',
    features: [
      'All bookkeeping features',
      'Inbox and admin support',
      'Client onboarding help',
      'Process improvements',
      'Priority email support',
    ],
  },
]

export const pricingNote =
  'All prices are “from” and depend on your business size and how much support you need each month. I will always give you a clear quote before we start — no surprises.'
