import test from 'node:test'
import assert from 'node:assert'
import { maskProfanity, detectRiskFlags } from './profanityFilter'

test('maskProfanity - English profanity masking', () => {
  const input = 'This service is fucking terrible.'
  const result = maskProfanity(input)
  assert.strictEqual(result.hasProfanity, true)
  assert.strictEqual(result.maskedText.includes('f******'), true)
  assert.strictEqual(result.maskedText.includes('fucking'), false)
})

test('maskProfanity - Hinglish profanity masking', () => {
  const input = 'Service was chutiya and bad.'
  const result = maskProfanity(input)
  assert.strictEqual(result.hasProfanity, true)
  assert.strictEqual(result.maskedText.includes('c******'), true)
})

test('maskProfanity - Preserves legitimate negative critique', () => {
  const input = 'The product quality was poor and customer support was very slow.'
  const result = maskProfanity(input)
  assert.strictEqual(result.hasProfanity, false)
  assert.strictEqual(result.maskedText, input)
})

test('detectRiskFlags - PII detection', () => {
  const input = 'Call me at 9876543210 or email test@example.com'
  const flags = detectRiskFlags(input)
  assert.strictEqual(flags.some((f) => f.category === 'pii'), true)
})
