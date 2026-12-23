'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ShieldCheck, Lock } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('admin@inrbucks.com')
  const [password, setPassword] = useState('AdminSecurePassword2025!')
  const [error, setError] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === 'admin@inrbucks.com' && password === 'AdminSecurePassword2025!') {
      document.cookie = 'inrbucks_admin_session=authenticated; path=/'
      router.push('/admin/moderation')
    } else {
      setError('Invalid admin credentials. Default: admin@inrbucks.com / AdminSecurePassword2025!')
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center px-4">
      <Card className="w-full border-slate-200 shadow-lg">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-emerald-400">
            <Lock className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl font-extrabold text-slate-900">Admin & Moderator Access</CardTitle>
          <CardDescription className="text-xs">
            Secured Portal — Not linked from public homepage
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-slate-100 p-3 text-[11px] text-slate-600 space-y-1">
            <p className="font-semibold text-slate-800">Default Secure Credentials:</p>
            <p>Email: <code className="text-emerald-700">admin@inrbucks.com</code></p>
            <p>Password: <code className="text-emerald-700">AdminSecurePassword2025!</code></p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200">
                {error}
              </div>
            )}
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Admin Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" variant="secondary" className="w-full gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> Authenticate Admin Session
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
