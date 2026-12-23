/**
 * INRBucks Sentiment Intelligence Engine
 * Classifies text sentiment & calculates aggregate brand scores with minimum sample thresholds.
 */

export type SentimentType = 'positive' | 'neutral' | 'negative'

export interface SentimentAnalysisResult {
  sentiment: SentimentType
  score: number // Range: -1.0 to +1.0
}

const POSITIVE_KEYWORDS = [
  'excellent', 'great', 'awesome', 'fantastic', 'superb', 'best', 'outstanding',
  'helpful', 'satisfied', 'prompt', 'reliable', 'loved', 'smooth', 'recommend',
  'अच्छा', 'शानदार', 'बेहतरीन', 'उत्कृष्ट', 'बढ़िया', 'प्रशंसनीय'
]

const NEGATIVE_KEYWORDS = [
  'terrible', 'horrible', 'worst', 'bad', 'poor', 'disappointing', 'scam',
  'waste', 'fraud', 'useless', 'delayed', 'broken', 'rude', 'unresponsive',
  'खराब', 'बकार', 'घटिया', 'धोखा', 'निराशाजनक', 'लापरवाह'
]

/**
 * Classifies text into positive, neutral, or negative sentiment based on keyword weighting and optional star rating.
 */
export function analyzeSentiment(text: string, rating?: number): SentimentAnalysisResult {
  let score = 0
  const lowerText = (text || '').toLowerCase()

  POSITIVE_KEYWORDS.forEach((word) => {
    if (lowerText.includes(word)) score += 0.35
  })

  NEGATIVE_KEYWORDS.forEach((word) => {
    if (lowerText.includes(word)) score -= 0.35
  })

  // Incorporate star rating if present
  if (rating) {
    if (rating >= 4) score += 0.4
    else if (rating <= 2) score -= 0.4
  }

  // Normalize score between -1.0 and +1.0
  score = Math.max(-1.0, Math.min(1.0, score))

  let sentiment: SentimentType = 'neutral'
  if (score > 0.15) sentiment = 'positive'
  else if (score < -0.15) sentiment = 'negative'

  return { sentiment, score: Number(score.toFixed(2)) }
}

export interface AggregateSentiment {
  totalEligibleCount: number
  positiveCount: number
  neutralCount: number
  negativeCount: number
  positivePercentage: number
  neutralPercentage: number
  negativePercentage: number
  averageRating: number
  hasMinimumSample: boolean
}

export const MINIMUM_SAMPLE_THRESHOLD = 5

/**
 * Calculates aggregate sentiment metrics from eligible approved submissions.
 */
export function calculateBrandSentiment(
  submissions: Array<{ sentiment?: string; rating?: number; status: string }>
): AggregateSentiment {
  // Only include eligible published/approved submissions
  const eligible = submissions.filter(
    (s) => s.status === 'approved' || s.status === 'published'
  )

  const totalEligibleCount = eligible.length
  if (totalEligibleCount === 0) {
    return {
      totalEligibleCount: 0,
      positiveCount: 0,
      neutralCount: 0,
      negativeCount: 0,
      positivePercentage: 0,
      neutralPercentage: 0,
      negativePercentage: 0,
      averageRating: 0,
      hasMinimumSample: false,
    }
  }

  let positiveCount = 0
  let neutralCount = 0
  let negativeCount = 0
  let ratingSum = 0
  let ratingCount = 0

  eligible.forEach((item) => {
    if (item.sentiment === 'positive') positiveCount++
    else if (item.sentiment === 'negative') negativeCount++
    else neutralCount++

    if (item.rating && item.rating >= 1 && item.rating <= 5) {
      ratingSum += item.rating
      ratingCount++
    }
  })

  const positivePercentage = Math.round((positiveCount / totalEligibleCount) * 100)
  const neutralPercentage = Math.round((neutralCount / totalEligibleCount) * 100)
  const negativePercentage = Math.round((negativeCount / totalEligibleCount) * 100)
  const averageRating = ratingCount > 0 ? Number((ratingSum / ratingCount).toFixed(1)) : 0

  return {
    totalEligibleCount,
    positiveCount,
    neutralCount,
    negativeCount,
    positivePercentage,
    neutralPercentage,
    negativePercentage,
    averageRating,
    hasMinimumSample: totalEligibleCount >= MINIMUM_SAMPLE_THRESHOLD,
  }
}
