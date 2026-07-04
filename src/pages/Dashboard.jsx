import React, { useState, useEffect, useRef } from 'react'
import { useToast } from '../context/ToastContext'
import { useAlerts } from '../context/AlertContext'
import { SAFETY_TIPS } from '../data/schemes'

const SIDEBAR_ITEMS = [
  { icon:'⊞', label:'Dashboard',           page:'dashboard' },
  { icon:'🗺️', label:'Saved Routes',        page:'map' },
  { icon:'📋', label:'Submitted Complaints', page:'report' },
  { icon:'⭐', label:'Recommended Schemes',  page:'schemes' },
  { icon:'⚙️', label:'Settings',             page:null },
]

const SAVED_ROUTES = [
  { icon:'🚶', name:'Office to Central Mall',    time:'Last used 2 hours ago', score:98, tags:'High Lighting • Active Patrol',  scoreColor:'text-green-600' },
  { icon:'🚌', name:'Campus Shuttle North',       time:'Last used yesterday',   score:82, tags:'Limited Visibility • Busy Area', scoreColor:'text-yellow-600' },
  { icon:'🏠', name:'Home to Metro Station',      time:'Last used 3 days ago',  score:95, tags:'CCTV Monitoring • Well Lit',     scoreColor:'text-green-600' },
]

// Simple SVG trend chart matching Image 2
function TrendChart() {
  return (
    <div>
      <svg viewBox="0 0 280 80" preserveAspectRatio="none" className="w-full h-24">
        {/* Bars */}
        {[[10,50,28],[50,30,48],[90,20,58],[130,10,68],[170,35,43],[210,45,33],[248,25,53]].map(([x,y,h],i) => (
          <rect key={i} x={x} y={y} width={22} height={h} rx={4}
            fill={i===3 ? '#C49A6C' : '#F0E4D8'}/>
        ))}
        {/* Trend line */}
        <polyline
          points="21,52 61,32 101,22 141,14 181,38 221,48 259,28"
          fill="none" stroke="#6B3FA0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx={141} cy={14} r={4} fill="#6B3FA0"/>
      </svg>
      <div className="flex justify-between text-xs text-brown-300 mt-1">
        <span>MON</span><span>SUN</span>
      </div>
    </div>
  )
}

