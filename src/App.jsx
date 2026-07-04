import React, { useState, useEffect } from 'react'
import { ToastProvider }  from './context/ToastContext'
import { AlertProvider }  from './context/AlertContext'
import Navbar             from './components/Navbar'
import LoginModal         from './components/LoginModal'
import Home               from './pages/Home'
import MapPage            from './pages/MapPage'
import ReportPage         from './pages/ReportPage'
import SchemesPage        from './pages/SchemesPage'
import Dashboard          from './pages/Dashboard'

// Page loader component
function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] bg-cream flex flex-col items-center justify-center gap-5"
      style={{ background:'linear-gradient(135deg,#FFF5EB,#FDEBD0)' }}>
      <div className="text-5xl animate-bounce">🛡️</div>
      <div className="font-serif text-3xl font-bold text-purple-500">SheRaksha</div>
      <div className="w-12 h-12 border-4 border-brown-100 border-t-brown-600 rounded-full animate-spin-slow"/>
      <p className="text-sm text-brown-400 italic">Our Raksha is Your Suraksha…</p>
    </div>
  )
}

function AppContent() {
  const [page,       setPage]       = useState('home')
  const [loginOpen,  setLoginOpen]  = useState(false)
  const [isLoading,  setIsLoading]  = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  if (isLoading) return <Loader/>

  return (
    <div className="min-h-screen bg-brown-50/30">
      <Navbar
        currentPage={page}
        onNavigate={setPage}
        onLoginClick={() => setLoginOpen(true)}
      />

      {/* Pages */}
      <div key={page} className="animate-fade-up">
        {page === 'home'      && <Home      onNavigate={setPage}/>}
        {page === 'map'       && <MapPage/>}
        {page === 'report'    && <ReportPage/>}
        {page === 'schemes'   && <SchemesPage/>}
        {page === 'dashboard' && <Dashboard onNavigate={setPage}/>}
      </div>

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={() => setPage('dashboard')}
      />
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AlertProvider>
        <AppContent/>
      </AlertProvider>
    </ToastProvider>
  )
}
