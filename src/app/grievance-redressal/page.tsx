import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Scale, FileText, CheckCircle2 } from 'lucide-react'

export default function GrievanceRedressalPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-800 mb-3">
          <Scale className="h-4 w-4 text-slate-700" /> Information Technology Act, 2000 Compliance
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Statutory Grievance Redressal Mechanism
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          In accordance with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 and Digital Personal Data Protection Act, 2023, INRBucks provides an official statutory mechanism for reporting content violations, copyright infringement, defamation, or privacy concerns.
        </p>
      </div>

      {/* Grievance Officer Details */}
      <Card className="border-slate-200 bg-slate-900 text-white">
        <CardContent className="p-6 space-y-3 text-xs">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText className="h-4 w-4 text-emerald-400" /> Designated Grievance Officer
          </h3>
          <p><strong>Name:</strong> Grievance Redressal Officer, INRBucks</p>
          <p><strong>Official Email:</strong> contact@inrbucks.com</p>
          <p><strong>Address:</strong> INRBucks Compliance Office, Mumbai / Bengaluru, India</p>
          <p className="text-slate-400 pt-2 border-t border-slate-800">
            * Statutory Acknowledgement SLA: Within 24 hours of receipt. Resolution SLA: Within 15 days as prescribed under applicable laws.
          </p>
        </CardContent>
      </Card>

      {/* Submission Form */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-xl">File a Formal Legal Grievance or Takedown Notice</CardTitle>
          <CardDescription>
            Please provide accurate details. Submitting false legal claims may carry statutory liability.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Complainant Full Name *</label>
                <Input placeholder="Full Legal Name" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Email Address *</label>
                <Input type="email" placeholder="complainant@example.com" required />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Subject / Type of Violation *</label>
              <Input placeholder="e.g. Defamation, Copyright Infringement, Unsanitised PII, Impersonation" required />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Target Submission URL or Reference Code</label>
              <Input placeholder="e.g. https://www.inrbucks.in/reviews/INRB-2025-XXXX" />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Detailed Facts & Statutory Grounds *</label>
              <Textarea placeholder="Describe the specific content, exact phrase, and legal provisions supporting your grievance..." required />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="declaration" required className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
              <label htmlFor="declaration" className="text-xs text-slate-600">
                I solemnly declare that the statements made herein are true and correct to the best of my knowledge.
              </label>
            </div>

            <Button type="submit" variant="secondary" className="w-full">
              Submit Formal Grievance Notice
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
