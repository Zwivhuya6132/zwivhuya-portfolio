import { Container, Icon, Seo } from '../components'
import { Link } from '../lib/router'

function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found" />
      <main className="not-found">
        <Container className="text-center">
          <p className="not-found-code">404</p>
          <h1 className="theme-heading mt-5 text-4xl font-semibold sm:text-5xl">This page took a different path.</h1>
          <p className="theme-muted mx-auto mt-5 max-w-lg text-lg leading-8">The address may have changed, or the page may not exist yet. Let&apos;s get you back to the website.</p>
          <Link className="button-primary mt-8" to="/">Return home <Icon name="arrow" /></Link>
        </Container>
      </main>
    </>
  )
}

export default NotFoundPage
