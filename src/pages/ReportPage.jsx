import React, { useState, useEffect, useRef } from 'react'
import { useToast } from '../context/ToastContext'

const AREAS = ['Lajpat Nagar','Saket','CP','Karol Bagh','Rohini','Dwarka','Noida']
const DAYS  = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const HEAT_COLORS = ['#dcfce7','#fef9c3','#fed7aa','#fecaca','#dc2626']
const HEAT_LABELS = ['Very Low','Low','Moderate','High','Very High']

export default function ReportPage() {
  const { toast } = useToast()
  const [submitted, setSubmitted] = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [form, setForm] = useState({ type:'', date:'', loc:'', desc:'' })
  const [errors, setErrors] = useState({})
  const [file, setFile]     = useState(null)
  const [heatData, setHeatData] = useState([])
  const fileRef = useRef(null)

  useEffect(() => {
    // generate heatmap data once
    const data = []
    AREAS.forEach(area => DAYS.forEach(day => {
      data.push({ area, day, val: Math.floor(Math.random() * 5) })
    }))
    setHeatData(data)
  }, [])

  const set = (k, v) => {
    setForm(p => ({ ...p, [k]: v }))
    setErrors(p => ({ ...p, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.type) e.type = 'Please select an incident type.'
    if (!form.desc.trim()) e.desc = 'Please provide a description.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async () => {
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    setSubmitted(true)
    toast('🔒 Submitted', 'Your anonymous report has been encrypted and recorded.', 'success')
  }

  const reset = () => {
    setSubmitted(false)
    setForm({ type:'', date:'', loc:'', desc:'' })
    setErrors({})
    setFile(null)
  }

  return (
    <div className="pt-[60px] min-h-screen bg-brown-50/40">
      <div className="max-w-3xl mx-auto px-6 py-14">

        {/* Header */}
        <div className="mb-10">
          <span className="inline-block bg-brown-100 text-brown-500 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded mb-4">
            Tactical Reporting
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-800 mb-3">Report an Incident</h1>
          <p className="text-brown-500 text-base leading-relaxed max-w-lg">
            A streamlined, journalistic approach to reporting incidents. Your data helps others stay safe while maintaining absolute anonymity.
          </p>
          <div className="inline-flex items-center gap-2 mt-4 bg-green-50 border border-green-200 text-green-700 text-xs font-bold px-4 py-2 rounded-full">
            🔒 100% Anonymous — No personal data stored
          </div>
        </div>

        {/* Form / Success */}
        {submitted ? (
          <div className="card p-14 text-center animate-fade-up">
            <div className="text-6xl mb-4 animate-bounce-in">✅</div>
            <h3 className="font-serif text-3xl font-bold text-brown-800 mb-3">Report Submitted</h3>
            <p className="text-brown-400 text-sm leading-relaxed max-w-sm mx-auto mb-8">
              Your anonymous report has been encrypted and submitted. Thank you for helping keep communities safer.
            </p>
            <button onClick={reset} className="btn-primary">Submit Another Report</button>
          </div>
        ) : (
          <div className="card p-10">
            {/* Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="text-xs font-bold tracking-widest uppercase text-brown-400 block mb-2">
                  Type of Incident <span className="text-red-400">*</span>
                </label>
                <select
                  value={form.type}
                  onChange={e => set('type', e.target.value)}
                  className={`form-input ${errors.type ? 'border-red-400 animate-[shake_0.35s_ease]' : ''}`}
                >
                  <option value="">Select type…</option>
                  {['Verbal Harassment','Physical Harassment','Stalking','Online Harassment','Workplace Harassment','Other'].map(o => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                {errors.type && <p className="text-red-400 text-xs mt-1">{errors.type}</p>}
              </div>
              <div>
                <label className="text-xs font-bold tracking-widest uppercase text-brown-400 block mb-2">Date of Incident</label>
                <input type="date" className="form-input" value={form.date} onChange={e => set('date', e.target.value)}/>
              </div>
            </div>

            {/* Location */}
            <div className="mb-5">
              <label className="text-xs font-bold tracking-widest uppercase text-brown-400 block mb-2">Location</label>
              <input className="form-input" placeholder="Street, area, landmark…" value={form.loc} onChange={e => set('loc', e.target.value)}/>
            </div>

            {/* Description */}
            <div className="mb-5">
              <label className="text-xs font-bold tracking-widest uppercase text-brown-400 block mb-2">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                rows={5}
                className={`form-input resize-none leading-relaxed ${errors.desc ? 'border-red-400 animate-[shake_0.35s_ease]' : ''}`}
                placeholder="Describe what happened in detail. Include time, details, and any relevant information…"
                value={form.desc}
                onChange={e => set('desc', e.target.value)}
              />
              {errors.desc && <p className="text-red-400 text-xs mt-1">{errors.desc}</p>}
            </div>

            {/* Upload */}
            <div className="mb-7">
              <label className="text-xs font-bold tracking-widest uppercase text-brown-400 block mb-2">Evidence (Optional)</label>
              <div
                onClick={() => fileRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-7 text-center cursor-pointer transition-all
                  ${file ? 'border-green-400 bg-green-50' : 'border-brown-200 bg-brown-50/50 hover:border-purple-400 hover:bg-purple-50'}`}
              >
                <div className="text-3xl mb-2">{file ? '✅' : '📎'}</div>
                <p className="text-sm text-brown-400">
                  {file
                    ? <span className="text-green-600 font-semibold">{file.name} <span className="text-xs font-normal">(will be encrypted)</span></span>
                    : <>Click to upload photo or document<br/><span className="text-xs">Max 10MB — encrypted before upload</span></>
                  }
                </p>
                <input ref={fileRef} type="file" className="hidden" accept="image/*,.pdf,.txt"
                  onChange={e => setFile(e.target.files[0] || null)}/>
              </div>
            </div>

            {/* Submit */}
            <button onClick={submit} disabled={loading}
              className="w-full py-4 rounded-xl bg-brown-700 hover:bg-brown-600 text-white font-semibold text-base transition-all hover:shadow-brown disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3">
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin-slow"/>
                  Encrypting & Submitting…
                </>
              ) : 'Submit Anonymous Report 🔒'}
            </button>
          </div>
        )}

        {/* Heatmap */}
        <div className="card p-8 mt-8">
          <h3 className="font-serif text-2xl font-bold text-brown-800 mb-1">📊 Incident Heatmap</h3>
          <p className="text-sm text-brown-400 mb-5">Reported incidents by area — last 7 days (anonymized)</p>

          {/* Day headers */}
          <div className="grid mb-1" style={{ gridTemplateColumns:`repeat(7, 1fr)`, gap:'4px' }}>
            {DAYS.map(d => (
              <div key={d} className="text-center text-xs font-bold text-brown-400 pb-1">{d}</div>
            ))}
          </div>

          {/* Cells */}
          {AREAS.map(area => (
            <div key={area} className="grid mb-1" style={{ gridTemplateColumns:`repeat(7, 1fr)`, gap:'4px' }}>
              {DAYS.map(day => {
                const cell = heatData.find(h => h.area === area && h.day === day)
                const val  = cell?.val ?? 0
                return (
                  <div
                    key={day}
                    className="h-9 rounded-lg cursor-pointer transition-transform hover:scale-110 hover:z-10 relative group"
                    style={{ background: HEAT_COLORS[val] }}
                    title={`${area}, ${day}: ${HEAT_LABELS[val]}`}
                    onClick={() => toast(`📍 ${area}`, `${day}: ${HEAT_LABELS[val]} incident reports`, 'warn', 3000)}
                  />
                )
              })}
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center gap-2 mt-4">
            <span className="text-xs text-brown-400">Low</span>
            {HEAT_COLORS.map(c => <div key={c} className="w-5 h-2.5 rounded" style={{ background:c }}/>)}
            <span className="text-xs text-brown-400">High</span>
          </div>
        </div>

      </div>
    </div>
  )
}
