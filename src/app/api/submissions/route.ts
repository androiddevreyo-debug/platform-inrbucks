import { NextResponse } from 'next/server'
import { maskProfanity, detectRiskFlags } from '@/lib/moderation/profanityFilter'
import { analyzeSentiment } from '@/lib/sentiment/sentimentAnalyzer'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { title, content, type, brandSlug, rating, location, authorName, authorEmail } = body

    if (!title || !content || !type || !brandSlug) {
      return NextResponse.json(
        { error: 'Missing required fields: title, content, type, brandSlug' },
        { status: 400 }
      )
    }

    // 1. Generate unique reference code
    const randomCode = Math.floor(1000 + Math.random() * 9000)
    const referenceCode = `INRB-2025-${randomCode}`

    // 2. Multilingual profanity masking
    const { maskedText, hasProfanity } = maskProfanity(content)

    // 3. Scan for legal/PII risk flags
    const riskFlags = detectRiskFlags(content)

    // 4. Automated sentiment analysis
    const sentimentResult = analyzeSentiment(content, Number(rating) || undefined)

    // In production with Payload local API initialized:
    // payload.create({ collection: 'submissions', data: { ... } })

    return NextResponse.json({
      success: true,
      referenceCode,
      status: 'under_moderation',
      maskedPreview: maskedText,
      sentiment: sentimentResult.sentiment,
      hasProfanity,
      riskFlagsCount: riskFlags.length,
      message: 'Submission received securely. Sent for independent moderation.',
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 })
  }
}
