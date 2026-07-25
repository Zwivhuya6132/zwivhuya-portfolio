import { useEffect, useState } from 'react'
import { ScrollProgress, ScrollToTop } from './components'
import { AboutPage, CertificationsPage, ContactPage, ExperiencePage, HomePage, NotFoundPage, ProjectsPage } from './pages'
import { Footer, Navbar } from './sections'
import { useRouter } from './lib/router'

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
  const [isLoading, setIsLoading] = useState(true)
  const Page = routes[path] || NotFoundPage

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 550)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollProgress />
      <div className={`loading-screen ${isLoading ? '' : 'is-complete'}`} aria-hidden={!isLoading}>
        <span>ZD</span><i />
      </div>
      <Navbar />
      <main id="main-content" key={path} className="page-transition">
        <Page />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App
