import { Container } from '../components'
import { navigation, socialLinks } from '../data'

function Footer() {
  return (
    <footer className="border-t border-white/6">
      <Container className="flex flex-col gap-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Zwivhuya Davhana. Built with care.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {navigation.slice(0, 3).map((item) => <a key={item.href} className="transition-colors hover:text-white" href={item.href}>{item.label}</a>)}
          {socialLinks.map((link) => <a key={link.label} className="transition-colors hover:text-white" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}
        </div>
      </Container>
    </footer>
  )
}

export default Footer
