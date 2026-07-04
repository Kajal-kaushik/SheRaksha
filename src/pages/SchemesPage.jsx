import React, { useState, useEffect, useMemo } from 'react'
import { FALLBACK_SCHEMES } from '../data/schemes'
import { useToast } from '../context/ToastContext'

const CAT_META = {
  safety:    { cls:'badge-safety',    label:'SAFETY',    icon:'🛡️' },
  education: { cls:'badge-education', label:'EDUCATION', icon:'📚' },
  jobs:      { cls:'badge-jobs',      label:'JOBS',      icon:'💼' },
  health:    { cls:'badge-health',    label:'HEALTH',    icon:'❤️'  },
}

const FILTERS = ['all','safety','education','jobs','health']

function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-brown-100">
      <div className="p-6">
        <div className="skeleton h-5 w-20 mb-4 rounded"/>
        <div className="skeleton h-6 w-full mb-2 rounded"/>
        <div className="skeleton h-6 w-3/4 mb-4 rounded"/>
        <div className="skeleton h-20 w-full mb-4 rounded"/>
        <div className="skeleton h-16 w-full rounded"/>
      </div>
      <div className="px-6 pb-6">
        <div className="skeleton h-11 w-full rounded-xl"/>
      </div>
    </div>
  )
}

function SchemeCard({ scheme, index }) {
  const meta = CAT_META[scheme.cat] || CAT_META['safety']
  const url  = scheme.link && scheme.link !== '#' ? scheme.link : 'https://wcd.nic.in'

  return (
    <div
      className="bg-white rounded-3xl overflow-hidden border border-brown-100 flex flex-col card-hover animate-fade-up"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="p-6 flex-1">
        <div className="flex items-start justify-between mb-4">
          <span className={`inline-block px-2.5 py-1 rounded text-xs font-bold tracking-wider uppercase ${meta.cls}`}>
            {meta.label}
          </span>
          <span className="text-2xl opacity-25">{scheme.ico}</span>
        </div>
        <h3 className="font-serif text-xl font-bold text-brown-800 leading-tight mb-3">{scheme.name}</h3>
        <p className="text-sm text-brown-500 leading-relaxed mb-4">{scheme.desc}</p>
        {scheme.elig && (
          <div className="bg-amber-50 rounded-xl p-3.5 mb-1">
            <p className="text-xs font-bold tracking-widest uppercase text-brown-400 mb-1.5">Eligibility</p>
            <p className="text-xs text-brown-600 leading-relaxed">{scheme.elig}</p>
          </div>
        )}
      </div>
      <div className="px-6 pb-6">
        <a href={url} target="_blank" rel="noopener noreferrer" className="block">
          <button className="w-full py-3 rounded-xl bg-brown-700 hover:bg-brown-600 text-white text-sm font-semibold transition-all hover:shadow-brown">
            Apply Now
          </button>
        </a>
      </div>
    </div>
  )
}

export default function SchemesPage() {
  const { toast } = useToast()
  const [schemes,  setSchemes]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [filter,   setFilter]   = useState('all')
  const [search,   setSearch]   = useState('')

  useEffect(() => {
    loadSchemes()
  }, [])

  async function loadSchemes() {
    setLoading(true)
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1600,
          messages: [{
            role: 'user',
            content: 'List 8 current Indian government schemes for women in 2024-2025. Return ONLY a JSON array (no markdown): [{name,cat(safety|education|jobs|health),desc(2 sentences),elig(1 sentence),ico(single emoji),link(real official URL)}]',
          }],
        }),
      })
      if (!res.ok) throw new Error('API error')
      const data = await res.json()
      const raw  = data.content.map(c => c.text || '').join('')
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim())
      setSchemes(parsed)
      toast('✅ Schemes Loaded', 'Fetched latest government schemes for women.', 'success', 3000)
    } catch {
      setSchemes(FALLBACK_SCHEMES)
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(() => {
    let s = filter === 'all' ? schemes : schemes.filter(x => x.cat === filter)
    if (search.trim()) {
      const q = search.toLowerCase()
      s = s.filter(x => x.name.toLowerCase().includes(q) || x.desc.toLowerCase().includes(q))
    }
    return s
  }, [schemes, filter, search])

  return (
    <div className="pt-[60px] min-h-screen bg-brown-50/40">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14">

        {/* Header */}
        <div className="mb-10">
          <h1 className="font-serif text-5xl md:text-6xl font-extrabold text-brown-800 leading-tight mb-4">
            Government <span className="text-brown-300">Schemes</span><br/>& Support
          </h1>
          <p className="text-brown-500 text-base leading-relaxed max-w-xl">
            Discover and apply for curated programs designed to support your safety, education, and career growth. A comprehensive directory of empowerment initiatives.
          </p>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-wrap gap-3 items-center mb-10">
          <div className="relative flex-1 min-w-[260px] max-w-sm">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-400 text-sm">🔍</span>
            <input
              className="form-input pl-9"
              placeholder="Search schemes by name or keyword…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all capitalize
                  ${filter === f
                    ? 'bg-brown-700 border-brown-700 text-white shadow-brown'
                    : 'border-brown-200 bg-white text-brown-400 hover:border-brown-400 hover:text-brown-700'}`}>
                {f === 'all' ? 'All Schemes' : `${CAT_META[f]?.icon} ${f.charAt(0).toUpperCase()+f.slice(1)}`}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i}/>)
            : filtered.length === 0
              ? (
                <div className="col-span-3 text-center py-20">
                  <div className="text-5xl mb-4">📭</div>
                  <div className="font-serif text-2xl font-bold text-brown-700 mb-2">No Schemes Found</div>
                  <p className="text-brown-400 text-sm">Try a different filter or search term.</p>
                </div>
              )
              : filtered.map((s, i) => <SchemeCard key={s.name} scheme={s} index={i}/>)
          }

          {/* Suggest card */}
          {!loading && (
            <div className="bg-white border-2 border-dashed border-brown-200 rounded-3xl flex flex-col items-center justify-center p-10 text-center cursor-pointer hover:border-brown-400 transition-all card-hover"
              onClick={() => toast('📋 Suggestion','Thank you! Our team will review your suggestion.','success')}>
              <div className="w-12 h-12 rounded-full bg-brown-50 border border-brown-100 flex items-center justify-center text-2xl mb-4">+</div>
              <h3 className="font-serif text-lg font-bold text-brown-800 mb-2">Suggest a Scheme</h3>
              <p className="text-sm text-brown-400 leading-relaxed mb-5">Know about a beneficial program we missed? Let us know to help the community.</p>
              <button className="px-5 py-2 rounded-lg border border-brown-700 text-brown-700 text-sm font-semibold hover:bg-brown-700 hover:text-white transition-all">
                SUBMIT DETAILS
              </button>
            </div>
          )}
        </div>

        {/* Guidance CTA */}
        <div className="bg-amber-50 border border-brown-100 rounded-3xl p-10 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-serif text-3xl font-bold text-brown-800 mb-3">Need Personalized Guidance?</h3>
            <p className="text-brown-500 text-sm leading-relaxed mb-7">
              Our safety experts and counselors can help you navigate the application process for these schemes and more. Schedule a free video consultation today.
            </p>
            <div className="flex gap-3">
              <button className="btn-primary">Book Counselor</button>
              <button className="btn-ghost">View FAQs</button>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center bg-brown-100 rounded-2xl h-44 text-6xl">📋</div>
        </div>

      </div>
    </div>
  )
}
