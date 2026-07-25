import { Container } from '../components'
import { navigation, profile, socialLinks } from '../data'

function Footer() {
  return (
    <footer className="site-footer">
      <Container className="flex flex-col gap-7 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="theme-heading text-sm font-semibold">{profile.name}</p>
          <p className="theme-subtle mt-1 text-xs">{profile.title}</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
          {navigation.slice(0, 4).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          {socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}
        </nav>
        <p className="theme-subtle text-xs">© {new Date().getFullYear()} Built with care.</p>
      </Container>
    </footer>
  )
}

export default Footer
