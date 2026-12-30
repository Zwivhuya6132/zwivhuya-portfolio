import { Container, Icon, Seo } from '../components'
import { Link } from '../lib/router'

function NotFoundPage() {
  return (
    <Container className="empty">
      <Seo title="Page not found" />
      <h1>404<span className="accent">.</span></h1>
      <p>This page could not be found.</p>
      <Link className="btn btn-ink" to="/">Return home <Icon name="arrow" /></Link>
    </Container>
  )
}

export default NotFoundPage
