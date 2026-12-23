import test from 'node:test'
import assert from 'node:assert'
import { analyzeSentiment, calculateBrandSentiment } from './sentimentAnalyzer'

test('analyzeSentiment - Positive experience', () => {
  const result = analyzeSentiment('Excellent product and prompt support!', 5)
  assert.strictEqual(result.sentiment, 'positive')
  assert.ok(result.score > 0)
})

test('analyzeSentiment - Negative complaint', () => {
  const result = analyzeSentiment('Terrible delivery and worst experience ever', 1)
  assert.strictEqual(result.sentiment, 'negative')
  assert.ok(result.score < 0)
})

test('calculateBrandSentiment - Minimum sample threshold check', () => {
  const submissions = [
    { sentiment: 'positive', rating: 5, status: 'published' },
    { sentiment: 'positive', rating: 4, status: 'published' },
  ]
  const stats = calculateBrandSentiment(submissions)
  assert.strictEqual(stats.totalEligibleCount, 2)
  assert.strictEqual(stats.hasMinimumSample, false) // Needs min 5
})

test('calculateBrandSentiment - Aggregates published records correctly', () => {
  const submissions = [
    { sentiment: 'positive', rating: 5, status: 'published' },
    { sentiment: 'positive', rating: 4, status: 'published' },
    { sentiment: 'positive', rating: 5, status: 'published' },
    { sentiment: 'neutral', rating: 3, status: 'published' },
    { sentiment: 'negative', rating: 1, status: 'published' },
    { sentiment: 'negative', rating: 1, status: 'rejected' }, // Should be excluded!
  ]
  const stats = calculateBrandSentiment(submissions)
  assert.strictEqual(stats.totalEligibleCount, 5)
  assert.strictEqual(stats.hasMinimumSample, true)
  assert.strictEqual(stats.positiveCount, 3)
  assert.strictEqual(stats.positivePercentage, 60)
  assert.strictEqual(stats.negativeCount, 1)
})
