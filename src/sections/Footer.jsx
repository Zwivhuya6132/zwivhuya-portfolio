import { Brand, Container, Socials } from '../components'
import { profile } from '../data'

function Footer() {
  return (
    <footer>
      <Container className="footer-row">
        <Brand />
        <small>© {new Date().getFullYear()} {profile.name}</small>
        <Socials />
      </Container>
    </footer>
  )
}

export default Footer
