import { ScrollProgress, ScrollToTop } from './components'
import { AboutPage, CertificationsPage, ContactPage, ExperiencePage, HomePage, NotFoundPage, ProjectsPage } from './pages'
import { Footer, Navbar } from './sections'
import { Link, useRouter } from './lib/router'

const routes = {
  '/': HomePage,
  '/about': AboutPage,
  '/projects': ProjectsPage,
  '/experience': ExperiencePage,
  '/certifications': CertificationsPage,
  '/contact': ContactPage,
}

function App() {
  const { path } = useRouter()
  const Page = routes[path] || NotFoundPage

  return (
    <>
      <Link className="skip-link" to={path} onClick={(event) => {
        event.preventDefault()
        document.getElementById('main-content').focus()
      }}>Skip to content</Link>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex="-1" key={path}>
        <Page />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App
