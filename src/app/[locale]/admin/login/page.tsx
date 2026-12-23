'use client'

import { useState } from 'react'
import { useRouter } from '@/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ShieldCheck, Lock } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      // Mock session set for development
      document.cookie = 'inrbucks_admin_session=authenticated; path=/'
      router.push('/admin/moderation')
    } else {
      setError('Please provide admin credentials.')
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
          <CardDescription className="text-xs">Secure INRBucks editorial moderation portal</CardDescription>
        </CardHeader>
        <CardContent>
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
                placeholder="admin@inrbucks.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" variant="secondary" className="w-full gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> Authenticate Session
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
