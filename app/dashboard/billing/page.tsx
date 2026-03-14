import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function BillingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-2">Billing</h1>
      <p className="text-gray-400 mb-8">Manage your Kenisha AI subscription.</p>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold">Free Plan</h2>
            <p className="text-gray-400 text-sm mt-0.5">1 active business · Basic features</p>
          </div>
          <span className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full">Current</span>
        </div>
        <ul className="text-sm text-gray-400 space-y-1 mb-4">
          <li>✓ 1 AI-launched business</li>
          <li>✓ Digital products + affiliate sites</li>
          <li>✓ Vercel deployment</li>
          <li>✓ Stripe payments</li>
        </ul>
      </div>

      <div className="bg-gray-900 border border-green-500/40 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold text-green-400">Pro Plan</h2>
            <p className="text-gray-400 text-sm mt-0.5">$49/mo · Unlimited businesses</p>
          </div>
          <span className="text-xs bg-green-400/10 text-green-400 px-3 py-1 rounded-full border border-green-400/30">Upgrade</span>
        </div>
        <ul className="text-sm text-gray-400 space-y-1 mb-6">
          <li>✓ Unlimited AI-launched businesses</li>
          <li>✓ Priority AI processing</li>
          <li>✓ Custom domain support</li>
          <li>✓ Revenue analytics dashboard</li>
          <li>✓ Email support</li>
        </ul>
        <form action="/api/billing/checkout" method="POST">
          <button
            type="submit"
            className="w-full bg-green-400 text-black font-bold py-2.5 rounded-lg hover:bg-green-300 transition-colors"
          >
            Upgrade to Pro — $49/mo
          </button>
        </form>
      </div>
    </div>
  )
}
