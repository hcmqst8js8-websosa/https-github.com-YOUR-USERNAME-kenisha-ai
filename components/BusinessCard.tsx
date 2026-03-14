'use client'

import { useEffect, useState } from 'react'

type Business = {
  id: string
  name: string
  type: 'digital_products' | 'affiliate_site'
  status: 'building' | 'live' | 'failed'
  progress_step: number
  progress_total: number
  site_url: string | null
  stats: { revenue: number; visitors: number; sales: number }
}

const TYPE_LABELS = {
  digital_products: 'Digital Products',
  affiliate_site: 'Affiliate Site',
}

const STEP_LABELS = ['Starting...', 'Researching niche', 'Building site', 'Creating products', 'Deploying', 'Live!']

export default function BusinessCard({ business: initial }: { business: Business }) {
  const [business, setBusiness] = useState(initial)

  // Poll for status updates while building
  useEffect(() => {
    if (business.status !== 'building') return
    const interval = setInterval(async () => {
      const res = await fetch(`/api/jobs/${business.id}`)
      if (res.ok) {
        const data = await res.json()
        setBusiness(prev => ({ ...prev, ...data }))
        if (data.status !== 'building') clearInterval(interval)
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [business.id, business.status])

  const progressPct = Math.round((business.progress_step / business.progress_total) * 100)

  return (
    <div className={`bg-gray-900 border rounded-xl p-4 ${
      business.status === 'live' ? 'border-green-500/50' :
      business.status === 'failed' ? 'border-red-500/50' :
      'border-yellow-500/50'
    }`}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-semibold text-white">{business.name}</h3>
          <p className="text-gray-500 text-sm">{TYPE_LABELS[business.type]}</p>
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
          business.status === 'live' ? 'bg-green-400 text-black' :
          business.status === 'failed' ? 'bg-red-500 text-white' :
          'bg-yellow-400 text-black'
        }`}>
          {business.status === 'live' ? 'LIVE' :
           business.status === 'failed' ? 'FAILED' : 'BUILDING...'}
        </span>
      </div>

      {business.status === 'building' && (
        <>
          <p className="text-gray-400 text-sm mb-2">
            {STEP_LABELS[business.progress_step] ?? 'Working...'}
          </p>
          <div className="bg-gray-800 rounded-full h-1.5">
            <div
              className="bg-yellow-400 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </>
      )}

      {business.status === 'live' && (
        <>
          <div className="flex gap-4 mt-3 text-sm text-gray-400">
            <span>💰 ${business.stats.revenue}</span>
            <span>👀 {business.stats.visitors.toLocaleString()}</span>
            <span>🛒 {business.stats.sales} sales</span>
          </div>
          {business.site_url && (
            <a
              href={business.site_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs text-green-400 hover:underline"
            >
              {business.site_url} ↗
            </a>
          )}
        </>
      )}
    </div>
  )
}