export default function Dashboard({ onNavigate }) {
  const { toast }      = useToast()
  const { alerts }     = useAlerts()
  const [active, setActive] = useState('dashboard')
  const [tip, setTip]  = useState('')
  const [statsVis, setStatsVis] = useState(false)
  const statsRef = useRef(null)

  const dangerCount = alerts.filter(a => a.type === 'danger').length || 0

  useEffect(() => {
    setTip(SAFETY_TIPS[Math.floor(Math.random() * SAFETY_TIPS.length)])
    const obs = new IntersectionObserver(en => en.forEach(e => {
      if (e.isIntersecting) setStatsVis(true)
    }), { threshold: 0.2 })
    if (statsRef.current) obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])

  const nav = (page) => {
    setActive(page)
    if (page && page !== 'dashboard') onNavigate(page)
  }

  return (
    <div className="flex min-h-screen pt-[60px]">

      {/* ── SIDEBAR ── */}
      <aside className="hidden md:flex flex-col w-[260px] flex-shrink-0 bg-white border-r border-brown-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto">
        <nav className="p-4 flex-1">
          {SIDEBAR_ITEMS.map(item => (
            <button
              key={item.label}
              onClick={() => nav(item.page)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium mb-1 transition-all
                ${active === item.page
                  ? 'bg-brown-700 text-white shadow-sm'
                  : 'text-brown-500 hover:bg-brown-50 hover:text-brown-800'}`}
            >
              <span className="text-base w-5 text-center">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Shield Active */}
        <div className="m-4 rounded-2xl p-4 text-white" style={{ background:'linear-gradient(135deg,#6B3FA0,#4B2E8C)' }}>
          <p className="text-xs font-bold tracking-widest opacity-60 mb-1">STATUS</p>
          <p className="font-bold text-base mb-3">Shield Active</p>
          <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-dot"/>
            Monitoring Region
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 bg-brown-50/30 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-9">

          {/* Greeting row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
            <div>
              <h1 className="font-serif text-4xl font-extrabold text-brown-800 leading-tight">Hello, Guardian</h1>
              <p className="text-brown-400 text-sm mt-1.5">
                Your safety network is monitoring{' '}
                <strong className="text-brown-700">{dangerCount || 4}</strong> active alerts in your area.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-white border border-brown-100 rounded-2xl px-4 py-3 self-start shadow-card">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white font-bold">A</div>
              <div>
                <p className="text-sm font-bold text-brown-800">Ananya Sharma</p>
                <p className="text-xs text-brown-400">Verified Member</p>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
            {/* Reports */}
            <div className={`card p-6 transition-all duration-500 ${statsVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-brown-50 border border-brown-100 rounded-xl px-3 py-1.5 text-xs font-semibold text-brown-500 flex items-center gap-1.5">
                  📋 Reports
                  <span className="bg-brown-100 text-brown-600 text-xs font-bold px-2 py-0.5 rounded-full">+2 this week</span>
                </div>
              </div>
              <p className="text-sm text-brown-400 mb-1">Total Reports</p>
              <p className="font-serif text-5xl font-extrabold text-brown-800">12</p>
            </div>

            {/* Routes */}
            <div className={`card p-6 transition-all duration-500 delay-100 ${statsVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="bg-brown-50 border border-brown-100 rounded-xl px-3 py-1.5 text-xs font-semibold text-brown-500 inline-flex items-center gap-1.5 mb-4">
                🗺️ Routes
              </div>
              <p className="text-sm text-brown-400 mb-1">Saved Routes</p>
              <p className="font-serif text-5xl font-extrabold text-brown-800">08</p>
            </div>

            {/* Trend chart */}
            <div className={`card p-5 transition-all duration-500 delay-200 ${statsVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="flex justify-between items-center mb-3">
                <p className="text-sm font-bold text-brown-700">Local Safety Trends</p>
                <p className="text-xs text-brown-400">Last 7 Days</p>
              </div>
              <TrendChart/>
            </div>
          </div>

          {/* Routes + Recommendations */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

            {/* Saved Routes — wider */}
            <div className="lg:col-span-3 card p-6">
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-semibold text-brown-800 text-base">Recent Saved Routes</h3>
                <button onClick={() => onNavigate('map')} className="text-sm font-semibold text-purple-500 hover:text-purple-700 transition-colors">View All</button>
              </div>
              <div className="space-y-3">
                {SAVED_ROUTES.map((r, i) => (
                  <div key={i}
                    className="flex items-center gap-3 p-3.5 rounded-2xl border border-brown-100 cursor-pointer hover:border-brown-300 hover:bg-brown-50 transition-all"
                    onClick={() => onNavigate('map')}>
                    <div className="w-10 h-10 rounded-xl bg-brown-50 border border-brown-100 flex items-center justify-center text-xl flex-shrink-0">{r.icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brown-800 truncate">{r.name}</p>
                      <p className="text-xs text-brown-400 mt-0.5">{r.time}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className={`text-xs font-bold ${r.scoreColor}`}>Safety Score: {r.score}</p>
                      <p className="text-xs text-brown-400 mt-0.5">{r.tags}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended */}
            <div className="lg:col-span-2 bg-amber-50 border border-brown-100 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <span className="text-lg">⭐</span>
                <h3 className="font-semibold text-brown-800 text-base">Recommended for You</h3>
              </div>

              <div className="mb-5 pb-5 border-b border-brown-200">
                <p className="text-xs font-bold tracking-widest uppercase text-brown-400 mb-1.5">WOMEN EMPOWERMENT</p>
                <h4 className="font-serif text-base font-bold text-brown-800 mb-2">Safe Travel Subsidy Phase II</h4>
                <p className="text-xs text-brown-500 leading-relaxed">Financial assistance for daily commuters using verified safe-transport networks.</p>
              </div>

              <div className="mb-6">
                <p className="text-xs font-bold tracking-widest uppercase text-brown-400 mb-1.5">SKILL DEVELOPMENT</p>
                <h4 className="font-serif text-base font-bold text-brown-800 mb-2">Digital Shield Workshop</h4>
                <p className="text-xs text-brown-500 leading-relaxed">Learn advanced digital safety and cyber-stalking prevention from experts.</p>
              </div>

              <button
                onClick={() => onNavigate('schemes')}
                className="btn-purple w-full justify-center text-sm py-3">
                Explore All Schemes →
              </button>

              {/* Safety tip */}
              <div className="mt-5 bg-white rounded-xl p-4 border border-brown-100">
                <p className="text-xs font-bold tracking-widest uppercase text-brown-400 mb-2">SAFETY TIP</p>
                <p className="text-xs text-brown-600 leading-relaxed">{tip}</p>
              </div>
            </div>

          </div>

          {/* Quick Actions */}
          <div className="card p-6 mt-5">
            <h3 className="font-semibold text-brown-800 text-base mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { ico:'🗺️', label:'Find Safe Route', page:'map',      cls:'bg-rose text-brown-700 hover:bg-rose/80' },
                { ico:'🔐', label:'Report Incident',  page:'report',   cls:'bg-purple-100 text-purple-700 hover:bg-purple-200' },
                { ico:'📋', label:'View Schemes',      page:'schemes',  cls:'bg-blue-50 text-blue-700 hover:bg-blue-100' },
                { ico:'👤', label:'My Account',        page:null,       cls:'bg-green-50 text-green-700 hover:bg-green-100' },
              ].map(q => (
                <button key={q.label}
                  onClick={() => q.page && onNavigate(q.page)}
                  className={`p-4 rounded-2xl text-left transition-all hover:-translate-y-1 hover:shadow-card ${q.cls}`}>
                  <div className="text-2xl mb-2">{q.ico}</div>
                  <div className="text-xs font-bold leading-tight">{q.label}</div>
                </button>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
