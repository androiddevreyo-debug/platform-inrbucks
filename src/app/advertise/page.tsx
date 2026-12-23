import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ShieldCheck, Megaphone, Target, BarChart2 } from 'lucide-react'

export default function AdvertisePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <Megaphone className="h-4 w-4 text-emerald-600" /> Transparent Brand Advertising
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Reach Engaged & Discerning Consumers Across India
        </h1>
        <p className="text-base text-slate-600">
          Promote your brand, products, and verified customer success stories on INRBucks while respecting editorial independence.
        </p>
      </div>

      {/* Strict Editorial Independence Disclaimer */}
      <Card className="border-amber-200 bg-amber-50/60">
        <CardContent className="flex items-start gap-4 p-6">
          <ShieldCheck className="h-6 w-6 text-amber-700 flex-shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-amber-900">
            <h4 className="font-bold text-sm text-amber-950">INRBucks Advertising Disclosure Policy</h4>
            <p>
              Paid advertising placement NEVER influences organic search rankings, consumer reviews, moderation decisions, or calculated sentiment statistics. All promotional campaigns are prominently marked as <strong>"Sponsored"</strong> or <strong>"Advertisement"</strong>.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Value Propositions */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="border-slate-200">
          <CardHeader>
            <Target className="h-8 w-8 text-emerald-600 mb-2" />
            <CardTitle className="text-lg">Category Sponsorship</CardTitle>
            <CardDescription className="text-xs">
              Feature your verified brand at the top of relevant industry category listings.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-slate-200">
          <CardHeader>
            <BarChart2 className="h-8 w-8 text-sky-600 mb-2" />
            <CardTitle className="text-lg">Brand Reputation Insights</CardTitle>
            <CardDescription className="text-xs">
              Access granular sentiment telemetry, competitor benchmarks, and feedback trends.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-slate-200">
          <CardHeader>
            <Megaphone className="h-8 w-8 text-amber-600 mb-2" />
            <CardTitle className="text-lg">Sponsored Content</CardTitle>
            <CardDescription className="text-xs">
              Publish transparently labeled educational brand stories and official product launches.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      {/* Advertiser Contact Form */}
      <Card className="border-slate-200 max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-xl">Submit an Advertising Inquiry</CardTitle>
          <CardDescription>Our brand partnerships team will respond within 1 business day.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Company / Brand Name</label>
                <Input placeholder="e.g. Acme Tech Pvt Ltd" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Work Email</label>
                <Input type="email" placeholder="contact@acme.com" required />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Campaign Goal</label>
              <Input placeholder="e.g. Category Banner, Brand Verification, Sentiment Telemetry" required />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Campaign Details & Budget</label>
              <Textarea placeholder="Tell us about your target audience, timeline, and campaign objectives..." required />
            </div>

            <Button type="submit" variant="primary" className="w-full">
              Submit Advertising Inquiry
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
