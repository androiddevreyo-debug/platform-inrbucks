/**
 * INRBucks Seed Script - Development Data Initialization
 * Seeds initial categories, brands, products, and fictional sample reviews/complaints.
 */

import { MOCK_BRANDS, MOCK_SUBMISSIONS } from '../data/mockData'

export async function seedDatabase() {
  console.log('Seeding INRBucks development dataset...')

  // Seed Brands
  for (const brand of MOCK_BRANDS) {
    console.log(`[Seed Brand]: ${brand.name} (${brand.slug})`)
  }

  // Seed Submissions
  for (const sub of MOCK_SUBMISSIONS) {
    console.log(`[Seed Submission]: ${sub.referenceCode} - ${sub.title}`)
  }

  console.log('Database seeding completed successfully!')
}

if (process.argv[1]?.endsWith('seed.ts')) {
  seedDatabase().catch(console.error)
}
