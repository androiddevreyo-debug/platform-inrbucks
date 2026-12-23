import { Card, CardContent } from '@/components/ui/card'

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Terms of Use</h1>
      <Card className="border-slate-200">
        <CardContent className="p-8 prose prose-slate text-sm leading-relaxed space-y-4">
          <p><strong>Effective Date:</strong> January 1, 2025</p>
          <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>By accessing or using INRBucks (https://www.inrbucks.in), you agree to be bound by these Terms of Use, our Privacy Policy, and Community Guidelines.</p>

          <h2 className="text-lg font-bold text-slate-900">2. Consumer Reviews & Submissions</h2>
          <p>Consumers submitting reviews, complaints, or feedback must ensure all information submitted reflects genuine, firsthand experiences with the relevant brand or business.</p>

          <h2 className="text-lg font-bold text-slate-900">3. Profanity & Content Moderation</h2>
          <p>INRBucks utilizes automated profanity masking algorithms and independent human administration to ensure content complies with legal and decency standards prior to public publication.</p>

          <h2 className="text-lg font-bold text-slate-900">4. Editorial Independence</h2>
          <p>INRBucks does not allow paid advertisers to alter, suppress, or delete legitimate consumer reviews or modify sentiment calculations.</p>
        </CardContent>
      </Card>
    </div>
  )
}
