'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'

function TiltCard({
  children,
  className,
  floatClass,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  floatClass?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-60, 60], [8, -8])
  const rotateY = useTransform(x, [-60, 60], [-8, 8])
  const springX = useSpring(rotateX, { stiffness: 200, damping: 30 })
  const springY = useSpring(rotateY, { stiffness: 200, damping: 30 })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`${floatClass} ${className}`}
      style={{ rotateX: springX, rotateY: springY, perspective: 800, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function FloatingCards() {
  return (
    <div className="relative w-full max-w-lg mx-auto h-80 hidden lg:block" style={{ perspective: '1000px' }}>

      {/* Card 1 — Research complete */}
      <TiltCard
        floatClass="animate-float-a"
        className="absolute -left-4 top-0 glass rounded-xl p-4 w-56 shadow-2xl"
        delay={0.2}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-glow-pulse" />
          <span className="text-xs text-green-400 font-mono font-medium tracking-wider">RESEARCHING</span>
        </div>
        <div className="text-sm font-medium text-white mb-1">AI Prompt Packs</div>
        <div className="text-xs text-gray-500 mb-3">for Designers · Digital</div>
        <div className="space-y-1.5">
          {['Niche score: 9.2/10', '8 keywords found', '5 competitors'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400/60" />
              <span className="text-xs text-gray-400">{item}</span>
            </div>
          ))}
        </div>
      </TiltCard>

      {/* Card 2 — Site building */}
      <TiltCard
        floatClass="animate-float-b"
        className="absolute right-0 top-8 glass-green rounded-xl p-4 w-60 shadow-2xl glow-green"
        delay={0.4}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-green-400 font-mono tracking-wider">BUILDING SITE</span>
          <span className="text-xs text-green-300 font-mono">72%</span>
        </div>
        <div className="bg-gray-900/60 rounded-lg p-3 mb-3 font-mono text-xs text-green-300 leading-relaxed">
          <div className="text-gray-500">// generating...</div>
          <div>pages/index.tsx ✓</div>
          <div>pages/products.tsx ✓</div>
          <div className="text-green-400 animate-pulse">stripe/checkout.ts _</div>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-green-400 rounded-full" style={{ width: '72%' }} />
        </div>
      </TiltCard>

      {/* Card 3 — Live */}
      <TiltCard
        floatClass="animate-float-c"
        className="absolute left-8 bottom-0 glass rounded-xl p-4 w-52 shadow-2xl"
        delay={0.6}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-xs text-green-400 font-mono tracking-wider">LIVE</span>
        </div>
        <div className="text-sm font-medium text-white mb-2">promptpacks.store</div>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { label: 'Revenue', value: '$840' },
            { label: 'Visitors', value: '2.4k' },
            { label: 'Sales', value: '32' },
          ].map(({ label, value }) => (
            <div key={label} className="bg-gray-900/60 rounded-lg p-1.5">
              <div className="text-xs font-semibold text-green-400">{value}</div>
              <div className="text-[10px] text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </TiltCard>
    </div>
  )
}
