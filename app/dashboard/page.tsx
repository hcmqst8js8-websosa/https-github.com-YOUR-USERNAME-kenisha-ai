import { createClient } from '@/lib/supabase/server'
import BusinessCard from '@/components/BusinessCard'
import LaunchForm from '@/components/LaunchForm'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: businesses } = await supabase
    .from('businesses')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] min-h-[calc(100vh-57px)]">
      {/* Left: Business list */}
      <div className="p-6 border-r border-gray-800">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
          Your Businesses
        </h2>

        {businesses && businesses.length > 0 ? (
          <div className="space-y-3">
            {businesses.map(b => (
              <BusinessCard key={b.id} business={b} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="text-4xl mb-3">🚀</div>
            <p className="text-gray-400 mb-1">No businesses yet</p>
            <p className="text-gray-600 text-sm">Launch your first one using the form →</p>
          </div>
        )}
      </div>

      {/* Right: Launch form */}
      <div className="p-6">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
          Launch New Business
        </h2>
        <LaunchForm />
      </div>
    </div>
  )
}
