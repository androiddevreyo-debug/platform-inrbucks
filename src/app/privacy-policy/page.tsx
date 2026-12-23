import { Card, CardContent } from '@/components/ui/card'

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <Card className="border-slate-200">
        <CardContent className="p-8 prose prose-slate text-sm leading-relaxed space-y-4">
          <p><strong>Compliance:</strong> Digital Personal Data Protection Act, 2023 (DPDP Act, India).</p>
          <h2 className="text-lg font-bold text-slate-900">1. Data Collection & Purpose</h2>
          <p>We collect consumer contact details (email address, name) solely for authentication, submission verification, and moderation communication.</p>

          <h2 className="text-lg font-bold text-slate-900">2. Privacy of Raw Submissions & Evidence</h2>
          <p>Raw unmasked submitted text and private attachments are stored in secure access-controlled infrastructure and are never exposed publicly or sent to third-party analytics services.</p>

          <h2 className="text-lg font-bold text-slate-900">3. Analytics & Telemetry</h2>
          <p>Google Analytics 4 tracks aggregated, anonymized interaction metrics (page views, search clicks) without capturing personal data, email addresses, or submission content.</p>
        </CardContent>
      </Card>
    </div>
  )
}
