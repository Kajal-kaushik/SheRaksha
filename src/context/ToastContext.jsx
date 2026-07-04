import React, { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const toast = useCallback((title, msg, type = 'info', duration = 4500) => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, title, msg, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
    return id
  }, [])

  const remove = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toast, remove }}>
      {children}
      <ToastStack toasts={toasts} remove={remove} />
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)

const BORDER = { info:'border-purple-500', success:'border-green-500', warn:'border-yellow-500', danger:'border-red-500' }

function ToastStack({ toasts, remove }) {
  return (
    <div className="fixed top-20 right-5 z-[3000] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id}
          className={`pointer-events-auto bg-white rounded-xl px-4 py-3 shadow-card-md min-w-[290px] max-w-sm border border-brown-100 border-l-4 ${BORDER[t.type]} animate-fade-up`}>
          <div className="flex justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-brown-800">{t.title}</div>
              <div className="text-xs text-brown-400 mt-0.5 leading-relaxed">{t.msg}</div>
            </div>
            <button onClick={() => remove(t.id)} className="text-brown-300 hover:text-brown-700 text-base leading-none flex-shrink-0">✕</button>
          </div>
        </div>
      ))}
    </div>
  )
}
