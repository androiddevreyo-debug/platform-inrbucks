/**
 * INRBucks Moderation Engine - Multilingual Profanity Masking & Risk Classifier
 * Supports English, Hindi (Devanagari), and Hinglish (transliterated Indian profanities).
 */

// Lexicon of abusive words across English, Hindi, and Hinglish
const PROFANITY_PATTERNS: string[] = [
  // English
  'fuck', 'fucking', 'fucked', 'fucker', 'shit', 'shitting', 'bitch', 'bastard',
  'asshole', 'cunt', 'dick', 'pussy', 'bullshit', 'motherfucker', 'whore', 'slut',

  // Hinglish / Transliterated Hindi
  'bhosdike', 'bhosdika', 'bc', 'mc', 'chutiya', 'chutiye', 'gandu', 'madarchod',
  'bhenchod', 'behenchod', 'gaand', 'laund', 'lode', 'lodu', 'harami', 'kamine',
  'kamina', 'saala', 'saali', 'randi', 'bhadwa', 'maderchod', 'bsdk',

  // Hindi (Devanagari)
  'चूतिया', 'गांडू', 'मादरचोद', 'भैनचोद', 'भोसड़ीके', 'हरामी', 'कमीने', 'रंडी'
]

/**
 * Masks abusive words in text while preserving readability for legitimate feedback.
 * Preserves the first character and replaces remaining letters with asterisks (*).
 */
export function maskProfanity(text: string): { maskedText: string; hasProfanity: boolean; maskedWordsCount: number } {
  if (!text) return { maskedText: '', hasProfanity: false, maskedWordsCount: 0 }

  let maskedText = text
  let maskedWordsCount = 0

  PROFANITY_PATTERNS.forEach((pattern) => {
    // Regex matching word boundaries or isolated character sequences with optional repeated letters/leetspeak
    const regexPattern = pattern
      .split('')
      .map((char) => `${char}+[\\s\\._\\-]*`)
      .join('')

    const regex = new RegExp(`\\b${regexPattern}\\b|(?<=\\s|^)${regexPattern}(?=\\s|$|\\.|,|!)`, 'gi')

    maskedText = maskedText.replace(regex, (match) => {
      maskedWordsCount++
      if (match.length <= 2) return match[0] + '*'
      const firstChar = match[0]
      const stars = '*'.repeat(match.length - 1)
      return firstChar + stars
    })
  })

  return {
    maskedText,
    hasProfanity: maskedWordsCount > 0,
    maskedWordsCount,
  }
}

export interface RiskFlag {
  category: 'pii' | 'threat' | 'hate_speech' | 'defamation'
  reason: string
}

/**
 * Scans content for legal, personal identity, and safety risks.
 */
export function detectRiskFlags(text: string): RiskFlag[] {
  const flags: RiskFlag[] = []
  if (!text) return flags

  // 1. Phone number or Email PII detection
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}|\b\d{10}\b/g
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g

  if (phoneRegex.test(text) || emailRegex.test(text)) {
    flags.push({
      category: 'pii',
      reason: 'Contains personal contact information (phone number or email address)',
    })
  }

  // 2. Physical violence or threat indicators
  const threatTerms = ['kill', 'physical harm', 'destroy your office', 'beat up', 'burn down', 'bomb']
  const lowerText = text.toLowerCase()

  if (threatTerms.some((term) => lowerText.includes(term))) {
    flags.push({
      category: 'threat',
      reason: 'Contains potential physical threat or violent language',
    })
  }

  // 3. Defamation indicators (unverified fraud / criminal accusations)
  const defamationTerms = ['thief', 'criminal syndicate', 'scammer network', 'illegal cartel', 'fraudsters']
  if (defamationTerms.some((term) => lowerText.includes(term))) {
    flags.push({
      category: 'defamation',
      reason: 'Contains high-risk criminal allegations requiring legal verification',
    })
  }

  return flags
}
