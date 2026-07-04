import React from 'react'
import { useAlerts } from '../context/AlertContext'

const TYPE_BG = { danger:'bg-red-100', warn:'bg-yellow-100', safe:'bg-green-100' }

export default function AlertPanel({ open, onClose }) {
  const { alerts } = useAlerts()

  return (
    <div className={`fixed top-16 right-5 z-[900] w-80 bg-white rounded-2xl border border-brown-100 shadow-card-lg overflow-hidden transition-all duration-300
      ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'}`}>
      <div className="flex justify-between items-center px-4 py-3 bg-brown-50 border-b border-brown-100">
        <span className="text-sm font-bold text-brown-700">🔔 Live Safety Alerts</span>
        <button onClick={onClose} className="text-brown-300 hover:text-brown-700 text-lg leading-none">✕</button>
      </div>
      <div className="max-h-80 overflow-y-auto p-2">
        {alerts.length === 0 ? (
          <div className="py-6 text-center text-sm text-brown-300">No active alerts in your area.</div>
        ) : (
          alerts.map((a, i) => (
            <div key={a.id}
              className="flex gap-3 p-2.5 rounded-xl hover:bg-brown-50 cursor-pointer transition-colors animate-slide-in"
              style={{ animationDelay: `${i * 0.05}s` }}>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${TYPE_BG[a.type]}`}>
                {a.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-brown-800 leading-snug">{a.text}</div>
                <div className="text-xs text-brown-300 mt-0.5">📍 {a.loc}</div>
                <div className="text-xs text-brown-300">🕐 {a.time}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
