import React, { useEffect, useRef, useState } from 'react'
import { useToast } from '../context/ToastContext'
import { useAlerts } from '../context/AlertContext'
import { SAFE_PLACES, DANGER_ZONES, calcSafetyScore, makeSvgMarker, makeLabelMarker } from '../hooks/useSafetyMap'

const NEAR_DIST = ['0.4 km','0.9 km','0.2 km','0.3 km','0.7 km','1.1 km']

export default function MapPage() {
  const { toast }       = useToast()
  const { tickerText }  = useAlerts()
  const mapRef          = useRef(null)
  const mapInstance     = useRef(null)
  const routeCtrlRef    = useRef(null)
  const userMarkerRef   = useRef(null)
  const extraMarkers    = useRef([])
  const userPos         = useRef({ lat: 28.6139, lng: 77.2090 })

  const [loading,    setLoading]   = useState(false)
  const [loadTxt,    setLoadTxt]   = useState('Detecting your location…')
  const [timeOfDay,  setTimeOfDay] = useState('evening')
  const [srcVal,     setSrcVal]    = useState('')
  const [dstVal,     setDstVal]    = useState('')
  const [score,      setScore]     = useState(null)
  const [routeInfo,  setRouteInfo] = useState(null)
  const [showErr,    setShowErr]   = useState(false)
  const [errMsg,     setErrMsg]    = useState('')
  const [btnDis,     setBtnDis]    = useState(false)

  // Init map once
  useEffect(() => {
    if (mapInstance.current) return
    const L = window.L
    if (!L) return

    const m = L.map(mapRef.current, { zoomControl: true, attributionControl: false })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(m)
    m.setView([28.6139, 77.2090], 13)
    mapInstance.current = m

    spawnZones(L, m, 28.6139, 77.2090)
    detectLocation(L, m)
  }, [])

  function spawnZones(L, m, lat, lng) {
    extraMarkers.current.forEach(x => m.removeLayer(x))
    extraMarkers.current = []

    DANGER_ZONES.forEach(d => {
      const c = L.circle([lat+d.offset[0], lng+d.offset[1]], {
        radius:260, color:d.color, fillColor:d.color, fillOpacity:.12, weight:2, dashArray:'6,4'
      }).addTo(m)
      const mk = L.marker([lat+d.offset[0], lng+d.offset[1]], { icon: makeLabelMarker(L, d.label, d.color) }).addTo(m)
      mk.bindPopup(`<b style="color:${d.color}">${d.label}</b><br><span style="font-size:12px">Reported unsafe area. Avoid if possible.</span>`)
      extraMarkers.current.push(c, mk)
    })

    SAFE_PLACES.forEach(s => {
      const mk = L.marker([lat+s.offset[0], lng+s.offset[1]], { icon: makeSvgMarker(L, s.emoji, s.color+'cc', 34) }).addTo(m)
      mk.bindPopup(`<b>${s.emoji} ${s.label}</b><br><span style="font-size:12px;color:#16a34a">✅ Safe landmark</span>`)
      extraMarkers.current.push(mk)
    })
  }

  function detectLocation(L, m) {
    setLoading(true); setLoadTxt('Detecting your location…')
    navigator.geolocation?.getCurrentPosition(
      pos => {
        const { latitude: lat, longitude: lng } = pos.coords
        userPos.current = { lat, lng }
        m.setView([lat, lng], 15)
        placeUserMarker(L, m, lat, lng)
        setSrcVal('My Current Location')
        setLoading(false)
        toast('📍 Location Found', 'Your current location has been detected.', 'success')
        spawnZones(L, m, lat, lng)
      },
      err => {
        placeUserMarker(L, m, 28.6139, 77.2090)
        setLoading(false)
        const msgs = { 1:'Access denied.',2:'Unavailable.',3:'Timed out.' }
        toast('📍 Default Location', (msgs[err.code]||'') + ' Showing New Delhi.', 'warn')
      },
      { timeout: 10000, enableHighAccuracy: true }
    )
  }

  function placeUserMarker(L, m, lat, lng) {
    if (userMarkerRef.current) m.removeLayer(userMarkerRef.current)
    const icon = L.divIcon({
      html:`<div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#5C3010,#3D1F0D);display:flex;align-items:center;justify-content:center;font-size:20px;border:3px solid #fff;box-shadow:0 0 0 4px rgba(92,48,16,0.2);">📍</div>`,
      className:'', iconAnchor:[21,21], iconSize:[42,42]
    })
    userMarkerRef.current = L.marker([lat, lng], { icon, zIndexOffset:1000 }).addTo(m)
    userMarkerRef.current.bindPopup('<b>📍 You are here</b>').openPopup()
  }

  async function findRoute() {
    const L = window.L
    if (!L || !mapInstance.current) return
    if (!dstVal.trim()) { toast('⚠️ Missing', 'Please enter a destination.', 'warn'); return }
    setBtnDis(true); setLoading(true); setLoadTxt('Finding safe routes…'); setShowErr(false)
    try {
      const res  = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(dstVal)}&limit=1&countrycodes=in`)
      const data = await res.json()
      if (!data.length) {
        setLoading(false); setBtnDis(false); setShowErr(true)
        setErrMsg(`"${dstVal}" was not found. Try adding a city name.`); return
      }
      const dLat = parseFloat(data[0].lat), dLng = parseFloat(data[0].lon)
      const m = mapInstance.current
      if (routeCtrlRef.current) { m.removeControl(routeCtrlRef.current); routeCtrlRef.current = null }

      routeCtrlRef.current = L.Routing.control({
        waypoints: [L.latLng(userPos.current.lat, userPos.current.lng), L.latLng(dLat, dLng)],
        router: L.Routing.osrmv1({ serviceUrl:'https://router.project-osrm.org/route/v1' }),
        lineOptions: { styles:[{ color:'#5C3010', weight:5, opacity:.85 }], extendToWaypoints:true, missingRouteTolerance:0 },
        createMarker: (i, wp) => L.marker(wp.latLng, { icon: makeLabelMarker(L, ['📍 Start','🏁 '+dstVal.slice(0,14)][i], ['#5C3010','#3D1F0D'][i]) }),
        addWaypoints:false, routeWhileDragging:false, showAlternatives:false
      }).addTo(m)

      routeCtrlRef.current.on('routesfound', e => {
        const dist = (e.routes[0].summary.totalDistance/1000).toFixed(1)
        const mins = Math.round(e.routes[0].summary.totalTime/60)
        m.fitBounds(L.latLngBounds([[userPos.current.lat,userPos.current.lng],[dLat,dLng]]).pad(0.22))
        const sc = calcSafetyScore(timeOfDay)
        setScore(sc)
        setRouteInfo({ dist, mins, dst: dstVal })
        setLoading(false); setBtnDis(false)
        const type = sc.total > 75 ? 'success' : sc.total > 55 ? 'warn' : 'danger'
        toast(sc.total>75?'✅ Route Found':'⚠️ Route Found', `${dist} km · ~${mins} min · Safety ${sc.total}/100`, type)
      })
      routeCtrlRef.current.on('routingerror', () => {
        setLoading(false); setBtnDis(false); setShowErr(true)
        setErrMsg('Could not calculate route. Try a different destination.')
      })
    } catch {
      setLoading(false); setBtnDis(false); setShowErr(true)
      setErrMsg('Network error. Please check your connection.'); toast('❌ Error','Could not reach routing service.','danger')
    }
  }

  const scoreBadge = score ? (score.total>75 ? { cls:'bg-green-100 text-green-700', txt:'✅ Safe to Travel' } : score.total>55 ? { cls:'bg-yellow-100 text-yellow-700', txt:'⚠️ Moderate Caution' } : { cls:'bg-red-100 text-red-700', txt:'🚨 Travel with Caution' }) : null

  return (
    <div className="flex h-screen pt-[60px]">
      {/* Sidebar */}
      <div className="relative w-[380px] flex-shrink-0 bg-white border-r border-brown-100 overflow-y-auto p-6">
        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center gap-4">
            <div className="text-4xl">🗺️</div>
            <div className="flex gap-2">
              {[0,1,2].map(i=><div key={i} className="w-2.5 h-2.5 rounded-full bg-brown-300 animate-bounce" style={{animationDelay:`${i*0.2}s`}}/>)}
            </div>
            <p className="text-sm text-brown-400 font-semibold">{loadTxt}</p>
          </div>
        )}

        <h2 className="text-xl font-bold text-brown-800 mb-1">Safe Route Finder</h2>
        <p className="text-xs text-brown-400 mb-5">Find the most dignified path home</p>

        {/* Time */}
        <label className="text-xs font-bold tracking-widest uppercase text-brown-400 block mb-2">Time of Travel</label>
        <div className="flex gap-2 mb-4">
          {['morning','evening','night'].map(t => (
            <button key={t} onClick={() => setTimeOfDay(t)}
              className={`flex-1 py-2 rounded-xl border text-xs font-semibold transition-all
                ${timeOfDay===t ? 'bg-brown-700 border-brown-700 text-white' : 'border-brown-100 bg-brown-50 text-brown-400 hover:border-brown-300 hover:text-brown-700'}`}>
              {t==='morning'?'🌅':t==='evening'?'🌆':'🌙'} {t.charAt(0).toUpperCase()+t.slice(1)}
            </button>
          ))}
        </div>

        {/* Inputs */}
        <label className="text-xs font-bold tracking-widest uppercase text-brown-400 block mb-1.5">From</label>
        <div className="relative mb-3">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">📍</span>
          <input className="form-input pl-8" placeholder="Your starting point…" value={srcVal} onChange={e=>setSrcVal(e.target.value)}/>
        </div>
        <label className="text-xs font-bold tracking-widest uppercase text-brown-400 block mb-1.5">To</label>
        <div className="relative mb-4">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">🏁</span>
          <input className="form-input pl-8" placeholder="Where are you going?" value={dstVal} onChange={e=>setDstVal(e.target.value)}
            onKeyDown={e=>e.key==='Enter'&&findRoute()}/>
        </div>

        <button onClick={()=>detectLocation(window.L,mapInstance.current)}
          className="w-full py-2.5 rounded-xl border border-purple-200 bg-purple-50 text-purple-600 text-sm font-semibold mb-2.5 hover:bg-purple-100 transition-colors">
          📍 Use My Current Location
        </button>
        <button onClick={findRoute} disabled={btnDis}
          className="w-full py-3 rounded-xl bg-brown-700 hover:bg-brown-600 text-white text-sm font-semibold mb-3 transition-all hover:shadow-brown disabled:opacity-50 disabled:cursor-not-allowed">
          {btnDis ? '⏳ Searching…' : 'Find Safe Route'}
        </button>

        {/* Score Card */}
        {score && (
          <div className="bg-amber-50 rounded-2xl p-4 mb-3 border border-brown-100 animate-fade-up">
            <p className="text-xs font-bold tracking-widest uppercase text-brown-400 mb-2">Safety Score</p>
            <div className="flex items-end gap-1 mb-2">
              <span className="font-serif text-5xl font-extrabold text-brown-700 leading-none">{score.total}</span>
              <span className="text-sm text-brown-400 pb-1">/ 100</span>
            </div>
            <div className="h-2 rounded-full bg-brown-100 overflow-hidden mb-2">
              <div className="h-full rounded-full bg-gradient-to-r from-brown-300 to-brown-600 transition-all duration-1000" style={{width:`${score.total}%`}}/>
            </div>
            <div className="flex justify-between text-xs text-brown-400 mb-2">
              <span>Crowd <strong className="text-brown-700">{score.crowd}</strong></span>
              <span>Places <strong className="text-brown-700">{score.place}</strong></span>
              <span>Time <strong className="text-brown-700">{score.time}</strong></span>
            </div>
            {scoreBadge && <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${scoreBadge.cls}`}>{scoreBadge.txt}</span>}
          </div>
        )}

        {/* Route info */}
        {routeInfo && (
          <div className="bg-white rounded-xl p-3.5 border border-brown-100 mb-3 animate-fade-up">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold mb-2">✅ Safest Route</span>
            <p className="text-xs text-brown-400 leading-relaxed">Via main road · {routeInfo.dist} km · ~{routeInfo.mins} min · Score {score?.total}/100</p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mt-2.5 mb-1.5">⚡ Fastest Route</span>
            <p className="text-xs text-brown-400 leading-relaxed">Via highway · {(parseFloat(routeInfo.dist)+0.8).toFixed(1)} km · ~{Math.max(routeInfo.mins-4,1)} min · Score {Math.max((score?.total||0)-12,30)}/100</p>
          </div>
        )}

        {/* Nearby */}
        {score && (
          <div className="animate-fade-up">
            <p className="text-xs font-bold tracking-widest uppercase text-brown-400 mb-2.5">Nearby Safe Places</p>
            {SAFE_PLACES.map((s,i) => (
              <div key={i} className="flex items-center gap-2.5 py-2 border-b border-brown-50 text-sm text-brown-600">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{background:s.color}}/>
                {s.emoji} {s.label} — {NEAR_DIST[i]}
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {showErr && (
          <div className="bg-brown-50 rounded-2xl p-6 text-center border border-dashed border-brown-200 mt-3">
            <div className="text-4xl mb-2">🔍</div>
            <div className="font-bold text-brown-800 mb-1.5">Location Not Found</div>
            <p className="text-xs text-brown-400 leading-relaxed mb-4">{errMsg}</p>
            <button onClick={()=>setShowErr(false)} className="px-5 py-2 rounded-lg bg-brown-700 text-white text-xs font-semibold hover:bg-brown-600 transition-colors">Try Again</button>
          </div>
        )}
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <div ref={mapRef} className="w-full h-full" />
        {/* Ticker */}
        <div className="absolute bottom-0 left-0 right-0 z-[800] bg-brown-900/90 backdrop-blur-sm border-t border-white/10 py-2 px-4 flex items-center gap-3 overflow-hidden">
          <span className="bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">🚨 LIVE</span>
          <div className="flex-1 overflow-hidden">
            <div className="whitespace-nowrap text-xs text-white/70 animate-ticker">{tickerText || 'Loading live alerts…'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
