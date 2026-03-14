import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-gray-800 bg-gray-950 px-6 py-3 flex items-center justify-between">
        <Link href="/dashboard" className="text-lg font-bold text-white flex items-center gap-2">
          ⚡ <span>Kenisha AI</span>
        </Link>
        <div className="flex items-center gap-6 text-sm text-gray-400">
          <Link href="/dashboard" className="hover:text-white transition-colors">My Businesses</Link>
          <Link href="/dashboard/billing" className="hover:text-white transition-colors">Billing</Link>
          <span className="text-gray-600">{user.email}</span>
        </div>
      </nav>
      <div className="flex-1">{children}</div>
    </div>
  )
}
