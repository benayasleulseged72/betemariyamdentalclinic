import { useEffect, useState } from 'react'
import { CLINIC, NAV_LINKS } from '../constants'
import { CloseIcon, MenuIcon, PhoneIcon, ToothMark } from './icons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-md shadow-clinic-navy/5 backdrop-blur'
          : 'bg-white/80 backdrop-blur'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5" onClick={closeMenu}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinic-blue text-white shadow-sm sm:h-11 sm:w-11">
            <ToothMark className="h-6 w-6 sm:h-7 sm:w-7" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-extrabold tracking-tight text-clinic-navy sm:text-base">
              Bete Maryam
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-clinic-blue sm:text-[11px]">
              Specialty Dental Clinic
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-clinic-navy/80 transition-colors hover:bg-clinic-mist hover:text-clinic-blue"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={CLINIC.tel}
            className="hidden items-center gap-2 rounded-full bg-clinic-blue px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-clinic-blue-dark sm:flex"
          >
            <PhoneIcon className="h-4 w-4" />
            Call: {CLINIC.phoneDisplay}
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-clinic-navy/10 text-clinic-navy transition-colors hover:bg-clinic-mist lg:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-clinic-navy/5 bg-white shadow-lg lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-base font-semibold text-clinic-navy/85 transition-colors hover:bg-clinic-mist hover:text-clinic-blue"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={CLINIC.tel}
                onClick={closeMenu}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-clinic-blue px-5 py-3.5 text-base font-bold text-white"
              >
                <PhoneIcon className="h-5 w-5" />
                Call: {CLINIC.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
