import { useRef, useState, useCallback } from 'react'

export const SAFE_PLACES = [
  { offset:[.004,.006],  emoji:'🚔', label:'Police Station', color:'#3b82f6' },
  { offset:[-.007,.003], emoji:'🏥', label:'Hospital',        color:'#ef4444' },
  { offset:[.002,-.008], emoji:'🍽️', label:'Restaurant',      color:'#f59e0b' },
  { offset:[-.005,-.004],emoji:'🏪', label:'24hr Store',       color:'#8b5cf6' },
  { offset:[.013,-.003], emoji:'🛂', label:'Metro Station',    color:'#0ea5e9' },
  { offset:[-.011,.011], emoji:'⛽', label:'Petrol Station',   color:'#22c55e' },
]

export const DANGER_ZONES = [
  { offset:[.012,.008],   label:'⚠️ Low Lighting',  color:'#ef4444' },
  { offset:[-.018,.014],  label:'🚨 Reported Area',  color:'#dc2626' },
  { offset:[.009,-.015],  label:'⚠️ Isolated Zone',  color:'#f97316' },
  { offset:[-.008,-.012], label:'🚨 High Risk',       color:'#ef4444' },
]

export const TIME_SCORES = {
  morning: { crowd:60, time:70 },
  evening: { crowd:90, time:85 },
  night:   { crowd:30, time:45 },
}

export function calcSafetyScore(timeOfDay) {
  const { crowd, time } = TIME_SCORES[timeOfDay]
  const place = 78
  return {
    total: Math.round(crowd * 0.4 + place * 0.3 + time * 0.3),
    crowd, place, time
  }
}

export function makeSvgMarker(L, emoji, bg, size = 34) {
  return L.divIcon({
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};
      display:flex;align-items:center;justify-content:center;font-size:${size*0.48}px;
      border:2.5px solid rgba(255,255,255,0.85);box-shadow:0 3px 10px rgba(0,0,0,0.25);
      animation:markerPop .4s cubic-bezier(.34,1.56,.64,1);">${emoji}</div>`,
    className: '',
    iconAnchor: [size/2, size/2],
    iconSize: [size, size],
  })
}

export function makeLabelMarker(L, text, color) {
  return L.divIcon({
    html: `<div style="background:${color};color:#fff;padding:5px 12px;border-radius:20px;
      font-size:12px;font-weight:700;white-space:nowrap;
      box-shadow:0 3px 12px rgba(0,0,0,0.25);font-family:Inter,sans-serif;">${text}</div>`,
    className: '',
    iconAnchor: [40, 16],
  })
}
