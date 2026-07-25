import { useEffect, useState } from 'react'
import { navigation } from '../data'
import { ArrowIcon, Container } from '../components'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen ? 'border-b border-white/8 bg-[#070a10]/90 backdrop-blur-xl' : ''
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid size-9 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-sm font-bold text-cyan-200 transition-transform group-hover:-rotate-6">
            ZD
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-white sm:block">
            Zwivhuya Davhana
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navigation.slice(0, -1).map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a className="button-secondary hidden sm:inline-flex" href="#contact">
            Let&apos;s talk
            <ArrowIcon className="size-4" />
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border border-white/10 text-white lg:hidden"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="relative block h-4 w-5">
              <span className={`absolute left-0 top-0 h-px w-5 bg-current transition ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`absolute left-0 top-2 h-px w-5 bg-current transition ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-4 h-px w-5 bg-current transition ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </Container>

      <nav
        aria-label="Mobile navigation"
        className={`overflow-hidden border-t border-white/8 transition-all duration-300 lg:hidden ${
          isOpen ? 'max-h-[calc(100vh-5rem)] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <Container className="flex flex-col py-6">
          {navigation.map((item, index) => (
            <a
              key={item.href}
              className="flex items-center justify-between border-b border-white/8 py-4 text-lg font-medium text-slate-200"
              href={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
              <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
            </a>
          ))}
        </Container>
      </nav>
    </header>
  )
}

export default Navbar
