'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import AnimatedGrid from '@/components/landing/AnimatedGrid'
import FloatingCards from '@/components/landing/FloatingCards'
import StatCounter from '@/components/landing/StatCounter'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const FEATURES = [
  {
    icon: '🔍',
    title: 'Niche Intelligence',
    desc: 'AI scans demand signals, competitor gaps, and profitability scores to pick a winning angle before writing a single line of code.',
  },
  {
    icon: '⚡',
    title: 'Full-Stack Generation',
    desc: 'Your entire site — pages, products, copy, SEO — built by specialized agents working in parallel. No templates. No themes.',
  },
  {
    icon: '💳',
    title: 'Revenue-Ready at Launch',
    desc: 'Stripe products, payment links, and checkout flows wired automatically. Your business makes money from minute one.',
  },
  {
    icon: '🌐',
    title: 'Instant Deployment',
    desc: 'Pushed to Vercel with a custom domain suggestion. Live, indexed, and reachable before you finish your coffee.',
  },
  {
    icon: '📊',
    title: 'Live Analytics',
    desc: 'Revenue, visitors, and sales tracked in your dashboard. Watch your AI-built business grow in real time.',
  },
  {
    icon: '♾️',
    title: 'Unlimited Launches',
    desc: 'Build a portfolio of income streams. Different niches, different models, all from a single dashboard.',
  },
]

const STEPS = [
  {
    number: '01',
    title: 'Describe your idea',
    desc: 'Type anything — "AI prompt packs for designers", "crypto affiliate blog", "Notion templates for freelancers". Pick digital products or affiliate site.',
  },
  {
    number: '02',
    title: 'Agents go to work',
    desc: 'Researcher → Builder → Publisher. Three specialized AI agents run in sequence: niche analysis, site generation, Stripe + Vercel setup.',
  },
  {
    number: '03',
    title: 'Your business goes live',
    desc: 'A fully deployed site with real products and payment links lands in your dashboard. Usually under 15 minutes.',
  },
]

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <div className="min-h-screen bg-[#040406] overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-display text-lg font-bold tracking-tight flex items-center gap-2">
            <span className="text-green-400">⚡</span>
            <span>Kenisha AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <Link
            href="/login"
            className="text-sm font-semibold bg-green-400 text-black px-5 py-2 rounded-lg hover:bg-green-300 transition-colors"
          >
            Start Free
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <AnimatedGrid />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-6xl mx-auto px-6 w-full"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Copy */}
            <motion.div variants={stagger} initial="hidden" animate="show">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 glass-green rounded-full px-4 py-1.5 mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-glow-pulse" />
                <span className="text-xs text-green-400 font-mono tracking-widest uppercase">AI Business Builder</span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-display text-6xl md:text-7xl xl:text-8xl font-bold leading-[0.9] tracking-tight mb-6"
              >
                <span className="text-white">Your idea.</span>
                <br />
                <span className="gradient-text text-glow">A real business.</span>
                <br />
                <span className="text-white">In minutes.</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg text-gray-400 mb-10 max-w-md leading-relaxed">
                Describe any online business idea. AI agents research the niche, build the site, create products, and set up Stripe — fully automatic.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/login"
                  className="group relative inline-flex items-center gap-2 bg-green-400 text-black font-bold px-8 py-4 rounded-xl hover:bg-green-300 transition-all duration-200 text-base overflow-hidden"
                >
                  <span className="relative z-10">Launch Your Business</span>
                  <span className="relative z-10 group-hover:translate-x-1 transition-transform">→</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-300 to-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 glass border border-white/10 text-gray-300 px-8 py-4 rounded-xl hover:border-green-400/30 hover:text-white transition-all duration-200 text-base"
                >
                  Watch it work
                  <span className="text-green-400">↓</span>
                </a>
              </motion.div>

              <motion.p variants={fadeUp} className="text-xs text-gray-600 mt-6">
                No credit card required · First business free · 15 min avg. launch time
              </motion.p>
            </motion.div>

            {/* Right: Floating cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <FloatingCards />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── Stats ── */}
      <section className="relative py-24 border-y border-white/5">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 100% at 50% 50%, rgba(74,222,128,0.04), transparent)' }} />
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 md:gap-16">
            <StatCounter end={1240} suffix="+" label="Businesses launched" />
            <StatCounter end={4800000} prefix="$" suffix="+" label="Revenue generated" duration={2500} />
            <StatCounter end={14} suffix=" min" label="Average launch time" />
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-32 max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="text-center mb-20"
        >
          <motion.p variants={fadeUp} className="text-green-400 font-mono text-xs tracking-widest uppercase mb-4">Features</motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold mb-4">
            Everything. Automated.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-500 max-w-md mx-auto">
            Six AI systems working in parallel so your business is production-ready, not just a demo.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {FEATURES.map(({ icon, title, desc }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4, borderColor: 'rgba(74,222,128,0.3)' }}
              className="glass rounded-2xl p-6 cursor-default transition-colors duration-300 group"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{icon}</div>
              <h3 className="font-display font-bold text-lg mb-2 text-white">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative max-w-3xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p variants={fadeUp} className="text-green-400 font-mono text-xs tracking-widest uppercase mb-4">Process</motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold">
              From idea to income.
            </motion.h2>
          </motion.div>

          <div className="relative">
            {/* Connector line */}
            <div className="absolute left-[28px] top-8 bottom-8 w-px bg-gradient-to-b from-green-400/40 via-green-400/20 to-transparent hidden md:block" />

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="space-y-10"
            >
              {STEPS.map(({ number, title, desc }) => (
                <motion.div key={number} variants={fadeUp} className="flex gap-6 md:gap-8">
                  <div className="flex-shrink-0 w-14 h-14 glass-green rounded-xl flex items-center justify-center font-mono font-bold text-green-400 text-lg">
                    {number}
                  </div>
                  <div className="pt-3">
                    <h3 className="font-display font-bold text-xl mb-2 text-white">{title}</h3>
                    <p className="text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="pricing" className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center relative"
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 rounded-3xl -z-10"
            style={{
              background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(74,222,128,0.08), transparent)',
              border: '1px solid rgba(74,222,128,0.15)',
            }}
          />

          <div className="py-20 px-8">
            <p className="text-green-400 font-mono text-xs tracking-widest uppercase mb-6">Ready to launch?</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Your first business
              <br />
              <span className="gradient-text">is free.</span>
            </h2>
            <p className="text-gray-500 mb-10 text-lg max-w-md mx-auto">
              No credit card. No setup. Just describe your idea and watch AI build it.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-3 bg-green-400 text-black font-bold px-10 py-5 rounded-xl hover:bg-green-300 transition-all duration-200 text-lg glow-green"
            >
              <span>⚡</span>
              Start Building for Free
            </Link>
            <p className="text-xs text-gray-700 mt-6">Pro plan $49/mo · Unlimited businesses · Cancel anytime</p>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <div className="font-display font-bold flex items-center gap-2">
            <span className="text-green-400">⚡</span> Kenisha AI
          </div>
          <p>© 2025 Kenisha AI. Built with Claude · Supabase · Vercel · Stripe</p>
          <div className="flex gap-6">
            <Link href="/login" className="hover:text-gray-400 transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
