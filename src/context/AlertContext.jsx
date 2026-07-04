import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AlertContext = createContext(null)

const ALERT_TEMPLATES = [
  { type:'danger', icon:'🚨', text:'Harassment reported near Lajpat Nagar Metro',    loc:'Lajpat Nagar, Delhi' },
  { type:'warn',   icon:'⚠️', text:'Poorly lit area flagged on Ring Road',            loc:'Ring Road, Delhi' },
  { type:'safe',   icon:'✅', text:'Police patrol active in Saket area',              loc:'Saket, South Delhi' },
  { type:'danger', icon:'🚨', text:'Suspicious activity near Rohini Sector 9',        loc:'Rohini, Delhi' },
  { type:'warn',   icon:'⚠️', text:'Crowding at Karol Bagh Market after dark',        loc:'Karol Bagh, Delhi' },
  { type:'safe',   icon:'✅', text:'Community watch active in Dwarka Sector 12',      loc:'Dwarka, Delhi' },
  { type:'danger', icon:'🚨', text:'Incident reported near CP Bus Stand',             loc:'Connaught Place, Delhi' },
  { type:'safe',   icon:'✅', text:'New CCTV cameras installed in Vasant Kunj',       loc:'Vasant Kunj, Delhi' },
  { type:'warn',   icon:'⚠️', text:'Reduced lighting on Mathura Road after 10PM',    loc:'Mathura Road, Delhi' },
]

export function AlertProvider({ children }) {
  const [alerts, setAlerts] = useState([])
  const [hasNew, setHasNew] = useState(false)

  const addAlert = useCallback((tmpl) => {
    const now = new Date()
    const time = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0')
    setAlerts(prev => [{ ...tmpl, time, id: Date.now() }, ...prev].slice(0, 8))
    setHasNew(true)
  }, [])

  useEffect(() => {
    // seed initial alerts
    const seeds = [2, 5, 0]
    seeds.forEach((i, idx) => setTimeout(() => addAlert(ALERT_TEMPLATES[i]), idx * 800))
    // new alert every 18s
    const iv = setInterval(() => {
      addAlert(ALERT_TEMPLATES[Math.floor(Math.random() * ALERT_TEMPLATES.length)])
    }, 18000)
    return () => clearInterval(iv)
  }, [addAlert])

  const clearNew = useCallback(() => setHasNew(false), [])

  const tickerText = alerts.map(a => `${a.icon} ${a.text} (${a.loc})`).join('   ···   ')

  return (
    <AlertContext.Provider value={{ alerts, hasNew, clearNew, tickerText }}>
      {children}
    </AlertContext.Provider>
  )
}

export const useAlerts = () => useContext(AlertContext)
