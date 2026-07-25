import { useEffect, useState } from 'react'
import { Icon, Container } from '../components'
import { navigation, profile } from '../data'

function getInitialTheme() {
  return document.documentElement.dataset.theme || 'dark'
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = ['home', ...navigation.map((item) => item.href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -65%', threshold: [0.05, 0.25, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    document.documentElement.style.colorScheme = nextTheme
    try {
      localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // The theme still changes for this visit when storage is unavailable.
    }
    setTheme(nextTheme)
  }

  return (
    <header className={`site-header ${isScrolled || isOpen ? 'is-scrolled' : ''}`}>
      <Container className="flex h-20 items-center justify-between">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="brand-mark">{profile.initials}</span>
          <span className="theme-heading hidden text-sm font-semibold tracking-wide sm:block">{profile.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              className={`nav-link ${activeSection === item.href.slice(1) ? 'is-active' : ''}`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" className="icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={toggleTheme}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            type="button"
            className="icon-button lg:hidden"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="relative block h-4 w-5">
              <span className={`menu-line top-0 ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`menu-line top-2 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`menu-line top-4 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </Container>

      <nav aria-label="Mobile navigation" className={`mobile-nav lg:hidden ${isOpen ? 'is-open' : ''}`}>
        <Container className="flex flex-col py-5">
          {navigation.map((item, index) => (
            <a key={item.href} className="mobile-nav-link" href={item.href} onClick={() => setIsOpen(false)}>
              {item.label}<span>0{index + 1}</span>
            </a>
          ))}
        </Container>
      </nav>
    </header>
  )
}

export default Navbar
