import { Card, CardContent } from '@/components/ui/card'

export default function ContentPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Content & Moderation Policy</h1>
      <Card className="border-slate-200">
        <CardContent className="p-8 prose prose-slate text-sm leading-relaxed space-y-4">
          <h2 className="text-lg font-bold text-slate-900">1. Pre-Publication Moderation</h2>
          <p>Every review, complaint, and brand response submitted to INRBucks is subjected to pre-publication moderation to filter out profanity, hate speech, illegal threats, and unverified PII.</p>

          <h2 className="text-lg font-bold text-slate-900">2. Profanity Masking Standard</h2>
          <p>Profane and abusive terms across English, Hindi, and Hinglish are automatically masked before publication. Negative criticism expressed without profanity is published in full.</p>

          <h2 className="text-lg font-bold text-slate-900">3. Brand Response Right</h2>
          <p>Verified brand representatives may submit official responses to public reviews and complaints. Brand responses undergo the same moderation standard.</p>
        </CardContent>
      </Card>
    </div>
  )
}
