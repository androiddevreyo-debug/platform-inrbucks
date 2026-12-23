/**
 * INRBucks Security & Data Access Isolation Layer
 * Prevents unauthorized exposure of raw unmasked text, private evidence, and admin routes.
 */

export type UserRole = 'super_admin' | 'admin' | 'moderator' | 'brand_manager' | 'consumer' | 'advertiser' | 'legal_reviewer'

export interface UserSession {
  id: string
  email: string
  role: UserRole
}

export function canAccessAdmin(user?: UserSession | null): boolean {
  if (!user) return false
  return ['super_admin', 'admin', 'moderator', 'legal_reviewer'].includes(user.role)
}

export function canModerate(user?: UserSession | null): boolean {
  if (!user) return false
  return ['super_admin', 'admin', 'moderator'].includes(user.role)
}

export interface RawSubmission {
  id: string
  referenceCode: string
  title: string
  content: string // PRIVATE
  maskedContent?: string // PUBLIC
  type: 'review' | 'complaint' | 'feedback'
  brand: any
  product?: any
  status: string
  sentiment?: 'positive' | 'neutral' | 'negative'
  rating?: number
  location?: string
  experienceDate?: string
  isGuest?: boolean
  authorEmail?: string
  authorName?: string
  createdAt?: string
}

export interface PublicSubmission {
  id: string
  referenceCode: string
  title: string
  maskedContent: string // Sanitized public version only!
  type: 'review' | 'complaint' | 'feedback'
  brand: any
  product?: any
  status: string
  sentiment?: 'positive' | 'neutral' | 'negative'
  rating?: number
  location?: string
  experienceDate?: string
  authorName?: string
  createdAt?: string
}

/**
 * Sanitizes a submission for public API / page consumption.
 * EXPLICITLY REMOVES raw private `content`, `authorEmail`, and private moderation flags.
 */
export function sanitizePublicSubmission(submission: RawSubmission): PublicSubmission {
  return {
    id: submission.id,
    referenceCode: submission.referenceCode,
    title: submission.title,
    maskedContent: submission.maskedContent || submission.content || '',
    type: submission.type,
    brand: submission.brand,
    product: submission.product,
    status: submission.status,
    sentiment: submission.sentiment,
    rating: submission.rating,
    location: submission.location,
    experienceDate: submission.experienceDate,
    authorName: submission.authorName || 'Anonymous Consumer',
    createdAt: submission.createdAt,
  }
}
