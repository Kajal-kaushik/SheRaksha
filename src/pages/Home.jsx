import React, { useEffect, useRef } from 'react'
import Footer from '../components/Footer'

const STATS = [
  { num: '42k+', label: 'Safe Routes Logged' },
  { num: '128',  label: 'Community Hubs' },
  { num: '100%', label: 'Privacy Guaranteed' },
  { num: '24/7', label: 'SOS Response Readiness' },
]

const FEATURES = [
  {
    type: 'main',
    tag: 'The Core Protocol',
    title: 'Safe Route Finder: The Intuitive Companion',
    desc: 'Our proprietary algorithm considers lighting, foot traffic, and community-reported data to suggest the most dignified path home. It\'s not just navigation. It\'s peace of mind.',
    cta: 'Learn about the algorithm →',
    page: 'map',
    bg: 'bg-warmgray',
  },
  {
    type: 'dark',
    ico: '👥',
    title: 'Crowd Awareness',
    desc: 'Real-time visualization of busy vs. isolated zones, powered by anonymous telemetry and community check-ins.',
    cta: 'View live heatmap →',
    page: 'map',
  },
  {
    type: 'rose',
    title: 'Tactical Reporting',
    desc: 'A streamlined, journalistic approach to reporting incidents. Your data helps others stay safe while maintaining absolute anonymity.',
    hint: '[ Encrypted Workspace Interface ]',
    page: 'report',
  },
  {
    type: 'legal',
    title: 'Legal Resource Archive',
    desc: 'Verified documentation and immediate legal contacts curated by our panel of human rights advocates.',
    cta: 'Enter Archive ↗',
    page: 'schemes',
  },
]

