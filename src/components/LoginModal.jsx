import React, { useState } from 'react'
import { useToast } from '../context/ToastContext'

export default function LoginModal({ open, onClose, onSuccess }) {
  const { toast } = useToast()
  const [tab, setTab]     = useState('login')
  const [email, setEmail] = useState('')
  const [pass, setPass]   = useState('')
  const [name, setName]   = useState('')

  if (!open) return null

  const doLogin = () => {
    if (!email) { toast('⚠️ Error', 'Please enter your email.', 'warn'); return }
    onClose(); toast('✅ Welcome Back', 'You are now logged in to SheRaksha.', 'success')
    onSuccess?.()
  }
  const doReg = () => {
    if (!name) { toast('⚠️ Error', 'Please fill all fields.', 'warn'); return }
    onClose(); toast('✅ Account Created', `Welcome to SheRaksha, ${name}!`, 'success')
    onSuccess?.()
  }

  return (
    <div className="fixed inset-0 z-[2000] bg-brown-900/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-card-lg border border-brown-100 animate-bounce-in">
        {/* Top */}
        <div className="px-8 py-8 bg-warm-gradient border-b border-brown-100 text-center">
          <div className="font-serif text-2xl font-bold text-purple-500">SheRaksha</div>
          <div className="text-sm text-brown-400 italic mt-1">A Digital Sanctuary for Safety</div>
        </div>

        <div className="p-8">
          {/* Tabs */}
          <div className="flex bg-brown-50 rounded-xl p-1 mb-6">
            {['login','register'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all capitalize
                  ${tab === t ? 'bg-brown-700 text-white shadow-sm' : 'text-brown-400 hover:text-brown-700'}`}>
                {t}
              </button>
            ))}
          </div>

          {tab === 'login' ? (
            <div className="space-y-3">
              <input className="form-input" type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)}/>
              <input className="form-input" type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)}/>
              <button onClick={doLogin} className="btn-primary w-full justify-center mt-2">Login →</button>
            </div>
          ) : (
            <div className="space-y-3">
              <input className="form-input" type="text" placeholder="Full name" value={name} onChange={e => setName(e.target.value)}/>
              <input className="form-input" type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)}/>
              <input className="form-input" type="password" placeholder="Create password" value={pass} onChange={e => setPass(e.target.value)}/>
              <button onClick={doReg} className="btn-primary w-full justify-center mt-2">Create Account →</button>
            </div>
          )}

          <p className="text-center text-xs text-brown-300 mt-4">🔒 End-to-end encrypted · Zero data sharing</p>
        </div>

        <button onClick={onClose} className="absolute top-3 right-4 w-7 h-7 rounded-full bg-brown-100 text-brown-500 hover:text-brown-700 flex items-center justify-center text-sm font-bold transition-colors">✕</button>
      </div>
    </div>
  )
}
