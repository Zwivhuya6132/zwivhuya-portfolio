import { useEffect, useState } from 'react'
import { Container, Icon } from '../components'
import { navigation, profile, socialLinks } from '../data'
import { Link, useRouter } from '../lib/router'

function Navbar() {
  const { path } = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    window.scrollTo({ top: 0 })
  }, [path])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    document.documentElement.style.colorScheme = nextTheme
    try { localStorage.setItem('portfolio-theme', nextTheme) } catch { /* Theme still changes. */ }
    setTheme(nextTheme)
  }

  return (
    <header className={`site-header ${isScrolled || isOpen ? 'is-scrolled' : ''}`}>
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <span className="brand-mark">{profile.initials}</span>
          <span className="theme-heading hidden text-sm font-semibold tracking-wide xl:block">{profile.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} className={`nav-link ${path === item.href ? 'is-active' : ''}`} to={item.href}>{item.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socialLinks.map((link) => (
            <a key={link.label} className="icon-button hidden 2xl:grid" href={link.href} target="_blank" rel="noreferrer" aria-label={`Visit ${link.label}`}>
              <Icon name={link.icon} />
            </a>
          ))}
          <button type="button" className="icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={toggleTheme}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <a className="nav-cv hidden sm:inline-flex" href="Zwivhuya-Davhana-CV.txt" download>
            <Icon name="download" className="size-4" /> Download CV
          </a>
          <button type="button" className="icon-button lg:hidden" aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isOpen} onClick={() => setIsOpen((current) => !current)}>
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
            <Link key={item.href} className="mobile-nav-link" to={item.href}>
              {item.label}<span>0{index + 1}</span>
            </Link>
          ))}
          <div className="mt-5 flex gap-3">
            {socialLinks.map((link) => <a key={link.label} className="button-secondary flex-1" href={link.href} target="_blank" rel="noreferrer"><Icon name={link.icon} />{link.label}</a>)}
          </div>
        </Container>
      </nav>
    </header>
  )
}

export default Navbar
