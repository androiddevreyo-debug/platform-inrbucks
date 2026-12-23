import { Card, CardContent } from '@/components/ui/card'

export default function CommunityGuidelinesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Community Guidelines</h1>
      <Card className="border-slate-200">
        <CardContent className="p-8 prose prose-slate text-sm leading-relaxed space-y-4">
          <h2 className="text-lg font-bold text-slate-900">1. Be Honest & Specific</h2>
          <p>Describe your actual experience with dates, specific interactions, and clear details. Avoid vague generalizations.</p>

          <h2 className="text-lg font-bold text-slate-900">2. Respect Privacy</h2>
          <p>Do not include private phone numbers, home addresses, personal email IDs, or full names of individual front-line employees.</p>

          <h2 className="text-lg font-bold text-slate-900">3. No Hate Speech or Threats</h2>
          <p>Physical threats, hate speech, racial slur, or personal attacks will lead to immediate rejection and account suspension.</p>
        </CardContent>
      </Card>
    </div>
  )
}
