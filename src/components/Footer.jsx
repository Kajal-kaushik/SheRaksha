import React from 'react'

const COL = [
  { title: 'The Initiative', links: ['The Manifesto','Privacy Sanctuary','Safety Protocols'] },
  { title: 'Atelier Connect', links: ['Contact Atelier','Resource Archive','Help Center'] },
  { title: 'Social Compass', links: ['Community Guidelines','Privacy Policy','Terms of Service'] },
]

export default function Footer() {
  return (
    <footer className="bg-white border-t border-brown-100 pt-12 pb-8 px-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="font-serif text-xl font-bold text-purple-500 mb-3">SheRaksha</div>
            <p className="text-xs text-brown-400 leading-relaxed">
              © 2026 SheRaksha. Crafted as a sanctuary for safety and editorial precision.<br/>
              Made by Kajal Kaushik
            </p>
          </div>
          {COL.map(c => (
            <div key={c.title}>
              <div className="text-xs font-bold tracking-widest uppercase text-brown-300 mb-4">{c.title}</div>
              {c.links.map(l => (
                <a key={l} href="#" className="block text-sm text-brown-500 mb-2 hover:text-brown-700 transition-colors">{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="pt-6 border-t border-brown-100 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-brown-300">
          <span>© 2026 SheRaksha · A Digital Sanctuary for Safety</span>
          <span className="font-medium text-brown-400">Our Raksha is Your Suraksha</span>
        </div>
      </div>
    </footer>
  )
}
