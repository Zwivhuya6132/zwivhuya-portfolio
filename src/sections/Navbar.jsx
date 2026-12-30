import { useEffect, useRef, useState } from 'react'
import { Brand, Container, Icon } from '../components'
import { navigation } from '../data'
import { Link, useRouter } from '../lib/router'

function Navbar() {
  const { path } = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const toggle = useRef(null)
  const header = useRef(null)
  const previous = useRef(path)

  useEffect(() => {
    setIsOpen(false)
    if (previous.current !== path) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main-content').focus({ preventScroll: true })
      previous.current = path
    }
  }, [path])

  useEffect(() => {
    if (!isOpen) return
    function onKey(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggle.current.focus()
      }
    }
    function onOutside(event) {
      if (!header.current.contains(event.target)) setIsOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
    }
  }, [isOpen])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  function toggleTheme() {
    document.documentElement.dataset.theme = nextTheme
    try { localStorage.setItem('portfolio-theme', nextTheme) } catch { /* Storage may be disabled. */ }
    setTheme(nextTheme)
  }

  const links = navigation.map(item => (
    <Link to={item.href} key={item.href} aria-current={path === item.href ? 'page' : undefined}
      onClick={() => setIsOpen(false)}>{item.label}</Link>
  ))

  return (
    <header className="masthead" ref={header}>
      <Container className="navbar">
        <Brand />
        <nav aria-label="Primary" className="desktop-nav">{links}</nav>
        <div className="nav-actions">
          <button type="button" className="icon-btn" aria-label={`Switch to ${nextTheme} mode`} onClick={toggleTheme}>
            <Icon name={nextTheme === 'dark' ? 'moon' : 'sun'} />
          </button>
          <Link className="btn btn-ink talk" to="/contact" onClick={() => setIsOpen(false)}>
            Let’s talk <Icon name="diagonal" className="size-4" />
          </Link>
          <button type="button" ref={toggle} className="icon-btn menu" aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-controls="mobile-nav" onClick={() => setIsOpen(!isOpen)}>
            <Icon name={isOpen ? 'close' : 'menu'} className="size-6" />
          </button>
        </div>
      </Container>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!isOpen}><Container>{links}</Container></nav>
    </header>
  )
}

export default Navbar
