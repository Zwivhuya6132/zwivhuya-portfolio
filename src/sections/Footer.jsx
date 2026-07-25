import { Container, Icon } from '../components'
import { navigation, profile, socialLinks } from '../data'
import { Link } from '../lib/router'

function Footer() {
  return (
    <footer className="site-footer">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_0.8fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3"><span className="brand-mark">{profile.initials}</span><strong className="theme-heading">{profile.name}</strong></Link>
          <p className="theme-muted mt-4 max-w-xs text-sm leading-7">Software Developer and Test Engineer building reliable digital products with care.</p>
        </div>
        <div>
          <p className="footer-label">Quick links</p>
          <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-3">
            {navigation.map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}
          </nav>
        </div>
        <div>
          <p className="footer-label">Connect</p>
          <div className="mt-4 flex gap-3">
            {socialLinks.map((link) => <a key={link.label} className="social-button" href={link.href} target="_blank" rel="noreferrer" aria-label={`Visit ${link.label}`}><Icon name={link.icon} /></a>)}
          </div>
          <button className="back-top-link mt-5" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <Icon name="chevronUp" className="size-4" /></button>
        </div>
      </Container>
      <div className="footer-bottom"><Container>© {new Date().getFullYear()} Zwivhuya Davhana. Built with React, curiosity, and care.</Container></div>
    </footer>
  )
}

export default Footer