export default function Home({ onNavigate }) {
  const featRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(en => en.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('opacity-100', 'translate-y-0')
    }), { threshold: 0.12 })
    featRef.current?.querySelectorAll('.feat-card').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const nlRef = useRef(null)
  const nlSub = () => {
    if (!nlRef.current?.value) return
    nlRef.current.value = ''
    alert('✅ Welcome to the SheRaksha Atelier!')
  }

  return (
    <div className="pt-[60px]">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #FFF5EB 0%, #FFF0E0 40%, #FDEBD0 100%)' }}>
        {/* Hero illustration */}
        <div className="absolute inset-0"
          style={{ background: `url('/assets/hero.png') right center / cover no-repeat`, opacity: 0.55 }} />
        {/* Overlay */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(105deg, rgba(255,248,242,0.88) 40%, rgba(255,235,210,0.5) 65%, transparent 100%)' }} />

        <div className="relative z-10 max-w-2xl px-10 md:px-16 py-24">
          <span className="inline-block bg-brown-100 text-brown-500 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded mb-7">
            The Core Protocol
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-extrabold text-brown-800 leading-[1.05] mb-6">
            Together we guard,<br/>
            <em className="font-bold">together we grow</em>
          </h1>
          <p className="text-brown-600 text-base md:text-lg leading-relaxed max-w-md mb-9">
            SheRaksha is a digital sanctuary engineered for collective safety. A fusion of real-time intelligence and editorial precision, designed to empower every woman's journey.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button onClick={() => onNavigate('map')} className="btn-primary">Explore the Map</button>
            <button onClick={() => onNavigate('dashboard')} className="btn-ghost">Get Started</button>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-white border-y border-brown-100 grid grid-cols-2 md:grid-cols-4">
        {STATS.map(s => (
          <div key={s.label} className="py-8 px-6 text-center border-r last:border-r-0 border-brown-50">
            <div className="font-serif text-4xl font-extrabold text-brown-700 mb-1.5">{s.num}</div>
            <div className="text-xs font-bold tracking-widest uppercase text-brown-300">{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── QUOTE ── */}
      <section className="bg-white py-20 px-6 text-center">
        <div className="flex items-center justify-center gap-5 mb-3">
          <div className="w-1.5 h-14 rounded-full bg-brown-300 flex-shrink-0" />
          <h2 className="font-serif text-3xl md:text-5xl italic text-brown-800">
            "Your safety is our responsibility."
          </h2>
        </div>
        <p className="text-xs font-bold tracking-[3px] uppercase text-brown-300 mt-3">— SHE_RAKSHA</p>
      </section>

      {/* ── FEATURES GRID ── */}
      <section className="bg-brown-50/50 py-20 px-6 md:px-10" ref={featRef}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Main */}
          <div className="feat-card opacity-0 translate-y-8 transition-all duration-500 bg-warmgray rounded-3xl p-10 relative overflow-hidden cursor-pointer hover:-translate-y-2 hover:shadow-card-lg"
            onClick={() => onNavigate('map')}>
            <p className="text-xs font-bold tracking-widest uppercase text-brown-400 mb-3">The Core Protocol</p>
            <h3 className="font-serif text-3xl font-bold text-brown-800 mb-4 leading-tight">Safe Route Finder: The Intuitive Companion</h3>
            <p className="text-sm text-brown-600 leading-relaxed max-w-sm mb-6">Our proprietary algorithm considers lighting, foot traffic, and community-reported data to suggest the most dignified path home. It's not just navigation. It's peace of mind.</p>
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-brown-700 hover:gap-4 transition-all">Learn about the algorithm →</button>
            <div className="absolute right-8 bottom-8 text-8xl opacity-[0.07]">🗺️</div>
          </div>

          {/* Dark */}
          <div className="feat-card opacity-0 translate-y-8 transition-all duration-500 delay-100 bg-brown-700 rounded-3xl p-9 cursor-pointer hover:-translate-y-2 hover:shadow-card-lg"
            onClick={() => onNavigate('map')}>
            <span className="text-3xl mb-8 block">👥</span>
            <h3 className="font-serif text-2xl font-bold text-white mb-3">Crowd Awareness</h3>
            <p className="text-sm text-brown-200 leading-relaxed mb-5">Real-time visualization of busy vs. isolated zones, powered by anonymous telemetry and community check-ins.</p>
            <button className="text-brown-300 text-sm font-semibold hover:text-white transition-colors">View live heatmap →</button>
          </div>

          {/* Rose */}
          <div className="feat-card opacity-0 translate-y-8 transition-all duration-500 delay-150 bg-rose rounded-3xl p-8 cursor-pointer hover:-translate-y-2 hover:shadow-card-lg"
            onClick={() => onNavigate('report')}>
            <h3 className="font-serif text-2xl font-bold text-brown-800 mb-3">Tactical Reporting</h3>
            <p className="text-sm text-brown-600 leading-relaxed mb-5">A streamlined, journalistic approach to reporting incidents. Your data helps others stay safe while maintaining absolute anonymity.</p>
            <div className="border border-dashed border-brown-300 rounded-xl px-4 py-2.5 text-xs text-brown-400 italic text-center">[ Encrypted Workspace Interface ]</div>
          </div>

          {/* Legal */}
          <div className="feat-card opacity-0 translate-y-8 transition-all duration-500 delay-200 bg-white border border-brown-100 rounded-3xl p-7 flex gap-5 items-start cursor-pointer hover:-translate-y-2 hover:shadow-card-lg"
            onClick={() => onNavigate('schemes')}>
            <div className="w-24 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-3xl flex-shrink-0">⚖️</div>
            <div>
              <h3 className="font-serif text-xl font-bold text-brown-800 mb-2">Legal Resource Archive</h3>
              <p className="text-sm text-brown-500 leading-relaxed mb-3">Verified documentation and immediate legal contacts curated by our panel of human rights advocates.</p>
              <button className="text-sm font-semibold text-brown-700 inline-flex items-center gap-1 hover:gap-3 transition-all">Enter Archive ↗</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="bg-brown-700 py-16 px-10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="font-serif text-4xl font-bold text-white mb-3">Join the Atelier</h3>
            <p className="text-sm text-brown-200 leading-relaxed">Weekly dispatches on urban safety, legal shifts, and community stories. No noise, just precision.</p>
          </div>
          <div className="flex gap-3">
            <input ref={nlRef} type="email" placeholder="Your digital sanctuary address"
              className="flex-1 px-5 py-3 rounded-xl bg-white/10 text-white placeholder-brown-200 text-sm border border-white/20 focus:outline-none focus:bg-white/20"/>
            <button onClick={nlSub} className="px-5 py-3 rounded-xl bg-white text-brown-700 text-sm font-semibold hover:bg-brown-50 transition-colors whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
