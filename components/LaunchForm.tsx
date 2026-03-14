'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

type BusinessType = 'digital_products' | 'affiliate_site'

const TYPES: { value: BusinessType; label: string; icon: string }[] = [
  { value: 'digital_products', label: 'Digital Products', icon: '📦' },
  { value: 'affiliate_site', label: 'Affiliate Site', icon: '🔗' },
]

export default function LaunchForm() {
  const [idea, setIdea] = useState('')
  const [type, setType] = useState<BusinessType>('digital_products')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!idea.trim()) return
    setError('')
    setLoading(true)

    const res = await fetch('/api/launch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idea: idea.trim(), type }),
    })

    if (res.ok) {
      router.refresh()
      setIdea('')
    } else {
      const data = await res.json()
      setError(data.error ?? 'Something went wrong. Try again.')
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs text-gray-500 mb-1.5">Describe your idea</label>
        <textarea
          value={idea}
          onChange={e => setIdea(e.target.value)}
          rows={4}
          placeholder="e.g. I want a digital product store about AI tools for marketers"
          className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-green-400 resize-none text-sm"
        />
      </div>

      <div>
        <label className="block text-xs text-gray-500 mb-1.5">Business type</label>
        <div className="grid grid-cols-2 gap-2">
          {TYPES.map(t => (
            <button
              key={t.value}
              type="button"
              onClick={() => setType(t.value)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                type === t.value
                  ? 'border-green-400 text-white bg-green-400/10'
                  : 'border-gray-700 text-gray-400 hover:border-gray-600'
              }`}
            >
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading || !idea.trim()}
        className="w-full bg-green-400 text-black font-bold py-3 rounded-lg hover:bg-green-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? 'Launching...' : '⚡ Launch with AI'}
      </button>

      <p className="text-xs text-gray-600 text-center">
        Takes ~10–15 min. We&apos;ll show progress here automatically.
      </p>
    </form>
  )
}
