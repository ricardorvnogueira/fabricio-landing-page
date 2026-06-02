import { useEffect, useState } from 'react'
import { navLinks, profile } from '../constants'
import Monogram from '../components/Monogram'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-sky-line/70 bg-canvas/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="max-container flex items-center justify-between py-4">
        <a href="#topo" className="flex items-center gap-3">
          <Monogram size={42} />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[17px] font-semibold tracking-tightest text-ink">
              {profile.name}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-azure-600">
              {profile.credential} · Investimentos
            </span>
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-[14.5px] font-medium text-ink-700 transition-colors hover:text-azure-600"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-azure-600 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a href="#contato" className="btn-primary hidden lg:inline-flex">
          Fale comigo
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-sky-line bg-white/70 lg:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-ink transition-all duration-300 ${
              open ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-ink transition-all duration-300 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-ink transition-all duration-300 ${
              open ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-sky-line/70 bg-canvas/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? 'max-h-[420px]' : 'max-h-0'
        }`}
      >
        <ul className="max-container flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-[15px] font-medium text-ink-700 transition-colors hover:bg-sky-soft hover:text-azure-600"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="px-1 pt-2">
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Fale comigo
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
