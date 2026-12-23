export interface MockBrand {
  id: string
  name: string
  slug: string
  category: string
  industry: string
  logoUrl?: string
  description: string
  websiteUrl: string
  isVerified: boolean
  positiveCount: number
  neutralCount: number
  negativeCount: number
  averageRating: number
}

export interface MockSubmission {
  id: string
  referenceCode: string
  title: string
  maskedContent: string
  type: 'review' | 'complaint' | 'feedback'
  brandName: string
  brandSlug: string
  status: string
  sentiment: 'positive' | 'neutral' | 'negative'
  rating: number
  location: string
  createdAt: string
  authorName: string
  isResolved?: boolean
}

export const MOCK_BRANDS: MockBrand[] = [
  {
    id: 'b1',
    name: 'TechKart India',
    slug: 'techkart-india',
    category: 'Electronics & E-commerce',
    industry: 'Retail & Consumer Tech',
    description: 'Leading online consumer electronics and smartphone retailer in India.',
    websiteUrl: 'https://techkart.example.in',
    isVerified: true,
    positiveCount: 142,
    neutralCount: 24,
    negativeCount: 18,
    averageRating: 4.3,
  },
  {
    id: 'b2',
    name: 'SpeedyPay Digital',
    slug: 'speedypay-digital',
    category: 'Banking & Fintech',
    industry: 'Financial Services',
    description: 'Unified Payments Interface (UPI) and digital wallet provider across India.',
    websiteUrl: 'https://speedypay.example.in',
    isVerified: true,
    positiveCount: 98,
    neutralCount: 45,
    negativeCount: 32,
    averageRating: 3.9,
  },
  {
    id: 'b3',
    name: 'AeroLuxe Airlines',
    slug: 'aeroluxe-airlines',
    category: 'Travel & Hospitality',
    industry: 'Aviation',
    description: 'Full-service domestic and international airline operating across Asia.',
    websiteUrl: 'https://aeroluxe.example.in',
    isVerified: false,
    positiveCount: 35,
    neutralCount: 12,
    negativeCount: 48,
    averageRating: 2.8,
  },
  {
    id: 'b4',
    name: 'SwiftDrive Motors',
    slug: 'swiftdrive-motors',
    category: 'Automobiles',
    industry: 'Automotive Manufacturing',
    description: 'Electric vehicle and hybrid car manufacturer with wide dealership networks.',
    websiteUrl: 'https://swiftdrive.example.in',
    isVerified: true,
    positiveCount: 88,
    neutralCount: 15,
    negativeCount: 12,
    averageRating: 4.2,
  },
]

export const MOCK_SUBMISSIONS: MockSubmission[] = [
  {
    id: 's1',
    referenceCode: 'INRB-2025-8812',
    title: 'Prompt smartphone delivery and immaculate packaging',
    maskedContent: 'Ordered the new flagship device during festival sale. Package arrived in 24 hours in Mumbai with original warranty.',
    type: 'review',
    brandName: 'TechKart India',
    brandSlug: 'techkart-india',
    status: 'published',
    sentiment: 'positive',
    rating: 5,
    location: 'Mumbai, MH',
    createdAt: '2025-02-10',
    authorName: 'Rohan Sharma',
  },
  {
    id: 's2',
    referenceCode: 'INRB-2025-4421',
    title: 'Refund delayed by 14 days after UPI transaction failure',
    maskedContent: 'Transaction failed at merchant store but amount was debited. Support team took 14 business days to process auto-reversal.',
    type: 'complaint',
    brandName: 'SpeedyPay Digital',
    brandSlug: 'speedypay-digital',
    status: 'published',
    sentiment: 'negative',
    rating: 2,
    location: 'Bengaluru, KA',
    createdAt: '2025-02-08',
    authorName: 'Ananya Verma',
    isResolved: true,
  },
  {
    id: 's3',
    referenceCode: 'INRB-2025-1092',
    title: 'Baggage delay at Delhi T3 terminal and poor desk support',
    maskedContent: 'Flight landed on time but check-in baggage took over 75 minutes at belt 4. No airline staff available to guide passengers.',
    type: 'complaint',
    brandName: 'AeroLuxe Airlines',
    brandSlug: 'aeroluxe-airlines',
    status: 'published',
    sentiment: 'negative',
    rating: 1,
    location: 'New Delhi, DL',
    createdAt: '2025-02-05',
    authorName: 'Vikram Mehta',
    isResolved: false,
  },
  {
    id: 's4',
    referenceCode: 'INRB-2025-3341',
    title: 'Smooth EV test drive experience and transparent pricing',
    maskedContent: 'Dealer staff explained battery warranty, subsidy rules, and home charger installation clearly without hidden charges.',
    type: 'review',
    brandName: 'SwiftDrive Motors',
    brandSlug: 'swiftdrive-motors',
    status: 'published',
    sentiment: 'positive',
    rating: 5,
    location: 'Pune, MH',
    createdAt: '2025-02-01',
    authorName: 'Priya Nair',
  },
]
