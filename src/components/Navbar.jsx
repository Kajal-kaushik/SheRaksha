import React, { useState } from 'react'
import { useAlerts } from '../context/AlertContext'
import AlertPanel from './AlertPanel'

const LINKS = [
  { label: 'Home',       page: 'home' },
  { label: 'Safety Map', page: 'map' },
  { label: 'Complaint',  page: 'report' },
  { label: 'Schemes',    page: 'schemes' },
  { label: 'Dashboard',  page: 'dashboard' },
]

export default function Navbar({ currentPage, onNavigate, onLoginClick }) {
  const { hasNew, clearNew } = useAlerts()
  const [alertOpen, setAlertOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleAlerts = () => {
    setAlertOpen(p => !p)
    if (!alertOpen) clearNew()
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[1000] h-[60px] flex items-center justify-between px-10 bg-white/95 backdrop-blur-md border-b border-brown-100">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="font-serif text-xl font-bold text-purple-500 tracking-tight hover:text-purple-600 transition-colors"
        >
          SheRaksha
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-brown-50 rounded-full px-1.5 py-1.5">
          {LINKS.map(l => (
            <button
              key={l.page}
              onClick={() => onNavigate(l.page)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all
                ${currentPage === l.page
                  ? 'bg-brown-700 text-white shadow-sm'
                  : 'text-brown-400 hover:text-brown-700'}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Alert bell */}
          <button
            onClick={toggleAlerts}
            className="relative w-9 h-9 rounded-full bg-brown-50 border border-brown-100 flex items-center justify-center text-base hover:bg-brown-100 transition-colors"
          >
            🔔
            {hasNew && (
              <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full animate-pulse-dot" />
            )}
          </button>

          <button onClick={onLoginClick} className="text-sm font-medium text-purple-500 hover:text-purple-600 px-3 py-1.5 rounded-lg hover:bg-purple-50 transition-all">
            Login
          </button>
          <button onClick={onLoginClick} className="btn-purple text-sm py-2 px-4">
            Sign Up
          </button>
          <button className="hidden lg:block bg-brown-700 hover:bg-brown-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all hover:shadow-brown">
            Emergency SOS
          </button>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(p => !p)} className="md:hidden text-brown-700 text-xl">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed top-[60px] left-0 right-0 z-[999] bg-white border-b border-brown-100 shadow-card-md md:hidden">
          {LINKS.map(l => (
            <button
              key={l.page}
              onClick={() => { onNavigate(l.page); setMenuOpen(false) }}
              className={`block w-full text-left px-6 py-3 text-sm font-medium border-b border-brown-50 transition-colors
                ${currentPage === l.page ? 'text-brown-700 bg-brown-50 font-semibold' : 'text-brown-400 hover:text-brown-700'}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}

      <AlertPanel open={alertOpen} onClose={() => setAlertOpen(false)} />
    </>
  )
}
